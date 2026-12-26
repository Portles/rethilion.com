import { icon } from './icons.js?v=3';
export const safe = (v) =>
  String(v)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
export const attr = (n, v) => (v === undefined ? '' : ` ${n}="${safe(v)}"`);
export const btn = (action, text, cls = '', params = {}) =>
  `<button type="button" class="${cls}" data-do="${action}"${Object.entries(params)
    .map(([n, v]) => attr(n, v))
    .join('')}>${text}</button>`;
export const ib = (action, name, label, cls = '') =>
  btn(action, icon(name, 21), 'icon-btn ' + cls, { 'aria-label': label, title: label });
export const field = (label, id, options, current) =>
  `<label class="field"><span>${label}</span><span class="select"><span class="value" aria-hidden="true">${safe(options.find(([v]) => v === current)?.[1] ?? '')}</span>${icon('down', 18)}<select id="${id}">${options.map(([v, t]) => `<option value="${v}" ${v === current ? 'selected' : ''}>${safe(t)}</option>`).join('')}</select></span></label>`;
export const check = (key, label, yes, sub = '') =>
  `<label class="switch"><span>${label}${sub ? `<small>${sub}</small>` : ''}</span><input role="switch" data-pref="${key}" type="checkbox" ${yes ? 'checked' : ''}></label>`;
export const title = (name, act = '') => `<div class="heading"><h1 tabindex="-1">${name}</h1>${act}</div>`;
export const empty = (i, title, txt, act, level = 3) =>
  `<div class="empty"><span class="emblem">${icon(i, 32)}</span><h${level}>${title}</h${level}><p>${txt}</p>${act}</div>`;
export const art = (d) => `<span class="product"><img alt="" src="assets/${d.id}.svg"></span>`;

export function slider(input, key, name) {
  return (
    '<div class="slider">' +
    ib('less:' + key, 'minus', name + ' azalt') +
    input +
    ib('more:' + key, 'plus', name + ' artır') +
    '</div>'
  );
}
