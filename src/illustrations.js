// The B shares a spine with two folded pages. The same drawing is used in all headers.
const emblem5=`<svg class="basis-mark" width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
 <path fill="currentColor" fill-rule="evenodd" d="M4 3.6Q4 2 5.6 2H18C26 2 30 5.3 30 10.8c0 3.3-1.6 5.4-4.6 6.7C29.4 18.4 32 21 32 25c0 6-4.8 9-12.4 9h-14Q4 34 4 32.4Zm7 4.3v8.3l7.7-2c2.8-.8 4.3-1.6 4.3-3.6 0-2.2-1.8-2.7-5-2.7Zm0 14.3v6h8.6c3.8 0 5.3-1.2 5.3-3.8 0-2.7-2.6-4.8-7.1-3.8Z"/>
 <path fill="var(--fold,#be8746)" d="M4 18 11 16.2v6L4 24Z"/></svg>`
const subjectKeys5={analysis:'M',orb:'P',logo:'G',talk:'E'}
const subjectShapes5={
 M:`<g stroke-width="1.5">
  <path d="M14 70H166l-6-4m6 4-6 4M90 130V8l-4 6m4-6 4 6" opacity=".66"/>
  <path d="M21 26h69m-69 88h135M53 26v88m74-88v88" stroke-dasharray="3 5" opacity=".43"/>
  <path d="M17 70C38 11 67 11 90 70S142 129 163 70" stroke-width="4" fill="currentColor" fill-opacity=".12"/>
  <g class="bm-tangent"><path d="M-30 0H30" stroke="var(--ink2)" stroke-width="2.6"/><circle r="6" fill="var(--wash)" stroke="var(--ink2)" stroke-width="3.4"/></g>
  <circle cx="90" cy="70" r="2.8" fill="currentColor"/>
 </g>`,
 P:`<g transform="translate(90 70) rotate(-24)">
  <ellipse rx="73" ry="43" stroke-width="2.4"/><ellipse rx="80" ry="51" opacity=".42" stroke-width="1.4" stroke-dasharray="2 6"/>
  <path d="M-86 0H86" stroke-width="1.3" stroke-dasharray="4 5" opacity=".5"/>
  <g transform="translate(-35 0)"><circle r="25" stroke-width="1.2" opacity=".6" stroke-dasharray="2 4"/>
   <circle r="17" fill="var(--ink2)" stroke="none"/><path d="M-11-3q2-7 10-8" stroke="var(--wash)" stroke-width="2.7"/>
  </g>
  <g class="bp-orbit"><circle r="12.5" fill="currentColor" stroke="var(--wash)" stroke-width="3"/>
   <path d="M-6 4q5-12 12-9" fill="none" stroke="var(--wash)" stroke-width="2.8"/>
   <g class="bp-moon"><circle cx="19" r="3.4" fill="currentColor" stroke="none"/></g>
  </g>
 </g>`,
 G:`<g stroke-width="2.4">
  <path d="M26 96 96 66 156 95 83 129Z M90 12l6 54" stroke-width="1.6" stroke-dasharray="4 5" opacity=".72"/>
  <path d="M26 96 90 12 156 95 83 129Z" fill="currentColor" fill-opacity=".07"/>
  <path d="M90 12 83 129 26 96Z" fill="currentColor" fill-opacity=".15"/>
  <g class="bg-cut"><path d="M26 96 96 66 156 95 83 129Z" fill="var(--ink2)" fill-opacity=".54" stroke="var(--ink2)" stroke-width="3.2"/>
  <path d="M26 96 156 95M96 66 83 129" opacity=".7" stroke-width="1.4"/>
  <circle cx="26" cy="96" r="4" fill="currentColor"/><circle cx="156" cy="95" r="4" fill="currentColor"/><circle cx="83" cy="129" r="4" fill="currentColor"/></g>
  <circle cx="90" cy="12" r="4" fill="currentColor"/><circle cx="26" cy="96" r="3.5" fill="var(--wash)"/><circle cx="156" cy="95" r="3.5" fill="var(--wash)"/><circle cx="83" cy="129" r="3.5" fill="var(--wash)"/>
 </g>`,
 E:`<g stroke-width="2.6" font-family="Manrope, sans-serif" font-size="22" font-weight="780" text-anchor="middle">
  <g class="be-question"><path d="M35 17h61a21 21 0 0 1 21 21v10a21 21 0 0 1-21 21H53L30 85V68a21 21 0 0 1-16-20V38a21 21 0 0 1 21-21Z" fill="var(--wash)"/>
   <g fill="currentColor" stroke="none"><text class="be-first" x="65" y="51">Hello!</text><text class="be-second" x="65" y="51">Ready?</text></g></g>
  <g class="be-answer"><path d="M86 67h58a20 20 0 0 1 20 20v9q0 19-16 21v16l-24-15H86a20 20 0 0 1-20-20V87a20 20 0 0 1 20-20Z" fill="currentColor"/>
   <g fill="var(--wash)" stroke="none"><text class="be-first" x="115" y="101">Hi!</text><text class="be-second" x="115" y="101">Yes!</text></g></g>
  <path d="M133 33l3-10m5 16 10-4m-9 13 8 3M49 99l-9 1m14 7-7 7" stroke="var(--ink2)" stroke-width="3.4"/>
 </g>`
}
function art5(c,size=0){
 return `<svg class="b-art b-${c}${size?' b-inline':''}" ${size?'width="'+size+'" height="'+size+'"':''} viewBox="0 0 180 142" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${subjectShapes5[c]}</svg>`
}

