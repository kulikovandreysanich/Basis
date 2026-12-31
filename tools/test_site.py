"""Run after build.py. Optional dependencies: Playwright and Chromium."""
import shutil
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
version = (root / "VERSION").read_text(encoding="utf-8").strip()
url = (root / "dist" / f"Basis_{version}.html").as_uri()
errors = []
with sync_playwright() as engine:
    browser = engine.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page()
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.context.set_offline(True)
    page.goto(url + "#physics", timeout=90000)
    assert version in page.title()
    assert page.locator('#b-list a[href^="#work/P-current-"]').count() == 29
    refs = set()
    arrows = 0
    for width in [1280, 375]:
        page.set_viewport_size({"width": width, "height": 850})
        page.evaluate("theme=>document.documentElement.dataset.theme=theme",
                      "light" if width == 1280 else "dark")
        for n in range(1, 30):
            page.evaluate('n=>location.hash="work/P-current-"+n', n)
            page.wait_for_function(
                'n=>document.querySelector("#p41-end small")?.textContent.startsWith("Билет "+n+" ·")', arg=n)
            page.evaluate('()=>document.fonts.ready')
            assert page.locator(".pt-note .katex-error").count() == 0, n
            assert page.locator(".pt-note .katex").count() > 0, n
            assert page.locator("#p41-end p strong").count() >= 3, n
            assert page.locator("#p41-end .pt-eq").count() >= 1, n
            # A parse-only check missed the 0.4.1 regression: max-width
            # collapsed each arrow to zero inside KaTeX's accent boxes.
            page.locator(".pt-q").evaluate_all("els=>els.forEach(el=>el.open=true)")
            sizes = page.locator(".pt-note .accent-body .overlay svg").evaluate_all(
                "nodes=>nodes.map(node=>node.getBoundingClientRect().width)")
            assert all(w > 1 for w in sizes), (n, width, sizes)
            if n == 1:
                assert page.locator("#p41-end .accent-body .overlay svg").count() >= 10
                assert page.locator(".pt-static .vec-mark").count() == 3
                page.locator('.pt-nav [data-hop="p41-end"]').click()
                assert page.evaluate("""()=>document.querySelector('#p41-end h3')
                    .getBoundingClientRect().top >= document.querySelector('.pt-nav')
                    .getBoundingClientRect().bottom""")
            arrows += len(sizes)
            refs.update(page.locator('.pt-refs a[href^="#"]').evaluate_all("a=>a.map(x=>x.hash)"))
            good = page.evaluate("""()=>{
                const f=document.querySelector('#pt-slider'), values=new Set();
                for (const x of [f.min,f.max,(+f.max + +f.min)/2,(+f.max + 3*f.min)/4]){
                    f.value=x; f.dispatchEvent(new Event('input',{bubbles:true}));
                    const g=document.querySelector('.pt-graph svg');
                    if(!g || /NaN|undefined|Infinity/.test(g.outerHTML)) return false;
                    values.add(document.querySelector('.pt-value').textContent);
                }
                document.querySelector('.pt-adjust button').click();
                return values.size>=2 && document.body.scrollWidth<=innerWidth;
            }""")
            assert good, (n,width)
    for ref in sorted(refs):
        page.evaluate("h=>location.hash=h", ref)
        page.wait_for_function("h=>location.hash===h",arg=ref)
        if ref.startswith("#physics/read/"):
            page.wait_for_function("s=>document.getElementById(s)",arg=ref.split("/")[-1])
        else:
            page.wait_for_function("()=>!document.querySelector('#session').hidden")
    page.evaluate("location.hash='session/study/P1/notes'")
    old_summary = page.locator("#session .lecture details").first
    old_summary.evaluate("e=>e.open=true")
    old_summary.locator(".katex .accent-body .overlay svg").first.wait_for(state="visible")
    assert old_summary.locator(".katex .accent-body .overlay svg").count() >= 10
    browser.close()
assert not errors, errors
print(f"OK: 29 tickets, two screen widths, {len(refs)} unique references, {arrows} vector arrows")
