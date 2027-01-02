'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const catalog = JSON.parse($('catalog').textContent);
  const { phases, features } = catalog;
  const embedded = {};
  const url = name => embedded[name] || 'assets/' + name + '.webp';
  const img = name => '<img src="' + url(name) + '" alt="">';
  const num = n => String(n).padStart(2, '0');
  const group = p => features.filter(f => f.phase === p);
  const find = id => features.find(f => f.id === id);
  const el = (tag, text) => {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
  };
  let current, step, phase;
  const prevOf = f => features[(f.number + features.length - 2) % features.length];
  const nextOf = f => features[f.number % features.length];
  const jump = (f,title) => {
    const a = el('a', title || f.title);
    a.href = '#' + f.id;
    a.dataset.key = f.id;
    return a;
  };
  const section = (name,body) => {
    const item = el('details','');
    item.append(el('summary',name),el('p',body));
    return item;
  };
  for (const p of phases) {
    const members = group(p.id);
    const a = jump(members[0]);
    a.innerHTML = img(p.icon) + '<span>' + p.title + '</span>';
    if(p.id === 3) {
      a.lastChild.className='longName';
      const shortName=el('span','Keşif');
      shortName.className='shortName';
      a.append(shortName);
    }
    $('phases').append(a);
    const card = el('div','');
    const head = jump(members[0], num(p.id) + '   ' + p.title + ' →');
    const body = el('div','');
    const links = el('div','');
    links.className = 'roadlinks';
    members.forEach(f => links.append(jump(f)));
    body.append(head,el('p',p.goal),links,el('small','Kontrol · ' + p.gate));
    card.append(Object.assign(new Image(), {src:url(p.icon), alt:'',loading:'lazy'}), body);
    $('road').append(card);
  }
  for (const rule of catalog.contract) $('common').append(section(rule.title,rule.text));
  function drawBoard(cups) {
    const board = el('div','');
    board.className = 'board';
    const icons = {C:'♥',V:'★',N:'🍃','?':'?'};
    const labels = {'❄':'donmuş','🔑':'anahtar','🔒':'kilitli','♛':'servis kâsesi','↔':'ikiz'};
    cups.forEach((cup,i) => {
      let mark = '';
      const {id} = current;
      if (id === 'buz' && !i && step === 0) mark = '❄';
      if (id === 'dolap' && step < 2 && i < 2) mark = i ? '🔑' : '🔒';
      if (id === 'kopuk' && step < 2 && i === 3) mark = '◌ ' + (2-step);
      if (id === 'tatli' && i === 2) mark = '♛';
      const twin = id === 'ikiz' && (i === 1 || i === 2);
      if (twin) mark = '↔';
      const column = el('div','');
      const glass = el('div','');
      glass.className = twin ? 'glass half' : 'glass';
      for (let c of cup) {
        const layer = el('i',icons[c]);
        layer.className = 'milk ' + (c === '?' ? 'mystery' : c);
        glass.append(layer);
      }
      column.append(el('b',mark),glass,el('span',String(i+1)));
      column.setAttribute('role','img');
      const status = labels[mark] || (mark ? 'köpüklü, kalan hamle '+(2-step) : '');
      column.setAttribute('aria-label',(i+1)+'. kap '+status+' '+(cup ? 'alttan üste '+Array.from(cup,c=>catalog.legend[c]).join(', ') : 'boş'));
      board.append(column);
    });
    return board;
  }
  function preview() {
    const {preview:states,id} = current;
    const s = states[step];
    $('counter').textContent = (step+1) + ' / ' + states.length;
    const scene = el('div','');
    scene.className = 'visual';
    if (s.vessels) {
      scene.append(drawBoard(s.vessels));
    } else if (id === 'dostlar') {
      scene.innerHTML=img('mili/calf')+'<span class="friend" aria-hidden="true">'+s.image+'</span>';
    } else if (id === 'siparis' && step < 5) {
      scene.innerHTML='<div class="dessert">'+img(s.image)+'</div><div class="ear" aria-hidden="true">🐰</div>';
      const bar=el('div','');
      bar.className='rate';
      bar.setAttribute('aria-hidden','true');
      for(let i=1;i<4;i++) {
        const tick=el('i',step>i?'✓':i);
        if (step>i) tick.className='done';
        bar.append(tick);
      }
      scene.append(bar);
    } else {
      scene.innerHTML=img(s.image);
      if (id === 'sut') scene.firstChild.style.filter='sepia('+[0,.12,.46,.26,.16,.04][step]+') hue-rotate('+[0,30,-25,-14,78,165][step]+'deg)';
    }
    $('demo').dataset.kind=id;
    $('demo').dataset.step=step;
    $('screenshot').replaceChildren(scene,el('strong',s.title),el('div',s.caption));
    $('action').textContent=s.action;
    $('back').disabled=step===0;
  }
  function show(f,focus) {
    step = 0;
    current = f;
    if (phase !== f.phase) {
      phase = f.phase;
      const members = group(phase);
      const title = phases[phase-1].title;
      $('phaseTitle').textContent=title;
      $('count').textContent=members.length;
      Array.from($('phases').children).forEach((a,i) => {
        if (i+1 === phase) a.setAttribute('aria-current','true');
        else a.removeAttribute('aria-current');
      });
      $('items').replaceChildren();
      $('pick').replaceChildren();
      for (const item of members) {
        const a = jump(item);
        a.innerHTML=img(item.icon)+'<span>'+item.title+'</span>';
        $('items').append(a);
        $('pick').append(new Option(num(item.number)+'  ·  '+item.title,item.id));
      }
    }
    $('pick').value=f.id;
    for (const a of $('items').children) {
      if (a.dataset.key === f.id) a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    }
    $('featureTitle').textContent=f.title;
    $('badge').textContent='Özellik '+num(f.number)+' / 26   ·   Tahmini yük '+f.effort.toLocaleLowerCase('tr');
    for(const k of ['pitch','entry']) $(k).textContent=f[k];
    $('flow').replaceChildren(...f.flow.map(s => el('li',s)));
    $('rule').replaceChildren(el('h3','Nasıl çalışır?'),el('p',f.rule));
    if(f.stages) {
      const list = el('ol','');
      list.className='shelves';
      for(const [i,s] of f.stages.entries()) {
        const b = el('button',s.level+'. bölüm · '+s.name);
        b.onclick=()=>{step=i;preview();$('action').focus();};
        list.append(el('li',''));
        list.lastChild.append(b);
      }
      $('rule').append(list);
    }
    const tech=section('Kayıt ve geliştirme',f.ownership);
    if(f.dependsOn.length) {
      const req=el('p','Ön koşul · ');
      f.dependsOn.forEach((id,i) => { if(i) req.append(' · ');req.append(jump(find(id))); });
      tech.append(req);
    }
    if(f.appleRef !== null) {
      const ref=catalog.apple[f.appleRef];
      const link=el('a','Apple · '+ref.title+' ↗');
      link.href=ref.url;
      const p=el('p','');p.append(link);tech.append(p);
    }
    $('details').replaceChildren(tech,section('Hata ve vazgeçme',f.recovery),section('Kabul testi',f.acceptance));
    const next=nextOf(f);
    $('nextLink').href='#'+next.id;
    $('nextLink').dataset.key=next.id;
    $('nextLink').textContent='Sıradaki · '+next.title+' →';
    $('prev').title=prevOf(f).title;
    $('next').title=next.title;
    preview();
    if(focus) {
      $('featureTitle').focus({preventScroll:true});
      const dest=matchMedia('(max-width: 760px)').matches ? $('feature') : $('kesfet');
      dest.scrollIntoView({block:'start'});
    }
  }
  function goto(f) {
    if (location.hash !== '#'+f.id) {
      try {
        history.pushState({},'','#'+f.id);
      } catch(error) {
        // Keep the preview usable if the browser limits rapid history writes.
        if(error.name !== 'SecurityError') throw error;
      }
    }
    show(f,true);
  }
  document.addEventListener('click',event => {
    const a=event.target.closest('a[data-key]');
    if (!a || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button!==0) return;
    event.preventDefault();
    goto(find(a.dataset.key));
  });
  $('action').onclick=()=>{step=(step+1)%current.preview.length;preview();};
  $('back').onclick=()=>{step=Math.max(step-1,0);preview();if(!step) $('action').focus({preventScroll:true});};
  $('pick').onchange=()=>goto(find($('pick').value));
  $('prev').onclick=()=>goto(prevOf(current));
  $('next').onclick=()=>goto(nextOf(current));
  window.addEventListener('hashchange',()=>{const f=find(location.hash.slice(1));if(f)show(f,true);else if(!location.hash)show(features[0],false);});
  const target=find(location.hash.slice(1));
  show(target || features[0],false);
  if (target) {
    const dest=matchMedia('(max-width: 760px)').matches ? $('feature') : $('kesfet');
    dest.scrollIntoView({block:'start'});
  }
})();
