import { icon, bars } from './icons.js';
import { analysis, referenceButton, viewSwitcher, audioStats } from './analysis.js';
import { radar } from './radar.js';
import { slider, btn, ib, safe, title, empty, art, field, check } from './common.js';
import {
  strength,
  strengthName,
  devicesFor,
  duration,
  sourceName,
  canMeasure,
  strongest,
  trackedDevice,
  traceFor,
} from '../domain/model.js?v=2';
export const signal = (d) =>
  `<span class="signal s${strength(d.rssi)}"><span class="sr">${strengthName(d.rssi)} sinyal. </span>${bars(strength(d.rssi))}<span>${d.rssi} <span class="unit">dBm</span></span></span>`;
const card = (d, watched) =>
  btn(
    'device:' + d.id,
    `${art(d)}<span class="item-copy"><strong>${d.name}</strong><small>${watched ? 'İzleniyor · ' : ''}${d.type}</small></span>${signal(d)}${icon('next', 16)}`,
    watched ? 'device watched' : 'device',
  );
const otherMethods = () =>
  `<div class="hint"><div class="intro">${icon('bulb', 22)}<span>Mikrofonun listede yok mu?</span></div>${btn('help', 'Diğer yöntemleri gör' + icon('arrow', 18), 'link')}</div>`;
function bluetooth(s, c) {
  const list = devicesFor(c.devices, s);
  const denied = s.scenario === 'denied',
    running = s.running && !denied;
  const watched = s.pro && trackedDevice(s, list);
  const inner = list.length
    ? list.map((d) => card(
        s.pro ? { ...d, rssi: traceFor(d, s.elapsed, c.signalOffsets).at(-1) } : d,
        watched?.id === d.id,
      )).join('')
    : denied
      ? empty(
          'bluetooth',
          'Bluetooth izni yok',
          'Ses düzeyini karşılaştırabilir ya da odanı elle kontrol edebilirsin.',
          btn('demo', 'Demoyu değiştir', 'soft'),
        )
      : s.scenario === 'empty'
        ? empty(
            'search',
            'Cihaz görünmüyor',
            'Bazı mikrofonlar başka bir cihaza bağlıyken sinyal yayımlamaz.',
            btn('help', 'Diğer yöntemler', 'soft'),
          )
        : empty(
            'filter',
            'Eşleşme yok',
            'Başka bir filtre dene.',
            btn('unfilter', 'Filtreyi temizle', 'soft'),
          );
  const status = denied ? 'İzin gerekli' : running ? 'Taranıyor' : 'Duraklatıldı';
  return `<div class="scanner grid">
  <section class="panel scope ${watched ? 'measuring' : ''} ${running ? 'active' : ''}" aria-label="Bluetooth taraması">
   <div class="scopeHead"><span class="status"><i></i>${status}</span><span class="time" role="timer" aria-label="Tarama süresi">${icon('timer', 17)}<span id="clock">${duration(s.elapsed)}</span></span></div>
   ${watched ? analysis(s, c, list, watched) : `<div class="plot">${denied ? empty('bluetooth', 'Bluetooth kapalı', 'Bu senaryoda Bluetooth kullanılamıyor.', '', 2) : radar(list, running)}</div>`}
   <div class="control-row">${watched ? referenceButton(s, watched) : ''}${denied ? btn('method:manual', icon('checklist') + 'Elle ara', 'primary') : btn('pause', icon(running ? 'pause' : 'play', 19) + (running ? c.labels.pause : c.labels.resume), 'primary', { 'aria-controls': 'devices' })}</div>
  </section>
  <section class="panel results" id="devices" aria-labelledby="list-title">
   <div class="resultsHead"><h2 id="list-title">Bulunan cihazlar <span class="count">${list.length}</span></h2>
   ${ib('filters', 'filter', c.labels.filters, s.filter !== 'all' || s.sort !== 'signal' ? 'on' : '')}</div>
   <div class="devices">${inner}</div>
   <div class="listnote">${icon('info', 16)}<span>${s.filter !== 'all' ? (s.filter === 'mic' ? 'Yalnızca mikrofonlar gösteriliyor.' : 'Yalnızca diğer cihazlar gösteriliyor.') : s.sort === 'name' ? 'Cihaz adına göre sıralandı.' : 'Sinyal gücüne göre sıralandı.'}</span></div>
  </section></div>${otherMethods()}`;
}
const doneButtons = (c) =>
  `<div class="actions">${btn('found', icon('check') + c.labels.found, 'primary')}${btn('finish', c.labels.stop, 'ghost')}</div>`;
