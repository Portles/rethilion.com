'use strict';
(() => {
 const policy=JSON.parse(document.getElementById('milk-policy').textContent);
 const key='milky-sort.packaging.v2';
 const valid=value=>typeof value==='string'&&Object.hasOwn(policy.modes,value)?value:policy.default;
 function resolve(value,region,cleared=false){
  const selected=valid(value);
  if(cleared&&selected!=='auto')return selected;
  const code=typeof region==='string'?region.toUpperCase():'';
  if(policy.cartonRegions.includes(code))return 'carton';
  if(policy.pouchRegions.includes(code))return 'pouch';
  return policy.fallback;
 }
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
 let mode='auto', cleared=false, temporary=false, preview='', pending='', displayed='';
 function load(){
  let raw;
  try{raw=localStorage.getItem(key)}
  catch{temporary=true;return}
  let record;
  try{record=JSON.parse(raw)}catch{}
  cleared=record?.completedLevelID===policy.unlock.requiresCompletedLevelID;
  mode=cleared?valid(record.mode):'auto';
 }
 load();
 function state(){
  const region=preview||browserRegion();
  return {mode,region,cleared,style:resolve(mode,region,cleared)};
 }
 function refresh(){
  const {style,region}=state();
  displayed=region;
  for(const image of document.querySelectorAll('[data-bottle-src]')){
   image.setAttribute('src',image.dataset[style+'Src']);
  }
  window.dispatchEvent(new Event('milkstylechange'));
 }
 function write(next){
  if(!temporary)localStorage.setItem(key,JSON.stringify({completedLevelID:1,mode:next}));
 }
 function choose(value){
  if(!cleared)return;
  const next=valid(value);
  pending='';
  try{write(next);mode=next}
  catch{pending=next}
  refresh();
 }
 function sync(){
  const oldMode=mode, oldTemporary=temporary, hadClear=cleared;
  if(!temporary)load();
  if(oldMode!==mode||hadClear!==cleared)pending='';
  if(oldMode!==mode||hadClear!==cleared||oldTemporary!==temporary||displayed!==state().region)refresh();
 }
 const lock='<svg aria-hidden="true" width="13" height="15" viewBox="0 0 16 18"><path d="M4 8V6a4 4 0 1 1 8 0v2" stroke="currentColor" stroke-width="2" fill="none"/><rect x="1" y="7" width="14" height="10" rx="3" fill="currentColor"/></svg>';
 function controls(showRegion=false){
  const {mode,region,style}=state();
  const modes=Object.entries(policy.modes).map(([v,n])=>{
   const locked=!cleared&&v!=='auto'&&v!==style;
   return '<button type="button" data-milk="'+v+'" aria-pressed="'+(mode===v)+'" '+(!cleared&&v!=='auto'?'disabled ':'')+(locked?'aria-label="'+n.tr+' · Bölüm 1’de açılır"':'')+'>'+(locked?lock:'')+n.tr+'</button>';
  }).join('');
  const result=(mode==='auto'?(preview?'Örnek bölge':'Tarayıcı bölgesi')+' '+(region||'belirsiz'):'Elle seçildi')+' · '+policy.modes[style].tr;
  let select='';
  if(showRegion){
   let names;
   try{names=new Intl.DisplayNames(['tr'],{type:'region'})}catch{}
   const codes=[...policy.bottleRegions,...policy.pouchRegions,...policy.cartonRegions];
   const name=c=>c==='US'?'ABD':names?.of(c)||c;
   const options=codes.sort((a,b)=>name(a).localeCompare(name(b),'tr')).map(c=>'<option value="'+c+'" '+(c===preview?'selected':'')+'>'+name(c)+' ('+c+')</option>').join('');
   select='<label class="try-region">Bölgeyi dene<select id="region-preview"><option value="">Tarayıcı</option>'+options+'</select></label><small>Bu deneme yalnız otomatik görünümü değiştirir. Bölge kaydedilmez.</small>';
  }
  return '<div class="milk-controls" role="group" aria-label="Süt ambalajı"><div class="milk-modes">'+modes+'</div><output>'+result+'</output>'+
   (cleared?'':'<button class="start-order" id="start-order">Bölüm 1’i oyna · 2 ambalaj aç</button>')+
   (pending?'<div class="milk-error" role="alert"><small>'+policy.modes[pending].tr+' kaydedilemedi. Önceki seçim korundu.</small><button id="milk-retry">Yeniden dene</button></div>':'')+
   (temporary?'<small>Tarayıcı kayda izin vermiyor. İlerlemen ve seçimin yalnızca bu sayfada geçerli.</small>':'')+select+'</div>';
 }
 // A separate playable lesson uses level 1. Browsing walkthrough frames cannot complete it.
 function startOrder(){
  if(cleared||document.getElementById('milk-lesson'))return;
  const {level,flavors}=JSON.parse(document.getElementById('first-order').textContent);
  const dialog=document.createElement('dialog');
  dialog.id='milk-lesson';
  dialog.setAttribute('aria-labelledby','lesson-title');
  dialog.innerHTML='<div class="lesson-bar"><h2 id="lesson-title">Bölüm 1</h2><button type="button" id="lesson-close" aria-label="Kapat">×</button></div><div class="lesson-counter"></div><div class="lesson-rack"></div><p role="status"></p><div class="lesson-result"></div>';
  document.body.append(dialog);
  const rack=dialog.querySelector('.lesson-rack'),status=dialog.querySelector('p'),counter=dialog.querySelector('.lesson-counter');
  const board=level.board.slice();
  let step=0,from=0,done=false,summary='';
  let currentStyle=state().style;
  const sealed=s=>s.length===policy.capacity && new Set(s).size===1;
  function draw(message='',focus=0){
   const style=currentStyle=state().style;
   const noun=policy.strings[style].tr[0];
   const next=level.solution[step], hint=next?.[from?1:0];
   counter.textContent=done?'✓ Sipariş hazır':(step+1)+' / '+level.solution.length+' döküş';
   rack.innerHTML=board.map((s,i)=>{
    const n=i+1,description=MilkAccess.state(s,flavors);
    const label=noun+' '+n+', '+description+(hint===n?' Sıradaki.':'');
    return '<button type="button" data-pour="'+n+'" aria-label="'+label+'" aria-pressed="'+(n===from)+'" '+(done?'disabled':'')+'>'+
     MilkVessel.draw('lesson'+n,style,s,flavors,n===hint||n===from)+'<span>'+n+(sealed(s)?' ✓':'')+'</span></button>';
   }).join('');
   status.textContent=message||summary+(done?'Diğer iki ambalaj açıldı!':from?hint+' numaraya dök.':hint+' numaralı '+({bottle:'şişeyi',pouch:'poşeti',carton:'kutuyu'})[style]+' seç.');
   if(focus)rack.querySelector('[data-pour="'+focus+'"]')?.focus({preventScroll:true});
  }
  function win(){
   done=true;
   if(!cleared){
    try{write('auto')}catch{
     draw('İlk sipariş kaydedilemedi. Ambalajlar henüz açılmadı.');
     dialog.querySelector('.lesson-result').innerHTML='<button class="start-order" id="lesson-retry">Yeniden dene</button>';
     dialog.querySelector('#lesson-retry').focus();
     return;
    }
    mode='auto';cleared=true;pending='';
   }
   draw();
   refresh();
   const options=Object.keys(policy.strings).filter(k=>k!==currentStyle);
   dialog.querySelector('.lesson-result').innerHTML='<div>'+options.map(k=>'<span>'+policy.modes[k].tr+'</span>').join('')+'</div>'+(temporary?'<small>Yalnızca bu sayfada açık.</small>':'')+'<button class="start-order" id="lesson-finish">Ambalajını seç</button>';
   dialog.querySelector('#lesson-finish').focus();
  }
  rack.onclick=e=>{
   const n=Number(e.target.closest('[data-pour]')?.dataset.pour);
   if(!n||done)return;
   const [a,b]=level.solution[step];
   summary='';
   if(n===from){from=0;draw('',n);return}
   if(!from){
    if(n!==a){draw('Önce '+a+' numarayı seç.',n);return}
    from=n;draw('',n);return;
   }
   if(n!==b){draw('Hedef '+b+' numara. Tekrar dene.',n);return}
   const source=board[a-1],target=board[b-1],top=source.at(-1);
   let count=0;
   while(count<source.length&&target.length+count<policy.capacity&&source.at(-1-count)===top)count++;
   if(!count||(target&&target.at(-1)!==top))return;
   board[a-1]=source.slice(0,-count);board[b-1]+=top.repeat(count);
   summary=b+' numaraya '+count+' ölçü '+flavors[top].label+' aktarıldı. '+(sealed(board[b-1])?'Kap kapandı. ':'');
   from=0;step++;
   if(board.every(s=>!s||sealed(s)))win();
   else draw('',n);
  };
  const leave=()=>dialog.close();
  function updateLesson(){
   // Another tab can finish the tutorial while this one is playing.
   if(cleared&&!done){leave();return}
   if(!dialog.open||state().style===currentStyle)return;
   if(done&&cleared)return;
   draw(done?status.textContent:'',Number(document.activeElement?.dataset.pour)||0);
  }
  const onRoute=()=>{if(dialog.open)leave()};
  dialog.onclick=e=>{if(e.target.id==='lesson-retry')win();else if(['lesson-close','lesson-finish'].includes(e.target.id))leave()};
  dialog.onclose=()=>{
   window.removeEventListener('hashchange',onRoute);
   window.removeEventListener('milkstylechange',updateLesson);
   dialog.remove();
   document.querySelector(cleared?'[data-milk][aria-pressed=true]':'#start-order')?.focus();
  };
  window.addEventListener('hashchange',onRoute);
  window.addEventListener('milkstylechange',updateLesson);
  draw();dialog.showModal();rack.querySelector('button').focus();
 }
 document.addEventListener('click',e=>{
  const button=e.target.closest('button[data-milk]');
  if(button&&!button.disabled&&cleared)choose(button.dataset.milk);
  else if(e.target.id==='milk-retry'&&pending)choose(pending);
  else if(e.target.id==='start-order')startOrder();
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
