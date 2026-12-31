"""Homepage aliases, shuffled illustrations, shared graphics and motion. No user data."""
import argparse
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright, expect

root = Path(__file__).resolve().parents[1]
version = (root / 'VERSION').read_text().strip()
arg = argparse.ArgumentParser()
arg.add_argument('--artifacts', type=Path)
arg.add_argument('--html', type=Path, default=root / 'dist' / f'Basis_{version}.html')
opts = arg.parse_args()
if opts.artifacts:
    opts.artifacts.mkdir(parents=True, exist_ok=True)
names = dict(M='analysis', P='physics', G='geometry', E='english')
errors = []


def visit(route):
    p.evaluate("""async route => {
        history.replaceState(null,'','#'+route)
        window.dispatchEvent(new HashChangeEvent('hashchange'))
        await document.fonts.ready
        await new Promise(requestAnimationFrame)
        await new Promise(requestAnimationFrame)
    }""", route)


def snap(name, locator=None):
    if opts.artifacts:
        (locator or p).screenshot(path=str(opts.artifacts / (name+'.png')))


def picture():
    el = p.locator('#b-plan .basis-surface')
    el.locator('img').evaluate('i=>i.decode()')
    return el.get_attribute('data-surface')


def mark(parent, key):
    return p.locator(parent+' .b-art.b-'+key).first.evaluate('x=>x.innerHTML')


def check_width(label):
    data = p.evaluate("""() => {
        const extra = document.documentElement.scrollWidth - innerWidth
        const bad = [...document.querySelectorAll('.bp-day,.picture-copy,.b-step,.bp-key,.b-course-body,.bp-result,.subject-name,.b-heading,.b-start,.b-tabs,.bp-month,.bp-study,.bp-rest>div')]
          .filter(el=>el.scrollWidth > el.clientWidth + 2).map(el=>el.className)
        return extra > 1 || bad.length ? [innerWidth, extra, bad] : null
    }""")
    if data:
        errors.append((label, data))


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    ctx = browser.new_context(offline=True, viewport={'width':1380,'height':920},
                              timezone_id='Europe/Moscow', reduced_motion='no-preference')
    p = ctx.new_page()
    p.set_default_timeout(8000)
    p.on('pageerror', lambda err: errors.append(str(err)))
    p.on('console', lambda msg: errors.append(msg.text[:150]) if msg.type == 'error' else None)
    p.clock.set_fixed_time('2026-12-31T12:00:00+03:00')
    p.goto(opts.html.resolve().as_uri()+'#session/calendar/2027-01-02', timeout=120000,wait_until='networkidle')
    expect(p.locator('#b-plan .bp-study')).to_be_visible()
    assert p.evaluate('location.hash') == '#home/2027-01-02'
    assert p.locator('#hdr nav a[href*="calendar"]').count()==0
    assert p.locator('.bp-days .bp-day em').count()>10
    assert p.locator('.bp-day.selected').bounding_box()['height'] >= 55
    stage = [picture()]
    p.locator('#b-plan [role=checkbox]').first.click()
    assert picture()==stage[0]
    p.locator('.bp-day.selected').press('ArrowLeft')
    expect(p.locator('.bp-rest')).to_be_visible()
    assert picture()==stage[0]
    p.locator('[data-act=overview5]').click()
    expect(p.locator('#bp-overview h2').first).to_be_in_viewport()
    p.locator('#bp-guide summary').press('Enter')
    expect(p.locator('#bp-guide article')).to_have_count(3)
    visit('session/home')
    expect(p.locator('#bp-overview h2').first).to_be_in_viewport()
    visit('session/guide')
    expect(p.locator('#bp-guide article').first).to_be_in_viewport()
    p.locator('#bp-guide a[href="#home/2027-01-02"]').click()
    expect(p.locator('#b-plan .bp-study')).to_be_visible()
    marks={c:mark('.b-grid',c) for c in names}
    assert len(set(marks.values()))==4
    p.locator('[data-act=subjects5]').first.click()
    snap('subjects',p.locator('dialog[open]'))
    for c in names:
        assert mark('#pop .b-menu',c)==marks[c]
    p.keyboard.press('Escape')
    for i in range(6):
        c=list(names)[i%4]
        visit(names[c])
        assert mark('.subject-name',c)==marks[c]
        p.locator('#hdr nav a[href="#home"]').click()
        expect(p.locator('.bp-month')).to_be_visible()
        stage.append(picture())
    assert len(set(stage))==7,stage
    p.reload(timeout=120000,wait_until='networkidle')
    assert picture()!=stage[-1]
    expect(p.locator('#b-plan [role=checkbox]').first).to_have_attribute('aria-checked','true')
    print('OK seven drawings, day updates, return, reload, header, four shared symbols and legacy links.',flush=True)

    names_active = p.locator('.b-grid .b-art').evaluate_all("""items=>items.map(node=>
       node.getAnimations({subtree:true}).filter(a=>a.playState==='running'&&a.effect.getTiming().iterations===Infinity)
       .map(a=>a.animationName))""")
    assert all(names_active),names_active
    def motion():
        return p.evaluate("""()=>['.bm-tangent','.bp-orbit','.bg-cut','.be-question','.be-answer'].map(q=>{
         const node=document.querySelector('.b-grid '+q), cs=getComputedStyle(node)
         return cs.offsetDistance+cs.transform+cs.opacity
        })""")
    m1=motion()
    p.wait_for_timeout(850)
    m2=motion()
    assert all(m1[i]!=m2[i] for i in [0,1,2]),(m1,m2)
    words=p.evaluate("""async()=>{
        const node=document.querySelector('.b-grid .b-E .be-question')
        const textAt=async n=>{
            for(const a of node.getAnimations({subtree:true})){a.pause();a.currentTime=n}
            await new Promise(requestAnimationFrame)
            return [...node.querySelectorAll('text')].filter(e=>+getComputedStyle(e).opacity>.8).map(e=>e.textContent)
        }
        return [await textAt(0),await textAt(10000)]
    }""")
    assert words==[['Hello!'],['Ready?']],words
    p.emulate_media(reduced_motion='reduce')
    assert p.locator('.b-grid .b-art,.basis-surface').evaluate_all(
        'items=>items.every(el=>!el.getAnimations({subtree:true}).length)')
    print('OK slow motion, both English phrases and reduced-motion fallback.',flush=True)

    for w in (320,360,390,768,800,920,1080,1440):
        p.set_viewport_size({'width':w,'height':850})
        for route in ['home/2027-01-02','home/2026-12-31',*names.values()]:
            visit(route)
            check_width(route)
            if route.startswith('home'):
                height=p.locator('.bp-day.selected').bounding_box()['height']
                assert height >= (47 if w<=780 else 55), (w,height)
        p.locator('[data-act=theme5]').click()
    print('Checked main screens at eight widths. Errors:',errors,flush=True)
    ctx.close()
    browser.close()
assert not errors,errors[:12]
