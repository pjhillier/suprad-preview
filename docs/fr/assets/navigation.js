;(()=>{
 const bar=document.querySelector('.previewbar'), language=bar?.querySelector('.langlink'), row=document.querySelector('.utility .wrap')
 if(!language||!row)return
 row.append(language)
 bar.remove()
 const footer=document.querySelector('footer .wrap, footer')
 if(footer&&!footer.querySelector('.review-note')){
 const note=document.createElement('small')
 note.className='review-note'
 note.textContent='Aperçu du site · Pour consultation seulement'
 footer.append(note)
 }
})()
const $=s=>document.querySelector(s), icons={
people:'M14 21v-3a6 5 0 0 0-12 0v3M12 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M16 4a4 4 0 0 1 0 7M17 14q5 1 5 6',
shop:'M4 8h16l1 13H3zM8 10V6a4 4 0 1 1 8 0v4',
search:'M17 17l5 5 M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0',
menu:'M2 5h20M2 12h20M2 19h20',
calendar:'M3 5h18v16H3z M7 2v6M17 2v6M3 10h18M7 14h1m4 0h1m4 0h.2M7 17h1m4 0h1',
paper:'M5 19V3h17v16q0 2-2 2H4q-2 0-2-2V7h3 M8 7h11M8 11h4v5H8zM15 11h4m-4 4h4M8 18h11',
photo:'M5 3h17v15H5zM2 7v14h16M5 16l5-5 3 3 4-5 5 6M12 7.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
book:'M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15'}
function svg(k){return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>'}
document.querySelectorAll('[data-icon]').forEach(e=>e.insertAdjacentHTML('afterbegin',svg(e.dataset.icon)))
const dialog=$('dialog'),body=$('#body'),nav=$('nav'),toggle=$('#toggle')
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim()
const query=$('#query'),results=$('#results')
function search(){
 const phrase=norm(query.value),words=phrase.split(' ')
 results.replaceChildren()
 const found=entries.filter(e=>words.every(w=>norm(e[0]+' '+e[2]+' '+e[3]).includes(w)))
 found.sort((a,b)=>Number(norm(b[0]).includes(phrase))-Number(norm(a[0]).includes(phrase)))
 $('#status').textContent=phrase?(found.length+' résultat(s)'):'Recherchez dans le site, le tableau commémoratif et les titres des documents.'
 if(!phrase)return
 let i=0
 function more(){
 for(const [title,path,section] of found.slice(i,i+40)){
 const a=document.createElement('a'),label=document.createElement('small')
 a.href=document.body.dataset.root+path;a.textContent=title;label.textContent=section;a.append(label)
 a.onclick=()=>dialog.close();results.append(a)
 }
 i+=40
 if(i<found.length){
 const b=document.createElement('button');b.textContent='Afficher plus';b.className='more';b.onclick=()=>{b.remove();more()};results.append(b)
 }
 }
 more()
}
query.oninput=search
$('[data-open=search]').onclick=()=>{dialog.showModal();query.focus();search()}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
function closeMenus(){
 for(const d of document.querySelectorAll('.drop')){d.hidden=true;d.previousElementSibling.setAttribute('aria-expanded',false)}
}
function setMenu(open){nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',open)}
document.addEventListener('click',e=>{
 const b=e.target.closest('button'),d=b?.nextElementSibling,was=d?.hidden
 closeMenus()
 if(b===toggle)return setMenu(!nav.classList.contains('open'))
 if(d?.classList.contains('drop')){d.hidden=!was;b.setAttribute('aria-expanded',was);return}
 setMenu(false)
})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenus();setMenu(false)}})
;(()=>{
 const trigger=document.querySelector('#size,#font')
 if(!trigger)return
 const root=document.documentElement,fr=root.lang.startsWith('fr'),t=(en,frText)=>fr?frText:en
 let scale=0,contrast=false
 try{
  scale=Number(localStorage.getItem('suprad-scale')??(localStorage.getItem('suprad-large')==='yes'?1:0))
  contrast=localStorage.getItem('suprad-contrast')==='yes'
 }catch{}
 if(![0,1,2].includes(scale))scale=0
 const name=t('Reading options','Options de lecture')
 trigger.textContent='Aa · '+name
 trigger.removeAttribute('aria-pressed')
 trigger.setAttribute('aria-expanded','false')
 trigger.setAttribute('aria-controls','read-panel')
 const panel=document.createElement('section')
 panel.id='read-panel';panel.hidden=true;panel.setAttribute('aria-label',name)
 panel.innerHTML='<div class="wrap"><fieldset><legend>'+t('Text size','Taille du texte')+'</legend></fieldset><button type="button" id="hi">'+t('High contrast','Contraste élevé')+'</button><button type="button" id="print-page">'+t('Print page','Imprimer la page')+'</button><button type="button" id="close-reading">'+t('Done','Terminé')+'</button></div>'
 trigger.closest('.utility,.shophead').after(panel)
 const buttons=[t('Standard','Normale'),t('Large','Grande'),t('Extra large','Très grande')].map((label,i)=>{
  const b=document.createElement('button');b.type='button';b.textContent=label
  b.onclick=()=>{scale=i;apply(true)};panel.querySelector('fieldset').append(b);return b
 })
 const hi=panel.querySelector('#hi')
 function apply(save){
  root.classList.toggle('large',!!scale);root.classList.toggle('xl',scale===2);root.classList.toggle('contrast',contrast)
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===scale))
  hi.setAttribute('aria-pressed',contrast)
  if(save)try{localStorage.setItem('suprad-scale',scale);localStorage.setItem('suprad-contrast',contrast?'yes':'no')}catch{}
 }
 function togglePanel(open){
  panel.hidden=!open;trigger.setAttribute('aria-expanded',open)
  if(open)buttons[scale].focus();else trigger.focus()
 }
 hi.onclick=()=>{contrast=!contrast;apply(true)}
 trigger.onclick=()=>togglePanel(panel.hidden)
 panel.querySelector('#close-reading').onclick=()=>togglePanel(false)
 panel.onkeydown=e=>{if(e.key==='Escape')togglePanel(false)}
 panel.querySelector('#print-page').onclick=()=>window.print()
 apply(false)
})()

