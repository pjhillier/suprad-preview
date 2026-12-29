'use strict'
const $=s=>document.querySelector(s), dialog=$('dialog'),body=$('#body'),cart=new Map()
const money=c=>(c/100).toFixed(2).replace('.',',')+' $',lookup=sku=>products.find(p=>p.sku===sku)
let products=[],orderId,category='Tout',owner=false
const categories=['Tout','Vêtements','Casquettes','Pièces','Autocollants et écussons','Cadeaux']
const modes=['Essai','Fournisseur','Sur demande','À venir','Masqué']
function add(parent,tag,text='',cls=''){
 const e=document.createElement(tag)
 if(cls)e.className=cls
 e.textContent=text;parent.append(e);return e
}
function action(parent,title,fn,cls=''){
 const b=add(parent,'button',title,cls);b.type='button';b.onclick=fn;return b
}
function start(title,detail=false){
 body.replaceChildren();dialog.classList.toggle('detail',detail)
 $('#heading').textContent=title
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0;$('#close').focus({preventScroll:true})
}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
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

const choicesFor=p=>typeof colourChoices==='undefined'?[]:(colourChoices[p.sku]||[])
const swatchName=k=>proposedColours[k][2]
// Each print occupies a different region on the original 621 px mockup.
const fabrics = {
 0:[25,116,130,501,460],1:[38,337,145,472,325],
 3:[36,163,90,384,358],4:[34,330,136,463,286],
 5:[40,325,135,465,309],6:[25,123,128,467,333],
 7:[24,327,155,469,306],11:[115,142,83,393,363]
}
const clamp=v=>Math.min(1,Math.max(0,v))
const originals=new Map()
function surface(i){
 if(originals.has(i))return originals.get(i)
 const source=(async()=>{
  const image=new Image()
  image.src=(document.body.dataset.media||(document.documentElement.lang.startsWith('fr')?'../../assets/':'../assets/'))+'sheet'+Math.floor(i/4)+'.webp'
  await image.decode()
  const box=document.createElement('canvas');box.width=box.height=621
  const ctx=box.getContext('2d')
  ctx.drawImage(image,-633*(i%2),i%4>1?-633:0)
  const imageData=ctx.getImageData(0,0,621,621),data=imageData.data
  const [mid,l,t,r,b]=fabrics[i]
  const tones=new Float32Array(621*621),alpha=new Float32Array(621*621)
  for(let j=0;j<tones.length;j++){
   const x=j%621,y=Math.floor(j/621)
   const R=data[4*j],G=data[4*j+1],B=data[4*j+2]
   const light=.25*R+.6*G+.15*B
   const print=x>l&&x<r&&y>t&&y<b
   let a=clamp((155-light)/52)
   if(i===11){
    a=clamp((R-B-15)/21)*clamp((211-light)/32)
    if(print)a*=clamp((41-(R-G))/12)*clamp((46-(G-B))/13)*clamp((light-42)/30)
   }else if(i===5){
    a*=clamp((10-Math.abs(R-B))/6)
    if(print)a*=clamp((9-Math.abs(R-B))/6)*clamp((90-light)/31)
   }else if(i===7){
    a*=clamp((R-G-3)/14)
    if(print&&Math.hypot(x-397,y-227)<61)a=0
   }else if(i===1||i===4){
    a*=clamp((G-R-1)/9)
    if(print)a*=clamp((G-B-1)/5)*clamp((84-light)/25)
   }else{
    a*=clamp((B-R-1)/9)
    if(print)a*=clamp((78-light)/22)
    if(i===0&&print)a*=clamp((38-(B-R))/12)*clamp((19-(G-R))/7)
   }
   // Keep the dark green centre of each embroidered crest.
   if(i===1&&Math.hypot(x-395,y-206)<25)a=0
   if(i===4&&Math.hypot(x-399,y-220)<23)a=0
   if(i===5&&Math.hypot(x-395,y-222)<22)a=0
   if(i===6&&Math.hypot(x-313,y-218)<26)a=0
   if(i===0&&Math.hypot(x-311,y-308)<58)a=0
   alpha[j]=a
   tones[j]=Math.max(-1.2,Math.min(1.8,(light-mid)/(mid+6)))
  }
  return {imageData,tones,alpha}
 })()
 originals.set(i,source)
 return source
}
async function previewFabric(sprite,p,key){
 if(!sprite||!key)return
 const i=p.image,hex=proposedColours[key][0]
 const rgb=[1,3,5].map(start=>parseInt(hex.slice(start,start+2),16))
 try{
  const {imageData,tones,alpha}=await surface(i)
  if(!sprite.isConnected)return
  const canvas=document.createElement('canvas');canvas.width=canvas.height=621
  const ctx=canvas.getContext('2d'),out=ctx.createImageData(621,621)
  out.data.set(imageData.data)
  for(let j=0;j<tones.length;j++){
   if(!alpha[j])continue
   for(let c=0;c<3;c++){
    const base=rgb[c],lum=tones[j]
    const value=base+lum*(lum<0?base*.86:Math.min(65,base*.38+14))
    out.data[j*4+c]+=alpha[j]*(value-out.data[j*4+c])
   }
  }
  ctx.putImageData(out,0,0)
  canvas.setAttribute('aria-hidden','true')
  sprite.replaceChildren(canvas)
  sprite.setAttribute('aria-label',p.title+' · '+swatchName(key))
 }catch{
  const note=sprite.closest('.two')?.querySelector('.fabrichelp')
  if(note)note.textContent=document.documentElement.lang.startsWith('fr')?'Aperçu indisponible. La sélection est conservée.':'Preview unavailable. Your selection is retained.'
 }
}

