# Milky Sort · Üretim planı

iPhone için dikey, tek elle oynanan bir süt sıralama bulmacası. Mili’nin mandırasında katmanları ayır, siparişleri tamamla, kazandığın yıldızlarla çiftliği büyüt.

**Sürüm 1.0-plan.1 · 1 Ocak 2027 · Tasarım aşaması.** Bu dosya geliştirmenin başlangıç noktasıdır. Ekranların, içerik verisinin, metinlerin ve kabul senaryolarının tamamı aynı pakettedir. Uygulama, çevrimiçi servis, ücretli ürün ve mağaza kaydı oluşturulmadı.

[72 ekranı incele](screens.html#S05) · [120 bölümü incele](levels.html) · [Tasarım paketini indir](Milky-Sort.zip)

## 01 · Kararlar ve kapsam

| Durum | Karar | Sonuç |
|---|---|---|
| Kullanıcının belirlediği | Milky Sort, yalnız iPhone hedefi, SceneKit ve gerektiğinde doğrudan Metal | Swift projesi yalnız geliştirme talebi geldiğinde açılacak. |
| Kullanıcının belirlediği | Bölüm dışındaki sistemlerde Royal Match, görsel dilde verilen dört oyun referans | Benzer işlevlerin her biri için özgün isim, çizim, metin ve veri modeli kullan. |
| Çalışma varsayımı | Şişeler arasında aroma aktarma, hamle sınırı, her beşinci bölümde ek sipariş | Kullanıcı tercihi değişirse ilk olarak pano, bölüm ve öğretici verilerini birlikte sürümle. |
| Önerilen ilk sürüm | iOS 17+, Türkçe ve İngilizce, 120 bölüm, altı alan, isteğe bağlı çevrimiçi hesap, ücretsiz sezon, iki tüketilebilir paket | Alt sürüm, ağ maliyeti, ticari model, ad ve pazar uygunluğu kesinleştirilmeden App Store kaydı açma. |
| Kapsam dışı | Reklam, takip, rastgele ücretli sandık, abonelik, kişisel fotoğraf, serbest sohbet, konum ve kişiler erişimi | Gizlilik ve çocuk güvenliği yüzeyini daraltır. Liderlik ve hediye akışında yine engel ve rapor gerekir. |

Ürün hedefi, ilk açılıştan ilk anlaşılır döküşe en çok 20 saniyede ulaşmak, ilk siparişi 90 saniyede tamamlatmak ve ikinci oturumda mandıradaki değişimi oyuncuya hatırlatmaktır. Bunlar kullanıcı testi hedefleridir. Gerçek kullanıcı ölçümü henüz yok. Önce en az 10 katılımcıyla yönlendirmesiz testte sekizinin eğitim bölümünü tamamlayabildiğini ölç. İlk hata, tereddüt edilen düğme ve yanlış renk eşleşmesini kaydet. Üretim sürümüne otomatik izleme ekleme.

## 02 · İlk beş dakika

1. S01 kaydı denetler. İlk giriş S02’de Mili oyuncuyu karşılar. Üye olmadan başla. İzin isteme. S03’te sadece doğru kaynak ve hedefi vurgula.
2. Bölüm 1’de soldaki şişeden boş şişeye iki vanilya, ortadan sola iki çilek, ortadan son şişeye iki vanilya aktar. İlk şişe tamamlandığında kapak, ikincide zil ve yıldız görünür. S13’te 1 yıldız ve 50 altın ver. İlk kazançtan sonra bakiye 550 altın olur.
3. S05’te ilk görevin 2 yıldız istediğini göster. Bölüm 2 tamamlandığında ikinci yıldızı kazanıp S19’dan taş yolu döşe. İkinci oyundan sonra 600 altın ve görev harcaması sonrası 0 yıldız kalır.
4. Üçüncü bölüm nane aromasını ve iki boş şişeyi öğretir. Dördüncüde seri başlar. Beşincide ek şişe seçimi ve çilek siparişi açılır. İlk özel siparişi kaçıran oyuncu yine ilerler.
5. Sonraki oturumda sırasıyla bekleyen sonuç, kesintiye uğrayan tur ve ana ekranı değerlendir. Aynı anda tek katman aç. Duyuru, satın alma veya hediye penceresini açılışa yığma.

| Giriş yapılan bölüm | Açılan içerik | Yüzey |
|---|---|---|
| 1–3 | Eğitim, görev listesi, ikinci boş şişe | S02–S06, S19 |
| 4–6 | Seri, özel sipariş, ek şişe, tarifler, dükkân | S22, S51, S26, S36 |
| 8 ve 10 | Ücretsiz sezon, bireysel yarış | S55, S24 |
| 12 | Takım, yardım, arkadaşlar ve takım hedefi | S30–S35, S62, S25 |
| 120 tamamlanınca | Yayla Ligi ve ücretsiz alıştırma | S27 |

## 03 · Döküş sözleşmesi

**Pano.** Her şişe 4 ölçü alır. Dizgiler dipten üste okunur. Boş dizgi boş şişedir. Şişe numarası sol üstten sağa, sonra alt satıra, 1’den başlar. Her aroma tam dört kez bulunur. Bir şişe ancak dört ölçüsü de aynıysa kapanır. Kapalı şişe seçilemez. Ek şişeler dahil kalanların hepsi boşsa kazanılır.

**Seçim.** Tek dokunuş kaynağı 12 pt kaldırır. Aynı kaynağa dokunmak seçimi siler. Boş kaynak, kapalı şişe veya dolu hedefe ilişkin açıklama tek satırda ve VoiceOver duyurusuyla verilir. Boş hedef geçerlidir. Hedef doluysa veya üst aroması farklıysa seçim sürer, hak düşmez. Tek aromalı yarım şişeyi boş diğerine taşımak gereksiz olsa da geçerli bir hamledir. Çözüm aramasında bu eşdeğer değişim atlanabilir.

**Aktarım.** Üstteki aynı aroma grubunun boyu ile hedefteki boşluğun küçüğü kadar dök. Tek geçerli aktarım bir hamledir. Örneğin CNNN → VVN işlemi CNN ve VVNN üretir. Alt katman asla taşınmaz. Kalan hamle 0 olmadan önce girdi alınır. Kaynak ve hedef aynı olamaz.

**Kesin işlem sırası.** Tur ve pano sürümünü sınayıp şişeleri değiştir. İlk döküşse varsa ek şişe tüketimini aynı işlemde yaz. Kaynak, hedef, kalan hamle, ilk kapak ve geri alma geçmişini kaydet. Tüm şişeler bittiyse zaferi aynı işlemde yaz. Aksi halde hamle biterse devam uygunluğunu, hamle varsa çıkmazı kontrol et. Görsel efektler bu sonucun üzerine oynar. Kayıt hatasında önceki anlık görüntü ve tüm haklar korunur.

**Özel sipariş.** Her beşinci bölümün sipariş rozeti ilk kapatılması istenen aromayı gösterir. O aromayı önce bitirip bölümü kazanmak 25 altın ekler. Yanlış ilk kapak kazanmayı engellemez. Geri alma, ilk kapak bilgisini de geri alır. Tekrar oynama ek altın üretmez. Bölüm 5’in örnek çözümünde çilek, 20’de vanilya ilk kapanır.

| Araç | Kullanım | Sınır ve geri dönüş |
|---|---|---|
| Geri al | Son döküşü, kapağı ve bir hamleyi geri yükler | Turda bir ücretsiz. Eşya, süre veya ödeme iade etmez. Bitmiş turda kullanılamaz. |
| İpucu | Geçerli panoya ait çözümün ilk çiftini işaretler | Turda ilk gösterim ücretsiz. Sonra her gösterim 1 stok. İptal ve sonuçsuz arama ücretsiz. |
| Ek şişe | S07’de bir boş kap seçilir. İlk hamleye kadar pano aracından da seçime dönülebilir. | Bir tane. Toplam en çok 10 kap. İlk geçerli döküşte tüket. Sonraki hamlelerde düğmeyi pasifleştir. |
| Devam | Hamle bitince +5, aynı pano, 300 altın | Tek sefer. Beş adımda çözüm kanıtı varsa sun. Aksi halde geçerli ücretsiz geri almayı veya bırakmayı göster. |

Kayıtlı çözümü yalnız aynı başlangıç ve aynı hamle öneki için öner. Sapma olursa aramayı ana iş parçacığından ayır. Etiketli şişelerin sırasını koru, eşdeğer panoları sıralı anahtarla ele. Boş hedeflerden tek temsilci yeterlidir. Arama için 250 ms ilk bütçe, iptale duyarlı toplam 2 s veya 90.000 durum sınırı önerilir. Tam arama kanıtı olmadan zaman aşımını çıkmaz diye gösterme. İpucu kalan bütçe içinde bitiren yol bulursa göster. Sonuç gecikirse yeniden dene sun.

## 04 · Bölüm ve alan üretimi

[levels.json](data/levels.json) uygulanacak aday içeriktir. Her öğe bölüm numarası, tasarım grubu, zorluk, pano, en kısa döküş sayısı, hamle sınırı, varsa sipariş ve bir çözüm taşır. Bir hamle eşit maliyetli olduğundan genişlik öncelikli aramada bulunan ilk çözüm temel alınır. Gösterilen rota özel siparişi de karşılar. Ek şişe varsayılmaz. Bölüm verisi değişirse bütün çözümleri tekrar doğrula.

| Bölümler | Aroma | Boş şişe | Öğrenme odağı |
|---|---|---|---|
| 1–2 | 2 | 1 | İlk toplu aktarım ve dönüşümlü katmanlar |
| 3–8 | 3 | 2 | Nane, hedef seçimi ve özel sipariş |
| 9–24 | 4 | 2 | İki raf ve ilk alan sonu |
| 25–52 | 5 | 2 | Üzüm, boş alan planlama |
| 53–90 | 6 | 2 | Kakao, kısa grupları koruma |
| 91–120 | 7 | 2 | Portakal, üç satırlı ileri planlama |

96 normal bölümde temel çözüme 6, 18 zor bölümde 3, 6 usta bölümünde 2 hamle eklenir. Her 20. bölüm usta, diğer 5’in katları zor. Kullanıcı testinde ilk denemede geçiş için normalde %65–85, zorda %40–60, ustada %25–45 hedefle. Ödeme geçmişine göre pano değiştirme. Her yeni pakette başlangıç dizilimlerini şişe sırasından bağımsız denetle. Renk isimleri değişmiş benzer panoları insan testine getir.

Her yirmilik grup bir alanı finanse eder. Görev sırasını bozma. Yıldız biriktirip bölümlere devam etmek mümkün. Sahne, tamamlanan görevlere göre değişir. Alan kapanınca 200 altın ve bir ek şişe aynı işlemde verilir. Son alanda kapanış albümünü göster. 120 yıldızın 120’si görevler için yeterlidir.

| Alan | Görev sırası · 2, 3, 4, 5, 6 yıldız |
|---|---|
| Çilek Mandırası | Taş yolu döşe → Kapıyı boya → Tenteyi aç → Çilekleri dik → Şişe kulesini kur |
| Nane Serası | Saksıları diz → Sulamayı kur → Camları tak → Naneyi dik → Serayı ışıklandır |
| Vanilya İskelesi | Kazıkları çak → İskeleyi döşe → Feneri yak → Sandalları bağla → Satış tezgâhını aç |
| Kakao Değirmeni | Dereye set kur → Çarkı tak → Çuvalları getir → Kazanı ısıt → İlk kakaoyu öğüt |
| Yaban Mersini Yaylası | Patikayı aç → Çitleri kur → Çalıları ek → Sepetleri doldur → Teleferiği çalıştır |
| Süt Bayramı | Meydanı süpür → Stantları kur → Flamaları as → Sahneyi aç → Işıkları yak |

İlk alanın çizimi tamamlanmış sahne referansıdır. Üretimde taş yol, kapı boyası, tente, çilekler ve kule ayrı katman olmalı. Diğer alanların arka planı, otuz ara durum, her tarif resmi ve gerçek 3B varlıklar sanat üretimi aşamasında hazırlanacak. Mevcut isim ve görev sırası [alan dosyasında](data/areas.json) sabittir.

## 05 · Can, ekonomi ve kazanım

Başlangıçta 5 can, 500 altın, 0 yıldız, 2 ek şişe ve 3 kayıtlı ipucu bulunur. Tek aktif deneme vardır. Başlarken en az bir can gerekir. Can, ilk geçerli hamleden sonra vazgeçilmiş veya kesin kaybedilmişse bir kez düşer. İlk bölüm korumalıdır. Sistem kesintisi ve onay öncesi iptal kayıp sayılmaz. Kapatıp açma aynı denemeyi sürdürür.

- İlk eksilmede sıradaki canın zamanı 30 dakika sonrasıdır. Sonraki kayıp mevcut sayacı sıfırlamaz. Geçen tam aralıkları bir defada ekle. Tam kapasitede sayacı temizle. Can yardımı ve dolum 5’i geçemez.
- Oturum içinde tekdüze saat, yeniden açılışta saklı son geçerli zaman kullan. Geri alınan saatte kalan süreyi artırma, ikinci kez can üretme. Bağlı profilde sunucu zamanını esas al. Yerel ilerlemede ileri saatten doğabilecek hatalı dolumu çevrimiçi rekabete taşımadan uzlaştır.
- İlk normal, zor ve usta geçişler sırasıyla 50, 75, 100 altın ve birer yıldız getirir. Seri **4. bölümde** başlar. Art arda bir, iki ve en az üç zaferde sırasıyla +10, +20, +30 altın ver. Kesin kayıp sıfırlar.
- Altınla bir ipucu 100, bir devam 300, mevcut canı 5’e tamamlama 500 tutar. Dolum onayında kaç can ekleneceğini yaz. Bakiye yetersizse vazgeç ve paketleri incele seçenekleri çıkabilir. Otomatik ürün seçme.
- 120 ilk galibiyetin temel getirisi 6.750 altın. Altı sandık 1.200, bütün siparişler 600, kayıpsız seri 3.480 daha kazandırır. Başlangıç dahil, harcama ve etkinlik olmadan toplam 12.530 altın. Bu hesap fiyat dengesini denemek içindir. Gerçek para dönüşüm oranı belirlenmedi.
- Tarif defteri her beşinci ilk galibiyette sıradaki tarifi verir. Her alanda köpük, krema, dondurma, smoothie sırası ile altı set ve 24 kart. Her setin çerçevesi sabittir. Şansa bağlı satış yoktur.

**Tekrar güvenliği.** Altın hareketini neden, tutar, hesap kapsamı, kaynak kimliği, işlem kimliği ve bakiye sürümüyle tut. Aynı kaynak aynı ödülü iki kez üretemez. Bir bölüm ilk geçişi için benzersiz anahtar oyuncu ve bölüm, harcama için komut, satın alma için ortam ve Apple işlemidir. Yıldız harcaması için oyuncu ve görev kimliği yeterlidir. Sunucuda çakışan iki işlemin ikincisi güncel bakiyeyle yeniden değerlendirilir.

## 06 · Takım, yarış ve sezon

**Kimlik.** Misafir temel bölümleri yerel oynar. Profilde hazır bir ad, sunucunun verdiği ayırt edici sayı, hazır avatar ve kazanılmış çerçeve seçilir. Apple ile Giriş bağlantılı profilde etkinlik ve takım açılır. Kişiler, kişisel fotoğraf ve dış sosyal ağ hesabı gerekmez. Arkadaşlık kodu on dakika ve tek kullanımlıktır. Arkadaşlık istek ve kabulden sonra görünür.

**Takım.** En çok 30 kişi ve tek üyelik. Açık takıma katıl veya hazır ad ve armayla ücretsiz ekip kur. Üyelik kontrolü ile kapasite artışı aynı işlemdedir. Lider devir ve çıkarma için oyuncuyu tekrar onaylar. Ayrılan son üye takımı kapatır. İletiler hazır üç ifadeden seçilir. On saniyede en çok bir ileti. Engelleme iki yönde mesajı ve daveti keser. S35’ten neden koduyla bildir. Destek kuyruğunda alındı, inceleniyor, karara bağlandı durumlarını kullan. Acil güvenlik bildirimlerini önceliklendir. İlk inceleme için 24 saat iç hedefi ve sorumlu nöbetçi olmadan sosyal özelliği açma.

**Can isteği.** İki saatte bir istek, istek başına en çok beş ayrı bağışçı, bekleyen en çok on can. İstek iki saat veya beş yardım sonunda kapanır. Kendine bağış yok. Günlük UTC ilk on başarılı yardım 5’er altın getirir. Yardım edenin canı azalmaz. Dolu alıcıda hak postada bekler. Yarışmalı son yardımda sunucu tek kişiyi kabul eder.

| Sistem | Giriş ve dönem | Kazanma ve teslim |
|---|---|---|
| Süt Koşusu | Bölüm 10, pazartesi 00.00 UTC’den sonraki pazartesiye, 20 kişiye kadar | Normal, zor, usta yeni geçişe 1, 2, 3 puan. İlk üçe 500, 300, 150 altın. |
| Mandıra Birliği | Bölüm 12, cuma 00.00 UTC’den pazartesiye | Geçiş başına bir kasa. 100 kasada en az bir katkılı ve bitişte hâlâ üye olanlara 250 altın. İlk katkı takımı sabitler. |
| Sezon Yolu | Bölüm 8, ilk yayındaki ilk pazartesiden itibaren 28 günlük dönemler | Her yeni zafer bir damla. 4, 8, 12, 16, 20, 24 ve 28’inci damlada sırasıyla 1 ipucu, 100 altın, 1 şişe, 150 altın, 2 ipucu, 2 şişe, 300 altın. |
| Yayla Ligi | Bölüm 120 sonrası, haftalık, en çok 30 kişi | [Sözleşmedeki](data/contract.json) onluk rotayı döndür. Bitirilen tur bir puan. İlk üçe 600, 400, 200 altın. Lig turlarında normal can ve araç kuralları geçerli. Alıştırma ücretsiz ve ödülsüz. |

Sunucu başlangıcı dahil, bitişi hariç değerlendirir. Etkin katılım dönem içinde sunucunun aldığı ve doğruladığı sonuçla başlar. Yarış beraberliğinde puana ilk ulaşan, sonra sabit katılımcı kimliği önde. Gerçek katılımcı kadar satır. Bağlantısız galibiyette ana ödül korunur, etkinlik puanı verilmez. Dönem bitince kişi, etkinlik ve eşik başına postaya tek hak kaydı yaz. Manuel alınmış sezon eşiklerini atla. Alınmamış ödüller kaybolmaz. Yeni bölüm yayınında aktif turun eski sürümünü koru, sonraki girişte ana rotayı geri getir.

## 07 · Tasarım ve erişilebilirlik

[Görsel galeri](screens.html#S05) 390 × 844 pt örnek yüzeyler ve 2× çıktılardan oluşur. Her biri bağımsız bir durumdur. İlgili kontrolün sonucunu yan panelden seç. Bazı bağlantılar senaryo atlamasıdır. Örneğin S08’den S13’e gitmek uygulamada kazanma düğmesi oluşturmaz. S38, Apple’ın ödeme ekranından sonraki dalları anlatır. Örnek fiyat alanı uygulamada doğrudan yerel fiyatla değiştirilir.

- Mandıra açık gökyüzü, krem seramik, çilek rengi çatı ve deniz mavisi kapıdan oluşur. Mili yönlendirmede konuşur. Oyun sırasında rafta hareketli karakter yok. Üst şerit profil, can, altın, yıldız ve ayarlar. Alt şerit dükkân, yarış, mandıra, takım ve gelen kutusu. Görev ile sonraki bölüm sağ başparmak erişiminde.
- Pano koyu mavi, cam kenarı parlak ve şeffaf. Sıvı mat, ölçü sınırında açık elips. Üç şişeye kadar tek raf, 4–8 için iki, 9–10 için üç raf. Dengeli dağıt, kalanları üstten doldur. 320 pt genişlikte 16 pt kenar ve 8 pt aralıkla dörtlü satır 66 pt hedef bırakır. Düşey alan daralınca cam boyunu küçült, hedefi 44 pt altına düşürme.
- Referans güvenli alan üstte 47, altta 34 pt. Gerçekte iPhone’un değerlerini kullan. Üst bilgi için yaklaşık 64 pt, alt araçlar için 96 pt ayır. Metin büyüyünce panel kayar, ana eylem ve kapatma erişilebilir kalır. Ekranda birincil eylem yeşil, ikincil mavi, yıkıcı eylem kırmızı ve ikinci sırada.
- [Tasarım değerleri](data/tokens.json) aralık, köşe, yazı, renk, süre ve aroma eşleşmesinin kaynağıdır. Web örneklerindeki Nunito, uygulama için önerilen yuvarlak sistem yazısına yakındır. Küçük metinde 4,5:1, büyük metin ve anlamlı şekillerde 3:1 hedefle. Üretim tonlarını gerçek cihazda ölç. Şekiller görünür, sistem kontrast artırınca saydamlık azalır.

| Kod | Aroma | Şekil | Renk |
|---|---|---|---|
| C | Çilek | Kalp | #FF728F |
| V | Vanilya | Yıldız | #FFDA5A |
| N | Nane | Yaprak | #55E1AC |
| M | Mavi yemiş | Elmas | #70BFFA |
| U | Üzüm | Ay | #BB94FF |
| K | Kakao | Halka | #D58F6F |
| P | Portakal | Güneş | #FFA645 |

**Hareket.** Seçim 110 ms, yükseltme 120 ms, akış 190 + ölçü başına 45 ms, dönüş 150 ms, kapak 200 ms, ödül 650 ms. Şişe ağzını hedef eksenine getir. Sıvı yüzeyi dünya düşeyine dik ve hacim toplamı sabit kalır. Ağız eşiği aşılınca akışı başlat. Son ölçüde akışı kes, şişeyi geri getir. Modelin sonucunu parçacık çarpışmasına bağlama. Hareket azaltmada 100 ms’lik sabit geçiş, sarsılma ve uçuş yok.

**Ses ve dokunma.** Seçimde kısa cam tıkırtısı, aktarmada hacme bağlı akış, kapakta tek tok ses ve hafif dokunuş, başarıda iki aşamalı yumuşak vurgu. Aynı anda en çok üç efekt. Arama ve kulaklık kesintisinde sesi durdur. Ses, müzik ve titreşim bağımsız. Müzik, efekt dosyaları ve lisans kaydı üretimde hazırlanacak.

**VoiceOver.** Odak üst bilgi, şişeler satır sırasıyla, araçlar, mola şeklindedir. Örnek okuma “Şişe 3, dört ölçü. Üstten nane iki, mavi yemiş bir, çilek bir. Seçmek için çift dokun.” Kaynaktan sonra uyumlu hedefleri belirt. İşlemden sonra “Beşinci şişeye iki nane aktarıldı. 14 hamle kaldı.” Renk görme farklılıkları, Switch Control, kalın metin, Dynamic Type ve Türkçe karakterlerle fiziksel test yap.

## 08 · Swift uygulama sınırları

**Hedef.** Tek iOS target, TARGETED_DEVICE_FAMILY = 1, dikey yön, Catalyst kapalı. App Store Connect’te Apple silicon Mac ve Apple Vision Pro dağıtım tercihlerini denetle ve kapat. Apple, iPhone uygulamalarının mümkün olduğunda iPad’de çalışmasını bekler. iPad uyumluluk sunumunu mutlak olarak engelleme garantisi yoktur. Yapay donanım koşulu veya açılışta cihaz kilidi koyma. [App Review 2.4.1 ve 2.5.1](https://developer.apple.com/app-store/review/guidelines/)

**Çizim kararı.** İlk ölçümü SceneKit ile yap. Apple’ın [SceneKit bakım modu açıklaması](https://developer.apple.com/videos/play/wwdc2025/288/) nedeniyle SCNView ve düğümleri yalnız çizim katmanında tut. Aynı anda iki motor inşa etme. Kullanılan SDK’da bulunurluğu kontrol et. En yoğun 10 şişeli sahnede ısınma sonrası on dakikalık Metal System Trace ölçümünde 60 Hz ekranda p95 kare süresi 16,7 ms’yi aşarsa önce düğüm, saydam katman ve çizim çağrılarını azalt. İki tekrar testinde aşım sürerse veya cam kesitinde hacim hatası giderilemiyorsa yalnız pano çizicisini MTKView ve doğrudan Metal’e geçir. Kamera ortografik. Cam, sıvı katmanları, maske ve vurgular ayrı geçişler. Düşük güçte önce efekt yoğunluğunu düşür. Bu hedefler ölçülmedi.

Aşağıdaki yollar önerilen dosya sınırlarıdır. Uygulama deposu oluştuğunda var olan karşılıkları koru. Analiz edilen dizinde Swift projesi yok.

| Modül ve dosya | Girdi → çıktı | Sahiplik |
|---|---|---|
| MilkySort/App/MilkySortApp.swift | Başlatma ve scenePhase → S01, kayıt veya bekleyen tur | Tek oturum, uygulama ömründe bir ödeme dinleyicisi |
| App/AppStore.swift | Eylem ve kalıcı snapshot → rota ve görünür durum | @MainActor, tek modal, eski oturum ve sürüm yanıtını ele |
| Domain/Board.swift ve Attempt.swift | Bölüm ve dokunuş → doğrulanmış yeni değer ve etki listesi | Sendable değer türleri, saat ve görsel bağımlılığı yok |
| Domain/Solver.swift | Sabit pano ve sürüm → hamle, kanıtlı çıkmaz veya belirsiz sonuç | İptal edilebilir ayrı hesaplama, oyuncu durumuna doğrudan erişmez |
| Presentation/BoardHost.swift | SwiftUI → UIViewRepresentable, SCNView, erişilebilir bindirmeler | Coordinator girişleri ana aktöre taşır, kapanışta jest, görev ve gözlemciyi kaldırır |
| Rendering/BoardRenderer.swift | Değişmez pano sürümü ve geçiş → geometri | Sahne nesneleri çizicide kalır. Çizim geri çağrısından UI yazma. |
| Persistence/GameRepository.swift | Komut, önceki sürüm → bölüm, cüzdan, kuyruk ve tek işlem | Bir actor ve tek yazıcı. Yerel SQLite işlemi içinde ağ bekleme. |
| Services/SyncClient.swift | Kalıcı gönderim kuyruğu → onay veya uzlaşma | Ayrı actor, sabit istek kimliği, hesap sürümü kontrolü |
| Commerce/PurchaseCoordinator.swift | Product ve Transaction.updates → doğrulama ve teslim | Uygulama boyunca tek tüketici, ekran kapansa da bekleyen teslimi koru |
| Server/Progress, Ledger, Teams, Events | Doğrulanmış komut → yeni sürüm ve sonuç | Sunucu bakiyesi, sosyal roller, süre ve haklar üzerinde yetkili |

**Yaşam döngüsü.** Aktör beklerken yeniden giriş mümkündür. Her bekleyişten sonra hesap, deneme, beklenen sürüm ve iptali yeniden sınayıp yalnız güncel sonucu göster. Değişmez yük kopyalarını taşı. Kalıcı yazım öncesi iptalde etki yok. Yazımdan sonra görsel iptal edilse bile kayıt belirleyici. Aynı turu ikinci kez yaratma. Arka planda ekran yenileme, ses, fizik ve ipucunu durdur. Geri gelince kayıt, sayaç ve teslimleri yeniden oku. Kapatılan görünüme güçlü geri referans bırakma.

## 09 · Kalıcı veri ve sunucu

[Örnekler ve alan tipleri](data/interfaces.json) ile [kural değerleri](data/contract.json) aynı sürüme bağlıdır. Her kayıtta şema sürümü, profil kapsamı ve artan revizyon bulunur. Boş dizgi geçerli boş kaptır. Eksik kap, bilinmeyen aroma, negatif tutar, yinelenen bölüm, eksik görev, kapasite aşımı, bozuk işlem ve ilerideki şema sürümünü varsayılanla sessizce geçme. Yüklenemeyen kopyayı koru. Göçü ayrı işlemde uygula ve tekrar açarak sınamadan önceki kopyayı kaldırma.

1. Misafir ilerlemesi bu cihazda. İlk kez boş hesaba bağlanırken geçiş kaydını doğrula ve bir kez içeri aktar. Mevcut dolu bulut ile dolu misafir çakışmasında S46, kayıtlar ayrı kalır. Profil anahtarı değişiminde belleği ve önceki kuyruğun erişimini ayır.
2. Bağlı çevrimdışı oturum ana oyunu tek cihazın son onaylı sürümünden devam ettirebilir. Altın ödüllerini beklemede işaretle. Bulut harcaması, yeni yarış girişi ve satın alma için bağlantı gerekir. Ödülsüz deneme ve stokta olmayan araca ücretsiz alternatif olarak ipucunun ilk hakkını koru.
3. Bağlanınca bölüm komutlarını sıra ile gönder. Sunucu hamleleri, yapılandırma sürümünü, önceki bakiyeyi ve tekillik anahtarını denetler. Aynı istek aynı sonucu verir. İkinci cihaz ilerideyse daha önce geçen bölümü tekrar ödüllendirme. Uyuşmayan giderde ayrı kopya sakla, güncel bakiyeyi göster, otomatik bakiye birleştirme.
4. Her istek oturum bağlamı, komut kimliği ve beklenen revizyon taşır. Çakışmada snapshot alıp aynı niyeti yeniden değerlendir. Yetkisizken yeniden giriş öner. Zaman aşımında 1, 2, 4, 8, 16 ve en çok 60 saniyelik aralıklara küçük sapma ekle. Bağlantı yokken sürekli istek atma. Silinen hesabın kuyruğunu tekrar oynatma.
5. Planlanan servisler HTTPS ile iletişim kurar. Oturum belirteçleri Keychain’de, App Store sunucu anahtarları yalnız sunucuda. Kişisel veri, makbuz ve erişim anahtarı hata günlüklerinde yok. Ekip ve profil izinlerini her istekte denetle. Sunucu sağlayıcısı, veri bölgesi, saklama süreleri ve maliyet henüz seçilmedi.

**Silme.** S43 → S45 → S65 → S67. Yeniden doğrula, talebi tekil kabul et, erişimi sonlandır, yetkiyi iptal et, hesap kopyasını temizle. Sunucuda üyelik, arkadaşlık, ilerleme ve ilişkili verileri sil. Zorunlu tutulan işlem ve güvenlik kayıtlarını amaç ve süreyle ayır. Yedeklerin dönüşüm süresi ve tamamlanma bildirimi doğrulanmadan hedef süreyi taahhüt etme. [Apple hesap silme rehberi](https://developer.apple.com/help/app-review/guideline-reference/5-1-1-account-deletion)

## 10 · StoreKit ve iş modeli

Ücretsiz indirme ve iki isteğe bağlı tüketilebilir ürün önerisi. Ürünler [contract.json](data/contract.json) içinde, kimlikler taslaktır. Paket 1 “600 altın / 600 coins”, paket 2 “1.800 altın / 1,800 coins”. Ürün açıklaması “Mandıra dükkânında kullanmak için 600 oyun altını.” ve “1,800 game coins to use in the dairy shop.” Miktarları ve dili ilgili ürüne uyarla. Fiyat noktaları ve ülke kapsamı sahibi tarafından belirlenecek. Fiyatı sabit metinle üretme.

1. Ürünleri yükle. Eksik veya erişilemeyen ürünü pasif yap. Gerçek para ve oyun altını düğmelerini ayır. Ücretli akışta bağlı oyun profili ve güncel bakiye gereksinimini önceden açıkla.
2. Kullanıcı onayıyla sistem ödeme sayfasını sun. İptalde sessizce dön. Beklemede ikinci ödeme açma. Başarılı yanıtta doğrulanmış işlem, uygulama, ortam, ürün ve hesaba bağlı appAccountToken eşleşmesini kontrol et.
3. Sunucu ortam ve transaction ID için tek teslim oluşturur. Aynı işlem tekrar gelirse mevcut teslimi döndürür. Güncel bakiye kalıcı olarak uzlaştırıldıktan sonra finish çağır. Çalışma zamanı iptalinde işlem kalır. [Apple işlem tamamlama rehberi](https://developer.apple.com/documentation/storekit/finishing-a-transaction)
4. Açılışta güncellemeler ve tamamlanmamış işlemleri tara. Kullanılmış tüketilebilir paketleri yeniden yükleme sözü verme. Tekrar kurulumda bağlı sunucu bakiyesini getir. Satın alınan altınların süresi dolmaz. İade bildirimini tek kayıtla ilişkilendir. Harcanmamış tutarı geri al, harcanan kısım için desteğe inceleme aç. Otomatik negatif bakiye oluşturma.
5. Ürün başına Sandbox başarı, vazgeçme, Ask to Buy, ağ kaybı, doğrulanamayan yanıt, geç teslim, iade ve tekrar kurulum kanıtı hazırla. Fiyatı, makbuzu ve bağlı profili karşılaştır. [App Review 3.1.1](https://developer.apple.com/app-store/review/guidelines/)

## 11 · Gizlilik ve güvenlik incelemesi

| Veri | Önerilen işleme | Teslim öncesi karar |
|---|---|---|
| Misafir panosu, ses, eğitim | Yerel cihaz, yerel sıfırlamaya kadar | Bulut yedekleme davranışını ve dosya korumasını denetle |
| Hesap kimliği ve görünür profil | Bağlı hizmet, sosyal yüzeyler, hesap açıkken | Kullanıcı kimliği ve oyun içeriği için bağlantılı veri beyanını incele |
| Sipariş, ilerleme, takım ve puan | Eşitleme, tekil ödül, sıralama | Oyun içeriği, ürün etkileşimi ve kullanıcı içeriğini fiilî akışla eşleştir |
| Ürün, işlem ve kredi kaydı | Doğrulama, iade ve mali yükümlülük | Satın alma geçmişi, kayıt süresi ve yasal dayanağı doğrula |
| Bildirim, istismar raporu, destek e-postası | Yerel hatırlatma veya kullanıcının başlattığı destek | E-posta, destek içeriği ve güvenlik kaydının alıcılarını belirle |
| Site erişimi | GitHub Pages altyapı günlüğü | Web erişimini uygulamanın topladığı verilerden ayrı açıkla |

Ağ trafiğini temiz kurulumdan itibaren kayıt altına al. Her veri için amaç, bağlılık, alıcı, saklama ve silme kararıyla [App Privacy](https://developer.apple.com/app-store/app-privacy-details/) yanıtlarını eşleştir. Çevrimiçi kimliği anonim sayma. Üçüncü taraf SDK, zorunlu sebep API’leri, PrivacyInfo.xcprivacy ve Xcode gizlilik raporunu arşivden kontrol et. Takip ve reklam yok varsayımını ağ iziyle doğrula. Takip eklenirse ayrı izin ve politika değerlendirmesi yap.

[KVKK aydınlatma yükümlülüğü](https://www.kvkk.gov.tr/Icerik/6765/AYDINLATMA-YUKUMLULUGUNUN-YERINE-GETIRILMESI-HAKKINDA-KAMUOYU-DUYURUSU) kapsamında gerçek veri sorumlusu, veri akışı, amaç, hukuki dayanak, alıcı, yöntem ve hakları netleştir. Sunucu ve destek sağlayıcılarının ülkesini, yurt dışı aktarım mekanizmasını, başvuru kanallarını ve çocuklara ilişkin yükümlülükleri pazara göre incelet. Plan metinleri yayıma hazır hukuk onayı sayılmaz.

## 12 · Üretim sırası ve kabul kapıları

| İş paketi | Somut teslim | Geçiş koşulu |
|---|---|---|
| A · Ürün ve sanat | Mekanik, hedef cihaz, pazar, isim ve ürün onayı, ilk üç pano, ilk alan katmanları, ses ve lisans kaydı | Eğitimin gözlem testi ve özgünlük incelemesi |
| B · İlk çalışan akış | S01–S13, saf pano modeli, kayıt ve geri alma, çizim denemesi | İlk bölüm, geçersiz hedef, zorla kapatma ve devam testi |
| C · İçerik ve ekonomi | 120 pano, altı alan, 30 görev, seri, can ve tarifler | Otomatik çözüm tekrarı, zaman sınırları, çift ödül önleme |
| D · Bağlı hizmetler | Giriş, göç, eşitleme, takım, rapor, yarış, sezon, hesap silme | İki cihaz, iptal, ağ kopması, yük testi ve silme tatbikatı |
| E · Ticaret | StoreKit ürünleri, defter, bildirimler ve destek | Test mağazasında eksiksiz işlem matrisi |
| F · Dağıtım | Yerelleştirme, erişilebilirlik, TestFlight, gizlilik raporu, gerçek görüntüler ve inceleme bilgisi | Aşağıdaki listede tüm zorunlu maddelerin kanıtı ve sürüm sahibinin onayı |

Önerilen cihaz grupları iOS 17 çalıştıran küçük ekranlı iPhone SE, çentikli iPhone, Dynamic Island’lı Pro ve büyük ekranlı Pro Max. En eski desteklenen işletim sistemi ile o günün kararlı iOS sürümünü kapsa. Pil tasarrufu, yüksek ısı, telefon çağrısı, düşük boş alan, uzun Türkçe metin ve VoiceOver dene. Yarım saatlik döngüde bellek büyümesini ve GPU sürelerini Instruments ile kaydet. Sürüm adayı için çökme, ilerleme kaybı, yanlış ödeme ve erişilemeyen silme akışları engelleyicidir.

## 13 · Mağaza sayfası ve çekim planı

Ürün adı Milky Sort. Önerilen Bundle ID com.rethilion.milkysort ve SKU MS-IPHONE-001. Kategori Oyunlar, Bulmaca ve Gündelik. Uygunluk, marka, App Store ad müsaitliği ve hesap sahipliği henüz doğrulanmadı. [Yerelleştirilmiş kayıt](data/store.json) özel hesap bilgisi içermez.

### TR · Milky Sort

**Alt başlık**<br>
Renkli süt şişesi bulmacası

**Tanıtım**<br>
Bir şişe seç, aynı aromaları buluştur. İlk siparişini hazırla ve kazandığın yıldızlarla kendi mandıranı kur.

**Anahtar sözcükler**<br>
zeka,mantık,sıralama,aroma,çilek,çiftlik,mandıra,dökme,katman,rahatlatıcı

**Açıklama**<br>
Mili’nin mandırasında her şişeye tek aroma sığmalı. Üstteki katmanı boş bir şişeye ya da aynı aromanın üzerine dök. Hamlelerin bitmeden siparişi tamamla.

Yıldızlarla taş yolu döşe, çilekleri dik ve yeni alanları aç. Özel siparişlerde önce istenen aromayı şişelemeyi dene. Her aromayı rengi ve şekliyle ayırt edebilirsin.

Ana bölümleri çevrimdışı oyna. İstersen Apple ile giriş yaparak ilerlemeni eşitle, takımından can iste ve haftalık yarışa katıl. Çevrimiçi özellikler bağlantı gerektirir. İsteğe bağlı oyun altını paketleri uygulama içinden satın alınabilir.

**Görsel başlıkları**<br>
Tek şişe, tek aroma · Doğru sırayı bul · Mandıranı kur · Siparişi önce sen hazırla · Takımınla yardımlaş · Yeni tarifleri keşfet

### EN · Milky Sort

**Alt başlık**<br>
Colorful milk bottle puzzles

**Tanıtım**<br>
Pick a bottle and bring matching flavors together. Fill your first order and spend stars to build a little dairy of your own.

**Anahtar sözcükler**<br>
sort,pour,logic,farm,layer,brain,strawberry,dairy,relaxing,flavor,matching

**Açıklama**<br>
Help Mili fill each bottle with a single flavor. Pour the top layer into an empty bottle or onto the same flavor. Finish your order before you run out of moves.

Spend stars on a stone path, plant strawberries and open new areas. Try bottling the requested flavor first on special orders. Each flavor has a distinct color and symbol.

Play the main levels offline. Sign in with Apple if you want to sync progress, request lives from a team and enter weekly races. Online features require a connection. Optional in-app purchases of coin packs are available.

**Görsel başlıkları**<br>
One bottle, one flavor · Plan your next pour · Build your dairy · Fill the special order · Help your teammates · Discover new recipes



| Sıra | Gerçek uygulamada çekilecek durum | Görüntü notu |
|---|---|---|
| 1 | S08, bölüm 18 | Üst sayı, tüm raflar ve üç araç okunur |
| 2 | S09’dan S10’a geçiş | Nane akışı ve iki boş hedef ayırt edilir |
| 3 | S19 ve ilk alan | Çilek görevi tamamlandıktan sonra yeni dekor |
| 4 | Bölüm 5 | Öncelikli çilek siparişinin rozeti ve ilk kapak |
| 5 | S32 | Deneme profiliyle yardım, kişisel bilgi olmadan |
| 6 | S26 | Tam set ve çerçeve kazanımı |

Öneri her dilde altı dikey kare, 1320 × 2868 px. Teslim gününde [Apple boyut tablosunu](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications) yeniden denetle. Bunları uygulama içinden çek. Galeri çizimleri mağaza ekran görüntüsü değildir. [İkon çalışması](assets/icon.png) 1024 × 1024 opak taslaktır. Finalde sistem maskesini, farklı görünümleri, küçük boyut ayrıntısını ve hakları kontrol et.

## 14 · App Store Connect kontrol listesi

Maddeler tamamlanmış iş iddiası taşımaz. Her biri için sürüm, sorumlu, tarih, kanıt ve geçiş durumu özel sürüm kaydına girilir. Apple’ın [güncel gereksinimleri](https://developer.apple.com/support/upcoming-requirements/) ve [inceleme kuralları](https://developer.apple.com/app-store/review/guidelines/) teslim günü yeniden okunur.

☐ **G01 · Ürün** — Ad, marka, görsel, ses, font ve lisans hakları için araştırma ve kaynak kaydı oluştur. Rakip adlarını metadata içine ekleme.

☐ **G02 · Hesap** — Geliştirici üyeliği, takım erişimi, sözleşmeler, ücretli uygulama anlaşması, banka, vergi ve pazar bazlı tacir durumunu doğrula.

☐ **G03 · Kimlik** — Uygun Bundle ID, SKU, pazarlama sürümü ve artan derleme numarasını kaydet. Uygulama adı müsaitliğini App Store Connect içinde sınayıp karar kaydı tut.

☐ **G04 · Hedef** — iPhone cihaz ailesi, dikey yön, asgari iOS sürümü, entitlements, Apple ile Giriş ve imza profilini karşılaştır.

☐ **G05 · Dağıtım** — iPad uyumluluk sunumu dahil gerçek davranışı dene. Mac ve Vision Pro kullanılabilirliğini kontrol et. Bölge, baz fiyat ve çıkış tercihini onayla.

☐ **G06 · SDK** — O gün izin verilen Xcode ve iOS SDK ikilisini Apple’ın Upcoming Requirements sayfasıyla karşılaştır. Yerel 27.2 kurulumu yayıma uygunluğu tek başına kanıtlamaz.

☐ **G07 · İçerik** — Her bölümün çözümü, seri, sipariş ve görev maliyeti aynı sürüme ait olmalı. Güçlendiricisiz tamamlama, tekrar ve son bölüm davranışlarını sınayarak kanıtla.

☐ **G08 · Yerelleştirme** — String Catalog, çoğul kuralları, sayı, fiyat, saat, ses ve ekran okuyucu metinlerini Türkçe ve İngilizceyle kontrol et. Eksik anahtar bırakma.

☐ **G09 · Sanat** — İkon kaynaklarını, açık ve koyu görünümü, ekran oranlarını, cam kenarlarını, cihaz belleği ve enerji tüketimini son yapıda denetle.

☐ **G10 · Ağ** — Üretim alanı ve hizmetler çalışır olmalı. Sürüm uyuşmazlığı, kesinti, sunucu yedeği, geri alma, yük ve alarmlar için tatbikat yap.

☐ **G11 · Gizlilik** — Gerçek veri envanteri, SDK beyanları, zorunlu sebep API’leri, izin metinleri, saklama, kullanıcı hakları ve uluslararası aktarımları onaylat.

☐ **G12 · Belgeler** — Destek, gizlilik, tercihler, koşullar, yaş ve erişilebilirlik metinlerini son sürümle eşleştir. Taslak ibaresini yalnız doğrulamadan sonra kaldır. Uygulama ve web içindeki bağlantıları bağımsız cihazda aç.

☐ **G13 · Yaş** — Apple anketinde yarışmalar, kullanıcı etkileşimi, hazır iletiler, kullanıcı içeriği, kontroller ve erişilebilen web içeriğini gerçek sürüme göre cevapla. Bölgesel sonuçları kontrol et.

☐ **G14 · Güvenlik** — İstenmeyen ileti engeli, rapor kuyruğu, destek sorumlusu, kod kısıtları, silme, veri dışa aktarma ve yeniden giriş akışını iki hesapla doğrula.

☐ **G15 · Ticaret** — İki ürünün kimlik, tür, yerel başlık, açıklama, vergi kategorisi, satış ülkesi, fiyatı ve inceleme görselini doğrula. İlk ürünleri ilk sürümle ilişkilendir.

☐ **G16 · Sandbox** — Her ürün için satın alma, iptal, onay bekleme, kopuş, yeniden başlatma ve iade kayıtlarını tek işlem defteriyle karşılaştır.

☐ **G17 · Erişilebilirlik** — Sesli erişim, VoiceOver, hareket azaltma, kontrast, dokunma ve büyük yazıyı cihazda tamamla. Yalnız test edilmiş erişilebilirlik özelliklerini beyan et.

☐ **G18 · Uyum** — Şifreleme kullanımı ve dağıtım bölgelerine göre ihracat sorularını gerçek ikiliyle değerlendir. Üçüncü taraf içerik hakları ve bölgesel izin belgelerini gerekiyorsa sağla.

☐ **G19 · Kalite** — Q01–Q40 matrisinin her satırına yapı, cihaz, işletim sistemi, tarih, sonuç ve kanıt ekle. Kritik sorun kalmadığını doğrula.

☐ **G20 · Arşiv öncesi** — Sürüm yapılandırması, üretim adresleri, imza, simgeler, semboller, gizli veri taraması, çökme raporu ve dağıtım doğrulamasını tamamla. Burada yükleme yetkisi yok.

☐ **G21 · Beta** — Daha sonra yetkili yüklenen yapıda işleme durumunu, TestFlight iç ve gerekiyorsa dış beta incelemesini, deneme talimatını ve hata geri bildirimini kontrol et.

☐ **G22 · Mağaza** — TR ve EN isim, alt başlık, açıklama, anahtar sözcükler, tanıtım, gizlilik, destek ve pazarlama URL’lerini gir. Gerçek yapıdan alınmış altışar kare ekle.

☐ **G23 · İnceleme** — Geri dönüş kişisi ve telefonunu yalnız özel alana gir. Hesap gerektiren tüm özellikler için Apple’ın erişebildiği test hesabı veya kabul edilen tam işlevli demo yolu hazırla. İnceleme ekibine eşikleri ve satın alma yollarını açıkla.

☐ **G24 · Son kapı** — Doğru işlenmiş yapı, ürünler, yaş, fiyat, gizlilik ve içerik hakkı cevaplarını tekrar oku. Açık hata ve eksik alan yoksa imzalı onay kaydı al. İnceleme gönderimini başlatmadan dur.

[Yaş derecesi](https://developer.apple.com/help/app-store-connect/manage-app-information/set-an-app-age-rating/) · [İlk ürün gönderimi](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-an-in-app-purchase/) · [Alan sınırları](https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information) · [Gönderim sırası](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-an-app/)

**İnceleme notu taslağı.** İngilizce metni yalnız doğrulanan yapı ve erişim yollarıyla güncelle. Hesap, parola, anahtar, kişisel telefon ve iletişim ayrıntılarını açık depoya koyma.

> Launch as a guest. Tap bottle 1 then 3, 2 then 1, 2 then 3. At level 6, open Shop. For online features use Settings > Account > Sign in with Apple. Team access starts at level 12. To delete an account open Settings > Privacy > Manage data > Delete account. Use the separately supplied review access instructions for unlocked online features. Payments are optional consumable coin packs.

Son kontrol tamamlandığında dur. Bu görevin sınırı plan ve tasarımdır. Uygulama oluşturma, gerçek satış, arşiv yükleme ve incelemeye gönderme sonraki ayrı kararlardır.

## 15 · Kaynakların tasarıma etkisi

| Başvuru | Alınan fikir | Milky Sort kararı |
|---|---|---|
| [Royal Match](https://apps.apple.com/tr/app/royal-match/id1482155847?l=tr) ve [resmî yardım merkezi](https://dreamgames.helpshift.com/hc/en/3-royal-match/) | Ana ekran, görevler, yıldızlar, takım, koleksiyon ve dönemli rekabet | Mandıra inşası, tarifler ve teslimat yarışı. Eşikler ve ödüller bu projenin tasarım değerleri. |
| [Canlar](https://dreamgames.helpshift.com/hc/en/3-royal-match/faq/5-lives/) ve [takım etkinliği](https://dreamgames.helpshift.com/hc/en/3-royal-match/faq/109-team-battle/) | Beş can, süreyle yenileme ve yardım | Beş can, yarım saat, sabit ortak kasa hedefi |
| [Magic Sort](https://apps.apple.com/tr/app/magic-sort/id6499209744?l=tr) | Şişe silueti ve katmanların ayrışması | Mat aroma, şekil işaretleri ve öncelikli sipariş |
| [Goods Puzzle](https://apps.apple.com/tr/app/goods-sorting-e%C5%9Fle%C5%9Ftirme-oyunu/id6482849843?l=tr) | Yatay raf, gruplanan objeler, araç şeridi | Sınırlı sayıda şişe, sade sayaç ve iki aşamalı seçim |
| [Goods Sort](https://apps.apple.com/tr/app/goods-sort-dolap-oyunu/id1658958534?l=tr) | Hacim, parlak yüzey ve nesne derinliği | Yuvarlak cam, ahşap raf ve özgün Mili maskotu |

Üçüncü taraf oyunların görselleri, karakterleri, yazıları, sesleri veya özgün bölümleri pakete alınmadı. Görsel üretim istemleri [burada](data/art-prompts.txt), Nunito lisansı [burada](assets/OFL.txt). Ödül değerleri ve içerik üretim varsayımları referans oyunlara ait doğrulanmış sayılar olarak kullanılmamalı.

## 16 · Uygulama devri

[Düzenlenebilir tasarım yüzeyleri](artboards.html) · [24 maddelik yayın kontrolü](data/release.json) · [Dosya doğrulama listesi](manifest.json)

[Başlangıç talimatı](START.txt) → [sürüm ve kurallar](data/contract.json) → [tasarım değerleri](data/tokens.json) → [ekran sözleşmeleri](data/screens.json) → [bölümler](data/levels.json) → [alanlar](data/areas.json) → [arayüzler](data/interfaces.json) → [kabul testleri](data/acceptance.json) → [mağaza kaydı](data/store.json). Ekran başına okuma sırası amaç, görsel, eylem, kayıt ve istisna. Çelişkide kullanıcının son kararı, sonra sürümlü sözleşme, sonra metin ve en son örnek resim gelir. Değiştirilen kararın verisini, çizimini ve testini birlikte güncelle.

## 17 · Ekran dizini ve durum geçişleri

Aşağıdaki her satırın hedefi galerideki görseli ve durum örneğini açar. Durumu temsil eden örnek sayılar oturumlar arası kalıcı bakiye sayılmaz. Ekran adları uygulama içinde görünmek zorunda değildir.

### Başlangıç

#### [S01 · Milky Sort](screens.html#S01)

Kayıt sürümünü ve bekleyen işlemleri kontrol et. Yerel sürüm, son sağlam kayıt ve bekleyen tur aynı açılışta okunur. Sistem Launch Screen sabit, burası uygulama içindeki yükleme görünümüdür.

**İstisna** — Ağ yanıtı yerel açılışı engellemez. Süresi aşılmış oturumda çevrimiçi işlemleri kilitle.

[İlk açılış → S02](screens.html#S02) · [Kayıt hazır → S05](screens.html#S05) · [Kayıt sorunu → S04](screens.html#S04) · [Yarım kalan tur → S12](screens.html#S12)

#### [S02 · Hoş geldin!](screens.html#S02)

İlk turu üyelik ve izin istemeden başlat. Bilgilendirme sürümü cihazda işaretlenir. İzin, hesap veya pazarlama onayı oluşmaz. İlk tur ücretsiz.

**İstisna** — Kapatıp açınca bitmemiş eğitim, son kaydedilen adımdan sürer.

[Haydi başlayalım → S03](screens.html#S03) · [Gizlilik → S43](screens.html#S43)

#### [S03 · İlk sipariş](screens.html#S03)

Altı dokunuşla iki aromayı öğret. Bölüm 1 rotası 1→3, 2→1, 2→3. Her adımda kaynak ve hedef okunur. Yardımı gizlemek hamleyi etkilemez.

**İstisna** — Hatalı hedefte kaynak seçili kalır. İlk bölümde başarısızlık can harcamaz.

[Döküşü göster → S06](screens.html#S06) · [Daha sonra → S05](screens.html#S05)

#### [S04 · Kayıt açılamadı](screens.html#S04)

İlerlemeyi sessizce sıfırlamadan kurtar. Bozuk dosyayı karantinaya al, doğrulanan yedeği yükle. Başarılı kurtarmada makbuzları ve tur kimliğini uzlaştır.

**İstisna** — Daha yeni şema varsa yazma yapma, destek ve sürüm bilgisi sun. İptalde dosyalar kalır.

[Yeniden dene → S01](screens.html#S01) · [Destek al → S47](screens.html#S47)

#### [S68 · İlk siparişin!](screens.html#S68)

İlk galibiyeti yeni ödül ve görev hedefiyle bağla. Bölüm 1 ilk galibiyetinde bakiye 550 altın ve 1 yıldız. Seri görünmez. S05 tasarımı bölüm 18 için örnektir.

**İstisna** — Kapanıp açılırsa aynı bölümü tekrar ödüllendirme. İlk görev düğmesi bölüm 2 açıldığında görünür.

[Mandıraya dön → S05](screens.html#S05) · [Görevleri gör → S19](screens.html#S19)

### Şişeler

#### [S05 · Mandıra](screens.html#S05)

Tek dokunuşla sıradaki bölüme eriş. Tek aktif deneme varsa ana düğme Devam et olur. Her dönüşte cüzdan ve roller tek kayıt sürümünden okunur.

**İstisna** — Kilitli özellik açılma bölümünü söyler. Çevrimdışı rozetleri sakla, yerel turlar açık kalsın.

[Bölüm 18 → S07](screens.html#S07) · [Görevler → S19](screens.html#S19) · [Etkinlikler → S23](screens.html#S23) · [Takım → S30](screens.html#S30) · [Dükkân → S36](screens.html#S36) · [Ayarlar → S42](screens.html#S42) · [Profil → S29](screens.html#S29) · [Canlar → S17](screens.html#S17) · [Gelen kutusu → S28](screens.html#S28) · [Albüm → S26](screens.html#S26)

#### [S06 · İlk döküş](screens.html#S06)

Döküşün sonucunu ve ikinci hamleyi göster. 1→3 sonrası şişeler [CC,VVCC,VV]. Sekiz hamle kalır. Eğitim son iki hamleyi oyuncuya yaptırır.

**İstisna** — Bu tasarım bağlantısı iki adımı özetler. Uygulama otomatik çözüm veya atlama vermez.

[Son iki hamle → S68](screens.html#S68) · [Eğitimi tekrarla → S03](screens.html#S03)

#### [S07 · Bölüm 18](screens.html#S07)

Hedef, zorluk ve tur öncesi tercihi açıkla. Başlatırken tek tur kimliği ayır. Seçilen eşyayı ve can yeterliliğini ilk geçerli döküşte tekrar denetle.

**İstisna** — Tekrar dokunma ikinci tur oluşturmaz. Vazgeçme rezervasyonu serbest bırakır.

[Oyna → S08](screens.html#S08) · [Geri → S05](screens.html#S05) · [Can bitti → S17](screens.html#S17) · [Ek şişe seç → S51](screens.html#S51) · [Özel sipariş → S69](screens.html#S69)

#### [S08 · Bölüm 18](screens.html#S08)

Aroma işaretleriyle kaynak ve hedef seç. Seçim geçicidir. Geçerli döküş, sayaç, varsa ek şişe tüketimi ve geri alma geçmişini birlikte kaydet.

**İstisna** — Hızlı ikinci komutu reddet. Arka planda işlemi bir kez tamamlayıp kaydedilen kareye dön.

[Şişe 3’ü seç → S09](screens.html#S09) · [Duraklat → S12](screens.html#S12) · [İpucu → S11](screens.html#S11) · [Hamle bitti → S14](screens.html#S14) · [Zafer → S13](screens.html#S13) · [Sıkışma → S16](screens.html#S16)

#### [S09 · Şişe seçildi](screens.html#S09)

Uyumlu hedefleri göster. 3 numara yükselir. 5 ve 6 numara uygundur. Aynı kaynağa dokunmak seçimi kaldırır.

**İstisna** — Boş kaynağa veya kapalı şişeye dokunulursa açıklama oku, işlem yazma.

[5’e dök → S10](screens.html#S10) · [Seçimi kaldır → S08](screens.html#S08) · [Hatalı hedef → S52](screens.html#S52)

#### [S10 · Döküş tamam](screens.html#S10)

İki ölçünün tek hamle olduğunu göster. 3→5 sonucunda CM ve NN kalır. 14 hamle. Geri al son döküşü ve hamleyi iade eder, ücretsiz hak turda bir.

**İstisna** — Eşya iadesi veya ikinci ödül üretme. Hak bitince kontrolü devre dışı bırak.

[Geri al → S08](screens.html#S08) · [Bölümü bitir → S13](screens.html#S13) · [Duraklat → S12](screens.html#S12)

#### [S11 · İpucu](screens.html#S11)

Çözülebilir bir hamle göster. Geçerli pano sürümüne bağlı çözümün ilk hamlesini göster. İlki ücretsiz, sonrakiler envanterden onayla.

**İstisna** — Arama süre aşımı, iptal veya eski sürümde ipucu eksilmez. Çıkmaz kesinleşirse S16.

[Göster → S09](screens.html#S09) · [Vazgeç → S08](screens.html#S08)

#### [S12 · Mola](screens.html#S12)

Turdan çıkma ve devam etme sonuçlarını ayır. Seçimi temizle, sahneyi durdur. Devam aynı turu ve kalan hamleyi yükler.

**İstisna** — Sistem kesintisi kayıp sayılmaz. Geri dönüş hedefi her zaman ilgili tur kimliğidir.

[Devam et → S08](screens.html#S08) · [Çıkışı incele → S15](screens.html#S15) · [Ayarlar → S42](screens.html#S42)

#### [S13 · Sipariş hazır!](screens.html#S13)

Kazanımı göster ve sıradaki hedefi öner. Örnek normal tur ödülü. İlk zaferi ve ilgili defter kayıtlarını tek işlemde yaz. Son hamlede zafer önceliklidir.

**İstisna** — Eğitimde seri satırı gizlidir. Kapatmak yazılmış ödülü silmez, yeniden göstermek tekrarlamaz.

[Mandıraya dön → S05](screens.html#S05) · [Görev yap → S19](screens.html#S19) · [Seriyi gör → S22](screens.html#S22) · [Son bölüm → S27](screens.html#S27)

#### [S14 · Hamlen bitti](screens.html#S14)

Ücret ve ücretsiz vazgeçme yolunu yan yana sun. Sadece çözülebilir uzatmada ve kullanılmadıysa sun. 300 altın ve +5 hamle aynı işlemde.

**İstisna** — Yetersiz bakiye otomatik satın alma başlatmaz. İkinci bitiş veya çözümsüzlük S15/S16.

[300 altın harca → S08](screens.html#S08) · [Vazgeç → S15](screens.html#S15) · [Bakiye eksik → S50](screens.html#S50)

#### [S15 · Turu bırak?](screens.html#S15)

Kesin kaybı açık onayla uygula. Kaynağa göre geri dönüş S12, S14 veya S16. Yalnız ilk döküşten sonra ve korumasızken can düşür.

**İstisna** — İlk döküş öncesi doğrudan ana sayfa. Koruma varsa metinde can kaybı gösterme. Çift onay tek sonuç.

[Tura dön → S12](screens.html#S12) · [Turu bırak → S18](screens.html#S18)

#### [S16 · Yol kapandı](screens.html#S16)

Çözümsüz panoda işe yaramayan ek hamle satma. Yasal ilerleme yok veya eksiksiz arama ile çözüm yok. Ücretsiz hak varsa geri alma öner.

**İstisna** — Süre aşımında çıkmaz ilan etme. Geri alma kullanılamıyorsa sebebini belirt.

[Geri al → S08](screens.html#S08) · [Çıkışı incele → S15](screens.html#S15)

#### [S17 · Canların](screens.html#S17)

Bekleme, yardım ve dolum seçeneklerini sun. İlk eksilmede 30 dakikalık sayaç başlar. Eksik canı doldur, fazlasını kırp. Satın alma öncesi miktarı yeniden göster.

**İstisna** — Takım yoksa S30. Dolmuşsa ücret çekme. Bekleme ekranını kapatmak sayacı durdurmaz.

[Yardım iste → S32](screens.html#S32) · [Doldur → S05](screens.html#S05) · [Bekle → S05](screens.html#S05)

#### [S18 · Yeni deneme](screens.html#S18)

Kayıp sonrasında yerel bakiyeyi açıkla. Eski denemeyi sonlandır. Yeni denemede yeni kimlik ve ilk pano gerekir.

**İstisna** — Can yoksa S17. Sonuç yeniden okunursa tekrar can düşmez.

[Tekrar dene → S07](screens.html#S07) · [Mandıraya dön → S05](screens.html#S05)

#### [S51 · Ek şişe seçildi](screens.html#S51)

Tur öncesi seçimi harcamadan önizle. Stok varsa +1 boş kap ekle. Panoda kap sayısını onla sınırla.

**İstisna** — İlk döküşe kadar bırakma ücretsiz. Stok değişirse seçimi kaldır ve yeniden onay al.

[Şişeyle başla → S53](screens.html#S53) · [Seçimi kaldır → S07](screens.html#S07)

#### [S52 · Hedef dolu](screens.html#S52)

Geçersiz hedefin nedenini bildir. Sayaç 15, üçüncü şişe seçili. Başka aroma varsa hedef doluluğundan sonra bunu denetle.

**İstisna** — Sarsıntı kapalıysa metin ve sabit çerçeve kullan. Yanlış hedef hiçbir hakkı azaltmaz.

[Başka hedef → S09](screens.html#S09) · [Seçimi kaldır → S08](screens.html#S08)

#### [S53 · Ek şişeli tur](screens.html#S53)

Yedinci kabı da erişilebilir göster. Kaynağın ilk geçerli döküşü rezervasyonu tüketir. Diğer bütün pano kuralları aynıdır.

**İstisna** — Kayıt yazılamazsa döküşü ve harcamayı geri çevir.

[Döküşleri bitir → S13](screens.html#S13) · [Mola → S12](screens.html#S12)

#### [S69 · Özel sipariş](screens.html#S69)

İlk kapak için doğru aromayı vurgula. Beşinci bölümde çilek rozeti ilk kapak anına kadar görünür. Doğru kapakta onay, farklı kapakta nötr durum göster.

**İstisna** — Yanlış sırada ilk kez bitiren de 75 altın, seri, yıldız ve ilk tarifi kazanır.

[Siparişi tamamla → S13](screens.html#S13) · [Mola → S12](screens.html#S12) · [Bölüm defteri → S07](screens.html#S07)

### Mandıra

#### [S19 · Çilek Mandırası](screens.html#S19)

Yıldızları sıradaki yapı adımına bağla. Sadece ilk bitmemiş görevi, yeterli yıldız ve doğru alan sürümüyle bir kez tamamla.

**İstisna** — Yetersiz yıldızda eksik sayıyı yaz ve Oyna sun. Önceki görsel aşama korunur.

[5 yıldız kullan → S20](screens.html#S20) · [Bölüm oyna → S07](screens.html#S07) · [Mandıraya dön → S05](screens.html#S05)

#### [S20 · Çilekler büyüdü!](screens.html#S20)

Değişimi göster ve inşaya devam et. Görevden sonra ilgili dekor katmanını aç. Atla animasyonu kapatır.

**İstisna** — Sonraki hedef gösterimi aynı görev için tekrar ödeme istemez.

[Devam et → S05](screens.html#S05) · [Son görev örneği → S21](screens.html#S21)

#### [S21 · Alan tamam!](screens.html#S21)

Son görevle sandığı ve yeni alanı aç. Son görev, sandık ve alan kilidi tek kalıcı işlem. Ödül sabit ve önceden görünür.

**İstisna** — Altıncı alanda yeni alan vaadi yerine tamamlandı yaz. Atlanan animasyon ödülü engellemez.

[Yeni alanı gör → S54](screens.html#S54) · [Mandıraya dön → S05](screens.html#S05)

#### [S54 · Alanlar](screens.html#S54)

Tamamlanan alanları ve sıradaki hedefi göster. Aktif alan sırayla açılır. Geçmiş sahneler salt okunur.

**İstisna** — Kilitli kart bir önceki alan koşulunu söyler. Önizleme ilerlemeyi değiştirmez.

[Görevleri gör → S19](screens.html#S19) · [Mandıraya dön → S05](screens.html#S05)

#### [S22 · Köpük serisi](screens.html#S22)

Kayıp riskini ve galibiyet bonusunu göster. Bölüm 4 ile başlar. İlk kez geçilen bölüm seriyi en çok üçe yükseltir.

**İstisna** — Devam satın alma seriyi korur. Kesin kayıp seriyi sıfırlar. Alıştırma etkilemez.

[Oyna → S07](screens.html#S07) · [Mandıraya dön → S05](screens.html#S05)

### Etkinlikler

#### [S23 · Etkinlikler](screens.html#S23)

Kalan süreyi ve katılım durumunu göster. Sunucu takvimi ve katılım koşullarına göre sırala. Süre bitince giriş yerine sonucu göster.

**İstisna** — Kapanan etkinliğe puan ekleme. Geçersiz önbellekte kalan süre iddiası gösterme.

[Yarışa gir → S24](screens.html#S24) · [Birliği gör → S25](screens.html#S25) · [Sezon Yolu → S55](screens.html#S55) · [Mandıraya dön → S05](screens.html#S05) · [Çevrimdışı → S48](screens.html#S48)

#### [S24 · Süt Koşusu](screens.html#S24)

Bireysel yarış sıralamasını takip et. Yirmi kişilik grupta yeni galibiyetler 1, 2 veya 3 puan. Eşitlikte puana ilk ulaşan önde.

**İstisna** — Katılımcı azsa gerçek kişi sayısını yaz. Sonucu sunucu kesinleştirir.

[Bölüm oyna → S07](screens.html#S07) · [Yarış sonucu → S71](screens.html#S71) · [Etkinlikler → S23](screens.html#S23)

#### [S25 · Mandıra Birliği](screens.html#S25)

Takım teslimatını ortak hedefe bağla. İlk puanda takım sabitlenir. Her geçerli galibiyet bir kasa. 100 kasada katkı yapan uygun üyelere tek ödül.

**İstisna** — Etkinlik sırasında ayrılan yeni ekiple tekrar katılamaz. Puan eski takımda kalır.

[Takıma dön → S31](screens.html#S31) · [Etkinlikler → S23](screens.html#S23)

#### [S55 · Sezon Yolu](screens.html#S55)

Açık ödülleri ve sıradaki eşiği göster. Ücretsiz hat. Sunucuda onaylanan ilk galibiyet bir damla. Eşik başına bir talep.

**İstisna** — Süre bitiminde hak edilenler otomatik postaya geçer. Ödenmiş hak içermez.

[Ödülü al → S28](screens.html#S28) · [Etkinlikler → S23](screens.html#S23)

#### [S26 · Tarif defteri](screens.html#S26)

Tekrarsız koleksiyonu sergile. Her beşinci yeni galibiyet sıradaki tarifi açar. Dört tarifte tek rozet.

**İstisna** — Tekrar ve lig turunda yeni tarif verilmez. Ödül için ağ gerekmez.

[Bölüm oyna → S07](screens.html#S07) · [Mandıraya dön → S05](screens.html#S05)

#### [S27 · Yayla Ligi](screens.html#S27)

Son bölümden sonra tekrar oynama yolu sun. Lig listesi her hafta yenilenir. Lig turları yıldız, temel altın, seri ve tarif üretmez.

**İstisna** — Ağ yoksa ödülsüz ücretsiz alıştırma. Yeni bölüm gelince ana düğme yeni bölüme döner.

[Lig turu → S07](screens.html#S07) · [Sıralama → S34](screens.html#S34) · [Mandıraya dön → S05](screens.html#S05)

#### [S28 · Gelen kutusu](screens.html#S28)

Teslim edilen ve bekleyen hakları ayır. Ödülde hak ve cüzdan aynı sunucu işleminde güncellenir. Kapasite doluyken canı talep etme.

**İstisna** — Bağlantı kesilirse bekliyor durumuna geç ve aynı kimlikle sorgula. Boşsa yeni ileti yok yaz.

[İlk ödülü al → S56](screens.html#S56) · [Mandıraya dön → S05](screens.html#S05)

#### [S56 · Ödül teslim edildi](screens.html#S56)

Sadece doğrulanmış tutarı göster. Görünüm sunucunun verdiği işlem kimliğini tüketir.

**İstisna** — Yinelenen cevapta yeni bakiye ekleme. Alınmış öğeyi geçmişte göster.

[Gelen kutusu → S28](screens.html#S28) · [Mandıraya dön → S05](screens.html#S05)

#### [S71 · Yarış sona erdi](screens.html#S71)

Puan kesinleştiğinde ödülün yerini göster. Ödül oluşturulduktan sonra sırayı ve tutarı sunucudan oku. Hak kazanamayana sonuç ve yeni dönem tarihi göster.

**İstisna** — Kesin sıra bekleniyorsa geçici ödül yazma. Önceki ekran sonucunu yeni dönemde kullanma.

[Kutuyu aç → S28](screens.html#S28) · [Mandıraya dön → S05](screens.html#S05)

### Takım ve profil

#### [S29 · Profilim](screens.html#S29)

Kişisel ilerleme ve görünür bilgileri ayır. Seçilen takma ad, çerçeve ve bölüm sosyal yüzeylerde görünür. Destek kimliği görünmez.

**İstisna** — Misafirin seçimi bu cihazda kalır. Profil fotoğrafı yüklenmez.

[Görünümü seç → S57](screens.html#S57) · [Sıralama → S34](screens.html#S34) · [Hesap → S44](screens.html#S44) · [Mandıraya dön → S05](screens.html#S05)

#### [S57 · Görünüm](screens.html#S57)

Hazır ad ve rozetlerden seçim yap. Yalnız izin listesindeki kimlikleri kaydet. Takma ad yanında ayırt edici numara sunucuya ait.

**İstisna** — İptal önceki değeri korur. Ağ hatasında çevrimiçi profil değişmez.

[Kaydet → S29](screens.html#S29) · [Vazgeç → S29](screens.html#S29)

#### [S30 · Takım bul](screens.html#S30)

Açık takıma katıl veya kendi takımını oluştur. Bölüm 12 ve bağlı profil gerekir. Üyelik sunucuda atomiktir. Arama yalnız takım koduyla.

**İstisna** — Takım dolarsa listeyi yenile. Boş sonuçta kodu temizle. İptalde üyelik yazma.

[Nane Bahçesi’ne katıl → S31](screens.html#S31) · [Takım kur → S58](screens.html#S58) · [Hesap bağla → S44](screens.html#S44) · [Mandıraya dön → S05](screens.html#S05)

#### [S31 · Nane Bahçesi](screens.html#S31)

Takım akışında can ve hazır ileti paylaş. Sunucu sırası ve izin listesiyle hazır iletileri göster. Gelen metni serbest HTML olarak işleme.

**İstisna** — Engellenen oyuncunun iletileri gizlenir. Üyelik sona erdiyse S30.

[Can yardımı → S32](screens.html#S32) · [Takım yönetimi → S33](screens.html#S33) · [Bildir veya engelle → S35](screens.html#S35) · [Mandıraya dön → S05](screens.html#S05) · [Hazır ileti → S59](screens.html#S59)

#### [S32 · Can yardımı](screens.html#S32)

Yardım için kendi canından harcama. İstek başına kişi başı bir yardım. Bağış can düşürmez. Kendi isteğini iki saat sonra yenile.

**İstisna** — Eşzamanlı son yardımda tek kazanan. Kapasite doluysa nedenini ve bekleme süresini yaz.

[Yardım et → S31](screens.html#S31) · [Can iste → S31](screens.html#S31) · [Geri → S31](screens.html#S31)

#### [S33 · Takım yönetimi](screens.html#S33)

Üye ve lider yetkilerini ayır. Üye profil, bildirim ve ayrılmayı görür. Lider ayrıca devir ve çıkarma yapabilir.

**İstisna** — Lider ayrılmadan önce rol devri gerekir. Son üye ayrılırsa takım kapanır.

[Ayrılmayı incele → S60](screens.html#S60) · [Geri → S31](screens.html#S31) · [Lider araçları → S61](screens.html#S61)

#### [S58 · Takım kur](screens.html#S58)

Hazır ad ve arma seçerek ücretsiz takım kur. Kimlik ve liderlik tek istekte. Başka takım üyeliği engeller.

**İstisna** — Aynı adı kullanan takımlar kod ile ayrılır. Ağ kesilirse üyeliği sorgula.

[Ücretsiz kur → S31](screens.html#S31) · [Vazgeç → S30](screens.html#S30)

#### [S59 · Hazır iletiler](screens.html#S59)

Kişisel veri girişi olmadan iletişim kur. Mesaj kodu ve takım kimliğini sunucu denetler. Her oyuncu için on saniyede bir ileti.

**İstisna** — Engel, sessiz mod veya hız sınırında ileti kuyruğa girmez.

[Teşekkürler gönder → S31](screens.html#S31) · [Vazgeç → S31](screens.html#S31)

#### [S60 · Takımdan ayrıl?](screens.html#S60)

Kaybedilecek etkinlik hakkını açıkla. Ayrılmayı sunucu onayladıktan sonra üyeliği temizle.

**İstisna** — Liderlik devri gerekiyorsa ayrılma reddedilir. İptalde etkinlik hakkı kalır.

[Takımda kal → S31](screens.html#S31) · [Ayrıl → S30](screens.html#S30)

#### [S61 · Lider araçları](screens.html#S61)

Tek bir hedef ve onay ile yönet. Seçili işlem ve oyuncuyu ayrı onayda tekrar et. Rol ile üye sürümünü sunucuda karşılaştır.

**İstisna** — Eski rol veya silinmiş üyede yönetimi yenile. İşlem kaydını koru.

[Devri onayla → S33](screens.html#S33) · [Çıkarmayı onayla → S33](screens.html#S33) · [Vazgeç → S33](screens.html#S33)

#### [S34 · Sıralama](screens.html#S34)

Güncel ve kişisel sırayı göster. Dönem, lig ve takım filtrelerini ayır. Kişinin kendi satırını sabit tut.

**İstisna** — Boş grupta ilk geçerli galibiyet koşulunu yaz. Çevrimdışı son yenileme zamanı görünür.

[Profili gör → S29](screens.html#S29) · [Arkadaşlar → S62](screens.html#S62) · [Mandıraya dön → S05](screens.html#S05)

#### [S62 · Arkadaşlar](screens.html#S62)

Yalnız karşılıklı onaylı arkadaşlık oluştur. Tek kullanımlık kod, istek ve karşılıklı kabul. Mevcut arkadaş satırından kaldırma onayı sun.

**İstisna** — Engelden sonra iki yönlü görünürlüğü ve davetleri kes. Tekrar kabul ikinci kayıt üretmez.

[Kabul et → S34](screens.html#S34) · [Reddet → S34](screens.html#S34) · [Kodu yönet → S63](screens.html#S63) · [Bildir veya engelle → S35](screens.html#S35)

#### [S63 · Davet kodu](screens.html#S63)

Süreli arkadaşlık kodunu paylaş veya gir. Yeni kod eskisini geçersiz kılar. Kodu uygulamada elle kopyala. Kendine istek gönderemezsin.

**İstisna** — Süre dolduysa yenile. Paylaşım iptali mesaj göndermez.

[İstek gönder → S62](screens.html#S62) · [Kodumu iptal et → S62](screens.html#S62) · [Geri → S62](screens.html#S62)

#### [S35 · Güvenlik](screens.html#S35)

Rahatsız edici davranışı bildir veya görünürlüğü kes. Engel yerelde hemen uygulanır ve sunucuya iletilir. Bildirim neden kodu ve olay kimliğini içerir.

**İstisna** — Kuyruktaki bildirim için teslim edildi deme. Engeli Ayarlar’dan kaldırabilirsin.

[Engelle → S31](screens.html#S31) · [Bildir → S47](screens.html#S47) · [Vazgeç → S31](screens.html#S31)

### Dükkân

#### [S36 · Dükkân](screens.html#S36)

Gerçek para ve oyun altınını ayır. Her ürünün fiyatı StoreKit displayPrice ile yerelleşir. Her iki altın paketi aynı detay şablonunu kullanır.

**İstisna** — Ürün veya bağlı profil yoksa gerçek para düğmesi kilitli. Fiyat yokken ödeme başlatma.

[600 altını incele → S37](screens.html#S37) · [İpucu al → S50](screens.html#S50) · [İşlemler → S41](screens.html#S41) · [Mandıraya dön → S05](screens.html#S05)

#### [S37 · 600 altın](screens.html#S37)

Tek seferlik bir paketi teyit ettir. Yalnız kullanıcı başlatır. Doğru hesap ve ürün eşleşmesini kontrol et. Apple ödeme sayfasını sistem sunar.

**İstisna** — Fiyat değiştiyse yeni fiyatla onay iste. Tasarımda gerçek ücret veya ödeme yok.

[Apple ile onayla → S38](screens.html#S38) · [Vazgeç → S36](screens.html#S36)

#### [S38 · Ödeme sonucu](screens.html#S38)

Sistem ödeme sayfasından gelen sonucu yönet. Bu şema sistemin ardından olası dalları gösterir. Doğrulama ve kalıcı teslim öncesinde bakiye değişmez.

**İstisna** — Uygulama kapanırsa açılıştaki işlem dinleyicisi devam eder. Kullanıcı iptalinde uyarı gösterme.

[Doğrulandı → S39](screens.html#S39) · [Onay bekliyor → S40](screens.html#S40) · [İptal → S36](screens.html#S36) · [Hata → S41](screens.html#S41)

#### [S39 · Altınlar eklendi](screens.html#S39)

Tekil teslimi ve son bakiyeyi göster. Doğrulanmış işlem sunucuda kalıcı olunca bakiyeyi yenile ve işlemi bitir.

**İstisna** — Eski işlem yeniden gelirse yeni bakiye farkı veya kutlama üretme.

[Dükkâna dön → S36](screens.html#S36) · [Mandıraya dön → S05](screens.html#S05)

#### [S40 · Onay bekleniyor](screens.html#S40)

Gecikmeli ödeme ile iptali ayır. Bekleyen sonuç ödül vermez. Güncelleme doğrulanınca S39, reddedilirse işlem kapanır.

**İstisna** — Hesap değişirse doğru kullanıcıya bağlanana kadar beklet. Süre aşımı satın alma başarısı sayılmaz.

[Kapat → S05](screens.html#S05) · [İşlemler → S41](screens.html#S41)

#### [S41 · İşlem geçmişi](screens.html#S41)

Eksik teslimi aynı işlemle uzlaştır. Tamamlanmamış StoreKit işlemleri ve sunucu makbuz kayıtlarını karşılaştır. Yeni ödeme yapma.

**İstisna** — Doğrulanamayan işlemi bitirme. Kısa destek referansı ver, tam makbuz isteme.

[Tekrar kontrol et → S38](screens.html#S38) · [Destek → S47](screens.html#S47) · [Geri → S36](screens.html#S36) · [İade → S72](screens.html#S72)

#### [S50 · Altın kullan](screens.html#S50)

Harcama öncesi toplamı ve kalanı göster. Ürün, can veya devam kaynağından miktar ve dönüş yolu alınır. Bakiye eksikse sadece inceleme ve iptal.

**İstisna** — Fiyat veya sürüm değişirse güncelle ve yeniden onay iste. Otomatik Apple ödemesi açma.

[100 altını onayla → S36](screens.html#S36) · [Altın eksik → S36](screens.html#S36) · [İptal → S36](screens.html#S36)

#### [S72 · İade kaydı](screens.html#S72)

İadenin cüzdana etkisini açıkla. Sadece sunucuda doğrulanmış iade için tek telafi kaydı oluştur. Harcanmamış miktarı ayır.

**İstisna** — Yeterli tutar yoksa eksi bakiye oluşturma, destek incelemesi bekliyor yaz.

[İşlemlere dön → S41](screens.html#S41) · [Destek → S47](screens.html#S47)

### Ayarlar ve kurtarma

#### [S42 · Ayarlar](screens.html#S42)

Yerel seçenekler ve yardım bağlantılarını topla. Her anahtar ayrı kaydedilir. Bildirimler başlangıçta kapalı. Yalnız açınca yerel izin iste.

**İstisna** — Red durumunda sistem ayarına bağlantı göster. Mola üzerinden gelindiyse aynı molaya dön.

[Görünüm → S49](screens.html#S49) · [Hesap → S44](screens.html#S44) · [Gizlilik → S43](screens.html#S43) · [Destek → S47](screens.html#S47) · [Kapat → S05](screens.html#S05) · [Engeller → S64](screens.html#S64)

#### [S43 · Gizlilik](screens.html#S43)

Yerel ve çevrimiçi verileri ayırt et. Politika, tercihler, koşullar, yaş ve erişilebilirlik URL’lerini aç. Ön bilgilendirme onay yerine geçmez.

**İstisna** — İnternet yoksa paketlenmiş tarihli metni sun. İlk girişte geri düğmesi S02’ye döner.

[Verilerimi yönet → S45](screens.html#S45) · [Destek → S47](screens.html#S47) · [Geri → S42](screens.html#S42)

#### [S44 · Hesap](screens.html#S44)

İsteğe bağlı eşitlemeyi ve hesap durumunu yönet. Sistem Apple ile Giriş kontrolü kullanılır. Bağlı durumda son eşitleme, çıkış ve hesap silme görünür.

**İstisna** — İptalde misafir verisi korunur. Yetki geri çekilirse çevrimiçi oturumu kapat, kayıtları karıştırma.

[Bağlan → S70](screens.html#S70) · [Çakışma → S46](screens.html#S46) · [Verilerim → S45](screens.html#S45) · [Vazgeç → S42](screens.html#S42)

#### [S45 · Verilerim](screens.html#S45)

Dışa aktarma, yerel sıfırlama ve hesap silmeyi ayır. Dışa aktarımda geçici dosyayı temizle. Sunucu verisi için oturum doğrulanmış talep kaydı sun.

**İstisna** — Misafirde hesap satırını gizle. Doğrulanamayan çevrimiçi isteği tamamlanmış sayma.

[Hesap silmeyi incele → S65](screens.html#S65) · [Yerel sıfırlama → S66](screens.html#S66) · [Kopya al → S47](screens.html#S47) · [Vazgeç → S43](screens.html#S43)

#### [S46 · İki kayıt bulundu](screens.html#S46)

Kayıtları birleştirmeden açık seçim yaptır. İki dolu kayıt çakışırsa bulut hesabını aç veya misafir kal. Diğer kayıt ayrı korunur, aktarım yapılmaz.

**İstisna** — Seçim öncesi bağlantı koparsa etkin kimliği değiştirme. Açık satın alma yanlış profile geçmez.

[Bulut kaydını seç → S05](screens.html#S05) · [Misafirde kal → S05](screens.html#S05) · [Destek → S47](screens.html#S47)

#### [S47 · Yardım](screens.html#S47)

Talebi ve erişilebilir destek yolunu göster. Dış bağlantılar guide.html ve support.html. Duruma göre dışa aktarma veya bildirim referansı göster. E-postayı kullanıcı gönderir.

**İstisna** — Mail yoksa adresi kopyala. İptalde destek iletildi bildirimi verme.

[Rehberi incele → S03](screens.html#S03) · [Ayarlara dön → S42](screens.html#S42)

#### [S48 · Bağlantı yok](screens.html#S48)

Yerel oyun ile ağ gerektiren yüzeyleri ayır. Geri gelince bekleyen denemeleri sıra ile doğrula. Etkinlik puanı geriye dönük eklenmez.

**İstisna** — Tekrar başarısızsa yerel kaydı koru. Eski hesap yanıtlarını geçerli oturuma uygulama.

[Yeniden dene → S23](screens.html#S23) · [Yerel oyna → S07](screens.html#S07) · [Mandıraya dön → S05](screens.html#S05)

#### [S49 · Erişilebilirlik](screens.html#S49)

Renk, hareket ve ses alternatiflerini sun. Her katmana benzersiz şekil. Sistem hareket azaltmayı zorunlu alt sınır kabul et.

**İstisna** — Yüksek yazı boyutunda alt sayfaya veya kaydırmaya geç. Ses kapalıyken metin görünür.

[Önizle → S08](screens.html#S08) · [Kaydet → S42](screens.html#S42)

#### [S64 · Engellenenler](screens.html#S64)

Engeli kaldırmadan sonucunu açıkla. Sunucu onayında engel kaydını kaldır. Eski iletileri geri getirme.

**İstisna** — Boş listede kimseyi engellemedin yaz. Bağlantı yoksa engeli koru.

[Engeli kaldır → S42](screens.html#S42) · [Vazgeç → S42](screens.html#S42)

#### [S65 · Hesap silinsin mi?](screens.html#S65)

Geri döndürülemez hesabı silme talebini doğrula. Yeniden kimlik doğrula. Sunucu talebi alınca oturumu kapat, Apple yetkisini iptal sırasına al ve yerel hesap kopyasını temizle.

**İstisna** — Hata veya iptalde kayıt silinmez. Sonucu belirsiz isteği aynı talep kimliğiyle sorgula.

[Vazgeç → S45](screens.html#S45) · [Silme talebi gönder → S67](screens.html#S67) · [Bağlantı hatası → S48](screens.html#S48)

#### [S66 · Bu cihazı sıfırla?](screens.html#S66)

Yerel misafir kaybına ayrı onay al. Yalnız seçili yerel kaydı sil. Bağlı hesabın kalıcı verisi için ayrı akış.

**İstisna** — Yazma hatasında mevcut kayıt açık kalır. Ödenmiş bekleyen teslimi silme.

[Vazgeç → S45](screens.html#S45) · [Yerel veriyi sil → S02](screens.html#S02)

#### [S67 · Talep alındı](screens.html#S67)

Silme talebiyle tamamlanmasını ayır. Onaylanan talep durum ve hedef süre ile görünür. Eski çevrimdışı kuyruk silinen hesabı canlandıramaz.

**İstisna** — İşlem gecikirse referansla durum göster. Kesin silinme teyidini yalnız sunucu tamamladığında ver.

[Başlangıca dön → S02](screens.html#S02) · [Destek → S47](screens.html#S47)

#### [S70 · Hesabın bağlı](screens.html#S70)

Bağlı profilin durumunu ve çıkış yolunu sun. Çıkışta bekleyen işlemleri doğru hesapta tut. Yalnız doğrulanan son kaydın zamanını yaz.

**İstisna** — Çevrimdışı bekleyen yerel değişiklik varsa son eşitleme tarihini ve bekleyen kayıt sayısını göster.

[Mandıraya dön → S05](screens.html#S05) · [Verilerim → S45](screens.html#S45) · [Çıkış yap → S44](screens.html#S44)



## 18 · Kabul senaryoları

Q40 içerik kontrolü geçti. 120 çözümde 1.992 geçerli döküş ve 24 doğru öncelikli aroma doğrulandı. Diğerleri uygulama üretildikten sonra çalıştırılacak testlerdir. Tasarım galerisini açmak bir cihaz testinin geçtiği anlamına gelmez.

| Test | Koşul | Eylem | Beklenen |
|---|---|---|---|
| [Q01](screens.html#S01) | Kayıt sağlam | İki kez aç | Tek oturum ve bir işlem dinleyicisi |
| [Q02](screens.html#S04) | Şema bilinmiyor | Yükle ve vazgeç | Dosya korunur ve yeniden deneme görünür |
| [Q03](screens.html#S03) | CCVV,VVCC,boş | 1→3 2→1 2→3 | 6 hamle kalır ve kazanım bir kez yazılır |
| [Q04](screens.html#S09) | Bölüm 18 | 3→1 | Dolu uyarısı ve aynı 15 hamle |
| [Q05](screens.html#S08) | Üst N, hedef üst C, boşluk var | Dök | Farklı aroma uyarısı ve aynı pano |
| [Q06](screens.html#S10) | Bölüm 18 | 3→5 ardından geri al | MCVV,VCCM,CMNN,MVNN,boş,boş ve 15 hamle, geri alma sıfır |
| [Q07](screens.html#S08) | Kaynak CNNN hedef VVN | Dök | CNN ve VVNN, bir hamle harcanır |
| [Q08](screens.html#S08) | Aktarım sürüyor | İkinci dokunuş ve arka plan | Tek pano sürümü, devamda aynı sonuç |
| [Q09](screens.html#S11) | İpucu hesabı sürüyor | Geri dön, eski yanıtı al | Harcanan hak yok |
| [Q10](screens.html#S13) | Bir hamle kaldı ve son döküş geçerli | Bitir, uygulamayı kapat ve aç | Tek ödül, devam teklifi yok |
| [Q11](screens.html#S14) | Çözüm için ≤5 hamle ve 300 altın | İki kez devam | 0 altın ve 5 hamle, ikinci devam yok |
| [Q12](screens.html#S14) | 299 altın | Devam ve iptal | Ödeme başlamaz ve tur aynı kalır |
| [Q13](screens.html#S16) | Kesin çıkmaz | Devamı incele | Ücretli teklif yok ve hak varsa geri alma açık |
| [Q14](screens.html#S15) | Ek şişe seçili | İlk döküşten önce bırak | Stok, can, seri korunur |
| [Q15](screens.html#S18) | Korumasız turda bir döküş var | İki kez bırak | Tek can kaybı ve seri sıfır |
| [Q16](screens.html#S17) | 3 can, t0 ilk eksilme | 1799, 1800 ve 3600 saniyede oku | 3, 4, 5 ve sonraki sayaç yok |
| [Q17](screens.html#S17) | Tarih geri çekildi | Yeniden aç | Negatif can ve çift dolum yok |
| [Q18](screens.html#S21) | Son görev tam 6 yıldız | Art arda iki kez onayla | 0 yıldız, bir sandık, bir alan |
| [Q19](screens.html#S24) | Etkinliğin bitiş anı | Galibiyeti gönder | Ana bölüm ödülü var ve yarış puanı yok |
| [Q20](screens.html#S25) | İlk puan kayıtlı | Takım değiştir | Eski katkı korunur ve ikinci katılım yok |
| [Q21](screens.html#S32) | Son yardım yeri | Aynı anda iki bağış | Tek kabul ve tek yardım bedeli |
| [Q22](screens.html#S35) | Engellenmiş kişi | İleti ve davet al | İkisi de görünmez, rapor yolu açık |
| [Q23](screens.html#S38) | Ödeme iptal | Mağazaya dön | Altın, hata ve otomatik tekrar yok |
| [Q24](screens.html#S40) | Onay bekliyor | Uygulamayı kapat sonra onayla | Doğrulama ve kalıcı kayıt sonrası tek teslim |
| [Q25](screens.html#S41) | İmza geçersiz | Aynı işlem yeniden gelir | Kredi ve finish yok, destek yolu açık |
| [Q26](screens.html#S39) | Sunucu yazdı, yanıt kesildi | Aynı işlem kimliğiyle yinele | Bir kez 600, sonra finish |
| [Q27](screens.html#S46) | İki farklı dolu kayıt | Girişten vazgeç | Misafir kayıt korunur, bakiyeler toplanmaz |
| [Q28](screens.html#S65) | Yeniden giriş iptal | Geri dön | Silme isteği oluşmaz |
| [Q29](screens.html#S67) | Silme talebi alındı | Eski kuyrukla eşitle | Eski oturum reddedilir, profil yeniden açılmaz |
| [Q30](screens.html#S48) | Ağsız ilk galibiyet | Aynı kuyruğu iki kez gönder | Tek bölüm ödülü ve sıfır geriye dönük yarış puanı |
| [Q31](screens.html#S49) | VoiceOver, şekiller ve azaltılmış hareket | Eğitimi tamamla | Renge, sese ve harekete bağımlı adım yok |
| [Q32](screens.html#S08) | En küçük ekran ve en uzun yerelleştirme | 10 şişe ve büyük yazı | Örtüşme yok, her hedef en az 44 pt |
| [Q33](screens.html#S12) | 50 tur aç ve kapat | Bellek ve kare sürelerini ölç | Terk edilen sahne tutulmaz, dinleyici bir adet |
| [Q34](screens.html#S05) | Yayın adayı | Destek ve gizlilik bağlantılarına git | HTTPS 200, doğru sürüm ve geri dönüş |
| [Q35](screens.html#S27) | Son bölüm geçildi | Lig ve yeni içerik aç | Ödülsüz alıştırma, ana ilerleme geri alınmaz |
| [Q36](screens.html#S51) | Şişe seçildi, disk dolu | İlk döküşü dene | Stok ve pano aynı, tekrar seçeneği var |
| [Q37](screens.html#S26) | Beşinci galibiyet, sipariş yanlış | Tamamla | Tarif açılır, +25 yok |
| [Q38](screens.html#S28) | Talep kaydedildi ve yanıt kesildi | Yeniden talep et | Aynı teslim, çift bakiye yok |
| [Q39](screens.html#S44) | Oturum değişti | Eski hesaba ait StoreKit olayı | Yeni hesaba kredi yok |
| [Q40](screens.html#S08) | Tüm 120 tahta | Çözümleri sırayla uygula | Her biri limit içinde, her aroma dört ölçü, tüm özel siparişler tutar |
