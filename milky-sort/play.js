'use strict';
(()=>{
 const $=id=>document.getElementById(id),params=new URLSearchParams(location.search);let en=params.get('lang')==='en';
 const t=(tr,english)=>en?english:tr;let lang=t('tr','en');
 const {flavors,levels,features}=JSON.parse($('ax-data').textContent);
 const original=Object.fromEntries(Object.entries(flavors).map(([k,v])=>[k,v.label]));
 const englishNames={C:'Strawberry',V:'Vanilla',N:'Mint',M:'Blueberry',U:'Grape',K:'Cocoa',P:'Orange'};
 function localize(){
  lang=t('tr','en');document.querySelector('.ax').lang=lang;
  document.title=t('Erişilebilir oyun','Accessible play')+' · Milky Sort';
  document.querySelectorAll('[data-en]').forEach(e=>{e.dataset.tr??=e.textContent;e.textContent=e.dataset[lang]});
  rack.setAttribute('aria-label',t('Süt kapları','Milk containers'));
  for(const k of Object.keys(flavors))flavors[k].label=t(original[k],englishNames[k]);
  $('language').textContent=t('English','Türkçe');$('language').lang=t('en','tr');
  $('read-access').href='accessibility.html#'+lang;
  for(const opt of $('text-size').options)opt.textContent=t('%'+opt.value,opt.value+'%');
 $('features').innerHTML=features.map(f=>'<details><summary>'+f.title[lang]+'</summary><p>'+f.test[lang]+'</p><span>'+f.acceptance+' · '+t('iPhone testi bekliyor','iPhone test pending')+'</span></details>').join('');
  names={bottle:t('Şişe','Bottle'),pouch:t('Poşet','Pouch'),carton:t('Kutu','Carton')};
  story=makeStory();updateVoice();
  $('transcript').innerHTML=story.map(([,line],i)=>'<li>'+line+' '+cue(i)+'</li>').join('')
 }
 const dark=matchMedia('(prefers-color-scheme: dark)'),motion=matchMedia('(prefers-reduced-motion: reduce)'),contrast=matchMedia('(prefers-contrast: more)');
 if(['dark','light'].includes(params.get('appearance')))$('theme').value=params.get('appearance');
 if(['150','200'].includes(params.get('text')))$('text-size').value=params.get('text');
 function apply(){
  const body=document.body,theme=$('theme').value,scale=Number($('text-size').value)/100;
  body.dataset.theme=theme==='system'?(dark.matches?'dark':'light'):theme;
  body.style.setProperty('--scale',scale);body.classList.toggle('enlarged',scale>1);
  for(const [id,query,name] of [['reduce',motion,'still'],['high',contrast,'high']]){
   const field=$(id);if(query.matches&&!field.disabled){field.dataset.previous=field.checked?'1':'0';field.checked=true}
   if(!query.matches&&field.disabled)field.checked=field.dataset.previous==='1';
   field.disabled=query.matches;body.classList.toggle(name,field.checked);
  }
  body.classList.toggle('mono',$('mono').checked);
 }
 for(const m of [dark,motion,contrast])m.addEventListener('change',apply);
 $('options').onchange=apply;apply();
 const synth=window.speechSynthesis;
 let voice=null,token=0,timer=0,playing=false,utterance=null,scene=0,audio,owner=null,storyCue="";
 const noVoice=()=>t('Bu tarayıcıda yerel Türkçe ses bulunamadı. Betimleme metni ekranda.','No local English voice was found in this browser. Descriptions remain visible.');
 function updateVoice(){
  voice=synth?.getVoices().find(v=>v.localService&&v.lang.toLowerCase().split(/[-_]/)[0]===lang);
  $('voice-note').textContent=voice?t('Yerel ses · ','Local voice · ')+voice.name:noVoice();
 }
 synth?.addEventListener?.('voiceschanged',updateVoice);updateVoice();
 function stop(){
  ++token;clearTimeout(timer);playing=false;owner=null;
  storyCue=gameCue='';$('story-cc').textContent='';$('game-cc').textContent='';
  if(utterance){utterance=null;synth?.cancel()}
  $('start-show').textContent=t('Sahneyi oynat','Play scene');
  $('lines').setAttribute('aria-live','polite');
 }
 function speak(line,after){
  if(!$('ad').checked||!voice||!window.SpeechSynthesisUtterance){after?.(false);return}
  const generation=token;
  const done=ok=>{
   if(token!==generation||!utterance)return;
   clearTimeout(timer);utterance=null;
   if(owner==='board'&&gameCue)timer=setTimeout(()=>{gameCue='';$('game-cc').textContent=''},850);
   if(!ok){$('lines').setAttribute('aria-live','polite');result.setAttribute('aria-live','polite')}
   if(!ok)$('voice-note').textContent=t('Ses okunamadı. Betimlemeyi metinden takip edebilirsin.','Speech failed. Follow the written description.');
   after?.(ok)
  };
  try{
   const u=utterance=new SpeechSynthesisUtterance(line);
   u.lang=voice.lang;u.voice=voice;u.onend=()=>done(true);u.onerror=()=>done(false);
   timer=setTimeout(()=>{if(generation===token){done(false);synth.cancel()}},20000);
   synth.speak(u)
  }catch{done(false)}
 }
 // A short non-musical liquid click. Captions use the same event even when effects are muted.
 function effect(){
  if(!$('effects').checked)return;
  try{
   audio??=new AudioContext();if(audio.state==='suspended')audio.resume().catch(()=>{});
   const o=audio.createOscillator(),g=audio.createGain(),now=audio.currentTime;
   o.frequency.value=495;o.frequency.exponentialRampToValueAtTime(205,now+.085);
   g.gain.setValueAtTime(.04,now);g.gain.exponentialRampToValueAtTime(.0001,now+.09);
   o.connect(g).connect(audio.destination);o.start();o.stop(now+.1)
  }catch{/* Effects are optional. The state and cue remain available. */}
 }
 const {amount,sealed,runs,state}=MilkAccess;
 const picker=$('stage-picker'),pack=$('pack'),rack=$('rack'),result=$('result');
 let names,story;
 const initial=MilkPackaging.state();
 let localWin=initial.cleared,level,board,left,src=-1,undo,used=false,won=false,transfers=[],orderResult=null,gameCue='';
 if(localWin)pack.value=initial.mode;
 function skin(){return localWin&&pack.value!=='auto'?pack.value:MilkPackaging.resolve('auto',initial.region,false)}
 const ident=i=>names[skin()]+' '+(i+1);
 function targets(i){return board.flatMap((s,j)=>i!==j&&amount(board[i],s)?[j]:[])}
 function drawBoard(){
  const style=skin();
  $('moves').textContent=left+t(' hamle',left===1?' move':' moves');
  $('round').textContent='Chapter '+level.area+' · '+t('Bölüm ','Level ')+level.id;
  $('order').textContent=level.order?(orderResult===null?t('Önce kapat · ','Seal first · ')+flavors[level.order].label:orderResult?t('✓ Özel sipariş tamam','✓ Special order met'):t('Özel sipariş kaçtı. Devam edebilirsin.','Special order missed. Keep playing.')):'';
  const allowed=src>=0?targets(src):[];
  board.forEach((s,i)=>{
   const b=rack.children[i],value=state(s,flavors,en),role=sealed(s)?t('✓ Kapalı','✓ Sealed'):src===i?t('Seçili','Selected'):allowed.includes(i)?t('Hedef','Target'):'';
   b.setAttribute('aria-label',ident(i));b.setAttribute('aria-pressed',src===i);
   b.setAttribute('aria-disabled',won||!left);
   b.setAttribute('aria-describedby','state-'+i);
   b.innerHTML='<span>'+ident(i)+'</span>'+MilkVessel.draw('ax'+i,style,s,flavors,i===src||allowed.includes(i))+
    '<small>'+runs(s,flavors,en)+'</small><span class="role">'+role+'</span><span hidden id="state-'+i+'">'+value+(allowed.includes(i)?t(' Uygun hedef.',' Available destination.'):'')+'</span>';
  });
  $('reverse').setAttribute('aria-disabled',!undo||used||won);
  $('advance').hidden=!won||level.id===levels.length;
  $('help-move').setAttribute('aria-disabled',won||!left);
  for(const option of pack.options)option.disabled=option.value!=='auto'&&!localWin;
  $('pack-note').textContent=names[style]+' · '+(localWin?t('Üç ambalaj da açık.','All three containers are available.'):t('Diğer seçenekler bu denemede Bölüm 1’i bitirince açılır.','Complete level 1 in this preview to try the other containers.'));
 }
 function report(text,cue='',read=false){
  stop();owner='board';drawBoard();gameCue=cue;result.setAttribute('aria-live',read&&voice&&$('ad').checked?'off':'polite');result.textContent=text;$('game-cc').textContent=$('cc').checked?cue:'';
  if(cue)effect();
  if(read)speak(text);
  if(cue&&!utterance)timer=setTimeout(()=>{gameCue='';$('game-cc').textContent=''},2800);
 }
 function start(id){
  level=levels[id-1]||levels[0];picker.value=level.id;
  board=level.board.slice();left=level.limit;src=-1;undo=null;orderResult=null;used=won=false;transfers=[];
  rack.replaceChildren(...board.map((_,i)=>{const b=document.createElement('button');b.onclick=()=>tap(i);return b}));
  report(t('Bir kaynak seç.','Choose a source.'))
 }
 function warn(i,msg){
  report(msg);
  const box=rack.children[i],note=document.createElement('strong');
  note.className='ax-warning';note.setAttribute('aria-hidden','true');note.textContent=msg;
  box.prepend(note);note.scrollIntoView({block:'nearest',behavior:'instant'})
 }
 function tap(i){
  if(won||left===0)return;
  const s=board[i];
  if(i===src){src=-1;report(t('Seçim kaldırıldı.','Selection cleared.'));return}
  if(src<0){
   if(!s||sealed(s)){warn(i,ident(i)+(s?t(' kapalı.',' is sealed.'):t(' boş.',' is empty.')));return}
   src=i;const destinations=targets(i).map(ident);
   report(ident(i)+t(' seçildi. ',' selected. ')+(destinations.length?t('Hedefler ','Targets ')+destinations.join(', '):t('Uygun hedef yok. Tekrar seçerek iptal et.','No target. Select again to cancel.')));return
  }
  const a=src,n=amount(board[a],s);
  if(!n){warn(i,ident(i)+(s.length===4?t(' dolu.',' is full.'):t(' farklı aromayla başlıyor.',' has a different top flavor.'))+t(' Seçim korunuyor.',' Selection kept.'));return}
  const code=board[a].at(-1);
  undo={board:board.slice(),left,orderResult};transfers.push([a+1,i+1]);left--;src=-1;
  board[a]=board[a].slice(0,-n);board[i]+=code.repeat(n);
  const closed=sealed(board[i]),firstSeal=closed&&orderResult===null&&level.order,unlock=!localWin&&level.id===1;
  if(firstSeal)orderResult=level.order===code;
  won=board.every(x=>!x||sealed(x));if(won&&level.id===1)localWin=true;
  const status=won?t(' Sipariş hazır!',' Order complete!'):!left?t(' Hamle bitti.',' No moves left.'):t(' Kalan hamle ',' Moves left ')+left+'.';
  const moved=t(ident(a)+' kaynağından '+ident(i)+' hedefine '+n+' ölçü '+flavors[code].label+' aktarıldı.',n+(n===1?' unit of ':' units of ')+flavors[code].label+' moved from '+ident(a)+' to '+ident(i)+'.')+(closed?t(' Kap kapandı.',' Sealed.'):'');
  const extra=won&&unlock?t(' Üç ambalaj da açıldı.',' All three containers unlocked.'):firstSeal?(orderResult?t(' Özel siparişin ilk hedefi tamam.',' Special order target met.'):t(' İlk hedef kaçtı. Oyuna devam edebilirsin.',' First target missed. You can keep playing.')):'';
  report(moved+status+extra,t('[Döküş sesi]','[Pour sound]'),true);
 }
 for(let l of levels)picker.add(new Option(String(l.id),l.id));
 picker.onchange=()=>start(+picker.value);
 $('reset-round').onclick=()=>start(level.id);
 $('advance').onclick=()=>{start(level.id+1);picker.focus()};
 pack.onchange=()=>{report(t('Ambalaj değişti. ','Container changed. ')+names[skin()]);renderStory()};
 $('reverse').onclick=()=>{
  if(!undo||used||won)return;
  ({board,left,orderResult}=undo);transfers.pop();used=true;src=-1;report(t('Son hamle geri alındı.','Last move undone.'))
 };
 $('help-move').onclick=()=>{
  if(won||!left)return;
  const next=transfers.every(([a,b],k)=>level.solution[k]?.[0]===a&&level.solution[k][1]===b)?level.solution[transfers.length]:null;
  if(next){
   const [a,b]=next;
   report((src>=0&&src!==a-1?t('Önce seçimi kaldır. ','Clear your selection first. '):'')+
    t(ident(a-1)+' kaynağından '+ident(b-1)+' hedefine dök.','Pour from '+ident(a-1)+' into '+ident(b-1)+'.'),'',true)
  }else report(t('Örnek çözümden ayrıldın. Bir kaynak seçerek uygun hedefleri görebilir veya baştan başlayabilirsin.','You left the sample solution. Select a source to inspect available targets or restart.'),'',true)
 };
 // The five stills advance on the end of local narration, never by overlapping voices.
 const makeStory=()=>[
  ['studio/stage-calf',t('Mili, mandıranın önünde seni karşılıyor.','Mili greets you outside the dairy.')],
  [['CCVV','VVCC',''],t('Solda üstte vanilya, ortada üstte çilek var. Sağdaki kap boş.','Vanilla is on top on the left. Strawberry is on top in the middle. The right container is empty.')],
  [['CC','VVCC','VV'],t('Soldan sağa iki ölçü vanilya geçiyor.','Two units of vanilla move from left to right.')],
  [['CCCC','VV','VV'],t('Ortadan sola iki ölçü çilek geçiyor. Soldaki kap kapanıyor.','Two units of strawberry move from the middle to the left. The left container closes.')],
  [['CCCC','','VVVV'],t('Ortadaki vanilya sağa geçiyor. İki kap kapalı, sipariş hazır.','The remaining vanilla moves to the right. Two containers are sealed. The order is ready.')]
 ];
 const cue=i=>i<2?'':t('[Döküş sesi]','[Pour sound]');

 function renderStory(){
  const [frame,description]=story[scene];
  $('scene').innerHTML=typeof frame==='string'?'<img alt="" src="assets/'+frame+'.webp">':frame.map((s,i)=>MilkVessel.draw('story'+i,skin(),s,flavors)).join('');
  $('lines').setAttribute('aria-live',voice&&$('ad').checked?'off':'polite');
  $('scene-number').textContent=(scene+1)+' / '+story.length;
  $('story-copy').textContent=description;
  $('story-cc').textContent=$('cc').checked?storyCue:'';

 }
 function show(i,auto){
  stop();owner='story';playing=auto;scene=i;storyCue=cue(i);renderStory();
  if(auto||voice&&$('ad').checked)$('start-show').textContent=t('Durdur','Stop');
  if(cue(scene))effect();
  const generation=token;
  speak(story[scene][1],read=>{
   if(generation!==token)return;
   if(!playing){
    $('start-show').textContent=t('Sahneyi oynat','Play scene');
    timer=setTimeout(()=>{if(generation===token)stop()},read?850:2800);return
   }
   timer=setTimeout(()=>{if(generation!==token)return;if(i+1<story.length)show(i+1,true);else stop()},read?650:Math.max(3400,story[i][1].length*80))
  })
 }
 $('start-show').onclick=()=>{if(owner==='story'&&(playing||utterance))stop();else show(0,true)};
 $('next-cue').onclick=()=>show((scene+1)%story.length,false);
 $('skip-show').onclick=()=>{stop();scene=story.length-1;renderStory();$('story-cc').textContent='';$('lines').setAttribute('aria-live','polite')};
 $('cc').onchange=()=>{$('game-cc').textContent=$('cc').checked?gameCue:'';$('story-cc').textContent=$('cc').checked?storyCue:''};
 $('ad').onchange=()=>{stop();updateVoice()};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 addEventListener('pagehide',()=>{stop();audio?.close().catch(()=>{});audio=null});
 addEventListener('keydown',ev=>{if(ev.key==='Escape'){stop();if(src>=0){src=-1;report(t('Seçim kaldırıldı.','Selection cleared.'))}}});
 $('language').onclick=event=>{
  event.preventDefault();stop();en=!en;localize();
  report(won?t('Sipariş hazır!','Order complete!'):!left?t('Hamle bitti.','No moves left.'):src<0?t('Bir kaynak seç.','Choose a source.'):ident(src)+t(' seçildi.',' selected.'));
  renderStory();
  const link=new URL(location.href);link.searchParams.set('lang',lang);link.searchParams.set('level',level.id);
  link.searchParams.set('appearance',$('theme').value);link.searchParams.set('text',$('text-size').value);
  try{window.history.replaceState(null,'',link)}catch{/* Some file readers disallow URL changes. Keep the active round. */}
 };
 localize();start(Number(params.get('level')));renderStory();
})();