function photo(parent,p,art=false,key=""){
 const box=add(parent,'span','','photo'+(art?' artwork':''))

 if(art||p.image>=12){
 const img=add(box,'img')
 img.src='../../assets/'+(art?'art'+p.art+'.webp':p.image===12?'art2.webp':'coin.jpg')
 img.className=art?'original':p.image===12?'coin':''
 img.alt=art?'Illustration originale de SUPRAD':p.title
 }else{
 const sprite=add(box,'span','','sheet s'+Math.floor(p.image/4)+' q'+p.image%4)
 if(key)previewFabric(sprite,p,key)
 sprite.setAttribute('role','img');sprite.setAttribute('aria-label',p.title+', modèle en '+p.colour)
 }
 return box
}
function catalogue(){
 const items=$('#items');items.replaceChildren()
 ;[...$('#tabs').children].forEach(b=>b.setAttribute('aria-pressed',b.textContent===category))
 const list=products.filter(p=>p.status!=='Masqué'&&(category==='Tout'||category===p.category))
 const sort=$('#sort').selectedIndex
 if(sort)list.sort((a,b)=>sort===1?a.cents-b.cents:sort===2?b.cents-a.cents:a.title.localeCompare(b.title))
 for(const p of list){
 const b=action(items,'',()=>choose(p),'product')
 photo(b,p)
 add(b,'strong',p.title)
 add(b,'span',(choicesFor(p).length?choicesFor(p).length+' couleurs proposées':p.colour)+(p.sizes.length?' · '+p.sizes[0]+'–'+p.sizes.at(-1):''),'meta')
 const price=add(b,'span',money(p.cents),'price')
 add(price,'span',p.sku==='COIN'?'Sur demande':p.link?'Fournisseur':p.status==='Essai'?'Voir les détails':p.status==='Fournisseur'?'Chez le fournisseur':p.status,'flag')
 }
 $('#amount').textContent=list.length+' '+(list.length===1?'article':'articles')
 if(!list.length)add(items,'p','Aucun article dans cette catégorie pour le moment.')
}
function countbox(parent,initial,onChange){
 const box=add(parent,'div','','countbox')
 add(box,'span','Quantité')
 let n=initial
 function update(amount){n+=amount;num.textContent=n;minus.disabled=n<=1;plus.disabled=n>=10;onChange(n)}
 const minus=action(box,'−',()=>update(-1))
 minus.setAttribute('aria-label','Réduire la quantité')
 const num=add(box,'strong',n);num.setAttribute('aria-live','polite')
 const plus=action(box,'+',()=>update(1))
 plus.setAttribute('aria-label','Augmenter la quantité')
 minus.disabled=n===1;plus.disabled=n>=10
}
function choose(p){
 start(p.title,true)
 const grid=add(body,'div','','two'),left=add(grid,'div'),right=add(grid,'div')
 let colour=''
 const display=add(left,'div')
 photo(display,p)
 if(p.art&&p.image!==12){
 const controls=add(left,'div','','controls')
 for(const name of ['Article','Illustration originale']){
 const b=action(controls,name,()=>{
 display.replaceChildren();photo(display,p,name!=='Article',colour)
 for(const c of controls.children)c.setAttribute('aria-pressed',c===b)
 })
 b.setAttribute('aria-pressed',name==='Article')
 }
 }
 add(left,'small',p.image===13?'Photo de l’Association.':'Modèle proposé. Les couleurs et les motifs peuvent varier.')
 add(right,'div',money(p.cents)+' CAD','cost')
 add(right,'p',p.description)
 if(p.sku==='COIN'){
   const a=add(right,'a','Se renseigner sur la pièce commémorative','btn')
   a.href='../association/contact/index.html#kit'
   add(right,'small','L’Association s’occupe de cette pièce. Le formulaire d’essai n’envoie aucun message.')
 }
 
 const options=choicesFor(p)
 if(options.length){
 const group=add(left,'fieldset','','uniforms')
 add(group,'legend','Choisissez une couleur')
 for(const k of options){
 const label=add(group,'label')
 const input=add(label,'input')
 input.type='radio';input.name='garment';input.value=k
 const dot=add(label,'span','','fabric')
 dot.style.backgroundColor=proposedColours[k][0];dot.setAttribute('aria-hidden','true')
 add(label,'span',swatchName(k))
 input.onchange=()=>{
      colour=k;msg.textContent=''
      display.replaceChildren();photo(display,p,false,k)
      const controls=left.querySelector('.controls')
      if(controls)for(const c of controls.children)c.setAttribute('aria-pressed',c===controls.firstElementChild)
      const status=left.querySelector('.fabrichelp')
      status.textContent=(document.documentElement.lang.startsWith('fr')?'Aperçu · ':'Preview · ')+swatchName(k)+(document.documentElement.lang.startsWith('fr')?' — teinte approximative.':' — approximate shade.')
    }
 }
 add(left,'small','Sélectionnez une teinte pour voir un aperçu. Couleurs et tailles à confirmer.','fabrichelp').setAttribute('role','status')
 }else add(right,'strong',p.colour)
 if(p.format)add(right,'p',p.format)
 const available=p.sku!=='COIN'&&['Essai','Sur demande'].includes(p.status)
 let size='',qty=1
 if(p.sizes.length){
 add(right,'div','Taille')
 const sizes=add(right,'div','','choice')
 for(const s of p.sizes){
 const b=action(sizes,s,()=>{size=s;for(const c of sizes.children)c.setAttribute('aria-pressed',c===b);msg.textContent=''})
 b.setAttribute('aria-pressed','false')
 }
 }
 if(available)countbox(right,1,n=>qty=n)
 const msg=add(right,'div','','error');msg.setAttribute('role','alert')
 if(available){
 action(right,'Ajouter au panier d’essai',()=>{
 if(options.length&&!colour){msg.textContent='Veuillez choisir une couleur.';left.querySelector('input[name=garment]').focus();return}
 if(p.sizes.length&&!size){msg.textContent='Choisissez d’abord une taille.';return}
 const key=p.sku+'|'+size+'|'+colour,n=(cart.get(key)?.qty||0)+qty
 if(n>10){msg.textContent='Limite de 10 par modèle et par taille pour cet essai.';return}
 cart.set(key,{sku:p.sku,size,colour,qty:n});changed();basket()
 },'btn')
 add(right,'small',p.status==='Sur demande'?'Sur demande seulement. Cet essai ne réserve aucun article.':'Panier de démonstration. Aucun paiement ni envoi de commande.')
 }else if(p.status==='À venir')add(right,'p','À venir · Les commandes ne sont pas encore ouvertes.','note')
 if(p.link&&options.length)add(right,'small','Votre sélection reste ici. Choisissez de nouveau vos options sur le site du fournisseur.','fabrichelp')
 if(p.link&&p.status!=='À venir'){
 const a=add(right,'a','Voir la fiche du fournisseur ↗','btn')
 a.href=p.link;a.target='_blank';a.rel='noopener noreferrer';right.querySelector('.cost').after(a)
 add(right,'small','La fiche du fournisseur s’ouvre dans un nouvel onglet. Vérifiez le modèle, le prix et les options sur ce site.'+(!options.length&&p.sizes.length?' Choisissez de nouveau votre taille sur son site.':''))
 }
 action(right,'Retour au catalogue',()=>dialog.close(),'secondary')
}
function changed(){
 orderId=null
 $('#count').textContent=[...cart.values()].reduce((n,v)=>n+v.qty,0)
}
function basket(review=false){
 start(review?'Vérifier la commande fictive':'Votre panier')
 add(body,'p','Démonstration · Aucun paiement, renseignement personnel ou message au fournisseur.','note')
 const total=()=>[...cart.values()].reduce((sum,it)=>sum+it.qty*lookup(it.sku).cents,0)
 for(const [key,item] of cart){
 const p=lookup(item.sku),r=add(body,'div','','shoprow')
 photo(r,p,false,item.colour)
 const t=add(r,'strong',[p.title,item.size,item.colour?swatchName(item.colour):''].filter(Boolean).join(' · '))
 if(review)add(t,'small','Quantité '+item.qty)
 const price=add(r,'span',money(item.qty*p.cents))
 if(!review){
 countbox(t,item.qty,n=>{item.qty=n;changed();price.textContent=money(n*p.cents);subtotal.textContent='Sous-total '+money(total())+' CAD'})
 action(r,'Retirer',()=>{cart.delete(key);changed();basket()})
 }
 }
 const subtotal=add(body,'h3',cart.size?'Sous-total '+money(total())+' CAD':'Votre panier est vide.')
 if(cart.size){
 add(body,'p','Taxes et livraison en sus. Les stocks et les prix définitifs restent à confirmer.')
 if(review){
 add(body,'p','Fin de la démonstration. Aucune commande n’a été passée ni enregistrée.')
 action(body,'Terminer la démonstration',()=>{cart.clear();changed();dialog.close()},'btn')
 }else action(body,'Vérifier la commande',()=>basket(true),'btn')
 }
 action(body,review?'Modifier le panier':'Poursuivre les achats',review?()=>basket():()=>dialog.close(),'secondary')
}

products=kitProducts
for(const name of categories)action($('#tabs'),name,()=>{category=name;catalogue()})
$('#sort').onchange=catalogue
$('#basket').onclick=()=>basket()
catalogue()
