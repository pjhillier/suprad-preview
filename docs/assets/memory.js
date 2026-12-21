(()=>{
 const field=document.getElementById('allmemory'), results=document.getElementById('memorylist'), status=document.getElementById('totalmemory');
 const fr=document.documentElement.lang.startsWith('fr');
 const data=entries.filter(e=>/^remembrance\/[^/]+\/index.html#/.test(e[1])||(/^news\//.test(e[1])&&/(passing-of|in-loving-memory|obituary|celebration-of-life|death-of|in-memory-of)/i.test(e[1]))).map(e=>[e,norm(e[0]+' '+e[2])]);
 field.addEventListener('input',()=>{
  results.replaceChildren();status.textContent='';
  if(!field.value.trim())return;
  const terms=norm(field.value).split(' ');
  const matches=data.filter(([,s])=>terms.every(t=>s.includes(t)));
  status.textContent=matches.length+(fr?' résultat(s)':' match'+(matches.length===1?'':'es'));
  let count=0;
  function more(){
   for(const [[name,path,category]] of matches.slice(count,count+25)){
    const a=document.createElement('a');a.textContent=name+' · '+category;a.href=document.body.dataset.root+path;
    a.onclick=()=>{field.value='';status.textContent='';setTimeout(()=>results.replaceChildren(),0)};
    results.append(a)
   }
   count+=25;
   if(count<matches.length){
    const b=document.createElement('button');b.type='button';b.textContent=fr?'Afficher plus':'Show more';b.onclick=()=>{b.remove();more()};results.append(b)
   }
  }
  more()
 })
})();
