import { ios } from './ui/ios.js?v=2';
import { btn, ib } from './ui/common.js';
import { icon, bars } from './ui/icons.js';
import { readings } from './ui/analysis.js';
import { signal, scan, history as historyPage, guide } from './ui/pages.js?v=2';
import { modal } from './ui/sheets.js?v=2';
import {
  normalizedPrefs,
  duration,
  addZone,
  measuredState,
  changeSource,
  sample,
  strength,
  strengthName,
  devicesFor,
  trackedDevice,
  traceFor,
} from './domain/model.js?v=2';

import { Narrator } from './domain/narrator.js';
const narrator = new Narrator();
const $ = (selector) => document.querySelector(selector);
const listen = (event, fn) => document.addEventListener(event, fn);
const read = (key, def) => {
  try {
    return JSON.parse(localStorage.getItem('sona.' + key)) ?? def;
  } catch {
    return def;
  }
};
const write = (key, o) => {
  try {
    localStorage.setItem('sona.' + key, JSON.stringify(o));
    return true;
  } catch {
    return false;
  }
};
const load = async (path) => (await fetch('./shared/' + path + '.json?v=2')).json();
const root = document.documentElement,
  main = $('#main'),
  dialog = $('#sheet');
const [c, tokens] = await Promise.all([load('content.tr'), load('tokens')]);
const media = {
  dark: matchMedia('(prefers-color-scheme: dark)'),
  contrast: matchMedia('(prefers-contrast: more)'),
  reduce: matchMedia('(prefers-reduced-motion: reduce)'),
};
const defaults = () => ({
  scenario: 'near',
  bluetoothScene: 'near',
  tracked: null,
  reference: null,
  onlyPending: false,
  method: 'bluetooth',
  sort: 'signal',
  filter: 'all',
  elapsed: 0,
  running: true,
  db: -36,
  audio: measuredState(),
  zones: c.zones.map((title) => ({ title, done: false })),
});
const cache = read('history', []);
const modeLink = new URLSearchParams(location.search).get('mode');
const s = {
  ...defaults(),
  pro: modeLink === 'pro' || (modeLink !== 'classic' && read('mode') === 'pro'),
  page: 'scan',
  step: 0,
  prefs: normalizedPrefs(read('prefs', {})),
  history: Array.isArray(cache)
    ? cache
        .filter(
          (h) => h && typeof h.name === 'string' && typeof h.detail === 'string' && Number.isFinite(h.time),
        )
        .slice(0, 30)
    : [],
};
let sheet = '',
  opener = null;
