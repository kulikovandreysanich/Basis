"""Walk live routes offline in an isolated phone profile. Exercise the normal hashchange listener."""
import json,shutil
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
url=(root/'dist'/('Basis_'+(root/'VERSION').read_text().strip()+'.html')).as_uri()
errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which("chromium"))
 c=b.new_context(offline=True,viewport={'width':375,'height':850},has_touch=True)
 p=c.new_page();p.on('pageerror',lambda e:errors.append(str(e)[:150]))
 p.on('console',lambda m:errors.append(m.text[:160]) if m.type=='error' else None)
 p.goto(url+'#home',timeout=120000)
 p.evaluate("""()=>{
  window.visitBasisPage=h=>{
    history.replaceState(null,'','#'+h)
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  }
 }""")
 def visit(h): p.evaluate('s=>visitBasisPage(s)',h)
 def test(routes,label):
  issues=[]
  for i in range(0,len(routes),12):
   problems=p.evaluate("""async list=>{
    const issues=[]
    for(const h of list){
      visitBasisPage(h)
      const area=document.querySelector(location.hash.startsWith('#session/')?'#session #main':'#content')
      if(!area||area.innerText.trim().length<20||!area.offsetWidth){issues.push([h,'empty']);continue}
      if(h.startsWith('work/')&&!area.querySelector('.b-answer'))issues.push([h,'missing work'])
      for(const item of area.querySelectorAll('.b-solution details,.pt-q,.reveal'))item.open=true
      await new Promise(r=>requestAnimationFrame(r))
      const invalid=area.querySelector('.katex-error,mjx-merror,.mjx-merror')
      if(invalid)issues.push([h,'formula',invalid.textContent.slice(0,90)])
      if(document.documentElement.scrollWidth>innerWidth+1){
       const first=[...area.querySelectorAll('*')].find(x=>x.getBoundingClientRect().right>innerWidth+4&&x.clientWidth>0)
       issues.push([h,'overflow '+document.documentElement.scrollWidth,first?.tagName,first?.className?.toString()?.slice(0,30)])
      }
    }
    return issues
   }""",routes[i:i+12])
   issues+=problems
  errors.extend(issues)
  print(label,len(routes),'views',len(issues),'layout/formula issues',issues[:5],flush=True)
 lectures=[]
 for path,route in [('physics','physics/read'),('analysis','analysis/read'),('geometry','lex')]:
  for f in sorted((root/'content'/path/'lectures').glob('*.json')):
   lectures.append(route+'/'+str(json.loads(f.read_text())['n']))
 test(lectures,'lectures')
 for course,parts in [('analysis','tasks qa tickets program'),('geometry','tasks qa consult'),('physics','tasks qa tickets choice')]:
  routes=[]
  for part in parts.split():
   visit(course+'/'+part)
   links=p.locator('#b-list .b-line').evaluate_all('a=>a.map(x=>x.hash.slice(1))')
   assert links,(course,part)
   routes+=links
  test(list(dict.fromkeys(routes)),course)
 test(['home','session/home','session/calendar','session/guide','session/journal','session/sources','session/archive','analysis','geometry','physics','english','q/1','work/G-tickets-1','work/M-current-1','saved','physics/saved','analysis/saved'],'navigation')
 print('JS/console or layout issues',len(errors),errors[:10],flush=True)
 assert not errors,errors[:7]
 c.close();b.close()
