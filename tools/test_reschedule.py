"""Missed sessions on a simulated January calendar. No personal profile or network."""
import re
import shutil
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

root = Path(__file__).resolve().parents[1]
version = (root / 'VERSION').read_text().strip()
url = (root / 'dist' / f'Basis_{version}.html').as_uri()
errors = []
day = lambda n: f'2027-01-{n:02d}'


def open_day(p, n):
    p.evaluate("""d => {
        history.replaceState(null, '', '#home/' + d)
        window.dispatchEvent(new HashChangeEvent('hashchange'))
    }""", day(n))
    expect(p.locator('.bp-day.selected')).to_have_attribute('data-act', 'date5:' + day(n))


def advance(p, n):
    p.clock.set_fixed_time(day(n) + 'T10:00:00+03:00')
    open_day(p, n)
    expect(p.locator('.bp-day.selected')).to_have_class(re.compile(r'\btoday\b'))


def fresh(browser):
    ctx = browser.new_context(offline=True, timezone_id='Europe/Moscow',
                              viewport={'width': 390, 'height': 870}, has_touch=True)
    p = ctx.new_page()
    p.on('pageerror', lambda exc: errors.append(str(exc)))
    p.on('console', lambda msg: errors.append(msg.text[:180]) if msg.type == 'error' else None)
    p.set_default_timeout(8000)
    p.clock.set_fixed_time(day(2) + 'T10:00:00+03:00')
    p.goto(url + '#home/' + day(2), timeout=120000)
    expect(p.locator('#b-plan .b-step[data-row-id]')).to_have_count(3)
    return ctx, p


def rows(p):
    pairs = p.locator('#b-plan .b-step[data-row-id]').evaluate_all(
        'xs=>xs.map(x=>[x.dataset.rowId, Number(x.dataset.minutes)])')
    assert len(dict(pairs)) == len(pairs), ('Duplicate in day', p.url, pairs)
    assert all(key and mins > 0 for key, mins in pairs), pairs
    return dict(pairs)


def moves(p, today, written=9):
    exams = {day(written), day(13), day(20)}
    p.locator('[data-act=moves5]').first.click()
    lines = p.locator('#pop[open] .bp-move-line[data-origin]')
    lines.first.wait_for()
    data = lines.evaluate_all("""xs => xs.map(({dataset:d}) =>
        [d.origin, d.target, d.rowId, Number(d.minutes)])""")
    assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
    p.keyboard.press('Escape')
    expect(p.locator('#pop')).to_be_hidden()
    seen, result = set(), {}
    for origin, target, key, minutes in data:
        assert (origin, key) not in result and (target, key) not in seen, data
        assert day(2) <= origin < day(today) <= target and target not in exams, data
        if key.startswith('M-'):
            assert target < day(written if key.startswith('M-tasks-') else 13), (key, target)
        elif key.startswith('G-'):
            assert target < day(20), (key, target)
        seen.add((target, key))
        result[origin, key] = (target, minutes)
    return result


def carried(p, key, origin):
    return p.locator(f'#b-plan .b-step[data-row-id="{key}"][data-origin="{origin}"]')


