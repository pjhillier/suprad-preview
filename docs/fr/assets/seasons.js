const saisons={summer:'Été',autumn:'Automne',winter:'Hiver',spring:'Printemps'};
// The homepage and kit shop share these Ottawa-local start dates and banner files.
const bannerBase=new URL('../../assets/',document.currentScript.src).href;const leitrimSeasons=[
 ['03-01','spring','leitrim-spring.webp'],
 ['06-01','summer','leitrim-summer.webp'],
 ['09-01','autumn','leitrim-autumn.webp'],
 ['12-01','winter','leitrim-winter.webp']
]
function seasonAt(date){
 const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Toronto',month:'2-digit',day:'2-digit'}).formatToParts(date)
 const day=parts.find(p=>p.type==='month').value+'-'+parts.find(p=>p.type==='day').value
 return (leitrimSeasons.filter(([from])=>day>=from).at(-1)||leitrimSeasons.at(-1))[1]
}
function seasonMode(query,stored){
 const valid=v=>v==='auto'||leitrimSeasons.some(([,name])=>name===v)
 return valid(query)?query:valid(stored)?stored:'auto'
}
if(typeof document!=='undefined'){
 const root=document.documentElement,key='suprad-season'
 const requested=new URLSearchParams(location.search).get('season')
 let stored,select,active=''
 try{stored=sessionStorage.getItem(key)}catch{}
 let mode=seasonMode(requested,stored)
 function remember(){try{sessionStorage.setItem(key,mode)}catch{}}
 if(requested)remember()
 function refresh(){
  const now=seasonAt(new Date()),season=mode==='auto'?now:mode
  if(active!==season){
   const asset=bannerBase+leitrimSeasons.find(([,name])=>name===season)[2]
   root.style.setProperty('--leitrim','url("'+asset+'")')
   root.dataset.season=active=season
  }
  if(!select)return
  select.value=mode
  const label='Automatique · '+saisons[now]
  if(select.options[0].text!==label)select.options[0].text=label
  for(const link of document.querySelectorAll('a[href]')){
   const raw=link.getAttribute('href')
   if(!raw||raw.startsWith('#'))continue
   const url=new URL(link.href)
   if(url.origin!==location.origin||!url.pathname.endsWith('/index.html'))continue
   if(mode==='auto')url.searchParams.delete('season')
   else url.searchParams.set('season',mode)
   if(link.href!==url.href)link.href=url.href
  }
 }
 refresh()
 document.addEventListener('DOMContentLoaded',()=>{
  const label=document.createElement('label')
  label.className='season-picker'
  label.textContent='Saison'
  select=document.createElement('select')
  select.setAttribute('aria-label','Saison de la bannière')
  select.add(new Option('Automatique','auto'))
  for(const [,name] of leitrimSeasons)select.add(new Option(saisons[name],name))
  select.onchange=()=>{
   mode=seasonMode(select.value);remember();refresh()
   const url=new URL(location.href)
   if(mode==='auto')url.searchParams.delete('season')
   else url.searchParams.set('season',mode)
   try{history.replaceState(history.state,'',url)}catch{}
  }
  label.append(select)
  document.querySelector('.mast,.shophero').append(label)
  refresh()
 })
 window.addEventListener('pageshow',e=>{
  if(e.persisted){try{mode=seasonMode(sessionStorage.getItem(key))}catch{}}
  refresh()
 })
 window.addEventListener('focus',refresh)
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()})
 setInterval(refresh,60000)
}