function audio(s, c) {
  const a = s.audio,
    can = canMeasure(a.source),
    best = strongest(a.levels);
  const warn = {
    wrong: 'Telefonun kendi mikrofonu seçildi. Hedef alıcıyı seçmeden ölçüm yapılmaz.',
    offline: 'Uzak alıcıya erişim yok. İletim ve kayıt durumu bilinmiyor.',
    silent: 'Seçili kanal sessiz. Bu durum yerel kaydın durduğunu göstermez.',
    lost: 'Bağlantı kesildi. Önceki ölçümler kaldırıldı. Yeniden bağlanmak için girişi seç.',
  };
  return `<div class="grid plain">
 <section class="panel pad stack"><h2>Alıcıyla karşılaştır</h2>
 ${field('Ses girişi', 'source', Object.entries(sourceName), a.source)}
 ${
   can
     ? `<p>${a.source === 'usb' ? 'USB üzerinden 1. kanal seçildi.' : 'İzinli uzak alıcıdan 1. kanalın düzeyi paylaşılıyor.'} Her bölgede aynı sesi tekrarla.</p>
 <div class="levelbox"><div class="levelhead"><strong>Demo seviyesi</strong><output for="db">${s.db} dBFS</output></div>
 ${slider(`<input id="db" aria-label="Demo ses düzeyi" type="range" min="-80" max="-5" value="${s.db}" aria-valuetext="${s.db} desibel tam ölçek">`, 'db', 'Demo ses düzeyini')}<div class="ends"><span>Düşük</span><span>Yüksek</span></div></div>
 <form id="sample" class="stack"><label class="field">Bölge adı<input name="place" maxlength="50" required placeholder="Ör. Kanepe" autocomplete="off"></label><button class="primary">${icon('plus')}Ölçümü ekle</button></form>`
     : `<div class="warning">${icon('info')}<p>${warn[a.source]}</p></div>${btn('method:manual', 'Elle aramaya geç', 'soft')}`
 }
 </section><section class="panel pad stack"><h2>Ölçümler <span class="count">${a.levels.length}</span></h2>
 ${s.pro && can ? audioStats(a.levels) : ''}
 ${best ? `<p>En güçlü ölçüm <strong>${safe(best.zone)}</strong> bölgesinde. ${a.levels.length < 2 ? 'Başka bir noktayla karşılaştır.' : 'Sonucu ikinci turda kontrol et.'}</p>${a.levels.map((l, i) => `<div class="row"><span>${safe(l.zone)}</span><strong>${l.value} dBFS</strong>${ib('del:' + i, 'close', safeLabel(l.zone, i))}</div>`).join('')}` : empty('wave', 'Henüz ölçüm yok', 'Farklı bölgelerdeki örnek ses düzeylerini burada karşılaştır.', '')}
 ${doneButtons(c)}</section></div>`;
}
function safeLabel(zone, i) {
  return i + 1 + '. ölçümü sil, ' + zone;
}
function manual(s, c) {
  const n = s.zones.filter((z) => z.done).length;
  const onlyPending = s.pro && s.onlyPending;
  const left = s.zones.length - n;
  return `<div class="grid plain"><section class="panel pad stack"><h2>Arama bölgeleri <span class="count">${n}/${s.zones.length}</span></h2>
 <progress max="${s.zones.length}" value="${n}" aria-label="Kontrol edilen bölgeler"></progress>
 ${s.pro ? `<div class="levelhead"><strong>%${Math.round(100 * n / s.zones.length)} tamamlandı</strong>
  ${btn('pending', icon(onlyPending ? 'check' : 'filter', 17) + 'Kalanlar (' + left + ')', 'soft', { 'aria-pressed': onlyPending })}</div>` : ''}
 ${onlyPending && !left ? '<p>Listede kontrol edilmemiş bölge kalmadı.</p>' : ''}
 <div>${s.zones.map((z, i) => onlyPending && z.done ? '' : `<label class="zone"><input type="checkbox" data-zone="${i}" ${z.done ? 'checked' : ''}><span>${safe(z.title)}</span></label>`).join('')}</div>
 <form id="zone" class="stack"><label class="field">Yeni bölge<input name="place" placeholder="Ör. Kitaplık" maxlength="60" required autocomplete="off"></label><button class="soft">${icon('plus')} Bölge ekle</button></form></section>
 <section class="panel pad stack"><span class="emblem">${icon('search', 30)}</span>
 <h2>${n === s.zones.length ? 'Tüm bölgeler kontrol edildi' : 'Sinyal olmadan ara'}</h2>
 <p>Mikrofon, bağlantı kurmadan kendi belleğine kayıt yapabilir. Kapalı cihazlar için de aynı listeyi kullanabilirsin.</p>
 <ul class="tips"><li>Son kullandığın kıyafetin yakasını ve ceplerini kontrol et.</li><li>Küçük parçalar için yüzeyleri yandan aydınlat.</li><li>Vericiyi bulduysan kabloyu kapsüle kadar izle.</li></ul>
 ${doneButtons(c)}</section></div>`;
}
export function scan(s, c) {
  const seg = `<div role="group" aria-label="Arama yöntemi" class="methods">${c.methods.map(([id, t, i]) => btn('method:' + id, icon(i, 19) + t, '', { 'aria-pressed': s.method === id })).join('')}</div>`;
  return `<div class="pagehead">${title('Mikrofon ara', viewSwitcher(s.pro))}${seg}</div>${{ bluetooth, audio, manual }[s.method](s, c)}`;
}
export function history(s, c) {
  const items = s.history;
  return `<div class="pagehead">${title('Arama geçmişi')}${items.length ? btn('clear', icon('trash', 18) + 'Geçmişi temizle', 'soft') : ''}</div>
 <section class="panel pad history">${
   !items.length
     ? empty(
         'history',
         'Henüz tamamlanmış arama yok',
         s.prefs.remember
           ? 'Bitirdiğin demo aramaları bu tarayıcıda listelenir.'
           : 'Ayarlar bölümünden yerel geçmişi açabilirsin.',
         btn('nav:scan', 'Aramaya dön', 'primary'),
         2,
       )
     : items
         .map(
           (h) =>
             `<div class="historyRow"><span class="emblem">${icon(h.found ? 'check' : 'history', 24)}</span><div class="item-copy"><strong>${safe(h.name)}</strong><small>${safe(h.detail)} · ${new Date(h.time).toLocaleString('tr-TR', { dateStyle: 'medium', timeStyle: 'short' })}</small></div><span class="tag">${h.found ? 'Bulundu' : 'Sonlandırıldı'} · Demo</span></div>`,
         )
         .join('')
 }</section>`;
}
export function guide(s, c) {
  const cue = c.guide[s.step];
  return `<div class="pagehead">${title('Arama kılavuzu')}${btn('nav:scan', icon('radar') + 'Taramaya dön', 'soft')}</div>
 <div class="grid plain"><section class="panel pad stack lesson"><div class="lessonArt" aria-hidden="true">${cue.icon === 'bars' ? bars(4) + bars(1) : cue.icon === 'radar' ? '<div class="mini">' + icon('radar', 38) + '<strong>DJI Mic 2</strong>' + bars(4) + '</div>' : cue.icon === 'wave' ? '<div class="mini level-demo"><strong>1. kanal</strong><span></span></div>' : '<div class="mini">' + icon('checklist', 32) + '<strong>Kanepe</strong></div>'}</div>
 <small>Adım ${s.step + 1} / ${c.guide.length}</small><h2>${cue.name}</h2><p>${cue.speech}</p>
 <div class="actions">${btn('prev', icon('back', 16) + 'Önceki', 'soft', s.step === 0 ? { disabled: '' } : {})}${btn(s.step === 3 ? 'nav:scan' : 'next', (s.step === 3 ? 'Taramaya geç' : 'Sonraki') + icon('next', 16), 'primary')}</div>
 </section>
 <section class="panel pad stack"><h2>Sesli anlatım</h2><p>Her adımı kendi hızında dinle. Görsel betimleme, ekrandaki ipuçlarını da anlatır.</p>
 ${check('description', 'Sesli betimleme', s.prefs.description)}${check('captions', 'Altyazılar', s.prefs.captions)}
 ${btn('speak', icon('speaker') + 'Adımı dinle', 'soft')}<p id="speechStatus" hidden></p>
 <details><summary>Yazılı anlatım</summary>${c.guide.map((q, i) => `<h3>${i + 1}. ${q.name}</h3><p>${q.speech} ${q.description}</p>`).join('')}</details>
 <details><summary>Pro modunu nasıl kullanırım?</summary><p>Bluetooth’ta cihaz adından bir hedef seç. Grafik son 20 örneği gösterir. Referans al düğmesiyle bir noktadaki sinyali işaretle. Başka bir noktada kaç dB değiştiğini oku. Ses düzeyinde iki ölçümü karşılaştırabilir, elle aramada kalan bölgeleri süzebilirsin. Tüm sinyaller örnektir.</p></details>
 <details><summary>Radar neyi gösterir?</summary><p>Her nokta bir demo cihazına karşılık gelir. Yön ve mesafe temsilidir. Sinyalin güçlenmesi görünen cihazın kayıt yaptığı anlamına gelmez.</p></details>
 <details><summary>Gerçek cihaz aranıyor mu?</summary><p>Bu demo örnek veriler kullanır. Telefonun mikrofonuna ve Bluetooth’a erişmez.</p></details>
 </section></div>`;
}
