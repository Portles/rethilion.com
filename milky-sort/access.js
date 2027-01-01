// Storage is bottom-up. Speech and the visible layer list always start at the top.
globalThis.MilkAccess=(()=>{
 const sealed=s=>s.length===4&&new Set(s).size===1;
 function runs(s,flavors,en=false){
  const groups=[];
  for(const code of [...s].reverse()){
   if(groups.at(-1)?.code===code)groups.at(-1).count++;
   else groups.push({code,count:1})
  }
  return groups.map(({code,count})=>flavors[code].label+' × '+count).join(', ')||(en?'Empty':'Boş')
 }
 function state(s,flavors,en=false){
  const top=s?(en?'Top first, ':'Üstten alta ')+runs(s,flavors,en):(en?'Empty':'Boş');
  return top+'. '+(4-s.length)+(en?' free.':' boş yer.')+(sealed(s)?(en?' Sealed.':' Kapalı.'):'')
 }
 function amount(source,dest){
  if(!source||sealed(source)||dest.length===4||dest&&dest.at(-1)!==source.at(-1))return 0;
  let n=1;while(n<source.length&&dest.length+n<4&&source.at(-1-n)===source.at(-1))n++;
  return n
 }
 return {sealed,runs,state,amount}
})();
