import { icon } from './icons.js';
const ticks = Array.from(
  { length: 144 },
  (_, i) =>
    `<path d="M200 ${i % 6 === 0 ? 6 : 9}V${i % 6 === 0 ? 16 : 13}" transform="rotate(${2.5 * i} 200 200)" opacity="${i % 6 === 0 ? 0.82 : 0.42}"/>`,
).join('');
const rings = [49, 89, 133, 178]
  .map((r, i) => `<circle cx="200" cy="200" r="${r}" opacity="${[0.6, 0.52, 0.48, 0.72][i]}"/>`)
  .join('');
// Açılar görsel yerleşimdir. RSSI gerçek bir açı veya menzil vermez.
export function radar(list, active) {
  const lights = list
    .map((d, i) => {
      const t = (d.angle * Math.PI) / 180;
      return `<span class="blip b${i}" style="left:${50 + (Math.sin(t) * d.radius) / 4}%;top:${50 - (Math.cos(t) * d.radius) / 4}%"></span>`;
    })
    .join('');
  return `<div class="radar ${active ? 'spin' : 'halt'}" aria-hidden="true">
  <div class="disk"></div>
  <div class="sweep"></div>
  <svg viewBox="0 0 400 400" class="polar" fill="none" stroke="currentColor">
   <g stroke-width="1.15">${ticks}</g>
   <g class="rings">${rings}</g>
   <path stroke-dasharray="2 5" stroke-width="1" d="M200 22v356M22 200h356M74 74l252 252M74 326 326 74" opacity=".42"/>
   <path stroke-width="2" d="M197 22h6M197 378h6M22 197v6M378 197v6" opacity=".95"/>
  </svg>
  ${lights}
  <div class="core">${icon('mic', 35)}</div>
 </div>`;
}