function apply() {
  const p = s.prefs,
    theme = p.theme === 'auto' ? (media.dark.matches ? 'dark' : 'light') : p.theme;
  root.dataset.theme = theme;
  root.dataset.reduce = String(p.reduce || media.reduce.matches);
  root.dataset.strong = String(p.contrast || media.contrast.matches);
  root.dataset.words = String(p.noColor);
  root.dataset.large = String(p.size >= 150);
  root.dataset.size = p.size;
  root.style.fontSize = p.size + '%';
  const pal = tokens.palette[theme + (root.dataset.strong === 'true' ? 'Strong' : '')];
  for (const [key, value] of Object.entries(pal)) root.style.setProperty('--' + key, value);
  for (const [key, value] of Object.entries(tokens.layout)) root.style.setProperty('--' + key, value + 'px');
  for (const [key, value] of Object.entries(tokens.type))
    root.style.setProperty('--' + key, value / 16 + 'rem');
  $('meta[name="theme-color"]').content = pal.bg;
}
for (let query of Object.values(media)) query.addEventListener('change', apply);
let announceTimer;
function announce(text) {
  const el = dialog.open ? $('#sheetMessage') : $('#message');
  if (!el) return;
  el.textContent = '';
  clearTimeout(announceTimer);
  announceTimer = setTimeout(() => (el.textContent = text), 40);
}
const routes = {
  bluetooth: 'tarama',
  audio: 'ses',
  manual: 'elle',
  guide: 'kilavuz',
  history: 'gecmis',
  ios: 'ios',
};
let pendingRoute;
function syncRoute() {
  clearTimeout(pendingRoute);
  const hash = '#' + routes[s.page === 'scan' ? s.method : s.page];
  if (hash === location.hash) return;
  try {
    history.pushState(null, '', hash);
  } catch (error) {
    // WebKit rate limits session-history writes. Keep the view usable during a burst.
    if (error.name !== 'SecurityError') throw error;
    pendingRoute = setTimeout(syncRoute, 1000);
  }
}
function followURL() {
  clearTimeout(pendingRoute);
  const key = Object.keys(routes).find((k) => routes[k] === location.hash.slice(1)) || 'bluetooth';
  close();
  stopSpeech();
  if (['guide', 'history', 'ios'].includes(key)) s.page = key;
  else {
    s.page = 'scan';
    if (s.method !== key)
      s.scenario = key === 'bluetooth' ? s.bluetoothScene : key === 'manual' ? 'internal' : s.audio.source;
    s.method = key;
  }
  render('top');
}
window.addEventListener('popstate', followURL);
function render(focus) {
  syncRoute();
  const heading = {
    scan: 'Mikrofon ara',
    history: 'Arama geçmişi',
    guide: 'Arama kılavuzu',
    ios: 'iOS tasarımları',
  }[s.page];
  document.title = 'Sona — ' + heading + (s.page === 'scan' && s.pro ? ' · Pro' : '');
  const demo = s.page === 'scan'
    ? btn('demo', icon('flask', 16) + c.labels.demo + icon('down', 14), 'demo', { 'aria-label': 'Demo senaryosu seç', 'aria-haspopup': 'dialog' })
    : '';
  $('#top').innerHTML = `<div class="navwrap"><div class="identity"><div class="brand"><img src="assets/sona.svg" alt="">Sona</div>${demo}</div>
 <nav aria-label="Ana menü">${c.nav.map(([id, t, i]) => btn('nav:' + id, icon(i) + t, 'navbtn', { 'aria-current': s.page === id ? 'page' : undefined })).join('')}</nav>
 <div class="tools"><a class="glass-link" title="iOS tasarımları" aria-label="iOS tasarımları" href="#ios">${icon('phone', 19)}<span>iOS</span></a>${ib('access', 'access', c.labels.access)}${ib('settings', 'gear', c.labels.settings)}</div></div>`;
  main.innerHTML = { scan, history: historyPage, guide, ios }[s.page](s, c);
  if (focus) $(focus === 'top' ? 'h1' : focus)?.focus({ preventScroll: true });
  if (focus === 'top') window.scrollTo(0, 0);
}
function open(id) {
  if (!dialog.open) opener = document.activeElement?.closest('button');
  sheet = id;
  dialog.innerHTML = modal(id, s, c) + '<div id="sheetMessage" role="status" class="sr"></div>';
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  $('#sheetTitle').tabIndex = -1;
  $('#sheetTitle').focus({ preventScroll: true });
}
function close() {
  if (!dialog.open) return;
  dialog.close();
  sheet = '';
  dialog.innerHTML = '';
  if (s.page === 'guide')
    document.querySelectorAll('[data-pref]').forEach((el) => (el.checked = s.prefs[el.dataset.pref]));
  if (opener?.isConnected) opener.focus();
  else $('h1')?.focus();
}
dialog.addEventListener('cancel', (e) => {
  e.preventDefault();
  close();
});
dialog.addEventListener('click', (e) => {
  if (e.target === dialog) {
    let r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
  }
});
function method(v) {
  close();
  s.page = 'scan';
  s.method = v;
  s.scenario = v === 'bluetooth' ? s.bluetoothScene : v === 'manual' ? 'internal' : s.audio.source;
  render('[data-do="method:' + v + '"]');
  announce(c.methods.find((row) => row[0] === v)[1] + ' seçildi.');
}
function chooseScene(v) {
  close();
  s.page = 'scan';
  s.method = v === 'internal' ? 'manual' : ['usb', 'remote', 'offline'].includes(v) ? 'audio' : 'bluetooth';
  s.scenario = v;
  if (s.method === 'audio') s.audio = changeSource(s.audio, v);
  s.tracked = s.reference = null;
  if (s.method === 'bluetooth')
    Object.assign(s, { bluetoothScene: v, running: v !== 'denied', elapsed: 0, filter: 'all', sort: 'signal' });
  render('top');
  announce(c.scenes.find((scene) => scene[0] === v)[1]);
}
function finish(found) {
  let name = sheet === 'device' ? s.target.name : c.methods.find((row) => row[0] === s.method)[1];
  let detail = {
    bluetooth: 'Bluetooth taraması',
    manual: s.zones.filter((z) => z.done).length + ' bölge kontrol edildi',
    audio: s.audio.levels.length + ' ölçüm',
  }[s.method];
  s.found = found;
  s.saved = false;
  if (s.prefs.remember) {
    s.history = [{ name, detail, found, time: Date.now() }, ...s.history].slice(0, 30);
    s.saved = write('history', s.history);
    if (!s.saved) s.history.shift();
  }
  Object.assign(s, defaults());
  s.running = false;
  render();
  open('success');
}
function stopSpeech() {
  narrator.stop();
  const btn = $('[data-do=speak]');
  if (btn) btn.innerHTML = icon('speaker') + 'Adımı dinle';
  const sub = $('#speechStatus');
  if (sub) {
    sub.hidden = true;
    sub.textContent = '';
  }
}
function speak() {
  if (narrator.busy) {
    stopSpeech();
    return;
  }

  const sub = $('#speechStatus');
  function fallback() {
    stopSpeech();
    sub.hidden = false;
    sub.setAttribute('role', 'status');
    sub.textContent = 'Yerel Türkçe ses kullanılamıyor. Yazılı anlatımı açabilirsin.';
    $('.lesson + section details').open = true;
  }
  sub.removeAttribute('role');
  $('[data-do=speak]').innerHTML = icon('pause') + 'Anlatımı durdur';
  narrator.start(
    s.step,
    c.guide[s.step],
    s.prefs.description,
    (line) => {
      if (s.prefs.captions) {
        sub.hidden = false;
        sub.textContent = line;
      }
    },
    stopSpeech,
    fallback,
  );
}
window.speechSynthesis?.getVoices();
function nav(p) {
  close();
  stopSpeech();
  s.page = p;
  render('top');
}
function storePrefs() {
  apply();
  if (!write('prefs', s.prefs)) announce('Tercihler yalnızca bu oturumda etkin.');
}
function switchMode(pro) {
  if (s.pro === pro) return;
  const draft = $('input[name=place]')?.value;
  s.pro = pro;
  const mode = pro ? 'pro' : 'classic';
  const url = new URL(location.href);
  if (url.searchParams.has('mode')) {
    url.searchParams.set('mode', mode);
    history.replaceState(null, '', url);
  }
  const saved = write('mode', mode);
  render('[data-do="mode:' + mode + '"]');
  if (draft && $('input[name=place]')) $('input[name=place]').value = draft;
  announce((pro ? 'Pro' : 'Classic') + ' modu seçildi.' + (saved ? '' : ' Yalnızca bu oturumda etkin.'));
}
function watch(id) {
  if (s.reference?.id !== id) s.reference = null;
  s.tracked = id;
  close();
  render('#track');
  $('#track')?.scrollIntoView({block: 'nearest'});
  announce($('#track')?.selectedOptions[0]?.textContent + ' izleniyor.');
}
listen('click', (e) => {
  const b = e.target.closest('[data-do]');
  if (!b) return;
  const [action, v] = b.dataset.do.split(':');
  if (!dialog.open && document.activeElement !== b) b.focus({ preventScroll: true });
  if (narrator.busy && action !== 'speak') stopSpeech();
  switch (action) {
    case 'more':
    case 'less': {
      const slider = $('#' + v);
      if (action === 'more') slider.stepUp();
      else slider.stepDown();
      slider.dispatchEvent(new Event('input', { bubbles: true }));
      break;
    }
    case 'nav':
      nav(v);
      break;
    case 'demo':
    case 'access':
    case 'settings':
    case 'filters':
    case 'clear':
    case 'help':
      open(action);
      break;
    case 'scene':
      chooseScene(v);
      break;
    case 'close':
      close();
      break;
    case 'method':
      if (v === s.method && s.page === 'scan' && !dialog.open) return;
      method(v);
      break;
    case 'mode':
      switchMode(v === 'pro');
      break;
    case 'pending':
      s.onlyPending = !s.onlyPending;
      render('[data-do=pending]');
      break;
    case 'watch':
      watch(s.target.id);
      break;
    case 'reference': {
      const d = trackedDevice(s, devicesFor(c.devices, s));
      if (!d) break;
      s.tracked = d.id;
      s.reference = s.reference?.id === d.id ? null :
        { id: d.id, value: traceFor(d, s.elapsed, c.signalOffsets).at(-1) };
      render('[data-do=reference]');
      announce(s.reference ? 'Referans alındı. ' + s.reference.value + ' dBm.' : 'Referans silindi.');
      break;
    }
    case 'pause':
      s.running = !s.running;
      render('[data-do=pause]');
      announce(s.running ? 'Tarama sürüyor.' : 'Tarama duraklatıldı.');
      break;
    case 'device':
      s.target = c.devices.find((d) => d.id === v);
      if (s.pro) s.target = { ...s.target, rssi: traceFor(s.target, s.elapsed, c.signalOffsets).at(-1) };
      s.rssi = s.target.rssi;
      open('device');
      break;
    case 'unfilter':
      s.filter = 'all';
      s.sort = 'signal';
      close();
      render('[data-do=filters]');
      break;
    case 'defaults':
      s.prefs = { ...normalizedPrefs(), remember: s.prefs.remember };
      storePrefs();
      open('access');
      break;
    case 'finish':
    case 'found':
      finish(action === 'found');
      break;
    case 'new':
      Object.assign(s, defaults());
      nav('scan');
      break;
    case 'erase':
      s.history = [];
      write('history', []);
      close();
      render('top');
      announce('Arama geçmişi temizlendi.');
      break;
    case 'next':
    case 'prev':
      s.step = Math.min(3, Math.max(0, s.step + (action === 'next' ? 1 : -1)));
      render();
      $('.lesson h2').tabIndex = -1;
      $('.lesson h2').focus();
      break;
    case 'speak':
      speak();
      break;
    case 'del':
      s.audio.levels.splice(Number(v), 1);
      render('#source');
      announce('Ölçüm silindi.');
      break;
  }
});
listen('change', (e) => {
  const input = e.target;
  if (input.id === 'track') return watch(input.value);
  if (input.tagName === 'SELECT')
    input.parentNode.querySelector('.value').textContent = input.selectedOptions[0]?.textContent ?? '';
  if (input.dataset.pref) {
    stopSpeech();
    s.prefs[input.dataset.pref] = input.checked;
    storePrefs();
  }
  if (input.id === 'size' || input.id === 'theme') {
    s.prefs[input.id] = input.id === 'size' ? Number(input.value) : input.value;
    storePrefs();
    input.scrollIntoView({ block: 'nearest' });
  }
  if (input.dataset.zone !== undefined) {
    s.zones[+input.dataset.zone].done = input.checked;
    render(s.pro && s.onlyPending ? '[data-do=pending]' : '[data-zone="' + input.dataset.zone + '"]');
    announce(s.zones.filter((z) => z.done).length + ' bölge kontrol edildi.');
  }
  if (input.id === 'source') {
    s.audio = changeSource(s.audio, input.value);
    s.scenario = input.value;
    render('#source');
    announce('Giriş değişti. Ölçümler sıfırlandı. ' + ($('.warning p')?.textContent || ''));
  }
});
listen('input', (e) => {
  const input = e.target;
  input.setCustomValidity?.('');
  if (input.id === 'db') {
    s.db = Number(input.value);
    $('output[for=db]').textContent = s.db + ' dBFS';
    input.setAttribute('aria-valuetext', s.db + ' desibel tam ölçek');
  }
  if (input.id === 'rssi') {
    s.rssi = Number(input.value);
    $('output[for=rssi]').textContent = strengthName(s.rssi) + ' · ' + s.rssi + ' dBm';
    $('.deviceHero + div .bars').outerHTML = bars(strength(s.rssi));
    input.setAttribute('aria-valuetext', s.rssi + ' dBm');
    $('#trend').textContent =
      s.rssi === s.target.rssi
        ? 'Başlangıç düzeyi.'
        : s.rssi > s.target.rssi
          ? 'Sinyal başlangıca göre güçlendi. Bu bölgeyi tekrar kontrol et.'
          : 'Sinyal başlangıca göre zayıfladı. Önceki bölgeyi tekrar kontrol et.';
  }
});
listen('submit', (e) => {
  e.preventDefault();
  const form = e.target;
  if (form.id === 'filters') {
    s.sort = $('#sort').value;
    s.filter = $('#filter').value;
    if (!devicesFor(c.devices, s).some((d) => d.id === s.tracked)) s.tracked = s.reference = null;
    close();
    render('[data-do=filters]');
    announce($('.count').textContent + ' cihaz listelendi.');
    return;
  }
  const place = form.elements.place;
  if (!place) return;
  const fail = (msg) => {
    place.setCustomValidity(msg);
    place.reportValidity();
  };
  if (!place.value.trim()) return fail('Bir bölge adı gir.');
  if (form.id === 'sample') {
    s.audio = sample(s.audio, place.value, s.db, s.audio.epoch);
    render('#sample input');
    announce('Ölçüm eklendi. ' + s.db + ' desibel tam ölçek.');
  }
  if (form.id === 'zone') {
    const next = addZone(s.zones, place.value);
    if (next === s.zones) return fail('Bu bölge zaten listede.');
    s.zones = next;
    render('#zone input');
    announce('Bölge eklendi.');
  }
});
setInterval(() => {
  const clock = $('#clock');
  if (document.hidden || dialog.open || !clock || !s.running || s.scenario === 'denied') return;
  clock.textContent = duration(++s.elapsed);
  const panel = $('#readings');
  if (!panel) return;
  const list = devicesFor(c.devices, s);
  const device = trackedDevice(s, list);
  if (!device) return;
  // Retain the picker, button focus and scroll position while updating the demo.
  panel.innerHTML = readings(s, device, c.signalOffsets);
  for (const d of list) {
    const el = $('[data-do="device:' + d.id + '"] .signal');
    if (el) el.outerHTML = signal({ ...d, rssi: traceFor(d, s.elapsed, c.signalOffsets).at(-1) });
  }
}, 1000);
listen('visibilitychange', () => {
  if (document.hidden) stopSpeech();
});
window.addEventListener('pagehide', stopSpeech);
apply();
if (!location.hash) history.replaceState(null, '', '#tarama');
followURL();
