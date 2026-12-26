export const initialPrefs = {
  theme: 'dark',
  size: 100,
  contrast: false,
  reduce: false,
  noColor: false,
  captions: true,
  description: true,
  remember: true,
};
export function normalizedPrefs(raw = {}) {
  const p = { ...initialPrefs };
  if (raw && ['dark', 'light', 'auto'].includes(raw.theme)) p.theme = raw.theme;
  if ([100, 125, 150, 175, 200].includes(raw?.size)) p.size = raw.size;
  for (const k of Object.keys(p))
    if (typeof p[k] === 'boolean' && typeof raw?.[k] === 'boolean') p[k] = raw[k];
  return p;
}
export const strength = (n) => (n >= -49 ? 4 : n >= -62 ? 3 : n >= -78 ? 2 : 1);
export const strengthName = (n) => ['', 'Zayıf', 'Orta', 'Güçlü', 'Çok güçlü'][strength(n)];
export function devicesFor(devices, { scenario, filter, sort }) {
  if (scenario !== 'near') return [];
  const list = devices.filter((d) => filter === 'all' || (filter === 'mic') === d.mic);
  return list.sort((a, b) => (sort === 'name' ? a.name.localeCompare(b.name, 'tr') : b.rssi - a.rssi));
}
export const duration = (seconds) =>
  [Math.floor(seconds / 60), seconds % 60].map((n) => String(n).padStart(2, '0')).join(':');
export const sourceName = {
  usb: 'USB alıcısı',
  remote: 'Uzaktaki alıcı',
  offline: 'Alıcıya erişilemiyor',
  wrong: 'iPhone mikrofonu',
  silent: 'Sessiz kanal',
  lost: 'Bağlantı kesildi',
};
export const canMeasure = (s) => s === 'usb' || s === 'remote';
export function sample(state, zone, value, token) {
  if (
    !canMeasure(state.source) ||
    token !== state.epoch ||
    !zone.trim() ||
    !Number.isFinite(value) ||
    value > 0 ||
    value < -100
  )
    return state;
  return { ...state, levels: [...state.levels, { zone: zone.trim(), value, source: state.source }] };
}
export function changeSource(state, source) {
  if (!Object.hasOwn(sourceName, source)) return state;
  return { ...state, source, epoch: state.epoch + 1, levels: [] };
}
export const strongest = (items) =>
  items.reduce((best, item) => (best && best.value >= item.value ? best : item), null);
export function measuredState() {
  return { epoch: 0, levels: [], source: 'usb' };
}
export function addZone(zones, title) {
  const text = title.trim();
  if (
    !text ||
    text.length > 60 ||
    zones.some((z) => z.title.toLocaleLowerCase('tr') === text.toLocaleLowerCase('tr'))
  )
    return zones;
  return [...zones, { title: text, done: false }];
}
