#!/usr/bin/env python3
"""Offline regression checks: source anchors, canonical current answers and renderable math."""
import base64, csv, json, re, subprocess
from pathlib import Path
from html.parser import HTMLParser
R=Path(__file__).resolve().parents[1]
class Anchors(HTMLParser):
 def __init__(self): super().__init__(); self.ids=set()
 def handle_starttag(self,tag,attrs): self.ids.add(dict(attrs).get('id'))
def read(path): return json.loads(path.read_text())
def main():
 tickets=[read(c) for c in sorted((R/'content/physics/tickets').glob('*.json'))];assert len(tickets)==29
 lectures={}
 for f in (R/'content/physics/lectures').glob('*.json'):
  obj=read(f);p=Anchors();p.feed(obj['html']);lectures[obj['n']]=p.ids
 math=[];refs=parts=0
 for n,t in enumerate(tickets,1):
  tag='P'+str(n)
  assert len(t['steps'])>=2 and t['short'] and t['parts'] and t['body'].count('~')==1,tag
  for v in list(t['short'])+list(t['body'])+[a for q,a in t['parts']]:
   assert v.count('$')%2==0,(tag,v)
   if v.startswith(('=','!')):math.append((tag,v[1:]))
   else:math.extend((tag,e)for e in re.findall(r'\$([^$]+)\$',v))
   if re.fullmatch(r'@\d+',v):assert int(v[1:])<len(t['refs'])
   if re.fullmatch(r'≥\d+',v):assert int(v[1:])<len(t['readings'])
   if v.startswith('?'):assert v.count('|')==1,(tag,v)
  for key,section,label in t['refs']:assert ('sec'+str(section))in lectures[key],(n,key,section);refs+=1
  parts+=len(t['parts'])
 index=read(R/'content/physics/paper-index.json')
 derived=[]
 for id,d in index.items():
  for line in d.get('derivation',[])+d.get('steps',[]):
   assert line.count('$')%2==0
   derived.extend((id,e)for e in re.findall(r'\$([^$]+)\$',line))
 assert len([d for d in index.values() if d.get('derivation')])==11
 assert sum(bool(d.get('steps')) for d in index.values())==44
 assert sum(d.get('kind')=='Письменный экзамен' and bool(d.get('steps')) for d in index.values())==24
 result=subprocess.run(['node','-e',"""const k=require(process.argv[1]);const [,,...unused]=process.argv;let raw='';process.stdin.setEncoding('utf8');process.stdin.on('data',c=>raw+=c);process.stdin.on('end',()=>{let err=0;for(const [n,e] of JSON.parse(raw)){try{k.renderToString(e,{throwOnError:true,strict:'ignore'})}catch(x){console.error(n+': '+e+': '+x.message);err++}}process.exitCode=err?1:0});""",str(R/'vendor/katex.js')],input=json.dumps(math+derived),text=True)
 assert result.returncode==0,'KaTeX reports above'
 index=read(R/'content/physics/paper-index.json')
 official=[x for k,x in index.items() if re.fullmatch('[ec][0-9]{5}[AB]',k)]
 assert (len(official),sum('image'in x for x in official),sum('answer'in x for x in official),sum('replace'in x for x in official),sum('adaptedOnly'in x for x in official))==(108,100,56,4,4)
 legacy=[x for k,x in index.items() if x.get('legacy')]
 assert len(legacy)==46 and sum('answer'in x for x in legacy)==24 and sum('photo'in x for x in legacy)==12
 for x in official+legacy:
  for field in ('image','answer'):
   if field in x:
    b=base64.b64decode(x[field],validate=True);assert b[:4]==b'RIFF' and b[8:12]==b'WEBP'
  if not x.get('replace') and not x.get('legacy'):assert x['url'].startswith('https://mipt.ru/') and x['url'].endswith('#page='+str(x['page']))
 print(f'Physical science: {len(tickets)} current questions, {parts} parts, {refs} lecture links, {len(math)} current + {len(derived)} worked-problem TeX renders, 134 source snippets + 12 original photos (variant links), 80 official keys.')
if __name__=='__main__': main()