const filter=$('#filter'),expand=$('#expand')
const panels=[...document.querySelectorAll('article details')]
if(expand)expand.onclick=()=>{const open=expand.textContent==='Tout déplier';for(const p of panels)p.open=open;expand.textContent=open?'Tout replier':'Tout déplier'}
if(filter){
 const documentPanels=panels.length&&panels.every(p=>p.querySelector('li a.document'))
 const roll=$('#roll')
 const rows=document.querySelectorAll(roll?'#roll li':$('.listing')?'.listing a':documentPanels?'article details li:not(:has(li))':panels.length?'article details':$('.notice')?'.notice':'.prose li:not(:has(li)),.prose tr,.prose>p,.prose>h2')
 filter.oninput=()=>{
 const phrase=norm(filter.value),words=phrase.split(' ');let n=0
 for(const r of rows){
 const hit=words.every(w=>norm((r.closest('details')?.querySelector('summary')?.textContent||'')+' '+r.textContent).includes(w))
 r.hidden=!hit
 if(r.tagName==='DETAILS')r.open=Boolean(phrase&&hit)
 if(hit)n++
 }
 if(documentPanels)for(const panel of panels){panel.hidden=!panel.querySelector('li:not([hidden])');panel.open=Boolean(phrase&&!panel.hidden)}
 $('#matches').textContent=phrase?n+(n===1?' résultat':' résultats'):''
 if(expand)expand.textContent=phrase?'Tout replier':'Tout déplier'
 }
}
function jump(){
 const t=document.getElementById(decodeURIComponent(location.hash.slice(1)))
 if(!t)return
 if(filter&&filter.value){filter.value='';filter.oninput()}
 if(t.closest('details'))t.closest('details').open=true
 t.scrollIntoView()
}
window.addEventListener('hashchange',jump)
if(location.hash)jump()


function syncLanguageLink(){
 const l=document.querySelector('.langlink')
 if(l)l.hash=location.hash
}
syncLanguageLink()
window.addEventListener('hashchange',syncLanguageLink)

// Keep the regular navigation and the compact menu linked to the same contact page.
{
 const link=document.createElement('a');
 link.className='reach';
 link.href=document.body.dataset.root+'association/contact/index.html';
 link.textContent='Nous joindre';
 if(location.pathname.replace(/index[.]html$/,'')===link.pathname.replace(/index[.]html$/,'')) link.setAttribute('aria-current','page');
 nav.append(link);
 const mobile=link.cloneNode(true);
 mobile.classList.add('compact-contact');
 toggle.after(mobile);
}
