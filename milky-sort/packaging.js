'use strict';
(() => {
 const policy=JSON.parse(document.getElementById('milk-policy').textContent);
 const key='milky-sort.packaging.v1';
 const valid=value=>typeof value==="string"&&Object.hasOwn(policy.modes,value)?value:policy.default;
 const resolve=(mode,region)=>valid(mode)==='auto'
   ? (policy.pouchRegions.includes(typeof region==='string'?region.toUpperCase():'')?'pouch':policy.fallback)
   : mode;
 function browserRegion(){
  // Do not infer a country from the language or request the user's position.
  try{
   const locale=new Intl.Locale(navigator.language);
   // A Unicode region override takes precedence over the base locale (BCP 47).
   const extensions=locale.toString().split('-x-')[0].split('-u-')[1]?.split(/-[a-z0-9]-/i)[0];
   const override=extensions?.match(/(?:^|-)rg-([a-z]{2}|[0-9]{3})zzzz(?:-|$)/i);
   return override?.[1].toUpperCase()||locale.region||'';
  }catch{return ''}
 }
 let mode=policy.default, temporary=false, preview='', pending='', displayed='';
 function load(){
  try{mode=valid(localStorage.getItem(key));temporary=false}
  catch{temporary=true}
 }
 load();
 function state(){
  const region=preview||browserRegion();
  return {mode,region,style:resolve(mode,region)};
 }
 function refresh(){
  const {style,region}=state();
  displayed=region;
  for(const image of document.querySelectorAll('[data-bottle-src]')){
   image.setAttribute('src',style==='pouch'?image.dataset.pouchSrc:image.dataset.bottleSrc);
  }
  window.dispatchEvent(new Event('milkstylechange'));
 }
 function choose(value){
  const next=valid(value);
  pending='';
  if(temporary)mode=next;
  else {
   try{localStorage.setItem(key,next);mode=next}
   catch{pending=next}
  }
  refresh();
 }
 function sync(){
  const oldMode=mode, oldTemporary=temporary;
  if(!temporary)load();
  if(oldMode!==mode)pending='';
  if(oldMode!==mode || oldTemporary!==temporary || displayed!==state().region)refresh();
 }
 function controls(showRegion=false){
  const {mode,region,style}=state();
  const modes=Object.entries(policy.modes).map(([v,n])=>
   '<button type="button" data-milk="'+v+'" aria-pressed="'+(mode===v)+'">'+n.tr+'</button>').join('');
  const result=(mode==='auto'?(preview?'Örnek bölge':'Tarayıcı bölgesi')+' '+(region||'belirsiz'):'Elle seçildi')+' · '+policy.modes[style].tr;
  let select='';
  if(showRegion){
   let names;
   try{names=new Intl.DisplayNames(['tr'],{type:'region'})}catch{}
   const codes=['TR','US','GB',...policy.pouchRegions];
   const options=codes.map(c=>'<option value="'+c+'" '+(c===preview?'selected':'')+'>'+(c==='US'?'ABD':names?.of(c)||c)+' ('+c+')</option>').join('');
   select='<label class="try-region">Bölgeyi dene<select id="region-preview"><option value="">Tarayıcı</option>'+options+'</select></label><small>Örnek bölge yalnızca bu sayfada geçerli. Otomatik modda görünümü değiştirir.</small>';
  }
  return '<div class="milk-controls" role="group" aria-label="Süt ambalajı"><div class="milk-modes">'+modes+'</div><output>'+result+'</output>'+
   (pending?'<div class="milk-error" role="alert"><small>'+policy.modes[pending].tr+' kaydedilemedi. Önceki seçim korundu.</small><button id="milk-retry">Yeniden dene</button></div>':'')+
   (temporary?'<small>Tarayıcı kayda izin vermiyor. Seçimin yalnızca bu sayfada geçerli.</small>':'')+select+'</div>';
 }
 document.addEventListener('click',e=>{
  const button=e.target.closest('button[data-milk]');
  if(button)choose(button.dataset.milk);
  else if(e.target.id==='milk-retry'&&pending)choose(pending);
 });
 document.addEventListener('change',e=>{
  if(e.target.id==='region-preview'){preview=e.target.value;refresh()}
 });
 window.addEventListener('storage',e=>{if(e.key===key||e.key===null)sync()});
 window.addEventListener('pageshow',sync);
 window.addEventListener('focus',sync);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
 window.addEventListener('languagechange',sync);
 globalThis.MilkPackaging={state,controls,resolve};
 refresh();
})();
