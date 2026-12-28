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
    for width in [1280, 375]:
        page.set_viewport_size({"width": width, "height": 850})
        for n in range(1, 30):
            page.evaluate('n=>location.hash="work/P-current-"+n', n)
            page.wait_for_function(
                'n=>document.querySelector("#p41-end small")?.textContent.startsWith("Билет "+n+" ·")', arg=n)
            page.evaluate('()=>document.fonts.ready')
            assert page.locator(".pt-note .katex-error").count() == 0, n
            assert page.locator(".pt-note .katex").count() > 0, n
            assert page.locator("#p41-end p").count() >= 2, n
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
    browser.close()
assert not errors, errors
print(f"OK: 29 tickets, two screen widths, {len(refs)} unique references")
