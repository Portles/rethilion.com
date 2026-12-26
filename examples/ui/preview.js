// Only screenshots are shared. StoreKit grants access in the iPhone app.
import { btn, ib } from './common.js?v=3';
import { icon } from './icons.js?v=3';
const examples = {
  bluetooth: ['pro', 'Sinyal analizi', 'trace', 'Son 20 örneği izle, iki noktadaki sinyali karşılaştır.', 'Sinyal kadranı, son 20 örneğin grafiği ve referans kontrolü.'],
  audio: ['pro-ses', 'Ses düzeyi', 'wave', 'Alıcı düzeyini bölgeler arasında karşılaştır.', 'USB alıcısı için ses düzeyi göstergesi ve ölçüm formu.'],
  manual: ['pro-elle', 'Bölge takibi', 'checklist', 'Kontrol ettiğin yerleri işaretle, kalanlara odaklan.', 'Yüzde 40 tamamlanan arama, üç bölge kaldı.'],
};
export function feature(dialog, id) {
  if (!Object.hasOwn(examples, id)) return '';
  dialog.querySelectorAll('.feature').forEach(el => {
    el.setAttribute('aria-pressed', String(el.dataset.do === 'preview:' + id));
  });
  dialog.querySelector('#phone').innerHTML = phone(id);
  return examples[id][1] + ' önizlemesi. ' + examples[id][4];
}
function phone(id) {
  const [file, name, , , description] = examples[id];
  return '<a class="preview-image" href="ios/' + file + '.png?v=3" aria-label="' + name + ' ekranını tam boyutta aç">' +
    '<img src="ios/' + file + '.png?v=3" alt="' + description + '" width="402" height="874">' +
    '<span class="lens-icon">' + icon('expand',17) + '</span></a>';
}
const contours = '<svg class="contours" viewBox="0 0 1080 720" preserveAspectRatio="none" aria-hidden="true">' +
  '<defs><linearGradient id="filament" x2="1" y2="0"><stop stop-color="#d7a060" stop-opacity="0"/><stop offset=".4" stop-color="#e5ab69" stop-opacity=".22"/><stop offset=".75" stop-color="#ffe3b5"/><stop offset="1" stop-color="#cc8649" stop-opacity=".17"/></linearGradient></defs>' +
  '<g stroke="url(#filament)" fill="none" stroke-width=".8">' +
  Array.from({length:64},(_,i) => '<path d="M-10 '+(690+2*i)+' C500 '+(645-7*i)+' 565 '+(780-i*7)+' 780 '+(248+2.4*i)+' S1055 '+(112+2*i)+' 1160 '+(30+5*i)+'"/>').join('') +
  '</g></svg>';
export function preview(method) {
  const chosen = Object.hasOwn(examples, method) ? method : 'bluetooth';
  const rows = Object.entries(examples).map(([id,[,name,glyph,text]]) =>
    btn('preview:' + id, icon(glyph,23) + '<span><strong>' + name + '</strong><small>' +
      text + '</small></span>' + icon('next', 16),'feature',
      { 'aria-pressed': chosen === id, 'aria-controls': 'phone' })).join('');
  return '<div class="presentation">' + contours +
    ib('close','close','Kapat','exit-showcase') +
    '<div class="pitch"><span class="edition">' + icon('wave',23) + 'iOS ÖNİZLEMESİ</span>' +
    '<h2 id="sheetTitle">Sona <em>Pro</em></h2>' +
    '<p class="lead">Sinyali adım adım takip et.</p></div>' +
    '<div class="features" role="group" aria-label="Pro ekranlarını önizle">' + rows + '</div>' +
    '<div class="subscription-note"><strong>' + icon('lock',17) + 'Yalnızca abonelikle</strong>' +
    '<p>Pro, iOS uygulamasında aboneliğin doğrulandığında açılır. Bu web demosunda satın alma yapılamaz.</p></div>' +
    '<div id="phone">' + phone(chosen) + '</div></div>';
}
