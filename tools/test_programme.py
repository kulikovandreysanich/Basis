"""Offline smoke and source anchor checks for Mathematics and Geometry; uses synthetic state only."""
import argparse, json, shutil
from pathlib import Path
from playwright.sync_api import sync_playwright
parser=argparse.ArgumentParser()
parser.add_argument('--smoke',action='store_true')
parser.add_argument('--shots',type=Path)
args=parser.parse_args()
root=Path(__file__).resolve().parents[1]
version=(root/'VERSION').read_text().strip()
url=(root/'dist'/f'Basis_{version}.html').as_uri()
issues=[]; observed=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'))
 for w,theme in [(390,'dark'),(1366,'light')]:
  ctx=b.new_context(viewport={'width':w,'height':900},has_touch=w<600,offline=True)
  ctx.add_init_script("localStorage.setItem('basis-theme',"+json.dumps(theme)+")")
  p=ctx.new_page();p.on('pageerror',lambda e:issues.append(str(e)))
  p.goto(url+'#home',timeout=120_000)
  allrows=p.locator('#basis-current-tickets').evaluate('e=>JSON.parse(e.textContent)')
  def visit(h):
   p.evaluate('x=>location.hash=x',h)
  for c,base in [('M','analysis'),('G','geometry')]:
   nos=sorted(map(int,allrows[c]))
   if args.smoke:nos=nos[:1]
   for n in nos:
    row=allrows[c][str(n)]
    h=f'{base}/ticket/{n}'; visit(h)
    p.locator(f'[data-current-ticket="{c}{n}"]').wait_for(timeout=10000)
    assert p.locator('.pt-note .katex-error').count()==0,(c,n)
    assert p.locator('.pt-body .pt-h').count()==len(row['steps']),(c,n)
    assert p.locator('.pt-exam').inner_text().count('На экзамене')>0
    assert p.locator('.pt-note details.pt-q').count()>=len(row['qa'])
    assert p.locator('.pt-note .pt-refs a').count()==len(row['refs'])
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(w,c,n)
    if n==nos[0] and args.shots:
     args.shots.mkdir(parents=True,exist_ok=True);p.wait_for_timeout(350);p.screenshot(path=args.shots/f'{base}-{w}-{theme}.png')
    # Verify every actual href, then follow a user click and return for each canonical question.
    rendered=p.locator('.pt-note .pt-refs a').evaluate_all('a=>a.map(x=>x.hash)')
    expected=[f'#lex/{l}/{k}' if c=='G' else f'#analysis/read/{l}/sec{k}' for l,k,_ in row['refs']]
    assert rendered==expected,(c,n)
    if row['refs']:
     i=n%len(row['refs']);lecture,anchor,label=row['refs'][i]
     p.locator('.pt-note .pt-refs a').nth(i).click(timeout=15000)
     wanted='b'+str(anchor) if c=='G' else 'sec'+str(anchor)
     p.wait_for_function("id=>document.getElementById(id)",arg=wanted,timeout=15000)
     assert p.locator('[data-ticket-back]').count()==1
     p.locator('[data-ticket-back]').click()
     p.locator(f'[data-current-ticket="{c}{n}"]').wait_for(timeout=15000)
    observed.append((w,c,n,len(row['refs'])))
   # Open each actual lecture and verify every referenced anchor in its rendered DOM.
   # Grouping by lecture avoids retaining hundreds of duplicate DOM trees in Chromium.
   by_lecture={}
   for n in nos:
    for l,k,label in allrows[c][str(n)]['refs']:
     by_lecture.setdefault(l,set()).add(k)
   for l,ks in by_lecture.items():
    k=min(ks); visit(f'lex/{l}/{k}' if c=='G' else f'analysis/read/{l}/sec{k}')
    ids=[('b' if c=='G' else 'sec')+str(k) for k in ks]
    p.wait_for_function('ids=>ids.every(id=>document.getElementById(id))',arg=ids,timeout=20000)
  ctx.close()
 b.close()
assert not issues,issues
print(f'OK: {len(observed)} phone/desktop ticket views, {sum(x[3] for x in observed)} declared reference placements; page errors: 0.')
