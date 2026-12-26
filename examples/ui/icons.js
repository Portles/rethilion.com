const paths = {
  lock: 'M7 10V7a5 5 0 0 1 10 0v3M6 10h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM12 14v3',
  trace: 'M3 17l5-6 5 3 8-10M3 21h18M16 4h5v5',
  expand: 'M14 3h7v7M10 21H3v-7M21 3l-7 7M3 21l7-7',
  phone: 'M8 2h8q3 0 3 3v14q0 3-3 3H8q-3 0-3-3V5q0-3 3-3M10 5h4m-4 14h4',
  radar: 'M20.4 8.7a9 9 0 1 1-5.1-5.1 M16.7 12a4.7 4.7 0 1 1-4.7-4.7 M12 12 21 3 M12 12h.01',
  history: 'M3 5v5h5 M3.4 10A8.9 8.9 0 1 1 4 16 M12 7v5l3.2 1.8',
  book: 'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
  access:
    'M21.7 12a9.7 9.7 0 1 1-19.4 0 9.7 9.7 0 1 1 19.4 0 M12 6.5v.4 M7.1 9.5q4.9 1.4 9.8 0 M12 10.3v3.5 M9.3 17.7 12 13l2.7 4.7',
  gear: 'M9.5 3.8 10.4 2h3.2l.9 1.8 1.9.8 2-.6 2.2 2.3-.6 2 .8 1.8 1.5.9v2.8l-1.7.9-.7 1.8.5 1.9-2.2 2.1-2-.6-1.8.8-.8 1.5h-3.2l-.8-1.6-1.9-.8-2 .6-2.1-2.2.6-1.9-.9-1.9-1.6-.9v-3.1l1.7-.9.8-1.8-.5-1.9L6 3.7l1.8.7z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
  bluetooth: 'M5 6 18 17l-6 5V2l6 5L5 18',
  wave: 'M2 10v4m5-9v14m5-17v20m5-16v12m5-9v6',
  checklist: 'M10 5h11M10 12h11M10 19h11M2 5l1.6 1.5L6.4 3M2 12l1.6 1.5L6.4 10M2 19l1.6 1.5L6.4 17',
  hand: 'M4 13c-2-2 .1-4.1 1.8-2l2 2V6a1.4 1.4 0 1 1 2.8 0v5-7a1.4 1.4 0 1 1 2.8 0v7-6a1.4 1.4 0 1 1 2.8 0v6-3.6a1.4 1.4 0 1 1 2.8 0V15a7 7 0 0 1-12 4z',
  mic: 'M8.4 5.6a3.6 3.6 0 1 1 7.2 0v5a3.6 3.6 0 1 1-7.2 0z M5 10.7a7 7 0 0 0 14 0M12 18v4m-3 0h6',
  down: 'm6 9 6 6 6-6',
  next: 'm9 5 7 7-7 7',
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  back: 'm15 5-7 7 7 7',
  timer: 'M12 6v6l3.5 2 M21.3 12a9.3 9.3 0 1 1-18.6 0 9.3 9.3 0 1 1 18.6 0',
  flask: 'M9 3h6M10 3v6L3.8 18A2 2 0 0 0 5.6 21h12.8a2 2 0 0 0 1.8-3L14 9V3M7 14h10',
  filter:
    'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2.2 2.2 0 1 1-4.4 0 2.2 2.2 0 1 1 4.4 0M17.4 17a2.2 2.2 0 1 1-4.4 0 2.2 2.2 0 1 1 4.4 0',
  reset: 'M4 4v5h5 M4 9a8.5 8.5 0 1 1 0 6',
  check: 'm4.4 12.8 5 5L20 6.5',
  close: 'M6 6l12 12M18 6 6 18',
  plus: 'M4 12h16M12 4v16',
  minus: 'M4 12h16',
  pause: 'M8 6v12M16 6v12',
  play: 'M6 4v16l13-8z',
  info: 'M12 11v5m0-9v.2 M21.3 12a9.3 9.3 0 1 1-18.6 0 9.3 9.3 0 1 1 18.6 0',
  bulb: 'M9 18c0-3.4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5.6-4 9z M10 21.5h4 M12 17V12l-2-2m2 2 2-2',
  bars: 'M4 20v-3M9 20v-7M14 20V9M19 20V5',
  speaker: 'M3 9h4l5-5v16l-5-5H3z M15 9q3 3 0 6m3-9q6 6 0 12',
  trash: 'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
  help: 'M9 9c0-3.6 6-3.6 6-.3 0 2.3-3 2.2-3 4.3m0 3v.3 M21.3 12a9.3 9.3 0 1 1-18.6 0 9.3 9.3 0 1 1 18.6 0',
  shield: 'M12 2 4 5v6q0 7 8 11 8-4 8-11V5z M8.5 11.5 11 14l4.5-5',
  search: 'M17 17l4 4M18 10.5A7.5 7.5 0 1 1 3 10.5 7.5 7.5 0 1 1 18 10.5Z',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
};
export const icon = (name, sz = 20) =>
  `<svg class="ico" width="${sz}" height="${sz}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="${name === 'pause' || name === 'bars' ? 3.5 : 1.8}" fill="${name === 'play' ? 'currentColor' : 'none'}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${paths[name]}"/></svg>`;
export function bars(n) {
  return `<svg width="23" height="20" class="bars" viewBox="0 0 23 20" aria-hidden="true">${[6, 10, 14, 18].map((h, i) => `<rect x="${1 + i * 6}" width="3.5" y="${19 - h}" height="${h}" rx="1.35" fill="currentColor" opacity="${i < n ? 1 : 0.23}"/>`).join('')}</svg>`;
}
