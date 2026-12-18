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
const textSize=large=>{
 document.documentElement.classList.toggle('large',large)
 $('#font').textContent=large?'Taille normale':'Agrandir le texte'
}
try{textSize(localStorage.getItem('suprad-large')==='yes')}catch{}
$('#font').onclick=()=>{
 const large=!document.documentElement.classList.contains('large')
 textSize(large);try{localStorage.setItem('suprad-large',large?'yes':'no')}catch{}
}
function photo(parent,p,art=false){
 const box=add(parent,'span','','photo'+(art?' artwork':''))

 if(art||p.image>=12){
 const img=add(box,'img')
 img.src='../../assets/'+(art?'art'+p.art+'.webp':p.image===12?'art2.webp':'coin.jpg')
 img.className=art?'original':p.image===12?'coin':''
 img.alt=art?'Illustration originale de SUPRAD':p.title
 }else{
 const sprite=add(box,'span','','sheet s'+Math.floor(p.image/4)+' q'+p.image%4)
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
 add(b,'span',p.colour+(p.sizes.length?' · '+p.sizes[0]+'–'+p.sizes.at(-1):''),'meta')
 const price=add(b,'span',money(p.cents),'price')
 add(price,'span',p.status==='Essai'?'Voir les détails':p.status==='Fournisseur'?'Chez le fournisseur':p.status,'flag')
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
 const display=add(left,'div')
 photo(display,p)
 if(p.art&&p.image!==12){
 const controls=add(left,'div','','controls')
 for(const name of ['Article','Illustration originale']){
 const b=action(controls,name,()=>{
 display.replaceChildren();photo(display,p,name!=='Article')
 for(const c of controls.children)c.setAttribute('aria-pressed',c===b)
 })
 b.setAttribute('aria-pressed',name==='Article')
 }
 }
 add(left,'small',p.image===13?'Photo de l’Association.':'Modèle proposé. Les couleurs et les motifs peuvent varier.')
 add(right,'div',money(p.cents)+' CAD','cost')
 add(right,'p',p.description)
 add(right,'strong',p.colour)
 if(p.format)add(right,'p',p.format)
 const available=['Essai','Sur demande'].includes(p.status)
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
 action(right,'Ajouter au panier',()=>{
 if(p.sizes.length&&!size){msg.textContent='Choisissez d’abord une taille.';return}
 const key=p.sku+'|'+size,n=(cart.get(key)?.qty||0)+qty
 if(n>10){msg.textContent='Limite de 10 par modèle et par taille pour cet essai.';return}
 cart.set(key,{sku:p.sku,size,qty:n});changed();basket()
 },'btn')
 add(right,'small',p.status==='Sur demande'?'Sur demande seulement. Cet essai ne réserve aucun article.':'Panier de démonstration. Aucun paiement ni envoi de commande.')
 }else if(p.status==='À venir')add(right,'p','À venir · Les commandes ne sont pas encore ouvertes.','note')
 if(p.link&&p.status!=='À venir'){
 const a=add(right,'a','Voir sur '+new URL(p.link).hostname.replace(/^www\./,''),available?'secondary':'btn')
 a.href=p.link;a.target='_blank';a.rel='noopener noreferrer'
 add(right,'small','La fiche du fournisseur s’ouvre dans un nouvel onglet. Vérifiez le modèle, le prix et les options sur ce site.'+(p.sizes.length?' Choisissez de nouveau votre taille sur son site.':''))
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
 photo(r,p)
 const t=add(r,'strong',p.title+' '+item.size)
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