// Keep visual choices out of study progress and its backups. Deal each picture once per cycle.
const artQueues5=new Map()
function drawPicture5(key,size){
 const name='basis.pictures.'+key
 let state=artQueues5.get(key)
 if(!state){try{state=JSON.parse(sessionStorage.getItem(name))}catch{}}
 const valid=x=>Number.isInteger(x)&&x>=0&&x<size
 if(!Array.isArray(state?.pool)||state.size!==size||!state.pool.every(valid))state={size,pool:[]}
 if(!state.pool.length){
  state.pool=Array.from({length:size},(_,i)=>i)
  for(let i=size-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[state.pool[i],state.pool[j]]=[state.pool[j],state.pool[i]]
  }
  if(size>1&&state.pool[size-1]===state.last)state.pool.reverse()
 }
 state.last=state.pool.pop()
 artQueues5.set(key,state)
 try{sessionStorage.setItem(name,JSON.stringify(state))}catch{}
 return state.last
}
// Orthographic wire surfaces for the plan. Each mesh becomes a single cached SVG image.
const surfaces5=[
 ['torus',165,(u,v)=>{
  const r=76+33*Math.cos(v);return [r*Math.cos(u),r*Math.sin(u),33*Math.sin(v)]
 }],
 ['ribbon',215,(u,v)=>{
  const s=(v/Math.PI-1)*41,r=76+s*Math.cos(u/2)
  return [r*Math.cos(u),r*Math.sin(u),s*Math.sin(u/2)]
 }],
 ['saddle',153,(u,v)=>{
  const x=u/Math.PI-1,y=v/Math.PI-1
  return [x*82,y*82,57*(x*x-y*y)]
 }],
 ['shell',32,(u,v)=>{
  const a=u*2.35,r=13+u*12,t=7+u*5,h=(r+t*Math.cos(v))
  return [h*Math.cos(a),h*Math.sin(a),t*Math.sin(v)+10*(u-3)]
 }],
 ['wave',190,(u,v)=>{
  const x=u/Math.PI-1,y=v/Math.PI-1
  return [x*96,y*72,34*Math.cos(4*x+2*y)+12*y]
 }],
 ['knot',256,(u,v)=>{
  // Tube on a trefoil, using a normal and a binormal at each sample.
  const a=2*u,b=3*u,r=67+31*Math.cos(b),dr=-93*Math.sin(b)
  const s=Math.sin(a),c=Math.cos(a),dx=dr*c-2*r*s,dy=dr*s+2*r*c,dz=93*Math.cos(b)
  const len=Math.hypot(dx,dy,dz),h=Math.hypot(dx,dy),m=19*Math.cos(v),n=19*Math.sin(v)
  return [r*c-m*dy/h-n*dz*dx/(len*h),r*s+m*dx/h-n*dz*dy/(len*h),31*Math.sin(b)+n*h/len]
 }],
 ['waist',18,(u,v)=>{
  const z=(v/Math.PI-1)*72,r=34*Math.cosh(z/51)
  return [r*Math.cos(u),r*Math.sin(u),z]
 }]
]
const surfaceCache5=new Map()
function buildSurface5(key){
 const [id,hue,point]=surfaces5[key],tau=Math.PI*2,cos=Math.cos,sin=Math.sin
 const tilt=id==='knot'?.92:id==='waist'?.37:.59,depth=Math.sqrt(1-tilt*tilt)
 const spin=id==='saddle'?.64:id==='shell'?-.25:.42
 const cols=['saddle','wave'].includes(id)?26:id==='knot'||id==='shell'?78:48
 const rows=id==='knot'?15:20,grid=[],faces=[]
 const points=[]
 for(let i=0;i<=cols;i++){
  grid[i]=[]
  for(let j=0;j<=rows;j++){
   const [x,y,z]=point(tau*i/cols,tau*j/rows),X=x*cos(spin)-y*sin(spin),Y=x*sin(spin)+y*cos(spin)
   const x1=X,y1=Y*tilt-z*depth,roll=id==='saddle'?-.16:id==='waist'?.52:-.44
   const p=[x1*cos(roll)-y1*sin(roll),x1*sin(roll)+y1*cos(roll),Y*depth+z*tilt]
   grid[i][j]=p;points.push(p)
  }
 }
 const bounds=k=>[Math.min(...points.map(p=>p[k])),Math.max(...points.map(p=>p[k]))]
 const [x0,x1]=bounds(0),[y0,y1]=bounds(1)
 const scale=Math.min(240/(x1-x0),207/(y1-y0))
 for(let i=1;i<=cols;i++)for(let j=1;j<=rows;j++){
  const quad=[grid[i-1][j-1],grid[i-1][j],grid[i][j],grid[i][j-1]]
  const diff=k=>quad[k].map((v,l)=>v-quad[0][l])
  const [a,b,c]=diff(1),[d,e,f]=diff(3),nx=b*f-c*e,ny=c*d-a*f,nz=a*e-b*d
  const light=Math.abs((.24*nx+.48*ny-.84*nz)/(Math.hypot(nx,ny,nz)||1))
  const depth=quad.reduce((s,p)=>s+p[2],0)/4
  const shade=Math.round(25+26*light+depth*.06)
  const path=quad.map(([x,y])=>[(150+(x-(x0+x1)/2)*scale).toFixed(1),(150+(y-(y0+y1)/2)*scale).toFixed(1)].join(',')).join('L')
  faces.push([depth,`<path fill="hsl(${hue} 30% ${shade}%)" d="M${path}Z"/>`])
 }
 const shape=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" stroke="hsl(${hue} 31% 93%)" stroke-width=".78" stroke-linejoin="round">
 ${faces.sort((a,b)=>a[0]-b[0]).map(x=>x[1]).join('')}</svg>`
 return 'data:image/svg+xml;base64,'+btoa(shape)
}
let dayPicture5
function dayArt5(){
 const key=dayPicture5
 if(!surfaceCache5.has(key))surfaceCache5.set(key,buildSurface5(key))
 const [id,hue]=surfaces5[key]
 return `<span aria-hidden="true" class="basis-surface" data-surface="${id}" style="--hue:${hue}">
 <svg viewBox="0 0 300 300" fill="none" stroke="currentColor">
 <circle cx="150" cy="150" r="134" stroke-dasharray="3 6" opacity=".53"/>
 <g transform="rotate(-26 150 150)" stroke-width="1.1">
 <path d="M-10 150H320M150-12V312" opacity=".59" stroke-dasharray="5 5"/>
 <ellipse cx="150" cy="150" rx="151" ry="54" opacity=".6"/></g>
 <g class="surface-dots"><circle cx="16" cy="150" r="5" fill="currentColor"/><circle cx="284" cy="150" r="4" fill="var(--paper)"/></g>
 <path d="M34 54h16m-8-8v16M251 236h13m-6.5-6.5v13" stroke-width="2"/>
 </svg><img src="${surfaceCache5.get(key)}" alt=""></span>`
}
