(() => {
 if(location.protocol==='file:')return

 const cleanPaths=new Map([
  ['/index.html','/'],
  ['/parkur','/parkur/'],
  ['/parkur/index.html','/parkur/'],
  ['/arena.html','/arena'],
  ['/chess.html','/chess'],
  ['/ciz-bul.html','/ciz-bul'],
  ['/milyoner.html','/milyoner'],
  ['/kariyer.html','/kariyer'],
  ['/son-harf','/son-harf/'],
  ['/son-harf/index.html','/son-harf/'],
  ['/renk-baskini','/renk-baskini/'],
  ['/renk-baskini/index.html','/renk-baskini/'],
  ['/futdraft/draft.html','/futdraft/draft']
 ])
 const current=cleanPaths.get(location.pathname)
 if(current)history.replaceState(history.state,'',current+location.search+location.hash)

 document.addEventListener('DOMContentLoaded',()=>{
  for(const link of document.links){
   const url=new URL(link.href)
   const path=cleanPaths.get(url.pathname)
   if(url.origin===location.origin&&path)link.href=path+url.search+url.hash
  }
 })
})()
