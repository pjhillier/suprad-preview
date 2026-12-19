'use strict'
const $=s=>document.querySelector(s), dialog=$('dialog'),body=$('#body'),cart=new Map()
const money=c=>'$'+(c/100).toFixed(2),lookup=sku=>products.find(p=>p.sku===sku)
let products=[],orderId,category='All',owner=false
const categories=['All','Apparel','Headwear','Coins','Stickers & patches','Gifts']
const modes=['Sample','Supplier','By request','Coming soon','Hidden']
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
 $('#font').textContent=large?'Standard text':'Larger text'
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
 img.src='../assets/'+(art?'art'+p.art+'.webp':p.image===12?'art2.webp':'coin.jpg')
 img.className=art?'original':p.image===12?'coin':''
 img.alt=art?'Original SUPRAD artwork':p.title
 }else{
 const sprite=add(box,'span','','sheet s'+Math.floor(p.image/4)+' q'+p.image%4)
 sprite.setAttribute('role','img');sprite.setAttribute('aria-label',p.title+' mockup in '+p.colour)
 }
 return box
}
function catalogue(){
 const items=$('#items');items.replaceChildren()
 ;[...$('#tabs').children].forEach(b=>b.setAttribute('aria-pressed',b.textContent===category))
 const list=products.filter(p=>p.status!=='Hidden'&&(category==='All'||category===p.category))
 const sort=$('#sort').selectedIndex
 if(sort)list.sort((a,b)=>sort===1?a.cents-b.cents:sort===2?b.cents-a.cents:a.title.localeCompare(b.title))
 for(const p of list){
 const b=action(items,'',()=>choose(p),'product')
 photo(b,p)
 add(b,'strong',p.title)
 add(b,'span',p.colour+(p.sizes.length?' · '+p.sizes[0]+'–'+p.sizes.at(-1):''),'meta')
 const price=add(b,'span',money(p.cents),'price')
 add(price,'span',p.status==='Sample'?'View details':p.status==='Supplier'?'Supplier item':p.status,'flag')
 }
 $('#amount').textContent=list.length+' '+(list.length===1?'item':'items')
 if(!list.length)add(items,'p','No items in this category at present.')
}
function countbox(parent,initial,onChange){
 const box=add(parent,'div','','countbox')
 add(box,'span','Quantity')
 let n=initial
 function update(amount){n+=amount;num.textContent=n;minus.disabled=n<=1;plus.disabled=n>=10;onChange(n)}
 const minus=action(box,'−',()=>update(-1))
 minus.setAttribute('aria-label','Decrease quantity')
 const num=add(box,'strong',n);num.setAttribute('aria-live','polite')
 const plus=action(box,'+',()=>update(1))
 plus.setAttribute('aria-label','Increase quantity')
 minus.disabled=n===1;plus.disabled=n>=10
}
function choose(p){
 start(p.title,true)
 const grid=add(body,'div','','two'),left=add(grid,'div'),right=add(grid,'div')
 const display=add(left,'div')
 photo(display,p)
 if(p.art&&p.image!==12){
 const controls=add(left,'div','','controls')
 for(const name of ['Product','Original artwork']){
 const b=action(controls,name,()=>{
 display.replaceChildren();photo(display,p,name!=='Product')
 for(const c of controls.children)c.setAttribute('aria-pressed',c===b)
 })
 b.setAttribute('aria-pressed',name==='Product')
 }
 }
 add(left,'small',p.image===13?'Association photograph.':'Concept artwork. Actual colours and decoration may differ.')
 add(right,'div',money(p.cents)+' CAD','cost')
 add(right,'p',p.description)
 add(right,'strong',p.colour)
 if(p.format)add(right,'p',p.format)
 const available=['Sample','By request'].includes(p.status)
 let size='',qty=1
 if(p.sizes.length){
 add(right,'div','Size')
 const sizes=add(right,'div','','choice')
 for(const s of p.sizes){
 const b=action(sizes,s,()=>{size=s;for(const c of sizes.children)c.setAttribute('aria-pressed',c===b);msg.textContent=''})
 b.setAttribute('aria-pressed','false')
 }
 }
 if(available)countbox(right,1,n=>qty=n)
 const msg=add(right,'div','','error');msg.setAttribute('role','alert')
 if(available){
 action(right,'Add to basket',()=>{
 if(p.sizes.length&&!size){msg.textContent='Choose a size first.';return}
 const key=p.sku+'|'+size,n=(cart.get(key)?.qty||0)+qty
 if(n>10){msg.textContent='Up to 10 of each selection per sample order.';return}
 cart.set(key,{sku:p.sku,size,qty:n});changed();basket()
 },'btn')
 add(right,'small',p.status==='By request'?'Availability by request only. Sample orders do not reserve stock.':'Trial basket only. No payment or order will be sent.')
 }else if(p.status==='Coming soon')add(right,'p','Coming soon · Orders are not yet open.','note')
 if(p.link&&p.status!=='Coming soon'){
 const a=add(right,'a','View at '+new URL(p.link).hostname.replace(/^www\./,''),available?'secondary':'btn')
 a.href=p.link;a.target='_blank';a.rel='noopener noreferrer'
 add(right,'small','Opens the supplier’s listing in a new tab. Confirm the design, price and options there.'+(p.sizes.length?' Select your size again on their site.':''))
 }
 action(right,'Return to catalogue',()=>dialog.close(),'secondary')
}
function changed(){
 orderId=null
 $('#count').textContent=[...cart.values()].reduce((n,v)=>n+v.qty,0)
}
function basket(review=false){
 start(review?'Review sample order':'Your basket')
 add(body,'p','Private trial · No payment, personal details or supplier messages.','note')
 const total=()=>[...cart.values()].reduce((sum,it)=>sum+it.qty*lookup(it.sku).cents,0)
 for(const [key,item] of cart){
 const p=lookup(item.sku),r=add(body,'div','','shoprow')
 photo(r,p)
 const t=add(r,'strong',p.title+' '+item.size)
 if(review)add(t,'small','Quantity '+item.qty)
 const price=add(r,'span',money(item.qty*p.cents))
 if(!review){
 countbox(t,item.qty,n=>{item.qty=n;changed();price.textContent=money(n*p.cents);subtotal.textContent='Subtotal '+money(total())+' CAD'})
 action(r,'Remove',()=>{cart.delete(key);changed();basket()})
 }
 }
 const subtotal=add(body,'h3',cart.size?'Subtotal '+money(total())+' CAD':'Your basket is empty.')
 if(cart.size){
 add(body,'p','Taxes and delivery are excluded. Stock and final prices need confirmation.')
 if(review){
 add(body,'p','End of demonstration. No order has been placed or saved.')
 action(body,'Finish demonstration',()=>{cart.clear();changed();dialog.close()},'btn')
 }else action(body,'Review order',()=>basket(true),'btn')
 }
 action(body,review?'Edit basket':'Continue shopping',review?()=>basket():()=>dialog.close(),'secondary')
}

products=kitProducts
for(const name of categories)action($('#tabs'),name,()=>{category=name;catalogue()})
$('#sort').onchange=catalogue
$('#basket').onclick=()=>basket()
catalogue()
