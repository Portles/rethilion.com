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
  // This is a time-compressed, page-only demonstration. No browser permissions.
  const order = find('siparis');
  const plan = order.production;
  const waiting = order.preview.findIndex(s => s.state === 'producing');
  const ready = order.preview.findIndex(s => s.state === 'ready');
  const previewKey = 'milky.picnic.demo.v1';
  const lengthMs = plan.previewSeconds * 1000;
  let timerID, deadline = 0, isReady = false;
  function remember() {
    try {
      if (deadline) sessionStorage.setItem(previewKey, JSON.stringify({
        deadline, enabled:$('alertChoice').checked, shown:isReady
      }));
      else sessionStorage.removeItem(previewKey);
    } catch { /* The demo can continue in memory when storage is disabled. */ }
  }
  function hideBanner() {
    $('notice').hidden=true;
    $('announcement').textContent='';
  }
  function clearBatch() {
    clearTimeout(timerID);
    deadline=0;
    isReady=false;
    hideBanner();
    remember();
  }
  function updateTimer() {
    clearTimeout(timerID);
    if (!deadline || isReady) return;
    const remaining=Math.max(0,Math.min(lengthMs,deadline-Date.now()));
    if (remaining>0) {
      $('timeLeft').textContent='00:'+num(Math.ceil(remaining/1000));
      $('batchProgress').value=lengthMs-remaining;
      timerID=setTimeout(updateTimer, Math.min(remaining, remaining%1000 || 1000));
      return;
    }
    isReady=true;
    remember();
    if(current===order) {
      const hadFocus=document.activeElement===$('alertChoice');
      step=ready;
      preview();
      if(hadFocus) $('action').focus({preventScroll:true});
    }
    if ($('alertChoice').checked) {
      const msg=plan.notification.tr;
      $('noticeTitle').textContent=msg.title;
      $('noticeText').textContent=msg.body;
      $('notice').hidden=false;
      if(current!==order) $('announcement').textContent=msg.title+' '+msg.body;
    }
  }
  function setOrderStep(to) {
    // Back and fast-forward are preview controls only.
    if(to===waiting) {
      hideBanner();
      deadline=Date.now()+lengthMs;
      isReady=false;
      remember();
    } else if(to===ready && step===waiting) {
      deadline=Date.now();
      updateTimer();
      return;
    } else {
      clearBatch();
    }
    step=to;
    preview();
    if(to===waiting) updateTimer();
  }
  $('batchProgress').max=lengthMs;
  $('alertChoice').onchange=remember;
  $('quickStart').textContent='Üretimi dene · '+plan.previewSeconds+' sn';
  $('quickStart').onclick=()=>{
    setOrderStep(waiting);
    $('alertChoice').focus({preventScroll:true});
  };
  $('dismissNotice').onclick=()=>{
    hideBanner();
    $('action').focus({preventScroll:true});
  };
  $('openNotice').onclick=()=>{
    hideBanner();
    goto(order);
    $('action').focus();
  };
  document.addEventListener('visibilitychange',()=>{ if(!document.hidden) updateTimer(); });
  window.addEventListener('pageshow',updateTimer);
  try {
    const saved=JSON.parse(sessionStorage.getItem(previewKey));
    if(saved && Number.isSafeInteger(saved.deadline) && saved.deadline>0 &&
       saved.deadline<=Date.now()+lengthMs && typeof saved.enabled==='boolean' && typeof saved.shown==='boolean') {
      deadline=saved.deadline;
      $('alertChoice').checked=saved.enabled;
      isReady=saved.shown && deadline<=Date.now();
    }
  } catch { /* Ignore invalid or unavailable demo data. */ }
  function productionDetails() {
    const [intro,...other]=plan.notes;
    const list=section(intro.title+' · 30 ürün grubu',intro.text);
    const rows=el('dl','');
    rows.className='durations';
    for(const m of [...new Set(plan.durations.map(d=>d.seconds))].sort((a,b)=>a-b)){
      rows.append(el('dt',(m/60)+' dk'),el('dd',plan.durations.filter(d=>d.seconds===m).map(d=>d.family).join(', ')));
    }
    list.append(rows);
    const notes=other.map(n=>section(n.title,n.text));
    for (const loc of ['tr','en']) {
      const msg=plan.notification[loc];
      const line=el('p',loc.toUpperCase()+' · '+msg.title+' '+msg.body);
      line.lang=loc;
      notes[0].append(line);
      const example=el('p',loc.toUpperCase()+' · '+plan.notification.templates[loc]);
      example.lang=loc;
      notes[0].append(example);
    }
    for(const refKey of plan.notification.appleRefs) {
      const ref=catalog.apple[refKey];
      const a=el('a','Apple · '+ref.title+' ↗');
      a.href=ref.url;
      const p=el('p','');
      p.append(a);
      notes[0].append(p);
    }
    $('timing').append(list,...notes);
  }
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
    $('quickStart').hidden=current!==order || step!==0;
    $('timerPanel').hidden=current!==order || step!==waiting;
    $('previewHint').hidden=current!==order || ![0,waiting].includes(step);
    $('counter').textContent = (step+1) + ' / ' + states.length;
    const scene = el('div','');
    scene.className = 'visual';
    if (s.vessels) {
      scene.append(drawBoard(s.vessels));
    } else if (id === 'dostlar') {
      scene.innerHTML=img('mili/calf')+'<span class="friend" aria-hidden="true">'+s.image+'</span>';
    } else if (current===order && step<=ready) {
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
    $('back').disabled=step===0 || s.state==='delivered';
  }
  function show(f,focus) {
    step=f===order && deadline ? (isReady ? ready : waiting) : 0;
    current = f;
    $('timing').replaceChildren();
    if(f===order) productionDetails();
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
  function moveDemo(to) {
    if(current===order) setOrderStep(to);
    else {step=to;preview();}
  }
  $('action').onclick=()=>moveDemo((step+1)%current.preview.length);
  $('back').onclick=()=>{moveDemo(Math.max(step-1,0));if(!step) $('action').focus({preventScroll:true});};
  $('pick').onchange=()=>goto(find($('pick').value));
  $('prev').onclick=()=>goto(prevOf(current));
  $('next').onclick=()=>goto(nextOf(current));
  window.addEventListener('hashchange',()=>{const f=find(location.hash.slice(1));if(f)show(f,true);else if(!location.hash)show(features[0],false);});
  const target=find(location.hash.slice(1));
  show(target || features[0],false);
  updateTimer();
  if (target) {
    const dest=matchMedia('(max-width: 760px)').matches ? $('feature') : $('kesfet');
    dest.scrollIntoView({block:'start'});
  }
})();
