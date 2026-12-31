// Chrome can reopen a file:// document with an earlier localStorage snapshot.
// Keep a single, tab-scoped checkpoint until the next reload, never the connection settings.
(()=>{
 if(location.protocol!=='file:')return
 const slot='basis.reload:'+location.pathname
 const keys=['basis.session.v4','basis.angem.sem1.v1','basis.session.v4-stamps','basis.session.v4-sync-deletions']
 try{
  const last=sessionStorage.getItem(slot)
  sessionStorage.removeItem(slot)
  const navigation=performance.getEntriesByType?.('navigation')?.[0]?.type
  if(last&&(!navigation||navigation==='reload')){
   const entries=JSON.parse(last)
   for(const key of keys){
    const pair=entries[key],now=localStorage.getItem(key)
    if(!pair||typeof pair.after!=='string'||!pair.after||now===pair.after)continue
    if(now===null||now===pair.before)localStorage.setItem(key,pair.after)
   }
  }
  const before=Object.fromEntries(keys.map(key=>[key,localStorage.getItem(key)]))
  window.addEventListener('pagehide',()=>{
   try{
    const checkpoint={}
    for(const key of keys){
     const after=localStorage.getItem(key)
     if(after&&before[key]!==after)checkpoint[key]={before:before[key],after}
    }
    if(Object.keys(checkpoint).length)sessionStorage.setItem(slot,JSON.stringify(checkpoint))
   }catch{}
  })
 }catch{}
})()
