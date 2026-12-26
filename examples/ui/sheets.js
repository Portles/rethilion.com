import { icon, bars } from './icons.js?v=3';
import { slider, btn, ib, field, check, art } from './common.js?v=3';
import { strength, strengthName } from '../domain/model.js?v=3';
const actions = (html) => `<div class="actions end">${html}</div>`;
function sheet(c, title, body) {
  return `<div class="sheethead"><h2 id="sheetTitle">${title}</h2>${ib('close', 'close', c.labels.close)}</div><div class="sheetbody stack">${body}</div>`;
}
export function modal(id, s, c) {
  const p = s.prefs;
  switch (id) {
    case 'access':
      return sheet(
        c,
        c.labels.access,
        field(
          'Metin boyutu',
          'size',
          [100, 125, 150, 175, 200].map((n) => [n, '%' + n]),
          p.size,
        ) +
          field(
            'Görünüm',
            'theme',
            [
              ['dark', 'Koyu'],
              ['light', 'Açık'],
              ['auto', 'Sistem'],
            ],
            p.theme,
          ) +
          check('contrast', 'Kontrastı artır', p.contrast) +
          check('noColor', 'Renk olmadan ayırt et', p.noColor, 'Sinyal gücünü sözcüklerle de gösterir.') +
          check('reduce', 'Hareketi azalt', p.reduce, 'Radar dönüşünü ve geçişleri durdurur.') +
          check('captions', 'Altyazılar', p.captions, 'Kılavuzda konuşulan metni gösterir.') +
          check('description', 'Sesli betimleme', p.description, 'Kılavuzdaki görselleri Türkçe anlatır.') +
          `<p>VoiceOver ve Sesle Denetim için cihazının erişilebilirlik ayarlarını kullanabilirsin.</p>` +
          actions(btn('defaults', 'Varsayılana dön', 'ghost') + btn('close', 'Bitti', 'primary')),
      );
    case 'settings':
      return sheet(
        c,
        c.labels.settings,
        `<h3>Sona</h3><p>Sona tasarım prototipi. Tarama sonuçları, sinyaller ve ses düzeyleri örnektir. Gerçek sensörler kullanılmaz.</p>` +
          check(
            'remember',
            'Arama geçmişini sakla',
            p.remember,
            'Son 30 demo aramasını bu tarayıcıda tutar. Kapatmak, önceki kayıtları silmez.',
          ) +
          btn('access', icon('access') + 'Erişilebilirlik' + icon('next', 16), 'rowlink') +
          btn('subscribe', icon('lock') + 'Sona Pro’yu incele' + icon('next', 16), 'rowlink') +
          btn('demo', icon('flask') + 'Demo senaryosu' + icon('next', 16), 'rowlink') +
          btn('nav:history', icon('history') + 'Arama geçmişi' + icon('next', 16), 'rowlink') +
          btn('close', 'Bitti', 'primary'),
      );
    case 'demo':
      return sheet(
        c,
        'Demo senaryosu',
        `<p>Tarama ve alıcı değerleri örnektir. Gerçek cihazlara bağlanılmaz. Radar yön veya mesafe göstermez.</p>` +
          `<div class="choices">${c.scenes.map(([v, title, txt]) => btn('scene:' + v, `<span>${title}<small>${txt}</small></span>${s.scenario === v ? icon('check') : ''}`, 'choice', { 'aria-pressed': s.scenario === v })).join('')}</div>`,
      );
    case 'filters':
      return sheet(
        c,
        'Filtrele ve sırala',
        `<form class="stack" id="filters">${field(
          'Cihaz türü',
          'filter',
          [
            ['all', 'Tüm cihazlar'],
            ['mic', 'Mikrofonlar'],
            ['other', 'Diğer cihazlar'],
          ],
          s.filter,
        )}${field(
          'Sıralama',
          'sort',
          [
            ['signal', 'En güçlü sinyal'],
            ['name', 'Cihaz adı'],
          ],
          s.sort,
        )}
 ${actions(btn('unfilter', 'Sıfırla', 'ghost') + '<button class="primary">Uygula</button>')}</form>`,
      );
    case 'device': {
      const d = s.target;
      return sheet(
        c,
        d.name,
        `<div class="deviceHero">${art(d)}<strong>${d.type} · Demo</strong></div>
 <div class="levelbox stack"><div class="levelhead">${bars(strength(s.rssi))}<output for="rssi">${strengthName(s.rssi)} · ${s.rssi} dBm</output></div>
 <label class="field" for="rssi">Demo sinyalini değiştir</label>${slider(`<input type="range" id="rssi" value="${s.rssi}" min="-95" max="-30" aria-valuetext="${s.rssi} dBm">`, 'rssi', 'Demo sinyalini')}<div class="ends"><span>Zayıf</span><span>Güçlü</span></div></div>
 <p id="trend">Konumunu değiştirirken aynı cihazın sinyalini karşılaştır. Yön ve mesafe gösterilmez.</p>
 <div class="row"><span>Ses iletimi</span><strong>Bilinmiyor</strong></div><div class="row"><span>Yerel kayıt</span><strong>Bilinmiyor</strong></div>` +
          (d.mic
            ? btn('found', icon('check') + c.labels.found, 'primary')
            : btn('close', 'Listeye dön', 'primary')) +
          btn('finish', c.labels.stop, 'ghost'),
      );
    }
    case 'help':
      return sheet(
        c,
        'Diğer arama yöntemleri',
        `<p>Kapalı veya kendi belleğine kayıt yapan bir mikrofon, Bluetooth listesinde görünmeyebilir.</p>` +
          btn(
            'method:audio',
            icon('wave', 25) +
              '<span>Ses düzeyi<small>Alıcı kanalındaki değişimleri karşılaştır.</small></span>' +
              icon('next', 16),
            'rowlink',
          ) +
          btn(
            'method:manual',
            icon('checklist', 25) +
              '<span>Elle ara<small>Sinyal yoksa kontrol ettiğin yerleri işaretle.</small></span>' +
              icon('next', 16),
            'rowlink',
          ) +
          btn('nav:guide', 'Kılavuzu aç', 'soft'),
      );
    case 'clear':
      return sheet(
        c,
        'Geçmiş temizlensin mi?',
        '<p>Bu tarayıcıdaki tüm arama kayıtları silinecek. Bu işlem geri alınamaz.</p>' +
          actions(btn('close', 'Vazgeç', 'ghost') + btn('erase', 'Tümünü sil', 'primary danger')),
      );
    case 'success':
      return sheet(
        c,
        s.found ? 'Mikrofon bulundu' : 'Arama bitti',
        `<span class="emblem">${icon(s.found ? 'check' : 'history', 32)}</span><p>${s.found ? 'Mikrofonu bulduğunu onayladın.' : 'Aramayı tamamladın.'} ${s.saved ? 'Bu demo araması geçmişe eklendi.' : 'Bu arama kaydedilmedi.'}</p>` +
          btn('new', 'Yeni arama', 'primary') +
          btn('nav:history', 'Geçmişi aç', 'soft'),
      );
  }
}
