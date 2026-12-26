import { btn, safe, art } from './common.js';
import { icon } from './icons.js';
import { stats, strengthName, traceFor } from '../domain/model.js?v=2';

export function viewSwitcher(pro) {
  return `<div class="view-switch" role="group" aria-label="Arama modu">
    ${btn('mode:classic', 'Classic', '', { 'aria-pressed': !pro })}
    ${btn('mode:pro', icon('wave', 16) + 'Pro', '', { 'aria-pressed': pro })}
  </div>`;
}

function chart(samples, base) {
  const points = samples.map((v, i) => [i * 20, (base + 4 - v) * 12]);
  const path = 'M' + points.map((point) => point.join(' ')).join(' L');
  const end = points.at(-1)[1];
  return `<div class="trace" aria-hidden="true">
   <div class="scale"><span>${base + 4}</span><span>${base}</span><span>${base - 4}</span></div>
   <svg viewBox="0 0 380 96" preserveAspectRatio="none">
    <defs><linearGradient id="fade" x2="0" y2="1">
      <stop stop-color="currentColor" stop-opacity=".46"/>
      <stop offset="1" stop-color="currentColor" stop-opacity=".02"/>
    </linearGradient></defs>
    <path d="M0 0H380M0 48H380M0 96H380M95 0V96M190 0V96M285 0V96" stroke="currentColor" stroke-opacity=".32" stroke-dasharray="3 4" fill="none"/>
    <path d="${path} L380 96H0Z" fill="url(#fade)"/>
    <path d="${path}" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.8" fill="none" vector-effect="non-scaling-stroke"/>
   </svg><i style="top:${end / 96 * 100}%"></i>
  </div>`;
}

export function readings(s, device, offsets) {
  const samples = traceFor(device, s.elapsed, offsets);
  const current = samples.at(-1);
  const { low, mean, high } = stats(samples);
  const reference = s.reference?.id === device.id ? s.reference.value : null;
  const delta = current - (reference ?? current);
  const detail = reference === null
    ? strengthName(current)
    : (delta === 0 ? 'Değişmedi' : Math.abs(delta) + ' dB ' + (delta > 0 ? 'güçlendi' : 'zayıfladı'));
  return `<div class="reading"><div><strong>${current}</strong> dBm</div>
     <div class="comparison"><strong>${detail}</strong>
       <small>${reference === null ? 'Son 20 örnek' : 'Referans ' + reference + ' dBm'}</small>
     </div></div>
    ${chart(samples, device.rssi)}
    <span class="sr">En eskiden en yeniye, dBm. ${samples.join(', ')}.</span>
    <div class="metrics">${[['En düşük', low], ['Ortalama', mean], ['En yüksek', high]].map(([name, val]) =>
      `<div><small>${name}</small><strong>${val} <span>dBm</span></strong></div>`).join('')}</div>`;
}

export function analysis(s, c, list, device) {
  return `<div class="analysis">
    <div class="watch">
      ${art(device)}
      <label><span class="watch-name">${safe(device.name)} ${icon('down', 16)}</span>
        <small>RSSI · Demo sinyali</small>
        <select id="track" aria-label="Sinyali izlenen cihaz">${list.map((d) =>
          `<option value="${safe(d.id)}" ${d.id === device.id ? 'selected' : ''}>${safe(d.name)}</option>`).join('')}</select>
      </label>
    </div>
    <div id="readings" role="group" aria-label="Sinyal gücü, son 20 demo örneği">${readings(s, device, c.signalOffsets)}</div>
  </div>`;
}
export function referenceButton(s, device) {
  const active = s.reference?.id === device.id;
  return btn('reference', icon(active ? 'reset' : 'plus', 18) + (active ? 'Referansı sil' : 'Referans al'), 'soft');
}

export function audioStats(levels) {
  const summary = stats(levels.map((l) => l.value));
  if (levels.length < 2) return '<p class="compare-tip">Farkı görmek için iki ölçüm ekle.</p>';
  return `<div class="audio-stats"><div class="levelhead"><strong>Seviye farkı</strong><strong>${summary.spread} dB</strong></div>
    <small>En yüksek ve en düşük ölçüm arasındaki fark</small>
    ${levels.slice().sort((a,b) => b.value - a.value).map((l) => `<div class="levelhead"><span>${safe(l.zone)}</span>
      <strong>${l.value === summary.high ? 'En yüksek' : l.value - summary.high + ' dB'}</strong></div>
      <div class="level-track" aria-hidden="true"><div style="width:${100 + l.value}%"></div></div>`).join('')}
   </div>`;
}
