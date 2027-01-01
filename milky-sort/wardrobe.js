'use strict';
const $=key=>document.getElementById(key), data=JSON.parse($('wardrobe-data').textContent);
const order=Object.keys(data.slots), inventory=[...data.items].sort((a,b)=>a.wins-b.wins), byID=id=>inventory.find(t=>t.id===id);
let category='hat',stage,skill='',outfit={hat:'hat3',neck:'neck2',ear:'ear3',prop:'prop3'},undo=null;
const favorites=[null,null,null];
const wins=()=>Number($('wins').value),open=item=>item.wins<=wins(),say=s=>$('feedback').textContent=s;
const names=look=>Object.values(look).filter(Boolean).map(id=>byID(id).name).join(' · ')||'Doğal görünüm';
const row=(id,html)=>{const r=$(id),prev=r.contains(document.activeElement)?[...r.querySelectorAll('button')].indexOf(document.activeElement):-1;r.innerHTML=html;if(prev>=0)r.querySelectorAll('button')[prev]?.focus({preventScroll:true})};
function paint(){
 stage=data.stages.filter(open).at(-1);
 $('age').textContent=stage.name;$('win-count').textContent=inventory.filter(open).length+' / 16 parça';
 $('total').textContent=wins()+' / 120';
 const selected=order.map(k=>byID(outfit[k])).filter(Boolean);
 $('mannequin').innerHTML='<div class="cow '+stage.id+'"><img src="'+stage.asset+'" class="animal" alt="Mili · '+stage.name+'">'+selected.map(t=>'<img class="wear '+t.slot+'" style="--mult:'+t.scale+'" src="'+t.asset+'" alt="'+t.name+'">').join('')+'</div>';
 $('outfit').textContent=names(outfit);
 const next=inventory.find(t=>!open(t));$('future').textContent=next?next.name+' için '+(next.wins-wins())+' bölüm kaldı':'Dolaptaki tüm parçalar açık!';
 row('preset',[0,20,60,120].map((n,i)=>'<button data-at="'+n+'" aria-pressed="'+(wins()===n)+'">'+['Başlangıç','20 · Genç','60 · Yetişkin','120 · Tümü'][i]+'</button>').join(''));
 row('categories',order.map(s=>'<button data-slot="'+s+'" aria-pressed="'+(s===category)+'">'+data.slots[s]+'</button>').join(''));
 row('choices',data.items.filter(x=>x.slot===category).map(x=>'<button data-wear="'+x.id+'" aria-pressed="'+(x.id===outfit[x.slot])+'" '+(open(x)?'':'disabled')+'><img src="'+x.asset+'" alt=""><span>'+x.name+'</span><small>'+(open(x)?(x.id===outfit[x.slot]?'Takılı ✓':'Açık'):x.wins+'. bölüm')+'</small></button>').join(''));
 $('clear-slot').disabled=!outfit[category];$('restore').disabled=!undo;
 row('saves',favorites.map((look,n)=>'<div><button data-save="'+n+'">'+(look?'Değiştir':'Kaydet')+' · '+(n+1)+'</button>'+(look?'<button data-use="'+n+'" title="'+names(look)+'">Giy '+(n+1)+'</button>':'')+'</div>').join(''));
 row('abilities',data.skills.map((e,i)=>'<button data-skill="'+e.id+'" aria-pressed="'+(e.id===skill)+'" '+(open(e)?'':'disabled')+'><img alt="" src="assets/mili/'+['ear1','ear3','ear4'][i]+'.webp"><b>'+e.name+'</b><span>'+['+1 ipucu','+1 geri alma','+2 hamle'][i]+'</span><small>'+(open(e)?(skill===e.id?'Seçildi ✓':'Seç'):(e.wins+'. bölümde açılır'))+'</small></button>').join(''));
 $('ability-summary').textContent=(skill?'Etkin yardım · '+data.skills.find(t=>t.id===skill).name+'. ':'')+'Ustalık turlarında yardımlar kapalıdır.';
}
function updateProgress(){
 for(const [k,v] of Object.entries(outfit))if(v&&!open(byID(v)))outfit[k]=null;
 if(!data.skills.some(t=>t.id===skill&&open(t)))skill='';
 undo=null;paint();say('Bir bölüm ilk kez bitince Mili bir adım büyür. Aynı bölümün tekrarı gelişimi değiştirmez.');
}
$('wins').oninput=updateProgress;
function dress(next){undo={...outfit};outfit=next;paint();say('Görünüm · '+names(outfit));}
document.querySelector('.studio').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;
 const {at,slot,wear,save,use,skill:power}=b.dataset;
 if(at!==undefined){$('wins').value=at;if(at==='0')outfit={...data.initialOutfit};updateProgress()}
 if(slot){category=slot;paint()}
 if(wear&&open(byID(wear)))dress({...outfit,[category]:outfit[category]===wear?null:wear});
 if(b.id==='clear-slot'){dress({...outfit,[category]:null});document.querySelector('#categories button[aria-pressed=true]')?.focus({preventScroll:true})}
 if(b.id==='restore'&&undo){outfit=undo;undo=null;paint();document.querySelector('#choices button[aria-pressed=true], #categories button[aria-pressed=true]')?.focus({preventScroll:true});say('Son değişiklik geri alındı.')}
 if(b.id==='shuffle'){const set={};for(const k of order){const choices=inventory.filter(t=>t.slot===k&&open(t));set[k]=choices[Math.floor(Math.random()*choices.length)]?.id||null}dress(set)}
 if(save!==undefined){if(favorites[save]&&!confirm('Bu favori görünüm değiştirilsin mi?'))return;favorites[save]={...outfit};paint();say('Favori '+(+save+1)+' bu önizleme için kaydedildi.')}
 if(use!==undefined){const look=favorites[use],blocked=Object.values(look).filter(Boolean).map(byID).filter(t=>!open(t));if(blocked.length){say('Bu favori için en az '+Math.max(...blocked.map(t=>t.wins))+' bölüm gerekiyor.');return}dress({...look})}
 if(power){skill=power===skill?'':power;paint()}
});
paint();
