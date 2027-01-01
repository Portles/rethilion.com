'use strict';
const read=id=>document.getElementById(id), records=JSON.parse(read('records').textContent), isScreen=Array.isArray(records), items=isScreen?records:records.levels, list=read('list'),detail=read('detail'), query=read('query'), filter=read('filter'),chapter=read('chapter-filter');
const tier={normal:'Normal',hard:'Zor',expert:'Usta'};
let current,step=0,sampleResult=null;
function screenVariant(x){
 const {style,mode,cleared}=MilkPackaging.state();
 const key=cleared?(mode==='auto'?'auto-'+style:mode):'locked-'+style;
 if(x.options)return {...x,art:x.options[key]||x.art};
 const alt=x[x.id==='S68'&&sampleResult?sampleResult:style];
 if(!alt)return x;
 return {...x,...alt,actions:x.actions.map((a,i)=>({...a,label:alt.labels[i]}))};
}
function entry(x){return isScreen?screenVariant(x).title:'Bölüm '+x.id}
function nav(){const i=items.indexOf(current);return '<div class="pager">'+[[-1,'← Önceki'],[1,'Sonraki →']].map(([d,title])=>items[i+d]?'<a href="#'+items[i+d].id+'">'+title+'</a>':'<span></span>').join('')+'</div>'}
function listing(){
 const q=query.value.trim().toLocaleLowerCase('tr'),f=filter.value, found=items.filter(x=>(!chapter||!chapter.value||x.area===Number(chapter.value))&&(!f||f===(x.group||x.tier))&&(!q||(isScreen?(x.id+' '+x.title+' '+x.purpose+' '+(x.pouch?.title||'')+' '+(x.pouch?.lead||'')+' '+(x.carton?.title||'')+' '+(x.carton?.lead||'')).toLocaleLowerCase('tr').includes(q):String(x.id).includes(q))));
 list.innerHTML=found.map(x=>'<a href="#'+x.id+'" '+(x===current?'aria-current="page"':'')+'><small>'+(isScreen?x.id:tier[x.tier])+'</small>'+entry(x)+'</a>').join('')||'<p>Eşleşme bulunamadı.</p>';
}
function screen(record){
 const s=screenVariant(record);
 read('viewer-result').textContent=s.title;
 const controls=!sampleResult&&(s.pouch||['S42','S95'].includes(s.id))?MilkPackaging.controls(s.id==='S95'):'';
 const link=s.accessPreview?'<a class="preview-link" href="'+s.accessPreview+'">Erişilebilir panoyu dene ↗</a>':s.id==='S95'?'<a class="preview-link" href="levels.html#18">Bölüm 18’de dene ↗</a>':s.id==='S42'?'<a class="preview-link" href="#S95">Süt ambalajı ayarlarını aç →</a>':'';
 const note=sampleResult?'Bu sonuç seçtiğin örneğe ait. Kayıtlı ambalaj tercihin değişmedi.':s.id==='S95'?'Yukarıdaki düğmeler web önizlemesini değiştirir. Bölge denemesi kaydedilmez.':'Bağımsız tasarım örneği. Görsele dokunarak büyüt. Bağlantılar senaryoları gösterir. Oyun kaydı değişmez.';
 const a=s.actions.map(v=>'<a href="#'+v.target+'"><span>'+v.label+(v.exampleOnly?' · örnek':'')+'</span><small>'+v.target+' →</small></a>').join('');
 detail.innerHTML='<div class="canvas">'+controls+'<a href="'+s.art+'" class="device" aria-label="Tam boy tasarım"><img src="'+s.art+'" width="780" height="1688" alt="'+s.title+' · '+s.lead+' '+s.rows.join('. ')+'"></a>'+nav()+'</div><div class="spec"><div class="eyebrow">'+s.id+' · '+s.group+'</div><h2>'+s.title+'</h2><p>'+s.purpose+'</p>'+link+(s.preview?'<a class="preview-link" href="'+s.preview+'">3B önizlemeyi aç ↗</a>':'')+'<h3>Örnek geçişler</h3><div class="actions">'+a+'</div><h3>Durum değişikliği</h3><p>'+s.commit+'</p><h3>Hata ve iptal</h3><p>'+s.edge+'</p><p class="note">'+note+'</p></div>';
}
function level(l){
 const previousFocus=document.activeElement,hadFocus=detail.contains(previousFocus);
 const area=records.areas[l.area-1],b=l.frames[step],move=l.solution[step],col=b.length<=3?b.length:b.length<=8?Math.ceil(b.length/2):3;
 const {style}=MilkPackaging.state(),pouch=style==='pouch',noun=pouch?'Poşet':style==='carton'?'Kutu':'Şişe';
 const description=(s,i)=>noun+' '+(i+1)+', '+MilkAccess.state(s,records.flavors)+(move&&move[0]===i+1?' Kaynak.':move&&move[1]===i+1?' Hedef.':'');
 const slot=(s,i)=>{
  const lit=move&&move.includes(i+1);
  const drawing=MilkVessel.draw('level'+i,style,s,records.flavors,lit);
  return '<div role="img" aria-label="'+description(s,i)+'" class="flask '+(lit?'lit':'')+'">'+drawing+'<b>'+(i+1)+(s.length===4&&new Set(s).size===1?' ✓':'')+'</b></div>';
 };
 read('viewer-result').textContent='Bölüm '+l.id+'. Adım '+step+' / '+l.par+'. '+(move?'Sırada '+move[0]+' → '+move[1]+'. '+(l.limit-step)+' hamle kaldı.':'Sipariş hazır.');
 const discovery=area.recipes.find(c=>c.atLevel>=l.id);
 const legend=[...new Set(l.board.join(''))].sort().map(c=>'<span><i style="background:'+records.flavors[c].fill+'">'+MilkVessel.symbol(c)+'</i>'+records.flavors[c].label+'</span>').join('');
 detail.innerHTML='<div class="canvas solution">'+MilkPackaging.controls()+'<div class="puzzle"><div class="eyebrow">Bölüm '+l.id+' · '+tier[l.tier]+'</div><div class="bottles" style="--col:'+col+'">'+b.map(slot).join('')+'</div><strong>'+(move?move[0]+' → '+move[1]+' &nbsp;·&nbsp; '+(l.limit-step)+' hamle kaldı':'✓ Sipariş hazır')+'</strong></div><div class="steps"><button id="previous" aria-label="Önceki adım" '+(!step?'disabled':'')+'>←</button><b>Adım '+step+' / '+l.par+'</b><button aria-label="Sonraki adım" id="next" '+(!move?'disabled':'')+'>→</button></div>'+nav()+'</div><div class="spec"><div class="eyebrow">'+area.chapter+' · '+tier[l.tier]+'</div><h2>Bölüm '+l.id+'</h2><a class="level-field" href="chapters.html#'+l.area+'"><img src="'+area.asset+'" width="56" height="56" alt="">'+area.title+' ↗</a><a class="level-field" href="tastes.html#'+discovery.id+'"><img src="'+discovery.asset+'" width="56" height="56" alt="">'+discovery.atLevel+' · '+discovery.label+' ↗</a><p>'+l.limit+' hamle hakkı · '+l.par+' döküşte çözüm</p><p>'+(l.order?'Önce '+records.flavors[l.order].label.toLocaleLowerCase('tr')+(pouch?' poşetini mühürle.':style==='carton'?' kutusunu kapat.':' şişesini kapat.')+' Ek ödül 25 altın.':('Her '+noun.toLocaleLowerCase('tr'))+' ya boş kalmalı ya da aynı aromadan dört ölçü içermeli.')+'</p><div class="legend">'+legend+'</div><a class="preview-link" href="play.html?level='+l.id+'">Bu bölümü oyna ↗</a><h3>Çözüm adımları</h3><div class="sequence">'+l.solution.map(([a,b],i)=>'<button data-step="'+(i+1)+'" aria-label="'+(i+1)+'. adım, '+a+' → '+b+'" aria-pressed="'+(i+1===step)+'">'+a+' → '+b+'</button>').join('')+'</div><button class="reset" data-step="0">Başa dön ↺</button><p class="note">Önceden doğrulanmış döküşleri sırayla incele. Sarı kenarlık sıradaki iki '+(pouch?'poşeti':style==='carton'?'kutuyu':'şişeyi')+' gösterir. Bu görünüm bir çözüm rehberidir. Rehberde ilerlemek ambalaj açmaz.</p></div>';
 read('previous').onclick=()=>{step--;level(l)};read('next').onclick=()=>{step++;level(l)};
 detail.querySelectorAll('[data-step]').forEach(btn=>btn.onclick=()=>{step=Number(btn.dataset.step);level(l)});
 if(hadFocus&&previousFocus.tagName==='BUTTON'&&!previousFocus.dataset.milk){
  const target=previousFocus.id?read(previousFocus.id):detail.querySelector('[data-step="'+previousFocus.dataset.step+'"]');
  (target?.disabled?read(step===0?'next':'previous'):target)?.focus({preventScroll:true});
 }
}
function select(){
 sampleResult=location.hash==='#S68'?current?.actions?.find(a=>a.target==='S68')?.previewStyle:null;
 current=items.find(x=>String(x.id)===location.hash.slice(1))||(isScreen?items.find(x=>x.id==='S05'):items[0]);step=0;
 listing();if(!list.querySelector('[aria-current]')&&document.activeElement!==query&&document.activeElement!==filter){query.value='';filter.value='';if(chapter)chapter.value='';listing()}
 const a=list.querySelector('[aria-current]');if(a){list.scrollLeft=a.offsetLeft;list.scrollTop=a.offsetTop+a.offsetHeight<=list.clientHeight?0:a.offsetTop}
 if(isScreen)screen(current);else level(current);
 document.title=entry(current)+' · Milky Sort';
}
window.addEventListener('milkstylechange',()=>{
 const active=document.activeElement;
 if(isScreen){listing();screen(current)}else level(current);
 document.title=entry(current)+' · Milky Sort';
 const target=active.dataset.milk?detail.querySelector('[data-milk="'+active.dataset.milk+'"]'):active.id==='region-preview'?read('region-preview'):active.id==='milk-retry'?read('milk-retry')||detail.querySelector('[data-milk][aria-pressed=true]'):null;
 target?.focus({preventScroll:true});
});
let keyboardNavigation=false;
document.addEventListener('click',event=>{
 const link=event.target.closest('.list a, .pager a, .actions a');
 keyboardNavigation=!!link&&event.detail===0&&link.hash!==location.hash;
});
query.oninput=listing;filter.onchange=listing;
if(chapter)chapter.onchange=()=>{
 listing();
 if(chapter.value&&list.querySelector('a')&&!list.querySelector('[aria-current]'))location.hash=list.querySelector('a').hash;
};
window.addEventListener('hashchange',()=>{if(location.hash==='#main')return;select();if(keyboardNavigation){const heading=detail.querySelector('h2');heading.tabIndex=-1;heading.focus({preventScroll:true});if(window.innerWidth>=900)detail.scrollIntoView({block:'nearest'})}keyboardNavigation=false;if(window.innerWidth<900&&document.activeElement!==query&&document.activeElement!==filter)detail.scrollIntoView({block:'start'})});select();