def check_destinations(p, data):
    for target in sorted({d for d, _ in data.values()}):
        open_day(p, int(target[-2:]))
        actual = rows(p)
        for (origin, key), (dest, mins) in data.items():
            if dest == target:
                assert actual.get(key) == mins, (target, key, mins, actual)
                expect(carried(p, key, origin)).to_have_count(1)
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'), target


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    ctx, p = fresh(browser)
    original = rows(p)
    p.evaluate("window.basisTicketProgress.set('M',1,3)")
    assert p.evaluate("window.basisTicketProgress.get('M',1)") == 3
    assert 'M-current-1' in original
    expect(p.locator('#b-plan [role=checkbox][aria-checked=false]')).to_have_count(3)
    p.clock.set_fixed_time(day(3)+'T10:00:00+03:00')
    p.evaluate("window.dispatchEvent(new Event('focus'))")
    expect(p.locator('.bp-day.selected.today')).to_have_attribute('data-act','date5:'+day(3))
    data = moves(p, 3)
    assert set(data) == {(day(2), key) for key in original}, data
    print('02 Jan redistributed:',data,flush=True)
    assert len({dest for dest, _ in data.values()}) == 3, data
    assert all(data[day(2), key][1] == mins for key, mins in original.items()), data
    check_destinations(p, data)

    key = 'M-current-1'
    target = data[day(2), key][0]
    open_day(p, int(target[-2:]))
    check = p.locator(f'#b-plan .b-step[data-row-id="{key}"] [role=checkbox]')
    expect(check).to_have_attribute('aria-checked', 'false')
    check.click()
    expect(check).to_have_attribute('aria-checked', 'true')
    p.reload(timeout=120000)
    expect(check).to_have_attribute('aria-checked', 'true')
    # Restore a real exported completed transfer in a fresh offline browser profile.
    with p.expect_download() as dl:
        p.evaluate("document.getElementById('backup').click()")
    backup = Path(dl.value.path()).read_bytes()
    assert ('carry:' + day(2) + ':' + target + ':' + key).encode() in backup
    new_context, other = fresh(browser)
    advance(other, 3)
    other.on('dialog', lambda dialog: dialog.accept())
    other.locator('#importfile').set_input_files({
        'name': 'synthetic.json', 'mimeType': 'application/json', 'buffer': backup})
    other.wait_for_function("studyBridge.progress().ext['day:2027-01-03:M-current-1'] === true")
    other.reload(timeout=120000)
    open_day(other, int(target[-2:]))
    expect(carried(other, key, day(2)).locator('[role=checkbox]')).to_have_attribute('aria-checked', 'true')
    assert (day(2), key) not in moves(other, 3)
    new_context.close()
    print('OK: exported a completed move and restored it in a fresh offline profile', flush=True)
    check.click()
    p.reload(timeout=120000)
    expect(check).to_have_attribute('aria-checked', 'false')
    assert moves(p, 3) == data

    open_day(p, 2)
    sent = p.locator(f'#b-plan .bp-sent[data-row-id="{key}"] [role=checkbox]')
    sent.click()
    p.reload(timeout=120000)
    expect(p.locator(f'#b-plan [data-row-id="{key}"] [role=checkbox]')).to_have_attribute('aria-checked', 'true')
    left = moves(p, 3)
    assert set(left) == set(data) - {(day(2), key)}, left
    open_day(p, int(target[-2:]))
    expect(carried(p, key, day(2))).to_have_count(0)
    ctx.close()
    print('OK: 3 distinct dates, grade independent of attendance, destination check/undo, late check, reload', flush=True)

    ctx, p = fresh(browser)
    p.locator('[data-act=extra5]').click()
    form = p.locator('#extra-form')
    form.locator('[name=course]').select_option('E')
    form.locator('[name=part]').select_option('task')
    english = form.locator('[name=material]').input_value()
    assert english.startswith('E-questions-'), english
    form.locator('[name=minutes]').fill('27')
    form.locator('button').click()
    assert rows(p)[english] == 27
    p.locator('#b-plan .b-step[data-row-id="M-current-1"] [role=checkbox]').click()
    missing = {}
    for n in range(2, 5):
        open_day(p, n)
        for key, minutes in rows(p).items():
            if (n, key) != (2, 'M-current-1'):
                missing[day(n), key] = minutes
    advance(p, 5)
    data = moves(p, 5)
    assert (day(2), 'M-current-1') not in data, data
    assert data[day(2), english][1] == 27, data
    assert {k: value[1] for k, value in data.items()} == missing, (data, missing)
    check_destinations(p, data)
    open_day(p, 5)
    assert moves(p, 5) == data
    # Editing exam dates must recalculate assignments, freeing up the original exam date.
    p.locator('[data-act=dates4]').first.click()
    p.locator('#dates4 [name=M-w]').fill(day(7))
    p.locator('#dates4 [type=submit]').click()
    revised = moves(p, 5, written=7)
    assert all(t!=day(7) and (not key.startswith('M-tasks-') or t<day(7))
               for (_,key),(t,_) in revised.items()), revised
    # With a closer exam, multiple missed items must still fit on one day.
    assert len([1 for k in revised if k[1].startswith('M-tasks-')])>=3
    p.locator('[data-act=moves5]').click()
    line=p.locator('.bp-move-line').first
    target=line.get_attribute('data-target')
    line.click()
    expect(p.locator('.bp-day.selected')).to_have_attribute('data-act','date5:'+target)
    expect(p.locator('#b-plan')).to_be_in_viewport()
    ctx.close()
    browser.close()
    print('OK: three missed days,', len(data), 'moves, no exam dates or duplicates, 27-minute English exercise')
assert not errors, errors
