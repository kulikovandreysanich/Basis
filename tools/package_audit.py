"""Make a bilingual-source, Russian-heading CSV table and a portable private audit packet."""
import csv,io,json,zipfile
from pathlib import Path
root=Path(__file__).resolve().parents[1]; audit=root/'audit'; out=root/'dist'
v=(root/'VERSION').read_text().strip(); out.mkdir(exist_ok=True)
target=out/f'Basis_{v}_audit.csv'
columns=['Предмет','ID','Тип материала','Название','Документ','Пункт / вариант','Источник или ссылка','Страница','Как сверялся ответ','Статус','Что изменилось']
en=json.loads((root/'content/shared/speaking-data.json').read_text())['cards']
items=[]
for f in sorted(audit.glob('*.csv')):
 with f.open(encoding='utf-8-sig',newline='') as h:
  reader=csv.DictReader(h)
  code={'geometry':'Аналитическая геометрия','analysis':'Матанализ','physics':'Физика','english':'Английский'}[f.stem.split('-')[0]]
  for row in reader:
   if code=='Английский':
    card,num=map(int,row['id'][1:].split('.'))
    values=[row['id'],'Вопрос устного билета',en[card-1]['questions'][num-1]['title'],row['Источник'],row['Позиция'],'Предоставленный лист; SHA256 '+row['SHA256 предоставленного листа'],'',row['Источники ответа'],row['Формулировка и подпункты']+'; '+row['Сверено подпунктов'],row['Изменение']]
   else:
    values=[row[k] for k in ('id','type','title','document','point','url','page','answer','status','change')]
   items.append([code]+values)
with target.open('w',encoding='utf-8-sig',newline='') as h:
 writer=csv.writer(h,delimiter=';');writer.writerow(columns)
 for row in items:
  # Guard spreadsheet formula execution when a cell contains a source quotation.
  writer.writerow([("'"+s if s.lstrip().startswith(('=','+','-','@')) else s) for s in row])
packet=out/f'Basis_{v}_audit.zip'
def add(z,n,data):
 i=zipfile.ZipInfo(n,(2026,12,30,0,0,0));i.create_system=3;i.compress_type=zipfile.ZIP_DEFLATED;i.external_attr=0o100644<<16;z.writestr(i,data)
with zipfile.ZipFile(packet,'w') as z:
 add(z,'ТАБЛИЦА_СВЕРКИ.csv',target.read_bytes());add(z,'README.md',(root/'README.md').read_bytes())
 for f in sorted(audit.rglob('*')):
  if f.is_file() and f.suffix.lower() in {'.csv','.md','.webp','.json','.png'}:add(z,f.relative_to(root).as_posix(),f.read_bytes())
with zipfile.ZipFile(packet) as z: assert z.testzip() is None
print(f'{len(items)} строк; {target.name} ({target.stat().st_size} B), {packet.name} ({packet.stat().st_size} B)')
