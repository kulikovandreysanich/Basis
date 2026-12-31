"""Check each course illustration, zoom and actual destination in a fresh offline profile."""
import re
import shutil
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

root = Path(__file__).resolve().parents[1]
version = (root / 'VERSION').read_text().strip()
url = (root / 'dist' / f'Basis_{version}.html').as_uri()
courses = {'M': ('analysis', 16), 'P': ('physics', 20), 'G': ('geometry', 16), 'E': ('english', 12)}
errors = []


def visit(page, route):
    # Exercise the normal router, including separate visits for repeated destinations.
    page.evaluate("""async route => {
        history.replaceState(null, '', '#' + route)
        window.dispatchEvent(new HashChangeEvent('hashchange'))
        await new Promise(requestAnimationFrame)
        await document.fonts.ready
        await new Promise(requestAnimationFrame)
    }""", route)
    assert page.evaluate('location.hash') == '#' + route, (route, page.url)


def layout(page, context):
    issues = page.evaluate("""() => {
        const bad = document.querySelector('#content :is(.katex-error, mjx-merror, .mjx-merror, [data-mjx-error])')
        const width = document.documentElement.scrollWidth
        return [bad && bad.outerHTML.slice(0, 150), width > innerWidth + 1 ? width : null]
    }""")
    if any(issues):
        errors.append((context, *issues))


def artwork(node):
    expect(node).to_be_visible()
    return node.evaluate("""async el => {
        if (el instanceof HTMLImageElement) {
            await el.decode()
            if (!el.naturalWidth || !el.naturalHeight) throw Error('Empty picture')
            return el.src
        }
        const box = el.getBBox()
        if (!box.width || !box.height) throw Error('Empty SVG')
        return el.innerHTML
    }""")


def collect(page, course, base, count, gallery):
    visit(page, base)
    box = page.locator(f'#course-picture[data-course="{course}"]')
    expect(box).to_be_visible()
    seen, images, routes = set(), set(), []
    if course != 'E':
        assert len(gallery[course]) == count
    for _ in range(count):
        index = int(box.get_attribute('data-index'))
        label = (course, index)
        assert 0 <= index < count and index not in seen, (label, sorted(seen))
        seen.add(index)
        title = box.locator('h2').inner_text().strip()
        preview = box.locator('.picture-frame ' + ('svg.speaking-picture' if course == 'E' else 'img'))
        image = artwork(preview)
        assert title and image not in images, (label, title)
        images.add(image)
        ticket = box.locator('.picture-ticket').get_attribute('href')
        source = box.locator('.picture-source')
        if course == 'E':
            match = re.fullmatch(r'#english/([1-9]|1[0-2])/([1-3])', ticket)
            assert match and not source.count(), (label, ticket)
            routes.append((ticket[1:], course, None, None))
        else:
            row = gallery[course][index]
            assert title == row['title'], (label, title)
            n, lecture, section = row['ticket'], row['lecture'], row['section']
            dest = f'work/P-current-{n}' if course == 'P' else f'{base}/ticket/{n}'
            link = source.get_attribute('href')
            target = (f'lex/{lecture}/{section}' if course == 'G'
                      else f"{base}/read/{lecture}/sec{section}/fig{row['image']}")
            assert ticket == '#' + dest and link == '#' + target, (label, ticket, link)
            routes.extend([(ticket[1:], course, None, None), (link[1:], course, row, image)])
        layout(page, label)
        box.locator('[data-act=zoomPicture5]').click()
        zoom = page.locator('#pop[open] .picture-zoom')
        expect(zoom).to_be_visible()
        layout(page, (label, 'zoom'))
        page.keyboard.press('Escape')
        expect(page.locator('#pop')).to_be_hidden()
        assert int(box.get_attribute('data-index')) == index, label
        box.locator('[data-act=nextPicture5]').click()
        expect(box).not_to_have_attribute('data-index', str(index))
    assert seen == set(range(count))
    print(base, count, 'unique pictures and zooms,', len(routes), 'links', flush=True)
    return routes


def check_destination(page, route, course, row, image):
    visit(page, route)
    if row:
        section = row['section']
        if course == 'G':
            target = page.locator(f"""#b{section} [data-act="fig:{row['image']}"] svg[role=img]""")
        else:
            expect(page.locator(f'.notebook #sec{section}')).to_be_visible()
            target = page.locator('.notebook img').nth(row['image'])
        expect(target).to_be_in_viewport()
        if course != 'G':
            assert artwork(target) == image, f'Wrong lecture picture: {route}'
    elif course == 'E':
        _, card, question = route.split('/')
        expect(page.locator('.enCardTitle h1')).to_contain_text(card.zfill(2))
        expect(page.locator(f'#speaking-{question} h2')).to_be_in_viewport()
        expect(page.locator(f'#speaking-{question} .enPrompt .syllabus')).to_be_visible()
    elif course == 'P':
        expect(page.locator('#p41-end small')).to_contain_text('Билет ' + route.split('-')[-1] + ' ·')
        expect(page.locator('.b-answer .pt-body')).to_be_visible()
    else:
        number = route.split('/')[-1]
        expect(page.locator(f'[data-current-ticket="{course}{number}"] .pt-body')).to_be_visible()
    layout(page, route)


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    ctx = browser.new_context(offline=True, viewport={'width': 390, 'height': 850}, has_touch=True)
    page = ctx.new_page()
    page.set_default_timeout(7000)
    page.on('pageerror', lambda exc: errors.append((page.url, str(exc)[:160])))
    page.on('console', lambda msg: errors.append((page.url, msg.text[:160])) if msg.type == 'error' else None)
    page.goto(url + '#home', timeout=120000)
    gallery = page.evaluate('window.basisLectureGallery')
    links = []
    for key, (name, size) in courses.items():
        links.extend(collect(page, key, name, size, gallery))
    assert len(links) == 116
    for item in links:
        try:
            check_destination(page, *item)
        except Exception:
            print('Failed on', item[0], flush=True)
            raise
    ctx.close()
    browser.close()
assert not errors, errors[:12]
print('OK: 64 pictures and zooms, 116 destinations, 390px offline, no formula, overflow or console errors.')
