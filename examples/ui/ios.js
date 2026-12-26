import { btn } from './common.js?v=3';
import { icon } from './icons.js?v=3';
const previews = [
  ['tarama', 'Classic · Bluetooth', 'Radar, cihaz listesi ve taramayı duraklatma düğmesi.'],
  ['pro', 'Pro · Sinyal grafiği', 'Altın renkli sinyal kadranı, son 20 örnek ve referans düğmesi.'],
  ['pro-ses', 'Pro · Bölge karşılaştırması', 'Seçili USB alıcısı için ses düzeyi göstergesi ve bölge ekleme alanı.'],
  ['pro-elle', 'Pro · Kalan bölgeler', 'Yüzde 40 tamamlandı. Filtre ile kalan üç bölge gösterilebilir.'],
  ['cihaz', 'Cihaz ayrıntısı', 'Sinyal düzeyi, ses iletimi ve kayıt durumu birbirinden ayrı gösterilir.'],
  ['ses', 'Ses düzeyi', 'USB alıcısı seçili. İki bölgenin örnek ölçümleri karşılaştırılıyor.'],
  ['elle', 'Elle arama', 'Beş bölgenin ikisi kontrol edilmiş. Yeni bölge eklemek mümkün.'],
  ['kilavuz', 'Kılavuz', 'Sesli betimleme, altyazı ve yazılı anlatım seçenekleri.'],
  ['erisilebilirlik', 'Erişilebilirlik', 'Metin boyutu, görünüm, kontrast, hareket ve anlatım tercihleri.'],
  ['senaryo', 'Demo senaryoları', 'Alıcıya bağlı, bağlantısız ve izinsiz kullanım örnekleri.'],
  ['izin', 'İzin verilmediğinde', 'Bluetooth izni olmadan elle aramaya veya diğer senaryolara geçiş.'],
  ['acik', 'Açık görünüm', 'Açık renk paletinde aynı tarama ekranı.'],
  ['buyuk', 'Büyük metin', 'Büyük metinde arama yöntemleri alt alta gösterilir.'],
];
export function ios() {
  return `<div class="pagehead"><div class="heading"><h1 tabindex="-1">iOS tasarımları</h1></div>${btn('nav:scan', icon('back', 16) + 'Etkileşimli tasarıma dön', 'soft')}</div>
 <p class="previewIntro">SwiftUI ve Liquid Glass ile hazırlanan tasarımın iPhone 17 simülatöründeki görüntüleri. Tam boyut için bir ekran seç.</p>
 <div class="ios-grid">${previews.map(([file, name, desc]) => `<a href="ios/${file}.png?v=3" class="ios-shot"><img src="ios/${file}.png?v=3" loading="lazy" alt="${desc}" width="402" height="874"><h2>${name} ${icon('next', 16)}</h2></a>`).join('')}</div>`;
}
