# Milky Sort · Üretim planı

**Yeni · Milky Mili Sort için iPhone ve iPad genişleme planı**

[26 özelliğin önizlemelerini aç →](expansion.html) · [Tam metin](GENISLEME.txt) · [JSON](data/expansion.json) · [Ayrı paketi indir](Milky-Mili-Plan.zip)

iPhone için çevrimdışı bir süt sıralama bulmacası. Mili her yeni bölümle büyür. Mandırayı kur, görünümünü tasarla ve kişisel rekorlarını geliştir.

**Sürüm 1.0-plan.8 · 1 Ocak 2027 · Tasarım aşaması.** Bu dosya geliştirmenin başlangıç noktasıdır. Ekranların, içerik verisinin, metinlerin ve kabul senaryolarının tamamı aynı pakettedir. Uygulama, çevrimiçi servis, ücretli ürün ve mağaza kaydı oluşturulmadı.

[Mili’yi giydir](mili.html) · [240 modeli aç](library.html) · [30 alanı gez](chapters.html) · [Ambalajı seç](screens.html#S95) · [Lezzet Atlası](tastes.html) · [Erişilebilir oyun](play.html) · [108 ekranı incele](screens.html#S05) · [600 bölümü incele](levels.html) · [Tasarım paketini indir](Milky-Sort.zip)

## 01 · Kararlar ve kapsam

| Durum | Karar | Sonuç |
|---|---|---|
| Kullanıcının belirlediği | Milky Sort, yalnız iPhone hedefi, SceneKit ve gerektiğinde doğrudan Metal | Swift projesi yalnız geliştirme talebi geldiğinde açılacak. |
| Kullanıcının belirlediği | Bölüm dışındaki sistemlerde Royal Match, görsel dilde verilen dört oyun referans | Benzer işlevlerin her biri için özgün isim, çizim, metin ve veri modeli kullan. |
| Kullanıcının belirlediği | Etiketsiz süt şişesi, plastik poşet ve saydam kutu. İlk ambalaj bölgeye göre gelir. | Ayarlar → Süt ambalajı. Diğer iki tür ilk bölümden sonra açılır. Tek envanter. |
| Çalışma varsayımı | Kaplar arasında aroma aktarma, hamle sınırı, her beşinci bölümde ek sipariş | Kullanıcı tercihi değişirse ilk olarak pano, bölüm ve öğretici verilerini birlikte sürümle. |
| Kullanıcının belirlediği | İlk açılış dahil oyun bütünüyle çevrimdışı. Sıralama yalnız Game Center. İnternet isteyen işlevde bağlantı yoksa geri dön. | Özel sunucu, oyun hesabı, eşitleme, takımlar, çevrimiçi etkinlikler ve sohbet kaldırıldı. |
| Kullanıcının belirlediği | İlerledikçe büyüyen, gelişen ve kişiselleşen inek | Ana ekranda aktif kıyafet görünür. Büyüme, parça ve yetenekler bölüm başarılarıyla açılır. |
| Önerilen denge | iOS 17+, Türkçe ve İngilizce, 600 bölüm, 30 alan, 20 görünüm, 8 kaplama, 152 parça, altı büyüme evresi ve üç yetenek | İki tüketilebilir paket isteğe bağlı. Gelişimin tamamı ücretsiz. |
| Kapsam dışı | Reklam, takip, rastgele ücretli sandık, abonelik, kişisel fotoğraf, konum ve kişiler erişimi | Zorunlu internet çağrısı, indirilecek bölüm paketi veya açılışta kimlik doğrulama yok. |

Ürün hedefi, ilk açılıştan ilk anlaşılır döküşe en çok 20 saniyede ulaşmak, ilk siparişi 90 saniyede tamamlatmak ve ikinci oturumda mandıradaki değişimi oyuncuya hatırlatmaktır. Bunlar kullanıcı testi hedefleridir. Gerçek kullanıcı ölçümü henüz yok. Önce en az 10 katılımcıyla yönlendirmesiz testte sekizinin eğitim bölümünü tamamlayabildiğini ölç. İlk hata, tereddüt edilen düğme ve yanlış renk eşleşmesini kaydet. Üretim sürümüne otomatik izleme ekleme.

## 02 · İlk beş dakika

1. S01 kaydı denetler. İlk giriş S02’de Mili oyuncuyu karşılar. Üye olmadan başla. İzin isteme. S03’te sadece doğru kaynak ve hedefi vurgula.
2. Bölüm 1’de soldaki şişeden boş şişeye iki vanilya, ortadan sola iki çilek, ortadan son şişeye iki vanilya aktar. İlk kap dolduğunda kapak kapanır veya poşet mühürlenir. İkincide yıldız görünür ve zil çalar. S68’te 1 yıldız ve 50 altın ver. Yeni kurulumda ilk kazançtan sonra bakiye 550 altın olur. Sıfırlama sonrası daha önce alınmış ekonomik ödülleri tekrar verme. Mili için ilk papatya açılır. İstersen hemen dolaba geç, istersen sonraki bölüme devam et.
3. S05’te ilk görevin 2 yıldız istediğini göster. Bölüm 2 tamamlandığında ikinci yıldızı kazanıp S19’dan taş yolu döşe. İkinci oyundan sonra 600 altın ve görev harcaması sonrası 0 yıldız kalır.
4. Üçüncü bölüm nane aromasını ve iki boş şişeyi öğretir. Dördüncüde seri başlar. Beşincide ek şişe seçimi ve çilek siparişi açılır. İlk özel siparişi kaçıran oyuncu yine ilerler.
5. Sonraki oturumda sırasıyla bekleyen sonuç, kesintiye uğrayan tur ve ana ekranı değerlendir. Aynı anda tek katman aç. Duyuru, satın alma veya hediye penceresini açılışa yığma.

| Giriş yapılan bölüm | Açılan içerik | Yüzey |
|---|---|---|
| 1–3 | Eğitim, görev listesi, ikinci boş şişe | S02–S06, S19 |
| 4–6 | Seri, özel sipariş, ek şişe, Atlas, dükkân | S22, S51, S26, S36 |
| İlk galibiyet | Papatya, iki ambalaj ve ücretsiz Ustalık tekrarı | S68, S98, S95, S31, S24 |
| 10, 40 ve 90 farklı zafer | Üç ayrı yardım yeteneği | S58, S62 |
| 20 ve 60 farklı zafer | Genç ve yetişkin görünümü | S33, S61 |
| 120 ilk zafer | Süt tacı ve Süt Bayramı | S57, S54 |
| 180, 360 ve 600 farklı zafer | Sürü rehberi, vadi koruyucusu ve mandıra efsanesi | S79, S80, S81 |
| 600 bölüm sonrasında | Güneş tacı, eksik inşaatlar ve rekor turları | S27, S78, S24 |
| 150 görev tamamlanınca | Bütün tamamlanmış alanların albümü | S84 |

## 03 · Döküş sözleşmesi

Bu belgede şişe, seçilen süt ambalajını ifade eder. Poşet seçildiğinde kapak, poşetin mühürlenmesi anlamına gelir.

**Pano.** Her şişe 4 ölçü alır. Dizgiler dipten üste okunur. Boş dizgi boş şişedir. Şişe numarası sol üstten sağa, sonra alt satıra, 1’den başlar. Her aroma tam dört kez bulunur. Bir şişe ancak dört ölçüsü de aynıysa kapanır. Kapalı şişe seçilemez. Ek şişeler dahil kalanların hepsi boşsa kazanılır.

**Seçim.** Tek dokunuş kaynağı 12 pt kaldırır. Aynı kaynağa dokunmak seçimi siler. Boş kaynak, kapalı şişe veya dolu hedefe ilişkin açıklama gerektiği kadar satırda ve VoiceOver duyurusuyla verilir. Boş hedef geçerlidir. Hedef doluysa veya üst aroması farklıysa seçim sürer, hak düşmez. Tek aromalı yarım şişeyi boş diğerine taşımak gereksiz olsa da geçerli bir hamledir. Çözüm aramasında bu eşdeğer değişim atlanabilir.

**Aktarım.** Üstteki aynı aroma grubunun boyu ile hedefteki boşluğun küçüğü kadar dök. Tek geçerli aktarım bir hamledir. Örneğin CNNN → VVN işlemi CNN ve VVNN üretir. Alt katman asla taşınmaz. Kalan hamle 0 olmadan önce girdi alınır. Kaynak ve hedef aynı olamaz.

**Kesin işlem sırası.** Tur ve pano sürümünü sınayıp şişeleri değiştir. İlk döküşse varsa ek şişe tüketimini aynı işlemde yaz. İlk geçerli döküşte hasEverPoured doğru, seçili ek şişe durumu spent olur. Geri alma bu iki alanı, araçların tüketimini veya harcanmış altını geri çevirmez. Geçmiş boşalsa da ikinci şişe seçilemez. Her döküş ve geri alma boardRevision değerini artırır, eski ipucu yanıtı atılır. Kaynak, hedef, kalan hamle, ilk kapak ve geri alma geçmişini kaydet. Tüm şişeler bittiyse zaferi aynı işlemde yaz. Aksi halde hamle biterse devam uygunluğunu, hamle varsa çıkmazı kontrol et. Görsel efektler bu sonucun üzerine oynar. Kayıt hatasında önceki anlık görüntü ve tüm haklar korunur.

**Özel sipariş.** Her beşinci bölümün sipariş rozeti ilk kapatılması istenen aromayı gösterir. O aromayı önce bitirip bölümü kazanmak 25 altın ekler. Yanlış ilk kapak kazanmayı engellemez. Geri alma, ilk kapak bilgisini de geri alır. Tekrar oynama ek altın üretmez. Bölüm 5’in örnek çözümünde çilek, 20’de vanilya ilk kapanır.

| Araç | Kullanım | Sınır ve geri dönüş |
|---|---|---|
| Geri al | Son döküşü, kapağı ve bir hamleyi geri yükler | Turda bir ücretsiz. İkinci şans ile iki. Eşya, süre veya ödeme iade etmez. Bitmiş turda kullanılamaz. |
| İpucu | Geçerli panoya ait çözümün ilk çiftini işaretler | Turda ilk gösterim ücretsiz. Keskin göz ile ilk iki ücretsiz. Sonra her gösterim 1 stok. İptal ve sonuçsuz arama ücretsiz. |
| Ek şişe | S07’de bir boş kap seçilir. İlk hamleye kadar pano aracından da seçime dönülebilir. | Bir tane. Toplam en çok 10 kap. İlk geçerli döküşte tüket. Sonraki hamlelerde düğmeyi pasifleştir. |
| Devam | Hamle bitince +5, aynı pano, 300 altın | Tek sefer. Beş adımda çözüm kanıtı varsa sun. Aksi halde geçerli ücretsiz geri almayı veya bırakmayı göster. |

Kayıtlı çözümü yalnız aynı başlangıç ve aynı hamle öneki için öner. Sapma olursa aramayı ana iş parçacığından ayır. Numaralı kapların sırasını koru, eşdeğer panoları sıralı anahtarla ele. Boş hedeflerden tek temsilci yeterlidir. Arama için 250 ms ilk bütçe, iptale duyarlı toplam 2 s veya 90.000 durum sınırı önerilir. Tam arama kanıtı olmadan zaman aşımını çıkmaz diye gösterme. İpucu kalan bütçe içinde bitiren yol bulursa göster. Sonuç gecikirse yeniden dene sun.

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
| 121–300 | 7 | 2 | Farklı çıkış sıraları ve yeni siparişler |
| 301–480 | 7 | 2 | Daha uzun zincirler, boş kapları koruma |
| 481–600 | 7 | 2 | Usta finallerinde 25–26 döküşe uzanan yollar |

480 normal bölümde temel çözüme 6, 90 zor bölümde 3, 30 usta bölümünde 2 hamle eklenir. Her 20. bölüm usta, diğer 5’in katları zor. Kullanıcı testinde ilk denemede geçiş için normalde %65–85, zorda %40–60, ustada %25–45 hedefle. Ödeme geçmişine göre pano değiştirme. Her yeni pakette başlangıç dizilimlerini şişe sırasından bağımsız denetle. Renk isimleri değişmiş benzer panoları insan testine getir.

Her yirmilik grup bir alanı finanse eder. Görev sırasını bozma. Yıldız biriktirip bölümlere devam etmek mümkün. Sahne, tamamlanan görevlere göre değişir. Alan kapanınca 200 altın ve bir ek şişe aynı işlemde verilir. Son alanda kapanış albümünü göster. 600 yıldızın tamamı 150 görev için yeterlidir.

| Chapter ve alan | Bölüm | Görev sırası · 2, 3, 4, 5, 6 yıldız |
|---|---|---|
| [Chapter 1 · Çilek Mandırası](chapters.html#1) | 1–20 | Taş yolu döşe → Kapıyı boya → Tenteyi aç → Çilekleri dik → Şişe kulesini kur |
| [Chapter 2 · Nane Serası](chapters.html#2) | 21–40 | Saksıları diz → Sulamayı kur → Camları tak → Naneyi dik → Serayı ışıklandır |
| [Chapter 3 · Vanilya İskelesi](chapters.html#3) | 41–60 | Kazıkları çak → İskeleyi döşe → Feneri yak → Sandalları bağla → Satış tezgâhını aç |
| [Chapter 4 · Kakao Değirmeni](chapters.html#4) | 61–80 | Dereye set kur → Çarkı tak → Çuvalları getir → Kazanı ısıt → İlk kakaoyu öğüt |
| [Chapter 5 · Yaban Mersini Yaylası](chapters.html#5) | 81–100 | Patikayı aç → Çitleri kur → Çalıları ek → Sepetleri doldur → Teleferiği çalıştır |
| [Chapter 6 · Süt Bayramı](chapters.html#6) | 101–120 | Meydanı süpür → Stantları kur → Flamaları as → Sahneyi aç → Işıkları yak |
| [Chapter 7 · Bal Bahçesi](chapters.html#7) | 121–140 | Çiçek tarhını kur → Arı evini yap → Petekleri yerleştir → Bal kavanozunu doldur → Arıları getir |
| [Chapter 8 · Limon Koyu](chapters.html#8) | 141–160 | Kumsalı düzelt → Şemsiyeleri aç → Limon ağacı dik → Limonatayı hazırla → Yelkenliyi indir |
| [Chapter 9 · Kiraz Yokuşu](chapters.html#9) | 161–180 | Basamakları diz → Kemeri kur → Kiraz ağaçlarını dik → Fenerleri as → Pikniği hazırla |
| [Chapter 10 · Bulut Gözlemevi](chapters.html#10) | 181–200 | Basalt taşlarını diz → Kuleyi yükselt → Kubbeyi kapat → Merceği tak → Gezegeni gözle |
| [Chapter 11 · Fındık Ormanı](chapters.html#11) | 201–220 | Patikayı aç → Fidanları dik → Kütük evi kur → Fındıkları topla → Kuş yuvasını as |
| [Chapter 12 · Karamel İstasyonu](chapters.html#12) | 221–240 | Traversleri diz → Rayları döşe → İstasyonu kur → Saati ayarla → Treni getir |
| [Chapter 13 · Şeftali Çiftliği](chapters.html#13) | 241–260 | Taş duvarı kur → Ağaçları dik → Sandıkları yerleştir → Meyveleri topla → Pazar arabasını çek |
| [Chapter 14 · Köpük Limanı](chapters.html#14) | 261–280 | Dalgakıranı kur → İskeleyi uzat → Feneri yükselt → Şamandıraları diz → Gemiyi yanaştır |
| [Chapter 15 · Papatya Yaylası](chapters.html#15) | 281–300 | Çitleri kur → Papatyaları dik → Yayla evini yap → Rüzgârgülünü kur → Kapıyı süsle |
| [Chapter 16 · Çikolata Atölyesi](chapters.html#16) | 301–320 | Kaldırımı döşe → Atölyeyi kur → Bacaları yerleştir → Kazanı doldur → Vitrini aç |
| [Chapter 17 · Mercan Adası](chapters.html#17) | 321–340 | İnce kum ser → Mercanları yerleştir → Palmiyeleri dik → İnciyi bul → Kanoyu getir |
| [Chapter 18 · Lavanta Vadisi](chapters.html#18) | 341–360 | Tarlayı sür → Lavanta ek → Taş evi kur → Demetleri as → Parfüm şişesini hazırla |
| [Chapter 19 · Kestane Pazarı](chapters.html#19) | 361–380 | Tezgâhı kur → Tenteyi ger → Sepetleri getir → Ocağı yak → Kestaneleri pişir |
| [Chapter 20 · Kuzey Işıkları](chapters.html#20) | 381–400 | Kar yolunu aç → İgloyu kur → Çamları dik → Gökyüzüne ışık kat → Kızağı hazırla |
| [Chapter 21 · Tarçın Fırını](chapters.html#21) | 401–420 | Tuğlaları diz → Fırını kur → Bacayı tak → Ekmekleri çıkar → Ruloyu süsle |
| [Chapter 22 · Badem Bahçesi](chapters.html#22) | 421–440 | Taşları diz → Badem ağaçlarını dik → Kuyuyu kaz → Çıkrığı tak → Kovayı indir |
| [Chapter 23 · Çiy Gölü](chapters.html#23) | 441–460 | Kıyıyı düzenle → Nilüferleri koy → Köprüyü kur → Yaprakları aç → Kuğuyu getir |
| [Chapter 24 · Kır Çadırları](chapters.html#24) | 461–480 | Zemini düzelt → Çadırları kur → Kütükleri diz → Ateşi yak → Teleskobu kur |
| [Chapter 25 · Elma Tepesi](chapters.html#25) | 481–500 | Kasalara yer aç → Elma ağaçlarını dik → Merdiveni daya → Elmaları topla → Presi kur |
| [Chapter 26 · Buz Kristali](chapters.html#26) | 501–520 | Buz yolunu döşe → Kuleleri yükselt → Kemerleri kur → Kristalleri büyüt → Kar yıldızını tak |
| [Chapter 27 · Kurabiye Köyü](chapters.html#27) | 521–540 | Şeker yolunu aç → Bisküvi evleri kur → Çatılara krema sür → Şekerleri dik → Zencefilli kurabiyeyi süsle |
| [Chapter 28 · Gökkuşağı Parkı](chapters.html#28) | 541–560 | Çiçekleri dik → Atlıkarıncayı kur → Tenteyi aç → Atları yerleştir → Gökkuşağını kur |
| [Chapter 29 · Saat Meydanı](chapters.html#29) | 561–580 | Meydanı döşe → Kuleyi ör → Kadranı tak → Dişlileri bağla → Çanları as |
| [Chapter 30 · Güneş Mandırası](chapters.html#30) | 581–600 | Altın yolu ser → Ana binayı kur → İkiz kuleleri dik → Kutlama bayraklarını as → Güneş tacını tak |

**Alan ilerlemesi.** [Alan gezisinde](chapters.html) her kartın ilk satırı Chapter 1, Chapter 2 … Chapter 30 biçimindedir. İkinci satır yer adını, üçüncü satır bölüm aralığını taşır. Her yeni alanın ilk bölümü, önceki ana bölümün ilk galibiyetiyle oynanabilir. Buna karşılık inşaatların sırası sabittir. Bölüm 21 oynanırken A1.5 eksikse Nane Serası henüz inşa edilemez. Önceki görevi tamamla, sıradaki alanı yıldız harcamadan göster.

**Sahne katmanları.** Her alanda temel ada ve beş ayrı inşa modeli var. [Alan dosyasındaki](data/areas.json) görevlerin ilk n tanesi tamamlanmışsa Site ve 1…n numaralı katmanları birlikte göster. Görev bedelleri 2, 3, 4, 5, 6 yıldızdır. Bir alanın başından itibaren gereken toplamlar 2, 5, 9, 14, 20 olur. Yıldız sayısı, görev ve alan kimliği ile güncel kayıt sürümünü aynı işlemde denetle. Örneğin A1.3 tamamlanınca taş yol, kapı ve tente görünür. Daha ayrıntılı model açılamazsa o aşamanın hazır görselini yükle. Ödül satın alma, tekrar ve bakım davranışını etkilemez.

**Son iki hedef.** S27 bütün bulmacaların bittiğini gösterir. S84 yalnız A30.5 sonrasında açılır. Bölüm 600 kazanılmış olsa bile eksik görevlerin yıldızlarını koru. Son sandık için yeni alan arama. S82’de geçmiş alanı gezmek veya S83’te bir görevin sonucunu görmek ödül vermez.

**İçerik testi.** İlk 120 pano önceki paketle aynı kaldı. 480 yeni panoda çözüm yolları arandı. [Bölüm defteri](levels.html) başlangıç, hamle sınırı ve örnek aktarım dizisini gösterir. Yedi aromalı gruplarda çözüm uzunluğu kademeli artar. Chapter 7’de ortalama 19,3 ve Chapter 30’da 22,75 aktarım bulunur. Bu ölçüm oyuncu başarısını tahmin etmez. İlk deneme geçiş oranlarını cihazlı oyun testinde ayrıca ölç.

## 05 · Can, ekonomi ve kazanım

Başlangıçta 5 can, 500 altın, 0 yıldız, 2 ek şişe ve 3 kayıtlı ipucu bulunur. Tek aktif deneme vardır. Başlarken en az bir can gerekir. Can, ilk geçerli hamleden sonra vazgeçilmiş veya kesin kaybedilmişse bir kez düşer. İlk bölüm korumalıdır ve sıfırlamadan sonra can kalmasa da oynanabilir. Sistem kesintisi ve onay öncesi iptal kayıp sayılmaz. Kapatıp açma aynı denemeyi sürdürür.

- İlk eksilmede sıradaki canın zamanı 30 dakika sonrasıdır. Sonraki kayıp mevcut sayacı sıfırlamaz. Geçen tam aralıkları bir defada ekle. Tam kapasitede sayacı temizle. Dolum 5’i geçemez.
- Oturum içinde tekdüze saat, yeniden açılışta saklı son geçerli zaman kullan. Geri alınan saatte kalan süreyi artırma, ikinci kez can üretme. Yerel saatin ileri alınmasına karşı tam güvence yoktur. Ustalıkta can veya süreye bağlı sıralama avantajı yoktur.
- İlk normal, zor ve usta geçişler sırasıyla 50, 75, 100 altın ve birer yıldız getirir. Seri **4. bölümde** başlar. Kesintisiz galibiyet sayısını sakla. Sadece bonus basamağını üçte sınırla. Art arda bir, iki ve en az üç zaferde sırasıyla +10, +20, +30 altın ver. Kesin kayıp sıfırlar.
- Altınla bir ipucu 100, bir devam 300, mevcut canı 5’e tamamlama 500 tutar. Dolum onayında kaç can ekleneceğini yaz. Bakiye yetersizse vazgeç ve paketleri incele seçenekleri çıkabilir. Otomatik ürün seçme.
- Her 20 bölümlük grubun 5. zaferi bir ipucu, 10. zaferi 100 altın, 20. zaferi ek şişe verir. Hak, ilgili mutlak bölüm numarasıyla S28’de bekler. İnternet ve son kullanım süresi yok. 600 ilk galibiyetin temel getirisi 33.750 altın, 30 sandık 6.000, bütün özel siparişler 3.000, kayıpsız seri 17.880 ve 30 teslimat ödemesi 3.000. 500 başlangıç altınıyla birlikte satın alımsız ve harcamasız üst örnek 64.130 altındır.
- Her beşinci ana bölümün ilk zaferi Mili’nin Lezzet Atlası’na bir ürün ekler. Özel siparişte aroma sırasını kaçıran oyuncu da kartı kazanır. Ek altın ayrı bir koşuldur.

### Mili’nin Lezzet Atlası {#lezzet-atlasi}

[3B müzeyi gez](tastes.html) · [120 ürün ve 30 görünüm](data/tastes.json) · [Ekran akışını incele](screens.html#S26) · [Düzenlenebilir modeller](Milky-Models.zip)

**İlk salon.** Mandıradan Atlas’a gir. Chapter 1’in ilk dört bölümünde dört boş kaide ve ilk hedef görünür. Beşinci bölümün zaferi kayda geçince sade yoğurt ilk kaideye yerleşir. 10’da çilekli, 15’te ballı yoğurt, 20’de Mili’nin özel kupu ve mandıracı önlüğü açılır. Kilitli kaideye dokunmak yalnız hedefi ve kalan bölüm sayısını gösterir. Bir ürünün ayrıntısında ana malzemeler, esin kaynağı ve kazanıldığı bölüm bulunur. Ürünleri yatay sürükleyerek 360° çevir. Salonlar arasında oklarla, seçim listesiyle veya salon kataloğundan gez. İleri ve geri döndürme düğmelerini VoiceOver’a adlandırılmış olarak ver. S05 ve S23 → S26 → S99 veya S104, tüm salonlar S105. Salonun tamamlanması, dördüncü kartla görünen rozettir.

**Ödül ve geri dönüş.** S13 sonucundan bir imza açıldığında S100’e geçilebilir. Hazırla → S101 → S102 → S103. Oyuncu S100’de doğrudan kostüme bakabilir veya çıkabilir. S101’de yatay kaydırma ya da üç düğme basışı sunumu tamamlar. Karıştırmada kaşık döner, dilimlemede bıçak iner, üst üste koymada son kat yerleşir. Diğer hareketler sos, kalıp veya süs ekler. S102’de Mili ürünü tadar ve salona özel repliğini söyler. Kapatma, arka plana geçiş, durdurma veya hareketi azaltma ödülü, canı, seriyi ve bakiyeyi değiştirmez. Üründen tekrar oynatılabilir. Son salonda S27’ye ve mevcut görev listesine dönüşü koru. Sunum, sonraki bölümün önünü kapatamaz.

**Kayıt.** Katalog sürümü 1. Rn.j için n 1…30, j 1…4. Eşik 20 × (n − 1) + 5 × j. Eski tarifin Rn.j kimliğini ve çerçevesini koru. Adı kayıt anahtarı yapma. Aktif progressionEpoch içindeki doğrulanmış completedLevelIDs kümesinde ilgili bölüm varsa kart açıktır. Dördüncü kart look-n müze görünümünü de açar. Alan inşası, görev yıldızları ve internet koşul değildir. Ustalık, tekrar giriş ve eski kayıt geçişi yeni ödeme yapmaz. 17 geçişte 3 kart ve 0 kostüm, 20’de 4 ve 1, 600’de 120 ve 30. S66 sonrasında yeni dönemde kilitleri baştan türet. Önceki dönemin ekonomik teslimatlarını ikinci kez verme.

**Görünüm.** S103’te kostüm tek bir müze görünümüdür. Şapka başın, önlük gövdenin bağlantı noktasını izler. Mili’nin evresi kayıtlı ilerlemeden gelir. Normal dolap, tür, favoriler, yetenekler ve 152 parçanın eşikleri korunur. Önizleme kapatıldığında ana kombin geri gelir. Web sayacı geçicidir ve tüm içeriği incelemek için 600’den başlar. Üretimde bu kontrolü çıkar. Yerel 3B kaynaklar Milky-Models.zip içindeki src/food.js, src/tastes.js ve data/tastes.json dosyalarındadır. 240 modelin ayrı indirme kataloğu mevcut kapsamını korur. Atlas modelleri işlemsel üretilir.

**iPhone sınırı.** GameRepository actor zaferi tek yerel işlemde kalıcılaştırır. Yazım başarısızsa önceki revizyon ve kilitleri koru, S04 üzerinden yeniden dene. Salt okunur değer kopyasını @MainActor üzerindeki Atlas ekranına ver. Bir kart eksik, yinelenmiş veya hatalıysa o yuvada açıklamalı boş kaide göster. Kayıt dosyasını değiştirme. Aynı anda yalnız açık salonu veya seçilen modeli yükle. SceneKit düğümlerini ana aktörde bağla. Geç tamamlanan işte istek kimliği, revizyon, dönem ve kart hâlâ eşleşmelidir. Çıkışta yükleme görevini iptal et, Mili’nin duruşunu geri al, sahneyi ve doku başvurularını bırak. Görsel kaynak veya 3B bağlam kaybında yerel WebP ve metinle devam et. Hareketi Azalt seçiliyse sabit pozlar, metin ve dokunma adımları yeterli. iPhone’da düşük bellek, arka plan, ekran okuyucu ve fiziksel aygıtta süre ölçümünü ayrıca doğrula.

**Salon haritası.** Satırlar dört kartı kilit sırasıyla verir. Adlar ve malzeme listeleri oyun içi yorumlardır. Esin bağlantıları kültürel bağlam içindir. Kurmaca çeşitlerde kaynak olarak Mili’nin atölyesi gösterilir. Ürün ekranını açmak dış kaynağa istek göndermez.

| Salon | Ürünler ve ilk zaferler | Sunum | Mili kostümü |
|---|---|---|---|
| [1 · Yoğurt](tastes.html#room-1) · [Esin](https://goturkiye.com/gastronomy/blog/9-best-turkish-yogurt-dishes) | [5 · Sade yoğurt](tastes.html#R1.1)<br>[10 · Çilekli yoğurt](tastes.html#R1.2)<br>[15 · Ballı yoğurt](tastes.html#R1.3)<br>[20 · Mili’nin özel yoğurt kupu](tastes.html#R1.4) | Karıştır | [Mandıracı önlüğü](tastes.html#look-1) |
| [2 · Ayran](tastes.html#room-2) · [Esin](https://goturkiye.com/gastronomy/blog/6-must-try-traditional-turkish-drinks) | [25 · Köpüklü ayran](tastes.html#R2.1)<br>[30 · Naneli ayran](tastes.html#R2.2)<br>[35 · Yayık ayranı](tastes.html#R2.3)<br>[40 · Bahçe ayranı](tastes.html#R2.4) | Karıştır | [Nane yeşili önlük](tastes.html#look-2) |
| [3 · Peynir](tastes.html#room-3) · [Esin](https://agriculture.ec.europa.eu/farming/geographical-indications-and-quality-schemes/geographical-indications-food-and-drink/mozzarella-di-bufala-campana-pdo_en) | [45 · Beyaz peynir](tastes.html#R3.1)<br>[50 · Kaşar](tastes.html#R3.2)<br>[55 · Mozzarella](tastes.html#R3.3)<br>[60 · Delikli teker peyniri](tastes.html#R3.4) | Dilimle | [Peynir ustası şapkası](tastes.html#look-3) |
| [4 · Tereyağı](tastes.html#room-4) | [65 · Tuzsuz tereyağı](tastes.html#R4.1)<br>[70 · Tuzlu tereyağı](tastes.html#R4.2)<br>[75 · Otlu tereyağı](tastes.html#R4.3)<br>[80 · Bal çiçeği tereyağı](tastes.html#R4.4) | Şekillendir | [Yayık ustası önlüğü](tastes.html#look-4) |
| [5 · Dondurma](tastes.html#room-5) · [Esin](https://www.italia.it/en/italy/things-to-do/artisan-ice-cream) | [85 · Vanilyalı dondurma](tastes.html#R5.1)<br>[90 · Çikolatalı dondurma](tastes.html#R5.2)<br>[95 · Fıstıklı dondurma](tastes.html#R5.3)<br>[100 · Yayla külahı](tastes.html#R5.4) | Üst üste koy | [Külah şapka](tastes.html#look-5) |
| [6 · Kaymak](tastes.html#room-6) · [Esin](https://goturkiye.com/culturaljourneys/phrygian-way) | [105 · Sade kaymak](tastes.html#R6.1)<br>[110 · Ballı kaymak](tastes.html#R6.2)<br>[115 · Cevizli kaymak](tastes.html#R6.3)<br>[120 · Bayram kaymağı](tastes.html#R6.4) | Sos dök | [Bayram önlüğü](tastes.html#look-6) |
| [7 · Sütlü tatlılar](tastes.html#room-7) · [Esin](https://goturkiye.com/tr/tastepeler/blog/denemeniz-gereken-10-turk-tatlisi) | [125 · Sütlaç](tastes.html#R7.1)<br>[130 · Muhallebi](tastes.html#R7.2)<br>[135 · Kazandibi](tastes.html#R7.3)<br>[140 · Ballı supangle](tastes.html#R7.4) | Süsle | [Bal peteği önlüğü](tastes.html#look-7) |
| [8 · Krema](tastes.html#room-8) | [145 · Pastacı kreması](tastes.html#R8.1)<br>[150 · Krem şanti](tastes.html#R8.2)<br>[155 · Limon kreması](tastes.html#R8.3)<br>[160 · Köpük bulutu](tastes.html#R8.4) | Karıştır | [Krema ustası bonesi](tastes.html#look-8) |
| [9 · Kefir](tastes.html#room-9) · [Esin](https://link.springer.com/article/10.1186/s43014-025-00351-y) | [165 · Sade kefir](tastes.html#R9.1)<br>[170 · Çilekli kefir](tastes.html#R9.2)<br>[175 · Şeftalili kefir](tastes.html#R9.3)<br>[180 · Kirazlı kefir](tastes.html#R9.4) | Karıştır | [Kirazlı önlük](tastes.html#look-9) |
| [10 · Çikolata](tastes.html#room-10) · [Esin](https://www.italia.it/en/piedmont/turin/things-to-do/turin-and-its-chocolate) | [185 · Sütlü çikolata](tastes.html#R10.1)<br>[190 · Beyaz çikolata](tastes.html#R10.2)<br>[195 · Fındık dolgulu çikolata](tastes.html#R10.3)<br>[200 · Yıldız çikolata](tastes.html#R10.4) | Şekillendir | [Çikolatacı kostümü](tastes.html#look-10) |
| [11 · İtalyan peynirleri](tastes.html#room-11) · [Esin](https://backend.parmigianoreggiano.com/uploads/Guidelines_USA_REV_07_2025_2d46353a68.pdf#page=3) | [205 · Parmesan](tastes.html#R11.1)<br>[210 · Ricotta](tastes.html#R11.2)<br>[215 · Burrata](tastes.html#R11.3)<br>[220 · Otlu provolone](tastes.html#R11.4) | Dilimle | [İtalyan şef şapkası](tastes.html#look-11) |
| [12 · Fransız peynirleri](tastes.html#room-12) · [Esin](https://www.france.fr/en/article/french-cheese-yes-please/) | [225 · Brie](tastes.html#R12.1)<br>[230 · Camembert](tastes.html#R12.2)<br>[235 · Rokfor](tastes.html#R12.3)<br>[240 · Mimolette tekeri](tastes.html#R12.4) | Dilimle | [Peynirci beresi](tastes.html#look-12) |
| [13 · Milkshake](tastes.html#room-13) | [245 · Muzlu milkshake](tastes.html#R13.1)<br>[250 · Çilekli milkshake](tastes.html#R13.2)<br>[255 · Karamelli milkshake](tastes.html#R13.3)<br>[260 · Şeftalili milkshake](tastes.html#R13.4) | Karıştır | [Şeftali önlüğü](tastes.html#look-13) |
| [14 · Cheesecake](tastes.html#room-14) · [Esin](https://sansebastianturismoa.eus/comer-beber/5001-recetas-con-sabor-a-donostia/) | [265 · Limonlu cheesecake](tastes.html#R14.1)<br>[270 · Frambuazlı cheesecake](tastes.html#R14.2)<br>[275 · San Sebastian cheesecake](tastes.html#R14.3)<br>[280 · Liman cheesecake’i](tastes.html#R14.4) | Sos dök | [Pastacı önlüğü](tastes.html#look-14) |
| [15 · Kahveli sütler](tastes.html#room-15) · [Esin](https://www.italia.it/en/italy/things-to-do/traditional-italian-breakfast-in-6-italian-cities) | [285 · Latte](tastes.html#R15.1)<br>[290 · Cappuccino](tastes.html#R15.2)<br>[295 · Mocha](tastes.html#R15.3)<br>[300 · Papatya latte](tastes.html#R15.4) | Süsle | [Barista kıyafeti](tastes.html#look-15) |
| [16 · Ganaj](tastes.html#room-16) | [305 · Bitter ganaj](tastes.html#R16.1)<br>[310 · Beyaz ganaj](tastes.html#R16.2)<br>[315 · Fındıklı ganaj](tastes.html#R16.3)<br>[320 · Kadife trüf](tastes.html#R16.4) | Sos dök | [Trüf ustası önlüğü](tastes.html#look-16) |
| [17 · Panna cotta](tastes.html#room-17) · [Esin](https://www.piemonteitalia.eu/it/in-evidenza/dolce-piemonte) | [325 · Vanilyalı panna cotta](tastes.html#R17.1)<br>[330 · Hindistan cevizli panna cotta](tastes.html#R17.2)<br>[335 · Mangolu panna cotta](tastes.html#R17.3)<br>[340 · Ada panna cotta’sı](tastes.html#R17.4) | Sos dök | [Mercan önlüğü](tastes.html#look-17) |
| [18 · Süt karameli](tastes.html#room-18) · [Esin](https://www.argentina.travel/novedades/dulce-de-leche-argentino-el-manjar-nacional-que-debes-probar) | [345 · Sade süt karameli](tastes.html#R18.1)<br>[350 · Tuzlu süt karameli](tastes.html#R18.2)<br>[355 · Kakaolu süt karameli](tastes.html#R18.3)<br>[360 · Vadi karameli](tastes.html#R18.4) | Karıştır | [Lavanta önlüğü](tastes.html#look-18) |
| [19 · Sıcak çikolata](tastes.html#room-19) | [365 · Klasik sıcak çikolata](tastes.html#R19.1)<br>[370 · Tarçınlı sıcak çikolata](tastes.html#R19.2)<br>[375 · Beyaz sıcak çikolata](tastes.html#R19.3)<br>[380 · Kestaneli sıcak çikolata](tastes.html#R19.4) | Karıştır | [Kışlık kafe önlüğü](tastes.html#look-19) |
| [20 · Sütlü buzlar](tastes.html#room-20) | [385 · Muzlu süt buzu](tastes.html#R20.1)<br>[390 · Çilekli süt buzu](tastes.html#R20.2)<br>[395 · Kakaolu süt buzu](tastes.html#R20.3)<br>[400 · Kutup ışığı buzu](tastes.html#R20.4) | Şekillendir | [Kutup bonesi](tastes.html#look-20) |
| [21 · Fırın sütlaç](tastes.html#room-21) · [Esin](https://goturkiye.com/branding/press-releases/taste-atlass-list-of-notable-turkish-desserts-that-you-should-not-miss) | [405 · Kızarmış sütlaç](tastes.html#R21.1)<br>[410 · Tarçınlı sütlaç](tastes.html#R21.2)<br>[415 · Fındıklı sütlaç](tastes.html#R21.3)<br>[420 · Fırıncının sütlacı](tastes.html#R21.4) | Süsle | [Fırıncı önlüğü](tastes.html#look-21) |
| [22 · Keşkül](tastes.html#room-22) | [425 · Bademli keşkül](tastes.html#R22.1)<br>[430 · Fıstıklı keşkül](tastes.html#R22.2)<br>[435 · Hindistan cevizli keşkül](tastes.html#R22.3)<br>[440 · Bahçe keşkülü](tastes.html#R22.4) | Süsle | [Badem çiçeği önlüğü](tastes.html#look-22) |
| [23 · Mus](tastes.html#room-23) | [445 · Çikolata musu](tastes.html#R23.1)<br>[450 · Vanilya musu](tastes.html#R23.2)<br>[455 · Armut musu](tastes.html#R23.3)<br>[460 · Göl köpüğü](tastes.html#R23.4) | Karıştır | [Göl mavisi bone](tastes.html#look-23) |
| [24 · Sütlü krep](tastes.html#room-24) · [Esin](https://www.france.fr/fr/article/5-minutes-pour-tout-savoir-sur-les-crepes-bretonnes/) | [465 · İnce krep](tastes.html#R24.1)<br>[470 · Ballı krep](tastes.html#R24.2)<br>[475 · Muzlu krep](tastes.html#R24.3)<br>[480 · Kır meyveli krep](tastes.html#R24.4) | Üst üste koy | [Kamp aşçısı önlüğü](tastes.html#look-24) |
| [25 · Sütlü tart](tastes.html#room-25) | [485 · Elmalı sütlü tart](tastes.html#R25.1)<br>[490 · Armutlu sütlü tart](tastes.html#R25.2)<br>[495 · Tarçınlı sütlü tart](tastes.html#R25.3)<br>[500 · Tepe tartı](tastes.html#R25.4) | Dilimle | [Elmalı şef şapkası](tastes.html#look-25) |
| [26 · Donmuş yoğurt](tastes.html#room-26) | [505 · Sade donmuş yoğurt](tastes.html#R26.1)<br>[510 · Mangolu donmuş yoğurt](tastes.html#R26.2)<br>[515 · Üzümlü donmuş yoğurt](tastes.html#R26.3)<br>[520 · Kristal kup](tastes.html#R26.4) | Üst üste koy | [Kristal bone](tastes.html#look-26) |
| [27 · Tereyağlı kurabiye](tastes.html#room-27) | [525 · Vanilyalı kurabiye](tastes.html#R27.1)<br>[530 · Kakaolu kurabiye](tastes.html#R27.2)<br>[535 · Fındıklı kurabiye](tastes.html#R27.3)<br>[540 · Köy kurabiyesi](tastes.html#R27.4) | Şekillendir | [Kurabiyeci önlüğü](tastes.html#look-27) |
| [28 · Puding](tastes.html#room-28) | [545 · Muzlu puding](tastes.html#R28.1)<br>[550 · Çilekli puding](tastes.html#R28.2)<br>[555 · Çikolatalı puding](tastes.html#R28.3)<br>[560 · Gökkuşağı pudingi](tastes.html#R28.4) | Sos dök | [Gökkuşağı önlüğü](tastes.html#look-28) |
| [29 · Sütlü waffle](tastes.html#room-29) · [Esin](https://www.visit.brussels/en/visitors/where-to-eat/waffles) | [565 · Ballı waffle](tastes.html#R29.1)<br>[570 · Muzlu waffle](tastes.html#R29.2)<br>[575 · Çikolatalı waffle](tastes.html#R29.3)<br>[580 · Dutlu waffle](tastes.html#R29.4) | Süsle | [Saatçi önlüğü](tastes.html#look-29) |
| [30 · Kremalı pastalar](tastes.html#room-30) | [585 · Çilekli pasta](tastes.html#R30.1)<br>[590 · Çikolatalı pasta](tastes.html#R30.2)<br>[595 · Ballı pasta](tastes.html#R30.3)<br>[600 · Güneş kutlama pastası](tastes.html#R30.4) | Süsle | [Güneş pastacısı tacı](tastes.html#look-30) |

**Altın harcaması.** S36 → S50 ipucu alımı 100 altın karşılığında stoku bir artırır. S17 → S73 dolumu 500 altına en çok beş cana tamamlar. Onay anında doğal dolum olduysa önce güncel canı göster ve değişen tutar veya fayda için yeniden onay al. Zaten beş can varsa ödeme alma. S14 devamı yalnız bir kez 300 altına beş hamle verir. Bakiye yetersizse S74 eksik tutarı gösterir. İptalde işlem yapılmaz. Dükkândan dönmek otomatik devam veya ödeme başlatmaz. Bakiyeyi ve yararı aynı yerel işlemle değiştir. Her komutun kimliği benzersizdir. Çift dokunuş veya geç yanıt aynı komutu ikinci kez işletemez.

**Tekrar güvenliği.** Her ekonomik hareketin kaynak ve işlem kimliğini sakla. Ödüller cihazdaki kalıcı defterde yalnız bir kez işlenir. Görev yıldızları ilerleme sıfırlanırsa yeni ilerleme için yeniden kazanılabilir. Önceden alınan altın, ücretsiz başlangıç stoğu, sandık ve teslimat eşyaları ikinci kez verilmez.

## 06 · Mili’nin gelişimi ve dolabı

[Dolabı dene](mili.html) · [Parça listesi, bağlantı noktaları ve eşikler](data/mili.json) · [Bahçe ekranı](screens.html#S30)

**Birlikte büyüme.** Mili’nin gelişim değeri ilk kez bitirilen farklı ana bölüm sayısıdır. Her birinde tam bir artar. Özel siparişin kaçması ilerlemeyi kesmez. Beklemek, kaybetmek, harcama yapmak, bağlantısız kalmak veya saat değiştirmek bu sayıyı etkilemez. Açlık, gerileme ve bakım cezası yok. Büyüme yıldız gerektirmez. Alan geliştirmesiyle yarışmaz.

| Tamamlanan | Evre | Görsel ve davranış |
|---|---|---|
| 0–19 | Buzağı | Küçük boynuz, iri baş, çıngırak. İlk dokunuşta başını eğer. |
| 20–59 | Genç inek | Gövde uzar ve boynuzlar büyür. Hasır şapka açılır. Var olan görünümü yeni modele aktar. |
| 60–179 | Yetişkin inek | Belirgin bukleler ve uzun boynuzlar. 60’ta piknik sepeti, 120’de süt tacı açılır. |
| 180–359 | Sürü rehberi | Daha uzun gövde, ikinci boynuz halkası ve kuyrukta tek boncuk. |
| 360–599 | Vadi koruyucusu | Altın boynuzlar ve iki kuyruk boncuğu. |
| 600 | Mandıra efsanesi | Renkli halkalar, üç kuyruk boncuğu ve güneş tacını deneme hakkı. |

**Dolap.** S30 → S31 → S57 veya S78 → Kaydet. Her yuvada tek bir parça ya da boş seçim bulunur. Aynı parçaya ikinci kez dokunmak onu çıkarır. Sekiz yuvada 19’ar parça var. Yirmi görünümden seçilen tür, bu sekiz parçadan bağımsızdır. S76’daki tür değişimi Mili’nin yüz desenini, tüylerini, irislerini ve boynuzlarını değiştirir. İlerlemeyi sıfırlamaz. S87’deki 19 hazır kombinin her biri tür ve sekiz parçayı birlikte önerir. Üç kişisel favori bu koleksiyondan ayrıdır.

**Takı kaplamaları.** Dolapta [Takı kaplaması](screens.html#S91) bölümünü aç. Çıngırağı tek başına döndürerek renkleri karşılaştır. Başlangıçta [altın](mili.html#finish-original), ardından 48. zaferde [gümüş](mili.html#finish-silver), 86’da [gül altın](mili.html#finish-rose), 194’te [bakır](mili.html#finish-copper), 242’de [zümrüt](mili.html#finish-emerald), 333’te [safir](mili.html#finish-sea), 454’te [ametist](mili.html#finish-plum), 555’te [gece](mili.html#finish-night) açılır. Kaplama, üzerinde metal detayı bulunan 115 parçaya ortak uygulanır. Tüyler, boynuzlar, elde taşınan eşyalar ve mağaza ürünleri aynı kalır. Kaplamaların oyuna etkisi yoktur. Hazır kombin seçildiğinde kaplamayı koru. Favori yüklendiğinde kayıtlı kaplamayı geri getir.

S31 ve S77 aynı taslağı paylaşır. Metal detayı bulunmayan bir parçada bu durumu metinle açıkla. Tek parça görünümünde takılı olmayan bir eşyayı kendiliğinden giydirme. S78 kaydında finishID için eşiği yeniden doğrula. Bilinmeyen kimliği original olarak oku. [Mili verisinde](data/mili.json) metal alanı doğru olan şablonların finishMaterialIDs sırasındaki üç malzemesini primary, light ve shade ile değiştir. Renkler sRGB, pürüz ve metalik değerleri 0–1 aralığındadır. Değişikliği sahneye özel malzeme kopyalarına uygula.

**Giydirme ve kilitler.** Başlangıçta yalnız Mili ve çıngırak açıktır. Yeni bir ana bölüm bitince kazanılan farklı bölüm sayısını bir kez artır. İstenen eşiğe eşit veya daha büyükse parça, görünüm veya yetenek açılır. Kombin için türün ve sekiz parçanın en yüksek eşiği gerekir. 17 galibiyette 9 parça, 60’ta 22, 120’de 32 ve 600’de 152 parça açıktır. Önizleme kilit açmaz. S60 üzerinden S77’de kilitli parçayı çevirebilirsin. Giy, Kaydet ve favoriye ekle eylemleri açılana kadar sunulmaz. Oyunda eşiği deneme veya gelişimi ileri sarma yoktur. İnternet, gerçek para ve bakım gerektirmez.

| Yuva | Galibiyet eşiği ve tek parça önizlemesi |
|---|---|
| Başlık | [5 Çilek beresi](mili.html#hat1) · [20 Hasır şapka](mili.html#hat2) · [50 Şef şapkası](mili.html#hat3) · [120 Süt tacı](mili.html#hat4) · [128 Meşe palamudu](mili.html#hat5) · [149 Yörünge beresi](mili.html#hat17) · [161 Yağmur şapkası](mili.html#hat6) · [202 Denizci kasketi](mili.html#hat7) · [235 Ahududu kapüşon](mili.html#hat8) · [276 Köpük taç](mili.html#hat9) · [286 Kiraz baharı](mili.html#hat18) · [324 Gökyüzü pilotu](mili.html#hat10) · [370 Kışlık bere](mili.html#hat11) · [401 Lavanta büyücüsü](mili.html#hat12) · [460 Kır kovboyu](mili.html#hat13) · [503 Sirk silindiri](mili.html#hat14) · [539 Usta saatçi](mili.html#hat19) · [557 Vadi çelengi](mili.html#hat15) · [600 Güneş tacı](mili.html#hat16) |
| Kıyafet | [6 Çiftçi salopeti](mili.html#dress1) · [22 Yağmurluk](mili.html#dress2) · [45 Sütçü önlüğü](mili.html#dress3) · [80 Pötikare elbise](mili.html#dress4) · [122 Arıcı tulumu](mili.html#dress5) · [150 Denizci bluz](mili.html#dress6) · [160 Kozmik tulum](mili.html#dress17) · [183 Nar çiçeği hırka](mili.html#dress7) · [222 Spor forması](mili.html#dress8) · [258 Lavanta elbise](mili.html#dress9) · [298 Bahar eteği](mili.html#dress18) · [299 Çoban yeleği](mili.html#dress10) · [345 Buz pateni kostümü](mili.html#dress11) · [390 Bahçıvan önlüğü](mili.html#dress12) · [430 Ahududu kaban](mili.html#dress13) · [480 Şef ceketi](mili.html#dress14) · [530 Gece elbisesi](mili.html#dress15) · [547 Saatçi yeleği](mili.html#dress19) · [580 Festival kostümü](mili.html#dress16) |
| Boyunluk | [0 Çıngırak](mili.html#neck1) · [10 Nane papyonu](mili.html#neck2) · [40 Puantiyeli fular](mili.html#neck3) · [90 Kalpli papyon](mili.html#neck4) · [135 İncili madalyon](mili.html#neck5) · [152 Satürn kolye](mili.html#neck17) · [167 Deniz düğümü](mili.html#neck6) · [207 Kristal yıldız](mili.html#neck7) · [240 Kurdele kravat](mili.html#neck8) · [281 Atkı](mili.html#neck9) · [289 Sakura gerdanlığı](mili.html#neck18) · [329 Papatyalı yaka](mili.html#neck10) · [375 İzci fuları](mili.html#neck11) · [409 Buz kolyesi](mili.html#neck12) · [465 Çift sıra inci](mili.html#neck13) · [510 Zümrüt broş](mili.html#neck14) · [541 Cep saati](mili.html#neck19) · [562 Pusula](mili.html#neck15) · [596 Gün doğumu](mili.html#neck16) |
| Kulak süsü | [1 Papatya](mili.html#ear1) · [15 Çilek tokası](mili.html#ear2) · [30 Kelebek](mili.html#ear3) · [75 Yıldız broş](mili.html#ear4) · [140 Kiraz çifti](mili.html#ear5) · [154 Halkalı gezegen](mili.html#ear17) · [172 İnci damla](mili.html#ear6) · [212 Yonca](mili.html#ear7) · [248 Bal arısı](mili.html#ear8) · [285 Zambak](mili.html#ear9) · [293 Bahar çiçeği](mili.html#ear18) · [334 Deniz yıldızı](mili.html#ear10) · [380 Kırmızı gül](mili.html#ear11) · [415 Ay küpe](mili.html#ear12) · [470 Kar tanesi](mili.html#ear13) · [516 Mor fiyonk](mili.html#ear14) · [543 Bakır çark](mili.html#ear19) · [567 Safir küpe](mili.html#ear15) · [597 Işık perisi](mili.html#ear16) |
| Gözlük | [18 Bal gözlük](mili.html#spec1) · [39 Deniz mavisi](mili.html#spec2) · [72 Kalpli çerçeve](mili.html#spec3) · [112 Yuvarlak pembe](mili.html#spec4) · [138 Pilot gözlüğü](mili.html#spec5) · [164 Kedi gözü](mili.html#spec6) · [168 Gece gözlüğü](mili.html#spec17) · [196 Yıldız köşeleri](mili.html#spec7) · [241 İnci beyazı](mili.html#spec8) · [272 İnce altın](mili.html#spec9) · [307 Sakura gözlük](mili.html#spec18) · [320 Mor altıgen](mili.html#spec10) · [365 Kayak gözlüğü](mili.html#spec11) · [410 Gül renkli](mili.html#spec12) · [450 Fıstık yeşili](mili.html#spec13) · [495 Çift köprü](mili.html#spec14) · [548 Siyah retro](mili.html#spec15) · [551 Pirincin ışıltısı](mili.html#spec19) · [595 Kutlama gözlüğü](mili.html#spec16) |
| Bileklik | [8 Çilek boncukları](mili.html#wrist1) · [29 Deri kordon](mili.html#wrist2) · [55 Papatya bilekliği](mili.html#wrist3) · [93 Süt saati](mili.html#wrist4) · [125 Deniz incileri](mili.html#wrist5) · [155 Spor bilekliği](mili.html#wrist6) · [163 Yörünge bilekliği](mili.html#wrist17) · [187 Nane boncukları](mili.html#wrist7) · [225 Kır saati](mili.html#wrist8) · [264 Kiraz bilezik](mili.html#wrist9) · [301 Çiçekli saten](mili.html#wrist18) · [303 Altın zincir](mili.html#wrist10) · [351 Kar kristali](mili.html#wrist11) · [395 Lavanta örgü](mili.html#wrist12) · [438 Çiçek çemberi](mili.html#wrist13) · [485 Kakao saati](mili.html#wrist14) · [535 Gökkuşağı](mili.html#wrist15) · [549 Dişli kordon](mili.html#wrist19) · [585 Kutup yıldızı](mili.html#wrist16) |
| Kuyruk süsü | [12 Kırmızı fiyonk](mili.html#tail1) · [34 Altın halka](mili.html#tail2) · [68 Kiraz püskül](mili.html#tail3) · [100 Papatya demeti](mili.html#tail4) · [131 Çift zil](mili.html#tail5) · [158 Yelken düğümü](mili.html#tail6) · [166 Kuyruklu yıldız](mili.html#tail17) · [190 Mavi tüy](mili.html#tail7) · [230 Parlak boncuk](mili.html#tail8) · [268 Kır çiçeği](mili.html#tail9) · [305 Pembe dal](mili.html#tail18) · [315 İpek kurdele](mili.html#tail10) · [356 Kış püskülü](mili.html#tail11) · [405 Ay damlası](mili.html#tail12) · [445 Kelebek tokası](mili.html#tail13) · [490 Bal petekleri](mili.html#tail14) · [540 Şeker tüyü](mili.html#tail15) · [550 Çark rozeti](mili.html#tail19) · [590 Güneş mührü](mili.html#tail16) |
| Yan eşya | [3 Çilekli süt](mili.html#prop1) · [25 Sulama kabı](mili.html#prop2) · [60 Piknik sepeti](mili.html#prop3) · [105 Kutlama pastası](mili.html#prop4) · [146 Çiçek saksısı](mili.html#prop5) · [157 Gözlem roketi](mili.html#prop17) · [177 Fener](mili.html#prop6) · [216 Dondurma](mili.html#prop7) · [252 Kamera](mili.html#prop8) · [291 Deniz topu](mili.html#prop9) · [295 Çiçekli fincan](mili.html#prop18) · [340 Mantar ev](mili.html#prop10) · [385 Kardan adam](mili.html#prop11) · [420 Hediye kutusu](mili.html#prop12) · [475 Kalp balonu](mili.html#prop13) · [522 Kakao kupası](mili.html#prop14) · [545 Masa saati](mili.html#prop19) · [572 Küçük yelkenli](mili.html#prop15) · [598 Altın kupa](mili.html#prop16) |

| Görünüm | Tüy deseni | İlk zafer eşiği |
|---|---|---|
| [Mili](mili.html#breed-mili) | Siyah alaca | 0 |
| [Karamel](mili.html#breed-caramel) | Jersey | 15 |
| [Fındık](mili.html#breed-hazel) | Kırmızı alaca | 35 |
| [Leylak](mili.html#breed-lilac) | Lavanta alacası | 65 |
| [Yulaf](mili.html#breed-oat) | Krem Jersey | 72 |
| [Trüf](mili.html#breed-cocoa) | İsviçre esmeri | 95 |
| [Çimen](mili.html#breed-meadow) | Beyaz yüzlü | 104 |
| [Luna](mili.html#breed-luna) | Gece alacası | 130 |
| [Yonca](mili.html#breed-clover) | Nane alacası | 170 |
| [Akçaağaç](mili.html#breed-maple) | Yayla sığırı | 210 |
| [Biber](mili.html#breed-pepper) | Benekli siyah | 237 |
| [Şeftali](mili.html#breed-peach) | Şafak alacası | 260 |
| [Dere](mili.html#breed-brook) | Mavi benekli | 277 |
| [Kardelen](mili.html#breed-snow) | Kar beyazı | 310 |
| [Böğürtlen](mili.html#breed-berry) | Orman alacası | 380 |
| [Kayısı](mili.html#breed-apricot) | Bal sarısı | 413 |
| [Kozalak](mili.html#breed-forest) | Dağ alacası | 448 |
| [Güneş](mili.html#breed-sun) | Altın alaca | 470 |
| [Tan](mili.html#breed-dawn) | Pembe gök | 528 |
| [Nova](mili.html#breed-nova) | Kutup yıldızı | 570 |

| Kombin | Açılma eşiği | Tüm parçalar |
|---|---|---|
| [Çilek sabahı](mili.html#set1) | 18 | Çilek beresi, Çıngırak, Papatya, Çilekli süt, Çiftçi salopeti, Çilek boncukları, Kırmızı fiyonk, Bal gözlük |
| [Hasat günü](mili.html#set2) | 39 | Hasır şapka, Nane papyonu, Çilek tokası, Sulama kabı, Yağmurluk, Deri kordon, Altın halka, Deniz mavisi |
| [Tatlı şef](mili.html#set3) | 72 | Şef şapkası, Puantiyeli fular, Kelebek, Piknik sepeti, Sütçü önlüğü, Papatya bilekliği, Kiraz püskül, Kalpli çerçeve |
| [Süt bayramı](mili.html#set4) | 120 | Süt tacı, Kalpli papyon, Yıldız broş, Kutlama pastası, Pötikare elbise, Süt saati, Papatya demeti, Yuvarlak pembe |
| [Yıldız gözlemcisi](mili.html#set17) | 168 | Yörünge beresi, Satürn kolye, Halkalı gezegen, Gözlem roketi, Kozmik tulum, Yörünge bilekliği, Kuyruklu yıldız, Gece gözlüğü |
| [Bal şöleni](mili.html#set5) | 248 | Meşe palamudu, İncili madalyon, Bal arısı, Çiçek saksısı, Arıcı tulumu, Deniz incileri, Çift zil, Pilot gözlüğü |
| [Kır gezisi](mili.html#set7) | 260 | Yağmur şapkası, Kristal yıldız, Yonca, Dondurma, Nar çiçeği hırka, Nane boncukları, Mavi tüy, Yıldız köşeleri |
| [Bahar şenliği](mili.html#set18) | 307 | Kiraz baharı, Sakura gerdanlığı, Bahar çiçeği, Çiçekli fincan, Bahar eteği, Çiçekli saten, Pembe dal, Sakura gözlük |
| [Uçuş günü](mili.html#set8) | 324 | Gökyüzü pilotu, Kurdele kravat, İnci damla, Kamera, Spor forması, Kır saati, Parlak boncuk, İnci beyazı |
| [Mor vadi](mili.html#set9) | 380 | Ahududu kapüşon, Atkı, Zambak, Deniz topu, Lavanta elbise, Kiraz bilezik, Kır çiçeği, İnce altın |
| [Yıldızlı gece](mili.html#set12) | 415 | Lavanta büyücüsü, İzci fuları, Ay küpe, Fener, Bahçıvan önlüğü, Lavanta örgü, Ay damlası, Gül renkli |
| [Yayla](mili.html#set10) | 460 | Kır kovboyu, Papatyalı yaka, Kiraz çifti, Mantar ev, Çoban yeleği, Altın zincir, İpek kurdele, Mor altıgen |
| [Kış bahçesi](mili.html#set11) | 470 | Kışlık bere, Buz kolyesi, Kar tanesi, Kardan adam, Buz pateni kostümü, Kar kristali, Kış püskülü, Kayak gözlüğü |
| [Aşk mevsimi](mili.html#set13) | 475 | Köpük taç, Çift sıra inci, Kırmızı gül, Kalp balonu, Ahududu kaban, Çiçek çemberi, Kelebek tokası, Fıstık yeşili |
| [Kakao molası](mili.html#set14) | 522 | Sirk silindiri, Zümrüt broş, Mor fiyonk, Kakao kupası, Şef ceketi, Kakao saati, Bal petekleri, Çift köprü |
| [Saat kulesi](mili.html#set19) | 551 | Usta saatçi, Cep saati, Bakır çark, Masa saati, Saatçi yeleği, Dişli kordon, Çark rozeti, Pirincin ışıltısı |
| [İnci tanesi](mili.html#set15) | 567 | Vadi çelengi, Pusula, Safir küpe, Hediye kutusu, Gece elbisesi, Gökkuşağı, Şeker tüyü, Siyah retro |
| [Dalgalar](mili.html#set6) | 572 | Denizci kasketi, Deniz düğümü, Deniz yıldızı, Küçük yelkenli, Denizci bluz, Spor bilekliği, Yelken düğümü, Kedi gözü |
| [Gün ışığı](mili.html#set16) | 600 | Güneş tacı, Gün doğumu, Işık perisi, Altın kupa, Festival kostümü, Kutup yıldızı, Güneş mührü, Kutlama gözlüğü |

**Modeli kullanma.** Parmağı yatay sürüklemek gövde ve takılı eşyaları birlikte çevirir. S77’de tek parçaya, S88’de takı ayrıntısına, S85–S86’da paket modeline geçilir. Tam bir tur için ekran genişliğinin 1,18 katı yol gerekir. Dikey kaydırma listeye aittir. En fazla 5 birim hareketle 650 ms’den kısa bir dokunuş Mili’ye tepki verdirebilir. Hareketi Azalt açıkken salınım veya atalet yoktur. Çevirme okları 45°, klavye ve erişilebilir artırma adımları 15° değişim verir. Önden göster açıyı ve büyütmeyi sıfırlar. Model değişiminde 1× kadraja dön. Kişisel kamerayı 0,71× ile 1,75× aralığında tut. Yarım kalan sürüklemede açıyı koru, hızı iptal et. Eşyayı uygulamak için ayrı onay al.

**Yakından.** [S93](screens.html#S93) ile [takılı küpeyi](mili.html#outfit-orbit) incele. S88’de tek parçanın ayrıntısına geç. S93’te takılı eşyanın bağlantı yerini büyüt. Başlık, küpe, kuyruk, bilek, kıyafet, yan eşya, boyunluk ve gözlük kendi odağına sahip. Seçili yuva boşsa veya İnekler sekmesindeysen yüze odaklan. Kamera hedefini modelin yerel merkezinden al. Mili döndükçe aynı dönüşü hedefe uygula. Kategori değiştirince yeni hedefe geç. Mili düğmesi tüm gövdeyi geri getirir. Tek parça ayrı ve serbestçe döndürülebilen modeldir. Dükkan kapatılırken önceki açı, büyütme ve hedefi koru.

**Hatıra kaidesi.** [S92](screens.html#S92) ile S30–S31’de isteğe bağlı sergileme tercihi varsayılan olarak kapalıdır. Kaideyi açınca güncel evreyi izle. Başlangıçta [İlk çayır](mili.html#base1), 20’de [Çilek tarlası](mili.html#base2), 60’ta [Bal bahçesi](mili.html#base3), 180’de [Deniz kabuğu](mili.html#base4), 360’ta [Ay terası](mili.html#base5), 600’de [Güneş sarayı](mili.html#base6) görünür. Her birinde ayrı kabartma, kenar süsü ve yıldız sayısı bulunur. Kaide ayrı bir yuva veya satın alma değildir. S77, S85 ve S86’da gizle. Evreyi favoriye yazma. Oyunda tercihi cihazda sakla. Web örneğinde yalnız açık sayfada koru. Görüntülenen kaideyi tüm gövdenin dışa aktarımına dahil et.

[S94 vitrin örneği](screens.html#S94) son evrede [Nova, Gün ışığı ve Güneş sarayı](mili.html#outfit-gala) görünümünü birlikte gösterir. Örnek profili değiştirmez. 600 bölüm bitse de 150 alan görevi tamamlanmadan albümü açma.

**Hareket ve tepki.** S90 tek dokunuşta kısa çift göz kapama, göz kırpma veya baş eğme gösterir. Baş, başlık, gözlük ve küpe aynı dönüşü izler. Yaka gövdeye, bileklik ön bacağa, kuyruk süsü değişen kuyruk ucuna bağlı kalır. Prop zeminde ayrı bir nesnedir. Arka planda, sahne kapanırken veya kullanıcı çevirmeye başlarken tepkiyi durdur. Bu hareket hiçbir sayaç veya fiyatı değiştirmez.

**Düzenleme.** Bir değer kopyasında tür, kaplama ve sekiz yuva kimliğini tut. Onayda güncel sürüm, eşikler ve eşya türünü yeniden kontrol et. Hatalı seçimleri yazma. İşlem tamamlanmadan ana profili değiştirme. İptal ve geri sürükleme taslağı bırakır. S89’da yerel görseli etiketle, aynı seçime dönmek için yeniden deneme sun. Web dolabı yalnızca tasarım aracıdır. Kaydetmeler ve deneme eşiği yerel uygulama kaydı oluşturmaz.

**Üç favori.** S59’da taslağı boş yuvaya kaydet. Dolu yuvanın üzerine yazarken S63 ile onay al. Favoriyi çağırmak taslağı değiştirir. Etkinleşmesi için Kaydet gerekir. Eşya kaldırılmışsa eksik yuvayı boş bırak, diğerlerini koru. Favoriler tür, kaplama ve sekiz yuvayı saklar. Evrenin, gelişimin ve yeteneğin anlık görüntüsünü tutmaz. Site denemesinde seçimler yalnız açık sayfada, oyunda cihazda saklanır.

**Yetenekler.** Ana bölüm öncesi S07 → S58. Tümü kapatılabilir. Aynı anda yalnız biri etkin olur. İlk döküşten önce yeni denemeye kopyalanan seçim tur sonuna kadar sabittir. Görünüm parçaları mekanik üstünlük sağlamaz.

| Eşik | İsim | Oyun etkisi |
|---|---|---|
| 10 | Keskin göz | Bir ek ücretsiz ipucu, toplam iki. Sonuçsuz aramada tüketme. |
| 40 | İkinci şans | Bir ek geri alma, toplam iki. Yalnız geçerli döküşleri sırayla geri sar. |
| 90 | Sakin adım | Ana tur başlangıcına iki hamle ekle. Yeniden açınca bir daha ekleme. |

**Kutlama sırası.** Her ilk zafer tek işlemde pano, ödüller ve gelişim kaydını oluşturur. Ekranda önce sonuç, sonra varsa büyüme, parça ve yetenek tek birleşik kartta görünür. Atla kalıcı hakları değiştirmez. Mili’nin arka planı karaktersizdir. Sahneye tek gövde yerleştir, ardından seçili parçaları sekiz yerel bağlantı noktasına tak. Küçük evrede şapka yüze değmez. Yeni gövde yüklenene kadar eskisini göster. Hızlı değişiklikte eski yükleme sonucunu görmezden gel. Her kombin için yeni sahne kurma.

**Şahsi hedefler.** S23, S25 ve S28’de teslimat, keşif ve büyüme sayacı göster. Diğer oyuncular yerine kişinin kendi geçmişini kullan. Ödül ekranı ağ sorgusu yapmaz. Süresiz hedefleri bölüm sayısından türet.

## 07 · Tasarım ve erişilebilirlik

### Süt ambalajı ve ilk zafer

[**Ayarlar → Süt ambalajı**](screens.html#S95) ekranında bölgenin başlangıç ambalajını ve iki kilitli seçeneği göster. Üç türde de etiket, logo, marka, yüz veya çıkartma kullanılmaz. Sıvıdaki şekiller aromayı belirtir. Tamamlanma işareti kap numarasının yanında kalır.

| Tür | Döküş | Tamamlanma |
|---|---|---|
| [Süt şişesi](screens/S08.webp) | Kalın cam ağız, kısa boyun, yuvarlak omuz. Akış ağız merkezinden başlar. | Tırtıklı kırmızı kapak kapanır. |
| [Süt poşeti](screens/S08-pouch.webp) | Esnek filmde presli kenarlar ve kesik sağ köşe. Akış bu köşeden çıkar. | [Kesik köşe kapanır](screens.html#S96), üst kenar mühürlenir. |
| [Kutu süt](screens/S08-carton.webp) | Katlı mercan renkli üst kenar ve eğimli ağız. Ön ve yan yüzler saydam, süt iki yüzde de görünür. | [Vidalı kapak](screens.html#S97) kapanır. |

**Başlangıç kararı.** İlk öğreticiden önce bölgeyi çöz. Birden çok ambalaj görülen pazarlarda karşılaştırılabilir içme sütü verilerinde öne çıkan ambalajı seç. Üç tür birbirini dışlar. Cam şişe, plastik şişe ve plastik süt bidonu aynı şişe grubuna girer. Her bölgeyi tek satırda tut. Kuralı paketle ve cihazda uygula. Ağ, IP, GPS, konum izni, SIM, dil veya App Store ülkesi gerekmez.

**Kilit kuralı.** Geçerli ilerleme döneminde `completedLevelIDs.contains(1)` yanlışsa yalnız Otomatik etkin olur. Kayıtlı elle seçimi uygulama. Oyuncu ilk ana bölümde 1→3, 2→1 ve 2→3 adımlarıyla siparişi tamamlar. [İlk zafer](screens.html#S68) kalıcı olarak kaydedildikten sonra [diğer iki türü](screens.html#S98) birlikte aç. Oyuncunun gördüğü mevcut ambalajı değiştirme. Ambalajı seç eylemi S95’i açar, Şimdi değil ana ekrana döner. Ücret, reklam, stok, rastgele seçim veya ek görev gerekmez.

**Başarısızlık ve tekrar.** Deneme, yarıda çıkış, yanlış hamle, örnek görsele girme, çözüm rehberini sonuna götürme ve Ustalık tekrarları kilit açmaz. İlk zafer yazılamazsa pano sonucunu koru. Yeniden dene aynı işlem kimliğini kullanır. İptal veritabanındaki son onaylı durumu bırakır. Kilit ayrı bir ödül kaydı değildir. Uygulama kapanıp açıldığında ve eski kayıt yükseltildiğinde, birinci bölüm daha önce kazanılmışsa üç seçenek de açıktır. Sıfırlama yeni bir ilerleme dönemi başlatır. Ambalaj Otomatik’e döner ve bu dönemin ilk zaferine kadar elle seçim kapanır. Ekonomik hakları tekrar dağıtma.

**Değer ve sahiplik.** [Ambalaj sözleşmesi](data/packaging.json) ve [arayüz kaydı](data/interfaces.json) tek yerel oyun kaydını tanımlar. `GameRepository` içinde mevcut ilerleme sürümünü ve kilidi tekrar doğrula. `preferences.milkContainer` yalnızca `auto`, `bottle`, `pouch` veya `carton` alır. Açılmış eski kayıtta geçerli elle seçimi koru. Eksik, tanınmayan veya yanlış türdeki değer yalnızca bu alanda `auto` olur. Sonuçta seçilen ülkeyi veya otomatik ambalajı kaydetme. Yazmaları sırala. Yazma reddinde son onaylı seçimi ve yeniden deneme düğmesini göster. Eski sürümden gelen sonucu yeni oturumda kullanma. Tercih açıkken elle seçim bölge değişse de geçerlidir.

**iPhone.** Açılışta [Locale.autoupdatingCurrent](https://developer.apple.com/documentation/foundation/locale/autoupdatingcurrent) üzerinden `region?.identifier` değerini oku. Cihaz yeniden etkinleştiğinde, ayarlar açıldığında, [bölge bildirimi](https://developer.apple.com/documentation/foundation/nslocale/currentlocaledidchangenotification) geldiğinde veya kullanıcı Otomatik’e döndüğünde yeniden çöz. Oturum başına tek gözlemci tut. Oturum sonunda iptal et. Kullanıcı arayüzünü ana aktörde güncelle. Döküş sürüyorsa son tercihi beklet, işlem tamamlandığında son onaylı panoyu yeniden çiz. Hamle, tur, can, özel sipariş, geri alma, görev, puan, Mili ve stok değişmez. Ek şişe, Ek poşet ve Ek kutu aynı `wallet.bottle` sayacını paylaşır.

**Görselleştirme.** [Çizim kaynağı](vessels.js) 100 × 186 birimliktir. Kutu sütte ön katmanın opaklığı %12, yan yüzün ek opaklığı %26. Ön ve yan yüzü kaplayan kesim alanı 80 × 126 birimdir. Aroma katmanlarını tam yoğunlukta tutarak arkadaki renklere karışmalarını önle. Hacim ve akış başlangıçları [veri dosyasında](data/packaging.json) bulunur. Hedef soldaysa döküş yönünü uyarla, numaraları ve şekilleri aynalama. Tuşları en az 44 × 44 pt tut. VoiceOver ambalaj türünü, numarayı, aromayı ve kapalı durumu okur. Kilitli seçenekte “Bölüm 1’i bitirince açılır” bilgisini sun. Cam, poşet ve kutu için sırasıyla cam tıkırtısı, hafif film hışırtısı ve kısa kapak sesi tasarla.

**Önizleme.** [İlk siparişi oyna](screens.html#S95) ekranında Bölüm 1’i oyna düğmesine dokun. Sarı çerçevenin gösterdiği kaynağı, sonra hedefi seç. Üç döküşten sonra ayarlardan bir görünüm seçip [Bölüm 18’e](levels.html#18) geç. Bu web denemesi yalnızca birinci bölümün tamamlandığı bilgisini ve ambalaj modunu yerel tarayıcı kaydında tutar. İlk sürümün tek başına saklanan tercih değeri ilerleme kanıtı değildir. Site verileri temizlenirse deneme sıfırlanır. Tarayıcı depolamaya baştan erişemiyorsa uyarı göster ve yalnız o sayfada denemeye izin ver. Önceden okunabilen kayda yazılamıyorsa yeniden deneme sun. Tarayıcı yerel ayarındaki açık bölge kodu kullanılır. Bölgeyi dene aracı yalnız tasarım örneğine aittir ve deneme bölgesi kaydedilmez.

### Bölge kararı ve kanıtlar

Bölge tablosu 53 ülke için birer başlangıç görünümü belirler. Türkiye’de kutu, Hindistan’da poşet, Fransa’da şişe açılır. Liste dışı veya tanınmayan bölgelerde şişe kullanılır. **Veri** satırlarında biçim hakkında doğrudan kaynak vardır. Yıl, satış kanalı ve kapsam ülkeden ülkeye değişir. **Tahmin** satırları için ulusal düzeyde karşılaştırmalı satış payı doğrulanmamıştır. UHT bir ısıl işlemdir, tek başına kutu ambalajı kanıtlamaz. İl ve eyalet farkları ülke kodundan anlaşılamaz. Yayından önce tahminleri yerel satış hacmi verileriyle kontrol et. Bir ülke için daha iyi veri gelirse başlangıç kuralını güncelle, açılmış elle tercihleri koru.

| Bölge kodları | İlk ambalaj | Dayanak | Not |
|---|---|---|---|
| TR | Kutu süt | Veri | TEPGE raporundaki içme sütü üretiminin yaklaşık %88,6’sı UHT kutu süttür. [Kaynak](https://arastirma.tarimorman.gov.tr/tepge/Belgeler/PDF%20Durum-Tahmin%20Raporlar%C4%B1/2022%20Durum-Tahmin%20Raporlar%C4%B1/S%C3%BCt%20ve%20S%C3%BCt%20%C3%9Cr%C3%BCnleri%20Durum%20Tahmin%20Raporu-TEPGE-357.pdf#page=33) |
| IN | Süt poşeti | Veri | Hatsun izahnamesindeki araştırmada ambalajlı sütün %80–85’i poşette. [Kaynak](https://www.axiscapital.co.in/contents/Hatsun-Agro-Product-Limited-Letter-of-Offer.pdf#page=67) |
| JP | Kutu süt | Veri | Japonya süt ambalajı konseyine göre kâğıt kutular yaklaşık onda dokuz paya sahip. [Kaynak](https://www.yokankyo.jp/pack/index2.html) |
| FR | Süt şişesi | Veri | Syndilait 2025 raporunda büyük mağaza satışlarında kutunun payı %47. Şişe önde. [Kaynak](https://leblogdulait.fr/wp-content/uploads/2025/05/DP_LaitConditionne_Syndilait_MAI25_val.pdf#page=22) |
| DE | Kutu süt | Veri | Almanya Çevre Ajansı süt ve sütlü içeceklerde kartonun payını %85 olarak veriyor. [Kaynak](https://openumwelt.de/server/api/core/bitstreams/c48676ab-49b0-4cb1-bac0-43e7659e43f3/content#page=18) |
| GB | Süt şişesi | Veri | Dairy UK perakende verisinde plastik kaplar ile cam şişeler önde. [Kaynak](https://www.dairyuk.org/wp-content/uploads/2018/12/THE-WHITE-PAPER-2017.pdf#page=61) |
| US | Süt şişesi | Veri | Kasım 2023 FMMO hacminde plastik kaplar önde. Plastik bidonları şişe grubuna dahil ettik. [Kaynak](https://www.fmmacentral.com/PDFdata/Container%20Survey%202023.pdf#page=6) |
| CN | Kutu süt | Veri | Euromonitor süt pazarında kartonun önde olduğunu belirtiyor. [Kaynak](https://www.marketresearch.com/Euromonitor-International-v746/Dairy-Packaging-China-46615907/) |
| AU | Süt şişesi | Veri | Ambalaj çalışmasında süt için tipik ambalaj HDPE şişe. [Kaynak](https://www.sciencedirect.com/science/article/pii/S2352550923000404) |
| KR | Kutu süt | Veri | Kore için tarihsel sektör tarifinde katlanır çatılı kutu yaygın. [Kaynak](https://patents.google.com/patent/KR101751322B1/en) |
| CA | Süt poşeti | Tahmin | Kanada içinde farklılık var. Ontario’da poşet önde. Ülke genelinde yaklaşık yarı kullanım tahmini üzerinden poşeti seçtik. [Kaynak](https://www.eater.com/2019/10/21/20919693/milk-carton-bag-pouch-history) |
| CO | Süt poşeti | Tahmin | Kolombiya’da uzun ömürlü sıvı süt satışlarında poşet önde. [Kaynak](https://www.infobae.com/colombia/2026/06/09/creadora-de-contenido-espanola-conto-lo-incomodo-que-le-resultan-los-empaques-en-bolsa-de-colombia-necesito-tener-jarritas-para-todo/) |
| IL | Kutu süt | Tahmin | Poşetin denetimli fiyatlı süt satışlarındaki payı düştü. Kartona geçişi esas aldık. [Kaynak](https://www.jpost.com/israel-news/article-919577) |
| PK | Kutu süt | Tahmin | Ambalajlı sütte karton tedarikçisinin yüksek payını gösterge olarak kullandık. [Kaynak](https://www.dawn.com/news/amp/1856143) |
| BR | Kutu süt | Tahmin | Embrapa sıvı sütte UHT’nin payını yaklaşık %90 veriyor. Karton seçimi tahmindir. [Kaynak](https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/1187298/1/Anuario-leite-2026.pdf#page=78) |
| ZA | Kutu süt | Tahmin | Milk SA verisinde uzun ömürlü süt hacmi daha büyük. Kutu seçimi tahmindir. [Kaynak](https://milksa.co.za/sites/default/files/2025-08/2025%20June%20Retail%20sales%20-%20dairy%20%2B%20other%20products.pdf#page=4) |
| MX | Kutu süt | Tahmin | Lala’nın karton üretimi ve kullanımı ülke geneli için gösterge olarak alındı. [Kaynak](https://www.opportimes.com/industria/lala-domina-venta-de-envases-de-carton-para-leche/) |
| HU | Kutu süt | Tahmin | Yerel süt üreticisinin karton serisi örnek alındı. [Kaynak](https://www.marketscreener.com/quote/stock/ELOPAK-ASA-123776297/news/Elopak-Tolle-re-launches-fresh-milk-in-Pure-Pak-cartons-47319088/) |
| KE | Süt poşeti | Tahmin | Pazar raporunda poşet ve diğer türler birlikte var. Ülke geneli payı teyitsiz. [Kaynak](https://manufacturingafrica.org/wp-content/uploads/2025/10/Kenya-Dairy-Market-Assessment.pdf#page=63) |
| NZ | Süt şişesi | Tahmin | Yeni Zelanda ambalaj raporunda geçen plastik süt şişeleri esas alındı. [Kaynak](https://environment.govt.nz/assets/publications/Interim-regulatory-impact-statement-A-container-return-scheme-for-Aotearoa-New-Zealand.pdf#page=65) |
| PL | Kutu süt | Tahmin | Polonya için tarihsel Nielsen verisinde kutu önde. Güncel pay teyitsiz. [Kaynak](https://hurtidetal.pl/article/art_id%2C575-60/polski-rynek-mleka-raport/) |
| SE | Kutu süt | Tahmin | İsveç süt ürünleri raporundaki karton örneği esas alındı. [Kaynak](https://www.marketresearch.com/Euromonitor-International-v746/Dairy-Packaging-Sweden-46615961/) |
| AT, BE, BG, CH, CZ, DK, EE, ES, FI, GR, HR, IT, LT, LV, NL, NO, PT, RO, SI, SK | Kutu süt | Tahmin | Ülke verisi eksik. Avrupa süt sektörü raporundaki temsili bir litrelik süt kutusunu varsaydık. [Kaynak](https://eda.euromilk.org/wp-content/uploads/2025/02/PEFCR-DairyProducts_update_final.pdf#page=171) |
| AR, BD, BO, EC, IR, NP, PE, PY, UA, UY | Süt poşeti | Tahmin | Önceki bölgesel poşet tercihleri korundu. Karşılaştırmalı ülke payı henüz doğrulanmadı. |
| RU | Kutu süt | Tahmin | Karton, film ve PET birlikte satılıyor. Kutu tercihi geçici. [Kaynak](https://uscapital.ru/media/content_files/Lambumiz_prezentation_1_kv_2024.pdf#page=5) |

Poşet görülen diğer pazarlar için [genel bakış](https://www.worldatlas.com/articles/countries-that-use-milk-bags.html) ile [Bangladeş](https://pranfoods.net/brand/product/126), [Bolivya](https://pilbolivia.com.bo/producto/leche-natural-uht/), [Nepal](https://dftqc.gov.np/noticefiles/Press-note-2082-12-02-rokka-1774341792.pdf#page=2), [Paraguay](https://stock.com.py/products/2000-leche-en-sachet-trebol-sch-1-lt-entera.aspx) ve [Peru](https://www.gloria.com.pe/images/RESUMENEJECUTIVO-ITSALFA-01.pdf#page=4) örnekleri yalnızca ambalajın kullanıldığını gösterir.

### Pano ve erişilebilirlik

[Görsel galeri](screens.html#S05) 390 × 844 pt örnek yüzeyler ve 2× çıktılardan oluşur. Her biri bağımsız bir durumdur. İlgili kontrolün sonucunu yan panelden seç. Bazı bağlantılar senaryo atlamasıdır. Örneğin S08’den S13’e gitmek uygulamada kazanma düğmesi oluşturmaz. S38, Apple’ın ödeme ekranından sonraki dalları anlatır. Örnek fiyat alanı uygulamada doğrudan yerel fiyatla değiştirilir. S34, S35, S44, S46 ve S70 tek bir Game Center isteğinin dönüş noktasını taşır. Başarılı kapanış, iptal, giriş kısıtı ve ağ hatası aynı yerel ekrana döner. Galerideki örnek dönüşleri yönlendirme tablosu olarak kullanma. S48 yalnız kısa bir erişilebilir bildirimdir.

- Mandıra açık gökyüzü, krem seramik, çilek rengi çatı ve deniz mavisi kapıdan oluşur. Mili yönlendirmede konuşur. Oyun sırasında rafta hareketli karakter yok. Üst şerit profil, can, altın, yıldız ve ayarlar. Alt şerit dükkân, ustalık, mandıra, Mili ve hedefler. Görev ile sonraki bölüm sağ başparmak erişiminde.
- Pano koyu mavi, cam, film ve kutu kenarları parlak ve şeffaf. Sıvı mat, ölçü sınırında açık elips. Üç şişeye kadar tek raf, 4–8 için iki, 9–10 için üç raf. Dengeli dağıt, kalanları üstten doldur. 320 pt genişlikte 16 pt kenar ve 8 pt aralıkla dörtlü satır 66 pt hedef bırakır. Düşey alan daralınca ambalaj boyunu küçült, hedefi 44 pt altına düşürme.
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

### App Store erişilebilirlik etiketleri {#access}

[Panoda dene](play.html) · [Koyu görünüm ve %200 yazı](play.html?appearance=dark&text=200#puzzle) · [İlk siparişi dinle](play.html#story) · [Oyuncu rehberi](accessibility.html) · [Erişilebilirlik verisi](data/accessibility.json)

**Kapsam.** Dokuz özellik, iPhone sürümünün tasarım hedefidir. [Apple’ın değerlendirme kuralı](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/overview-of-accessibility-nutrition-labels/) uyarınca bir özelliği beyan etmeden önce o özellikle oyunun bütün yaygın görevlerini tamamla. Etiketler App Store’da iOS 26 ve sonrasında görüntülenir. Oyunun iOS 17 alt sınırı korunur. Henüz native derleme veya App Store Connect yanıtı yok. Aşağıdaki bağlantılar her etiketin Apple ölçütünü açar.

| iPhone hedefi | Cihaz kabulü | Kontrol |
|---|---|---|
| [VoiceOver](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/voiceover-evaluation-criteria/) · VoiceOver | Ekrana bakmadan başlık, durum, kaplar ve eylemler okunur. Odağı kaybetmeden oyna, pencereyi kapat ve kaldığın denemeye dön. | Q95 |
| [Sesle Denetim](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/voice-control-evaluation-criteria/) · Voice Control | Ekrana dokunmadan adlar ve numaralarla tüm etkin kontrolleri tetikle. Aynı adlı hedefleri ayır. Sürüklemenin yanında düğme sun. | Q96 |
| [Daha Büyük Metin](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/larger-text-evaluation-criteria/) · Larger Text | Varsayılan, %200, AX3 ve AX5 ile en dar genişlikte oyna. Satırlar uzasın, fiyat, onay ve kapatma kaybolmasın. | Q97 |
| [Koyu Arayüz](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/dark-interface-evaluation-criteria/) · Dark Interface | Açık ve koyu görünüm arasında ekran açıkken geç. Başlatma, pano, 3B arka plan, pencere ve hatalarda aydınlık parlamayı engelle. | Q98 |
| [Yalnızca Renge Bağlı Kalmama](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/differentiate-without-color-alone-evaluation-criteria/) · Differentiate Without Color Alone | Gri tonlarda yedi aromayı şekil ve adla ayır. Kaynak, hedef, kilit, başarı, hata ve zorluk metin veya farklı simge taşısın. | Q99 |
| [Yeterli Kontrast](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/sufficient-contrast-evaluation-criteria/) · Sufficient Contrast | Açık, koyu ve artırılmış kontrastta gerçek yüzeyi ölç. Metinde en az 4,5:1, büyük metin ve anlamlı grafiklerde en az 3:1. Saydamlığı azaltmayı da dene. | Q100 |
| [Azaltılmış Hareket](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/reduced-motion-evaluation-criteria/) · Reduced Motion | Sistem tercihini hareket ortasında aç. Uçuş, dönme, parçacık, yakınlaşma ve otomatik kamera dursun. Sabit sonuç aynı kazancı göstersin. | Q101 |
| [Altyazılar](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/captions-evaluation-criteria/) · Captions | Sistem altyazısını açıp sesi kapat. Bütün konuşmalar ve anlamlı sesler aynı sahnede okunur. Atla, tekrar ve dil değişiminde eski satır kalmaz. | Q102 |
| [Sesli Betimlemeler](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/audio-descriptions-evaluation-criteria/) · Audio Descriptions | Sistem betimlemesiyle görmeden eğitim, görsel ipucu, ödül ve tadımı izle. Konuşma örtüşmesin. Atla ve kesinti sesi durdursun. | Q103 |

| Görev | Akış | Kapsanan tasarımlar |
|---|---|---|
| T01 | Başlangıç ve kayıt kurtarma | [S01](screens.html#S01) · [S02](screens.html#S02) · [S04](screens.html#S04) · [S06](screens.html#S06) · [S68](screens.html#S68) · [S98](screens.html#S98) · [S96](screens.html#S96) · [S97](screens.html#S97) · [S03](screens.html#S03) |
| T02 | Ana ekran ve bölüm hazırlığı | [S05](screens.html#S05) · [S07](screens.html#S07) · [S17](screens.html#S17) · [S18](screens.html#S18) · [S51](screens.html#S51) · [S53](screens.html#S53) · [S73](screens.html#S73) |
| T03 | Pano, yardım, çıkış ve devam | [S08](screens.html#S08) · [S09](screens.html#S09) · [S10](screens.html#S10) · [S11](screens.html#S11) · [S12](screens.html#S12) · [S13](screens.html#S13) · [S14](screens.html#S14) · [S15](screens.html#S15) · [S16](screens.html#S16) · [S52](screens.html#S52) · [S69](screens.html#S69) · [S74](screens.html#S74) |
| T04 | Görev, alan ve albüm | [S19](screens.html#S19) · [S20](screens.html#S20) · [S21](screens.html#S21) · [S54](screens.html#S54) · [S82](screens.html#S82) · [S83](screens.html#S83) · [S84](screens.html#S84) |
| T05 | İlerleme ve ödüller | [S22](screens.html#S22) · [S23](screens.html#S23) · [S25](screens.html#S25) · [S27](screens.html#S27) · [S28](screens.html#S28) · [S29](screens.html#S29) · [S56](screens.html#S56) |
| T06 | Mili, dolap ve büyüme | [S30](screens.html#S30) · [S31](screens.html#S31) · [S32](screens.html#S32) · [S33](screens.html#S33) · [S55](screens.html#S55) · [S57](screens.html#S57) · [S58](screens.html#S58) · [S59](screens.html#S59) · [S60](screens.html#S60) · [S61](screens.html#S61) · [S62](screens.html#S62) · [S63](screens.html#S63) · [S76](screens.html#S76) · [S77](screens.html#S77) · [S78](screens.html#S78) · [S79](screens.html#S79) · [S80](screens.html#S80) · [S81](screens.html#S81) · [S87](screens.html#S87) · [S88](screens.html#S88) · [S89](screens.html#S89) · [S90](screens.html#S90) · [S91](screens.html#S91) · [S92](screens.html#S92) · [S93](screens.html#S93) · [S94](screens.html#S94) |
| T07 | Müze, hazırlık ve tadım | [S26](screens.html#S26) · [S99](screens.html#S99) · [S100](screens.html#S100) · [S101](screens.html#S101) · [S102](screens.html#S102) · [S103](screens.html#S103) · [S104](screens.html#S104) · [S105](screens.html#S105) |
| T08 | Ustalık ve Game Center | [S24](screens.html#S24) · [S64](screens.html#S64) · [S71](screens.html#S71) · [S34](screens.html#S34) · [S35](screens.html#S35) · [S44](screens.html#S44) · [S46](screens.html#S46) · [S70](screens.html#S70) · [S75](screens.html#S75) |
| T09 | Dükkân, satın alma ve geçmiş | [S36](screens.html#S36) · [S37](screens.html#S37) · [S38](screens.html#S38) · [S39](screens.html#S39) · [S40](screens.html#S40) · [S41](screens.html#S41) · [S50](screens.html#S50) · [S72](screens.html#S72) · [S85](screens.html#S85) · [S86](screens.html#S86) |
| T10 | Tercihler, gizlilik, destek ve sıfırlama | [S42](screens.html#S42) · [S43](screens.html#S43) · [S45](screens.html#S45) · [S47](screens.html#S47) · [S48](screens.html#S48) · [S49](screens.html#S49) · [S65](screens.html#S65) · [S66](screens.html#S66) · [S67](screens.html#S67) · [S95](screens.html#S95) · [S106](screens.html#S106) · [S107](screens.html#S107) · [S108](screens.html#S108) |

**Ekran sözleşmesi.** [Ayarlar](screens.html#S42) → [Erişilebilirlik](screens.html#S49) → [Görünüm ve yazı](screens.html#S106) veya [Ses ve altyazı](screens.html#S107) → [Önizleme](screens.html#S108). İlk siparişten önce de sistem değerlerini uygula. Kullanıcının yalnız uygulama içindeki ek tercihlerini cihazda sakla. VoiceOver, Sesle Denetim, işitme ve görme özelliklerinin durumunu profilleme veya dışarı aktarma. Tercihler ilerlemeyi sıfırlarken kalır. Kayıt başarısızlığında son sağlam değere dön ve odaktaki öğeden tekrar denemeye izin ver.

**Anlamlı ad, değer ve durum.** Ekran verisindeki örnek rotalar test içindir. Canlı denemenin geçerli denetimlerini göster. Galerideki “zafer”, “sıkışma”, “ödeme sonucu” veya “başarısızlık” gibi simülasyon kısayollarını uygulama düğmesine çevirme. Her ekrandaki yerelleştirilmiş görünür adı ilk [sesli giriş adı](https://developer.apple.com/documentation/swiftui/view/accessibilityinputlabels%28_%3A%29) ve erişilebilir ad yap. Simgeye tek bir ad ver. Türü ve seçilme durumunu erişilebilirlik özelliklerinde, değişken bilgiyi değerde tut. Kartın adı “Kutu 3”, değeri “Üstten alta vanilya iki, çilek bir. Bir boş yer. Uygun hedef.” Adın sonuna düğme türünü veya teknik kayıt anahtarını ekleme. Sayı, ölçü, ürün ve StoreKit fiyatlarını yerel biçimle üret. Türkçe ve İngilizce çoğulları, üç ambalajı ve sesli adları String Catalog’da denetle.

**Pano.** Alt katmandan başlayarak sakla. Okurken diziyi ters çevir ve yalnız bitişik eş aromaları grupla. Kap 1–10 için konumu değişmeyen birer erişilebilir denetim kullan. Seçimde odağı kaynakta tut, uygun hedefleri numarayla bildir. Aynı kaba yeniden dokunmak ve Vazgeç yalnız seçimi kaldırır. Hatalı hedefte nedeni açıkla. Geçerli hamlede hedefi odakta tut. Kayıt onaylandıktan sonra miktar, kapanan kap, kalan hak ve varsa sonucu tek kez duyur. Geri alındığında ilk kapanış, hak ve değişen katmanları güncelle. İpucu ve stok için mevcut kapılar geçerli. Hiçbir erişim seçeneği ekonomi, yıldız, Ustalık puanı veya Game Center hakkını değiştirmez.

**Etkileşim.** SwiftUI’nin yerleşik Button, Toggle, Picker ve başlık semantiğini kullan. SceneKit veya Metal katmanını çizim için ayır. Aynı nesneyi hem 3B görünümde hem bindirmede okutma. BoardHost, denetimlerin çerçevesini güvenli alan ve metin boyutu değiştikçe yeniler. Her nesne için sabit kimlik kullan. Pencerede ilk erişilebilir başlığa geç, arka planı gizle, kapatmada çağıran öğeye dön. S48 gibi kısa durumlarda odağı çalma. Can sayacı her saniye konuşmaz. VoiceOver ekran perdesiyle, Sesle Denetim ise ad ve numara bindirmeleriyle ayrı denenir. İlk işletim sistemi dil kurulumu gerekse bile oyunu kilitleme.

- Mili, dolap, paketler ve salonlarda sürüklemeye ek olarak önceki, sonraki, sağa ve sola çevir, öne dön ve ayrıntı eylemleri sun. Derece, yön, tür, evre, takılı parça ve görünürlük durumunu bildir. Favori eylemlerine yuva numarası ekle. Kart ve kilitli kostüm, açılma eşiğini okur. Üç dokunuş veya Atla ile tadımı bitir. Sonuçta başlığa dön.
- Görevde yıldız bedelini ve sonucu, dükkânda fiyatı, onay ve vazgeçmeyi, sıralamada yerel puan ve gönderim iznini ayrı adlandır. S38 ve Game Center ekranlarının sistem odak zincirini koru. Bağlantı yoksa veya vazgeçilirse bekleyen isteği bırak, eski ekranın etkin kontrolüne dön. Geç gelen işlem tek teslimat kuralını izler. S66’da ilk odak silme onayı olmasın.
- Koyu tema açılış, yükleme, sistem geçişi, hata, 3B sahne, modal perde ve sonuçta tutarlı olmalı. 3B ürün renklerini tersine çevirme. Saydamlığı azaltırken metni opak yüzeye al. Renk kodunun yanında her katmanda kalıcı şekil ve okunabilir metin alternatifi, zorlukta daire, baklava veya yıldız ve ad olsun. Kontrastı gerçek oyun karelerinin en zayıf noktasında ve basılı, seçili, kilitli durumlarda ölç. Krem üzerinde mercan rengini küçük metin için kullanma.
- Dynamic Type için sistem metin stilleri ve ölçeklenen simgeler kullan. 17 pt gövdeyi %200 testinde en az 34 pt göster. Daha büyük sistem ayarını kırpma. Gerekirse tek sütunlu kap listesine geç, metni sar ve kaydır. Denetimler en az 44 × 44 pt, ad ve fiyat örtüşmez. Görsel galeri statik referanstır. İçeriği görüntü büyüterek ölçekleme.
- Azaltılmış harekette Mili’nin eylemi, yükselen kap, sıvı uçuşu, paralaks, konfeti, otomatik dönüş ve kamera yakınlaşması yerine sabit başlangıç ve sonuç, isteğe bağlı kısa çözülme kullan. Kullanıcının açı seçimini sabit duruşla göster. Tercih hareket sırasında açılırsa sürmekte olan efektleri kes, işlenmiş hamle veya keşfi geri alma.

**Altyazı ve sesli betimleme.** [Medya olayları](data/accessibility.json) içindeki her sahne için görülen değişimi, konuşanı, tam konuşmayı, anlamlı sesleri ve zaman aralığını dil başına bağla. Oyun olayının başlangıcı altyazının da başlangıcıdır. Diyalog boyunca görünür tut, konuşmalar arasında betimleme için zaman ayır. Gerekirse ara sahneyi beklet. Senkron altyazı, kapatma, tekrarlama ve tam metin sun. Her görsel ipucunun, açılışın, büyüme anının, alan ve ödül sunumunun, 30 tadım repliğinin ve gelecekteki videoların kapsamını denetle. Yalnız anlatım düğmesi veya erişilebilir ad eklemek yeterli değildir.

**iOS bağlama noktası.** [Altyazı tercihini](https://developer.apple.com/documentation/uikit/uiaccessibility/isclosedcaptioningenabled) ve [betimleme tercihini](https://developer.apple.com/documentation/mediaaccessibility/maaudiblemediacopypreferredcharacteristics%28%29) açılış, aktifleşme ve ilgili ayar değişiminde yeniden oku. iOS 17 hedefindeki Swift köprüsünde MAAudibleMediaCopyPreferredCharacteristics sonucunun sahipliğini takeRetainedValue() ile bir kez al. Güvenli dizi dönüşümü yap ve MAMediaCharacteristicDescribesVideoForAccessibility değerini tara. Sistem özelliği açıksa varsayılan etkin olsun. Kapalı olsa da kullanıcı ek destek seçebilir. UIAccessibility.closedCaptioningStatusDidChangeNotification ve kMAAudibleMediaSettingsChangedNotification gözlemcilerini ekran sahibi bırakır. UIKit ve odak güncellemeleri @MainActor üzerinde yapılır. Medya dosyalarında [otomatik seçim](https://developer.apple.com/documentation/avfoundation/avplayer/appliesmediaselectioncriteriaautomatically), uygun dilde altyazı ve betimleme izi kullan. Gerçek zamanlı sahnelerde aynı olayı yerel anlatıma bağla. Offline dil sesini paketle veya çevrimdışı kullanılabilirliğini doğrula. VoiceOver duyurusuyla aynı cümleyi iki kez okutma.

**Kesinti sınırı.** GameRepository actor kalıcı durumu yönetir. Görsel ve sesli sunumlar başarıyla yazılmış aynı değer kopyasını okur. Ekran, ilerleme dönemi, deneme, revizyon, olay, oynatım veya dil değiştiğinde eski sonuçları reddet. Aynı replik yeniden başladığında bile her oynatım için yeni playbackID üret. Atla, durdur, arka plan ve ses kesintisiyle bekleyen zamanlayıcı, gözlemci, konuşma ve geçici düğümü temizle. Yeni sahneye eski konuşma taşınmaz. Ses veya iz bulunamazsa metin ve kontroller kalır. Karşılanmayan cihaz koşulunu beklemede bırak.

**Web denemesi.** [Türkçe](play.html) ve [İngilizce](play.html?lang=en) alıştırmada 600 başlangıç panosu, geri alma, örnek çözüm yolunda yönlendirme, hareket azaltma, kontrast, %200 yazı, beş duraklı ilk sipariş, çevrimdışı cihaz sesi ve eşzamanlı açıklamalar bulunur. Ses seçimi yalnız tarayıcının yerel bildirdiği sesleri kabul eder. Web örneği sistemdeki iOS altyazı veya betimleme tercihini okuyamaz. Oyun kaydı, satın alma ve sıralama oluşturmaz. Web dışındaki App Store cihaz testleri ayrıca tamamlanır.

## 08 · Swift uygulama sınırları

**Hedef.** Tek iOS target, TARGETED_DEVICE_FAMILY = 1, dikey yön, Catalyst kapalı. App Store Connect’te Apple silicon Mac ve Apple Vision Pro dağıtım tercihlerini denetle ve kapat. Apple, iPhone uygulamalarının mümkün olduğunda iPad’de çalışmasını bekler. iPad uyumluluk sunumunu mutlak olarak engelleme garantisi yoktur. Yapay donanım koşulu veya açılışta cihaz kilidi koyma. [App Review 2.4.1 ve 2.5.1](https://developer.apple.com/app-store/review/guidelines/)

**Çizim kararı.** İlk ölçümü SceneKit ile yap. Apple’ın [SceneKit bakım modu açıklaması](https://developer.apple.com/videos/play/wwdc2025/288/) nedeniyle SCNView ve düğümleri yalnız çizim katmanında tut. Aynı anda iki motor inşa etme. Kullanılan SDK’da bulunurluğu kontrol et. En yoğun 10 şişeli sahnede ısınma sonrası on dakikalık Metal System Trace ölçümünde 60 Hz ekranda p95 kare süresi 16,7 ms’yi aşarsa önce düğüm, saydam katman ve çizim çağrılarını azalt. İki tekrar testinde aşım sürerse veya cam kesitinde hacim hatası giderilemiyorsa yalnız pano çizicisini MTKView ve doğrudan Metal’e geçir. Kamera ortografik. Cam, sıvı katmanları, maske ve vurgular ayrı geçişler. Düşük güçte önce efekt yoğunluğunu düşür. Bu hedefler ölçülmedi.

Aşağıdaki yollar önerilen dosya sınırlarıdır. Uygulama deposu oluştuğunda var olan karşılıkları koru. Analiz edilen dizinde Swift projesi yok.

| Modül ve dosya | Girdi → çıktı | Sahiplik |
|---|---|---|
| MilkySort/App/MilkySortApp.swift | Başlatma ve scenePhase → S01, kayıt veya bekleyen tur | Tek oturum, uygulama ömründe bir ödeme dinleyicisi |
| App/AppStore.swift | Eylem ve kalıcı snapshot → rota ve görünür durum | @MainActor, tek modal, eski oturum ve sürüm yanıtını ele |
| Presentation/MilkContainerStyle.swift | Tercih, ilk zafer, cihaz bölgesi ve yerel liste → şişe, poşet veya kutu | Değer türü. Üretilen görünüm pano kurallarına verilmez. |
| Domain/Board.swift ve Attempt.swift | Bölüm ve dokunuş → doğrulanmış yeni değer ve etki listesi | Sendable değer türleri, saat ve görsel bağımlılığı yok |
| Domain/Solver.swift | Sabit pano ve sürüm → hamle, kanıtlı çıkmaz veya belirsiz sonuç | İptal edilebilir ayrı hesaplama, oyuncu durumuna doğrudan erişmez |
| Presentation/BoardHost.swift | SwiftUI → UIViewRepresentable, SCNView, erişilebilir bindirmeler | Coordinator girişleri ana aktöre taşır, kapanışta jest, görev ve gözlemciyi kaldırır |
| Rendering/BoardRenderer.swift | Değişmez pano sürümü ve geçiş → geometri | Sahne nesneleri çizicide kalır. Çizim geri çağrısından UI yazma. |
| Persistence/GameRepository.swift | Komut, önceki sürüm → bölüm, Mili, cüzdan ve tek işlem | Bir actor ve tek yazıcı. Yerel SQLite işlemi içinde ağ bekleme. |
| Domain/Companion.swift | Farklı zaferler → büyüme, eşya, geçerli kıyafet ve yetenek | Saf değerler, tek kayıt revizyonu |
| Presentation/Wardrobe.swift | Seçim → taslak → Kaydet veya Vazgeç | @MainActor, yalnız güncel sahneye bağlı yükleme |
| Services/LeaderboardCoordinator.swift | Açık istek → GameKit oturumu, onay ve Apple arayüzü | @MainActor, yerel dönüş noktası ve etkin oyuncu denetimi |
| Commerce/PurchaseCoordinator.swift | Product ve Transaction.updates → doğrulama ve teslim | Uygulama boyunca tek tüketici, ekran kapansa da bekleyen teslimi koru |

### Mili ve alanların 3B aktarımı

[Model kataloğu](library.html) ve [240 model tarifi](data/apple-models.json) ile 152 parça, 20 tür, 19 kombin, 6 büyüme evresi, 8 kaplama örneği, 2 ürün, 30 tamamlanmış Chapter ve 3 vitrin sahnesi oluşturulabilir. Her model için USDZ veya GLB seç. Dosya cihazda üretilir. file alanı dışa aktarılan yerel koleksiyondaki göreli yoldur. Katalogda HTTP dosya adresi olarak kullanma. Dosya aktarımı tarayıcının yerel Blob erişimine bağlıdır. Erişim engellenirse indirmeyi durdur, seçimi koru ve yeniden deneme sun. Chapter kayıtlarında wins, o bölüm grubunun son numarasıdır. O alanın tamamlanmasını A{alan}.5 belirler.

Apple görüntüleyicisindeki malzemeleri gerçek iPhone’da web önizlemesiyle karşılaştır. macOS SceneKit testinde USDZ renkleri doğrusal Display P3 olarak yüklendi. Tür ve kaplama ana renklerini açık sRGB renk uzayıyla ata. Kamera yakın ve uzak kesme düzlemlerini metre cinsinden modelin sınırlarına göre belirle. Nova vitrininde 1,1 m uzaklık, 0,255 ortografik ölçek ve 0,01 m yakın kesme düzlemiyle gözler ve burun bütünüyle göründü. Bu değerleri farklı beden ve kadrajlarda yeniden hesapla.

[Model arşivinin](Milky-Models.zip) kökündeki README.txt birim, bağlantı ve dışa aktarma tarifini içerir. Tarayıcı önizlemesi, paket içindeki WebGL 2 çizicisiyle çalışır. Native iPhone uygulaması için SceneKit çizim sınırı korunur. Gerekirse aynı modele MetalKit çizicisi bağlanır. GLB dosyalarını derleme öncesinde isimli düğüm ve dokuları koruyarak uygulamanın seçilen yerel biçimine dönüştür. USDZ tüm görünümü denetlemek içindir. GLB için doğrudan SceneKit yükleyicisi varsayma.

| Sınır | Girdi ve çıktı | Doğrulama |
|---|---|---|
| WardrobeViewModel | Profil sürümü, tür, kaplama, kaide tercihi, sekiz yuva ve deneme kimliği → taslak | Ana aktörde tek sahip. Eski yükleme sonucunu ve iptal edilmiş işi at. |
| MiliRenderer | Evre ve tür → gövde, kafa, takı bağlantıları ve zemin | Sağ elli eksenler. Y yukarı, Z izleyiciye. Dosyalar metre. |
| stands/base1.glb … base6.glb | Evre sırasındaki sergi kaidesi | Üst yüzeyi y = 0. Yan eşyayı bağlantıdan sonra en alt noktasıyla üst yüzeye yerleştir. Gövdeyi ve diğer yuvaları değiştirme. |
| mounted/{id}.glb | data/mounts.json içindeki evre ve yuva → parçanın yerel matrisi | Sütun sıralı 4 × 4. Küpe için ek olarak breedID. Ölçeği yalnız bir kere uygula. |
| cow ve fitted | Altı doğal ve altı giydirilmiş Mili gövdesi | Şapkada perçemi kısalt, kıyafet veya boyunlukta göğüs tüyünü sakla. Karma durumları kaynak modelden üret. |
| ChapterRenderer | Site, A1_1 … A30_5 düğümleri → görev aşaması | Kayıttaki A1.1 ile sahnedeki A1_1 aynı katmandır. Kullanılmayan adaları bellekte tutma. |
| Şema 3 → 4 | Önceki dört yuva ve tamamlanmış bölümler → sekiz yuva ve tür | Dört yeni yuvaya boş değer ekle, varsayılan tür Mili, kaplama original (altın). Favorilere de uygula. Puan ve ekonomik anahtarları koru. |

Dönüşümde parametrik yüzeylerin kutup ve dikiş noktalarında alanı sıfır olan üçgenleri ayıkla. UV, yüz normali ve bağlantı merkezlerini koru. Orijinal altın renginde tek ortak metal değeri kullanma. Üç malzemeyi başlangıç değerleriyle geri yükle. Kaide üstündeki ayrı nesnenin alt noktasını y = 0 düzlemine oturt. Kaide kapanınca değişikliği sıfırla.

Bağlantı matrislerini merkezlenmiş vitrin modellerine uygulama. Giydirilmiş GLB içindeki gövde ölçeği korunur. Takı şablonları metre cinsindedir ve aynı üst düğüme bağlanır. Kafanın altına alırsan dünya matrisini önce kafa yereline dönüştür. Kaynak üreticilerden farklı türler için geometri ve doku üretilebilir. Tek parça, giydirilmiş model ve paket indirmeleri web tasarım aracına aittir. Oyun içinde dosya indirmek gerekmeyecek.

Çizim isteğinde yalnız son görüntü değişikliğini işle. Türe özgü eski GPU dokularını bırak. Uzaklık arttıkça küçük bezemelerin üçgen sayısını azalt. Yalnız kullanıcı etkileşimi ve kısa tepki boyunca yeni kare üret. İlk yükleme, dönüş, sekiz eşyalı en ağır görünüm, arka plana geçiş ve 50 açma kapama döngüsünü fiziksel iPhone’da ölç. Yüksek ayrıntılı arşiv modellerinin nihai ikili boyutu ve gerçek zamanlı bütçesi cihaz ölçümünden sonra belirlenir.

**Yaşam döngüsü.** Aktör beklerken yeniden giriş mümkündür. Her bekleyişten sonra hesap, deneme, beklenen sürüm ve iptali yeniden sınayıp yalnız güncel sonucu göster. Değişmez yük kopyalarını taşı. Kalıcı yazım öncesi iptalde etki yok. Yazımdan sonra görsel iptal edilse bile kayıt belirleyici. Aynı turu ikinci kez yaratma. Arka planda ekran yenileme, ses, fizik ve ipucunu durdur. Geri gelince kayıt, sayaç ve teslimleri yeniden oku. Kapatılan görünüme güçlü geri referans bırakma.

## 09 · Çevrimdışı kayıt ve Game Center

[Örnekler ve alan tipleri](data/interfaces.json) ile [kural değerleri](data/contract.json) aynı sürüme bağlıdır. Her kayıtta şema sürümü, yerel ilerleme dönemi ve artan revizyon bulunur. Gerçek Apple kimliği, işlem anahtarı veya oyuncu adı örnek veriye konmaz. Boş dizgi geçerli boş kaptır. Eksik kap, bilinmeyen aroma, negatif tutar, yinelenen bölüm, eksik görev, kapasite aşımı, bozuk işlem ve ilerideki şema sürümünü varsayılanla sessizce geçme. Yüklenemeyen kopyayı koru. Göçü ayrı işlemde uygula ve tekrar açarak sınamadan önceki kopyayı kaldırma.

**Kurtarma.** S04’te önce kayıtların sürümünü ve bütünlüğünü salt okunur denetle. Son sağlam ilerleme kopyası güncel harcama ve teslim defterinin üzerine yazılamaz. Yıldızları kurtarılan dönemin tamamlanan bölümleri ve görev maliyetlerinden türet. Altın, teslimatlar ve stok için ayrı korunan, doğrulanmış en son ekonomik defter esas alınır. Geçerli defter yoksa bozuk kopyayı sakla ve ekonomik yazımları durdur. Kullanıcıya yeniden deneme ve destek sun. Apple işlem geçmişinden harcanmamış bakiyeyi tahmin etme. S41 → Kontrol et yalnız alınmış işlemleri ve bitmemiş teslimleri doğrular. Yeni ürün satın almaz. Çevrimdışı dönüş S41’dir.

**Açılış ve saklama.** İlk kurulumdan 600. bölüme kadar her bölüm, ses, model, doku ve yardım metni imzalı pakette bulunur. Gerekli indirme, uzak ayar, üyelik, özel API ve sunucu yok. Ana ekran yalnız yerel kaydı bekler. Açılışta zorunlu Game Center veya ürün isteği başlatma. Teklif ve skorlar için dış URL ile deneme bağlantısı gönderme.

**Dönüş kuralı.** Her dış işlem başlamadan önce en yakın yerel ekranı, seçimi, kaydırma konumunu, deneme kimliğini ve revizyonu sakla. Ağ açıkça yoksa sistem akışını sunma. Erişim görünse de hizmet başarısız olabilir. Sunum öncesi fiyat ve tablo okuması en çok 8 saniye bekler. Bu süre sistem girişine, açık Game Center veya ödeme ekranına uygulanmaz. Hata, iptal ve erişim kısıtında giriş kilidini kaldırıp saklanan yerel rotaya dön. S48 kısa, erişilebilir ve kendiliğinden kaybolan mesajdır. İkinci bir onay veya çıkış ekranı açma. Sistem ödeme onayı ve bekleyen teslimlere 8 saniyelik iptal uygulama.

| Tetikleyici | Ağ olmadığında | Değişmeyen durum |
|---|---|---|
| S36 → ücretli paket veya S37 → ödeme | Dükkâna geri dön. Ürün ayrıntısını kapat. | Yerel alışveriş ve envanter kullanılabilir. |
| S41 → işlem kontrolü | Yerel işlem geçmişinde kal. | Ödeme kaydı ve ulaşan doğrulanmış teslimler korunur. |
| S05, S24 veya S71 → Game Center | Sırasıyla mandıraya, kişisel deftere veya yeni rekor sonucuna dön. | En iyi puanlar ve tur korunur. |
| S47 → harici yardım | Paketlenmiş rehber ve kopyalanabilir adresler kalır. | Mesaj gönderildi bildirimi verilmez. |

**Ustalık.** S24 → S64 → S75 yolunda yardımsız oynanır. İlk veya daha iyi skor S71’e, eşit ya da düşük skor özetle S24’e döner. Geçilmiş her ana bölüm S24’ten tekrar oynanabilir. Giriş ve çıkış ücretsiz, sınırsız, çevrimdışı. Başlangıç dizilimi ile hamle sınırı özgün bölümden gelir. Yetenek, ipucu, geri alma, ek şişe, ücretli devam ve can maliyeti yoktur. Yıldız, seri, tarif, teslimat ve Mili ilerlemez. Başarısızlık eski puanı korur. Aktif ana denemeyi silmeden önce oyuncuyu ona geri yönlendir.

**Hesap.** Bitirilen Ustalık turu için 100 + kalan hamle × 10 + varsa doğru ilk özel sipariş için 25 puan. Her bölümde yalnız en iyi sonuç tutulur. Toplam bu 600 en iyinin toplamıdır. 150 puanlı bölümü 140 ile bitirmek toplamı değiştirmez. 160 ile bitirmek 10 ekler. Doğrulanmış çözümlerle erişilebilir azami toplam 95.100. Bölüm paketi ve puanlama değişirse tablo sürümünü yeniden değerlendir.

**Game Center.** App Store Connect’te önerilen com.rethilion.milkysort.mastery.v1 klasik liderlik tablosu, Ustalık / Mastery, tam sayı, büyük puan üstte, en iyi puan, tüm zamanlar, 0–95.100. Sıfırı gönderme. Game Center yetkisini ve sürümle ilişkisini doğrula. [İlk Game Center bileşenini uygulama sürümüyle aynı inceleme gönderiminde ilişkilendir](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-game-center-components). Apple tablosu dışında çevrimiçi sıralama veya sahte liste yok. [Apple liderlik tablosu ayarları](https://developer.apple.com/help/app-store-connect/configure-game-center/manage-leaderboards/)

1. Bağlantı isteyen açık bir eylemde GKLocalPlayer.local.authenticateHandler kur. Birden fazla geri çağrıya hazır ol. Sistem girişini izinli ve görünür bir ekran üzerinden sun. İptal, kısıt, yetkisiz hesap veya ağ kaybında kaynak görünümü koru. [GameKit oyuncu doğrulaması](https://developer.apple.com/documentation/gamekit/authenticating-a-player)
2. iOS 18 ve üstünde [GKAccessPoint.trigger](https://developer.apple.com/documentation/gamekit/gkaccesspoint/trigger(leaderboardid:playerscope:timescope:handler:)) ile tabloyu aç. iOS 17’de sınırlı uyumluluk dalı olarak [GKGameCenterViewController](https://developer.apple.com/documentation/gamekit/gkgamecenterviewcontroller) ve kapanış delegesini kullan. Bu denetleyici iOS 26 SDK’sında kullanımdan kaldırılma işareti aldı. iOS 18 ve sonrasında trigger geri çağrısı sunum yapıldığını bildirir. Kapanışı bununla belirleme. [isPresentingGameCenter](https://developer.apple.com/documentation/gamekit/gkaccesspoint/ispresentinggamecenter) değerinin doğru ardından yanlış olması ve sahne yaşam döngüsüyle dönüşü cihazda sına. Ana aktörde tek sunum yap, kaynak görünümü altta koru. Dönüşte gözlemi kaldır. İstek kimliği veya oturum değişirse geç yanıtla gezinme yapma.
3. Görüntüleme skor göndermez. S44’te gösterilen Apple oyuncusuna ve yerel toplamına onay geldikten sonra [GKLeaderboard.submitScore](https://developer.apple.com/documentation/gamekit/gkleaderboard) çağır. Gönderimden önce etkin oyuncu ve kayıt sürümünü tekrar doğrula. Oturum değişirse eski isteği bırak. Kimlik veya takma adı oyun kaydına yazma.
4. Ağ döndüğünde otomatik gönderim veya eski isteği kör tekrar yok. Kesinleşmeyen yanıtta Apple sıralamasını sonraki açık istekte denetle. Apple’ın kabul ettiği puanı uygulama yerel sıfırlamayla silemez. Yerel kaydı değiştirilmiş cihazlarda güvenilir puan doğrulaması sınırlıdır. Sunucusuz yarışa ekonomik ödül bağlama.

**Kayıt ayrımı.** İlk kurulumda progressionEpoch = 1. S66 tek yerel işlemde sayacı artırır. Yıldız ve tamamlanan görevler, seri, Atlas, Mili ve kişisel rekorlar bu döneme bağlıdır. Yeni dönemde aynı bölümün ilk zaferi yine bir yıldız verir. Görev harcaması yalnız o dönemin yıldızlarını kullanır. Altın, stok, can ve dolum zamanı ile parasal ödül anahtarları dönemden bağımsızdır. Ana bölümün temel ödülü, varsa sipariş ve seri bonuslarını ilk ekonomik kapanışta tek paket olarak kaydet. Sıfırlama sonrası aynı paket tekrar kazanılamaz. Alan sandığını alan kimliğiyle, teslimatı mutlak bölüm kimliğiyle koru. Henüz alınmayan teslimatı S28’de sakla. Yeni dönemde eski ipucu, satın alma arayüzü veya tur yanıtı ekrana uygulanmaz. Geç gelen doğrulanmış Apple işlemi dönemden bağımsız olarak cüzdana ulaşır.

**Sıfırlama.** S45 → S65 → S66 → S67. Etkin turu önce kapat. Sistem ödeme ekranı açıkken veya yerel yazım sürerken aynı anda sıfırlama yapma. Ask to Buy yanıtı ya da internet bekleme. İki adımlı yerel onaydan sonra ana ilerleme, yıldızlar, görevler, Mili, favoriler ve yerel skorlar temizlenir. Altın, stok, ödeme kaydı ve önceden tüketilmiş ekonomik ödüller korunur. Kayıt hatasında tamamını geri al. Uygulamayı kaldırmak farklıdır. Cihazdaki tüm verilerin kaybına yol açabilir. Cihazlar arası kayıt aktarımı veya özel yedekleme yoktur. Bu cihazda birden fazla kişi oynarsa yerel rekor ortaktır. Gönderim öncesi hangi Game Center oyuncusuna yazılacağını açıkça göster.

## 10 · StoreKit ve iş modeli

Ücretsiz indirme ve iki isteğe bağlı tüketilebilir ürün önerisi. Ürünler [contract.json](data/contract.json) içinde, kimlikler taslaktır. Paket 1 “600 altın / 600 coins”, paket 2 “1.800 altın / 1,800 coins”. İki dildeki açıklamalar [ürün kayıtlarında](data/contract.json). [Apple alan sınırları](https://developer.apple.com/help/app-store-connect/reference/in-app-purchases-and-subscriptions/in-app-purchase-information/) gereği görünen ad 2–30, açıklama en çok 45 karakterdir. Fiyat noktaları ve ülke kapsamı sahibi tarafından belirlenecek. Fiyatı sabit metinle üretme.

1. S36 yerel dükkândır. İpucu, can ve devam için cihazda altın kullanılabilir. S85 ve S86 modelleri pakettedir. Bir keseyi veya sandığı çevirirken fiyat ya da satın alma isteği başlatma. Açıkça Fiyatı gör seçildiğinde ürünü yükle, S37’de geçerli Product.displayPrice göster. İnternet yoksa S36’ya dön ve para hareketi yapma. Fiyat bulunmazsa satış açma. Game Center oturumu satın alma koşulu değildir.
2. Kullanıcı onayı öncesi bağlantı yoksa S36’ya dön. Apple sayfası açıldıktan sonra ağ kesilirse sistem sunumunu zorla kapatma. Kontrol geri geldiğinde dükkâna dön. Ödeme gerçekleşmedi sözü verme. Belirsiz sonuçta ikinci satın alma önerme. [Apple’ın Ask to Buy rehberine](https://developer.apple.com/documentation/storekit/testing-ask-to-buy-in-the-sandbox-environment) göre ret bildirimi gelmeyebilir. StoreKit .pending döndürdüğünde S40 ile henüz altın eklenmediğini bir kez bildirip S36’ya dön. Bekleme durumu, borç, kalıcı engel veya S41’de hayalî işlem oluşturma. Daha sonra işlem gelirse doğrulama yolunu kullan.
3. Yalnız doğrulanmış StoreKit 2 işlemi için uygulama, ortam, ürün kimliği, miktar ve iptal durumunu denetle. Ortam ve işlem kimliği benzersizdir. Kredi ile teslim kaydını aynı yerel veritabanı işleminde yaz. Kalıcı başarıdan sonra finish çağır. Doğrulama veya yazma hatasında kredi ve finish yok. Aynı işlem yeniden gelirse ikinci kredi vermeden teslimi tamamla. [Apple işlem rehberi](https://developer.apple.com/documentation/storekit/finishing-a-transaction)
4. Açılışta arayüzü bekletmeden bir [Transaction.updates](https://developer.apple.com/documentation/storekit/transaction/updates) dinleyicisi ve [unfinished](https://developer.apple.com/documentation/storekit/transaction/unfinished) taraması ile teslimleri aynı yazıcıya aktar. Ekran iptali doğrulanmış teslimi yutmaz. Geri gelen bağlantıda kendiliğinden yeni ödeme başlatma. Ücretli altının süresi dolmaz. Oyun silinirse tüketilebilir bakiye geri getirilemeyebilir. Satın almadan önce açıkça göster. Sunucu olmadığı için eksiksiz iade bildirimi ve cihazlar arası uzlaşma garantisi yoktur.
5. Ürün başına Sandbox başarı, vazgeçme, Ask to Buy, ağ kaybı, doğrulanamayan yanıt, geç teslim, iade ve tekrar kurulum kanıtı hazırla. Fiyatı, makbuzu ve bağlı profili karşılaştır. [App Review 3.1.1](https://developer.apple.com/app-store/review/guidelines/)

## 11 · Gizlilik ve güvenlik incelemesi

| Veri | Önerilen işleme | Teslim öncesi karar |
|---|---|---|
| Oyun, Mili, favoriler, hareketler ve cüzdan | Yerel cihaz ve destekleniyorsa sistem yedeği | Dosya koruması ve yedekleme davranışını incele |
| Game Center puanı | Apple’a açık istek ve onayla puan, tablo ve Game Center oyuncusu | Oyuncu görünürlüğünü ve uygulamanın gerçekte aldığı verileri doğrula |
| Tüketilebilir ürün ve işlem kimliği | Apple ödemesi ve cihazda tekil teslim | Silme, tekrar kurulum ve saklama sınırlarını açıkla |
| Destek e-postası | Kullanıcının gönderdiği e-posta ve içerik | Amaç, alıcı ve saklama süresini doğrula |
| Site erişimi | GitHub Pages altyapı günlüğü | Web erişimini uygulamanın topladığı verilerden ayrı açıkla |

Ağ trafiğini temiz kurulumdan itibaren kayıt altına al. Her veri için amaç, bağlılık, alıcı, saklama ve silme kararıyla [App Privacy](https://developer.apple.com/app-store/app-privacy-details/) yanıtlarını eşleştir. Çevrimiçi kimliği anonim sayma. Üçüncü taraf SDK, zorunlu sebep API’leri, PrivacyInfo.xcprivacy ve Xcode gizlilik raporunu arşivden kontrol et. Takip ve reklam yok varsayımını ağ iziyle doğrula. Takip eklenirse ayrı izin ve politika değerlendirmesi yap.

[KVKK aydınlatma yükümlülüğü](https://www.kvkk.gov.tr/Icerik/6765/AYDINLATMA-YUKUMLULUGUNUN-YERINE-GETIRILMESI-HAKKINDA-KAMUOYU-DUYURUSU) kapsamında gerçek veri sorumlusu, veri akışı, amaç, hukuki dayanak, alıcı, yöntem ve hakları netleştir. Site ve destek sağlayıcılarının ülkesini, yurt dışı aktarım mekanizmasını, başvuru kanallarını ve çocuklara ilişkin yükümlülükleri pazara göre incelet. Plan metinleri yayıma hazır hukuk onayı sayılmaz.

## 12 · Üretim sırası ve kabul kapıları

| İş paketi | Somut teslim | Geçiş koşulu |
|---|---|---|
| A · Ürün ve sanat | Mekanik, hedef cihaz, pazar, isim ve ürün onayı, ilk üç pano, ilk alan katmanları, ses ve lisans kaydı | Eğitimin gözlem testi ve özgünlük incelemesi |
| B · İlk çalışan akış | S01–S13, S95–S98, saf pano modeli, kayıt ve geri alma, çizim denemesi | İlk bölüm, geçersiz hedef, zorla kapatma ve devam testi |
| C · İçerik ve ekonomi | 600 pano, 30 alan, 150 görev, seri, can, Atlas ve S99–S105 | Otomatik çözüm tekrarı, zaman sınırları, çift ödül önleme |
| D · Mili ve Ustalık | Altı evre, sekiz yuva, dolap, favoriler, yardımlar, yerel rekor ve Game Center | Uçak modu, iki farklı Apple oyuncusu, oturum değişimi ve iptal |
| E · Ticaret | StoreKit ürünleri, defter, bildirimler ve destek | Test mağazasında eksiksiz işlem matrisi |
| F · Dağıtım | Yerelleştirme, erişilebilirlik, TestFlight, gizlilik raporu, gerçek görüntüler ve inceleme bilgisi | Aşağıdaki listede tüm zorunlu maddelerin kanıtı ve sürüm sahibinin onayı |

Önerilen cihaz grupları iOS 17 çalıştıran küçük ekranlı iPhone SE, çentikli iPhone, Dynamic Island’lı Pro ve büyük ekranlı Pro Max. En eski desteklenen işletim sistemi ile o günün kararlı iOS sürümünü kapsa. Pil tasarrufu, yüksek ısı, telefon çağrısı, düşük boş alan, uzun Türkçe metin ve VoiceOver dene. Yarım saatlik döngüde bellek büyümesini ve GPU sürelerini Instruments ile kaydet. Sürüm adayı için çökme, ilerleme kaybı, yanlış ödeme ve erişilemeyen silme akışları engelleyicidir.

## 13 · Mağaza sayfası ve çekim planı

Ürün adı Milky Sort. Önerilen Bundle ID com.rethilion.milkysort ve SKU MS-IPHONE-001. Kategori Oyunlar, Bulmaca ve Gündelik. Uygunluk, marka, App Store ad müsaitliği ve hesap sahipliği henüz doğrulanmadı. [Yerelleştirilmiş kayıt](data/store.json) özel hesap bilgisi içermez.

### TR · Milky Sort

**Alt başlık**<br>
Renkli süt sıralama oyunu

**Tanıtım**<br>
İnternetsiz oyna, Mili’yi büyüt. İlk papatyadan güneş tacına, her yeni başarıda çiftliğini biraz daha kendin gibi yap.

**Anahtar sözcükler**<br>
zeka,mantık,sıralama,aroma,çilek,çiftlik,mandıra,dökme,katman,rahatlatıcı

**Açıklama**<br>
Çilekli sütü vanilyadan ayır, her kapta tek aroma topla ve yıldızlarınla mandıranı inşa et. 600 bölümü çevrimdışı oyna. Lezzet Atlası’nda 120 ürünü keşfet ve Mili’ye 30 müze kostümü kazandır.

İlk zaferinde Mili bir papatya kazanır. Artık şişe, poşet veya kutu sütle oynayabilirsin. Onu büyüt, aksesuarları birleştir, üç favori görünüm sakla ve ana turda sana yardımcı olacak yeteneğini seç. Bütün parçalar oynayarak açılır.

Ustalık turlarında yardımsız oyna ve en iyi puanını yükselt. İstersen internet varken Game Center sıralamasını aç veya App Store’dan altın paketi al. İlerleme ve oyun içi bakiye bu iPhone’da tutulur.

**Görsel başlıkları**<br>
Her kapta tek aroma · Mili ile büyü · Kendi tarzını yarat · Mandıranı kur · İnternetsiz oyna · Ustalık rekorunu kır

### EN · Milky Sort

**Alt başlık**<br>
Colorful milk sorting puzzles

**Tanıtım**<br>
Play offline and raise Mili. From her first daisy to a sparkling crown, every new milestone makes the farm a little more yours.

**Anahtar sözcükler**<br>
sort,pour,logic,farm,layer,brain,strawberry,dairy,relaxing,flavor,matching

**Açıklama**<br>
Separate strawberry and vanilla milk, sort one flavor into each container and use stars to build your dairy. Play all 600 levels, discover 120 treats and unlock 30 museum costumes for Mili offline.

After your first win, choose milk bottles, pouches or cartons. Give Mili her first daisy, watch her grow, mix accessories, save three favorite outfits and choose a skill to help you in the main levels. Every item unlocks through play.

Replay levels without aids in Mastery. When online, optionally open the Game Center leaderboard or buy coin packs from the App Store. Progress and game balances are stored on this iPhone.

**Görsel başlıkları**<br>
One container, one flavor · Grow with Mili · Make her look your own · Build your dairy · Play offline · Beat your best



| Sıra | Gerçek uygulamada çekilecek durum | Görüntü notu |
|---|---|---|
| 1 | S08, bölüm 18 | Üst sayı, tüm raflar ve üç araç okunur |
| 2 | S33 | Yirminci zafer ve yeni gövde |
| 3 | S57 | Şapka, süs, papyon ve yan eşya birlikte |
| 4 | S19 | Çilek görevinden sonra yeni dekor |
| 5 | S23 | Uçak modunda çalışan yerel hedefler |
| 6 | S71 | Kişisel rekor, özel oyuncu bilgisi görünmeden |

Öneri her dilde altı dikey kare, 1320 × 2868 px. Teslim gününde [Apple boyut tablosunu](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications) yeniden denetle. Bunları uygulama içinden çek. Galeri çizimleri mağaza ekran görüntüsü değildir. [İkon çalışması](assets/icon.png) 1024 × 1024 opak taslaktır. Finalde sistem maskesini, farklı görünümleri, küçük boyut ayrıntısını ve hakları kontrol et.

## 14 · App Store Connect kontrol listesi

Maddeler tamamlanmış iş iddiası taşımaz. Her biri için sürüm, sorumlu, tarih, kanıt ve geçiş durumu özel sürüm kaydına girilir. Apple’ın [güncel gereksinimleri](https://developer.apple.com/support/upcoming-requirements/) ve [inceleme kuralları](https://developer.apple.com/app-store/review/guidelines/) teslim günü yeniden okunur.

**[App Accessibility](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/manage-accessibility-nutrition-labels/).** Milky Sort → App Accessibility → iPhone altında her özellik için T01–T10’u ve Q95–Q108’i incele. [90 değerlendirme hücresinin](data/accessibility.json) başlangıç sonucu pending. Her cihaz, sürüm ve dil koşusu için yeni kanıt satırı oluştur. Yapı numarası, iPhone, iOS, dil, ayarlar, sonuç, tarih ve kanıt kimliği kaydedilir. Uygulanmayan bir sahne için gerekçeyi açıkla. Tek bir eksik veya başarısız yaygın görev o özelliğin beyanını bekletir. Test edilmeyen bir özelliğe otomatik olarak evet veya hayır deme. Şu anda yanıtlar boş. Özellikleri ve [erişilebilirlik adresini](accessibility.html) arşivdeki gerçek davranışla karşılaştır. Canlı sürümden önce yayınlanmış destek iddiası oluşturma. Sonraki yapı veya içerik değişikliğinde etkilenen kontrolleri yeniden yap.

☐ **G01 · Ürün** — Ad, marka, görsel, ses, font ve lisans hakları için araştırma ve kaynak kaydı oluştur. Rakip adlarını metadata içine ekleme.

☐ **G02 · Hesap** — Geliştirici üyeliği, geliştirici ekibi yetkileri, sözleşmeler, ücretli uygulama anlaşması, banka, vergi ve pazar bazlı tacir durumunu doğrula.

☐ **G03 · Kimlik** — Uygun Bundle ID, SKU, pazarlama sürümü ve artan derleme numarasını kaydet. Uygulama adı müsaitliğini App Store Connect içinde sınayıp karar kaydı tut.

☐ **G04 · Hedef** — iPhone, dikey yön, asgari sürüm, imza ve Game Center entitlement değerlerini arşivde doğrula. Gereksiz iCloud ve giriş yetkilerini çıkar.

☐ **G05 · Dağıtım** — iPad uyumluluk sunumu dahil gerçek davranışı dene. Mac ve Vision Pro kullanılabilirliğini kontrol et. Bölge, baz fiyat ve çıkış tercihini onayla.

☐ **G06 · SDK** — O gün izin verilen Xcode ve iOS SDK ikilisini Apple’ın Upcoming Requirements sayfasıyla karşılaştır. Yerel 27.2 kurulumu yayıma uygunluğu tek başına kanıtlamaz.

☐ **G07 · İçerik** — 600 bölüm, 30 alan, altı evre, 20 görünüm, 8 kaplama, 6 kaide, 152 parça, 120 keşif, 30 müze kostümü ve bütün sahneleri paketle. İlk açılışı uçak modunda yap, ilk ve son bölümü ağsız doğrula.

☐ **G08 · Yerelleştirme** — String Catalog, çoğul kuralları, sayı, fiyat, saat, ses ve ekran okuyucu metinlerini Türkçe ve İngilizceyle kontrol et. Eksik anahtar bırakma.

☐ **G09 · Sanat** — İkon kaynaklarını, açık ve koyu görünümü, ekran oranlarını, cam kenarlarını, cihaz belleği ve enerji tüketimini son yapıda denetle.

☐ **G10 · Çevrimdışı** — Temiz kurulumdan son göreve kadar ağsız test yap. StoreKit ve Game Center hata, iptal ve geç yanıtlarından sonra kaynak ekranı doğrula.

☐ **G11 · Gizlilik** — Gerçek veri envanteri, SDK beyanları, zorunlu sebep API’leri, izin metinleri, saklama, kullanıcı hakları ve uluslararası aktarımları onaylat.

☐ **G12 · Belgeler** — Destek, gizlilik, tercihler, koşullar, yaş ve erişilebilirlik metinlerini son sürümle eşleştir. Taslak ibaresini yalnız doğrulamadan sonra kaldır. Uygulama ve web içindeki bağlantıları bağımsız cihazda aç.

☐ **G13 · Yaş** — Apple anketinde Game Center sıralaması, kullanıcı etkileşimi, kontroller ve erişilebilen web içeriğini gerçek sürüme göre cevapla. Bölgesel sonuçları kontrol et.

☐ **G14 · Game Center** — Klasik Ustalık tablosunu oluştur, yüksek puan ve azalan sıra seç. İlk tabloyu sürümle aynı inceleme gönderimine bağla. Kimlik, aralık, yerelleştirme, sürüm ilişkisi, inceleme ve iki oyunculu test kanıtını doğrula.

☐ **G15 · Ticaret** — İki ürünün kimlik, tür, yerel başlık, açıklama, vergi kategorisi, satış ülkesi, fiyatı ve inceleme görselini doğrula. İlk ürünleri ilk sürümle ilişkilendir.

☐ **G16 · Sandbox** — Her ürün için iptal, onay bekleme, bağlantı kopması, yeniden başlatma, yerel doğrulama ve teslimin tekilliğini kontrol et. Yeniden kurulum sınırlamasını göster.

☐ **G17 · Erişilebilirlik** — App Store Connect → App Accessibility → iPhone. data/accessibility.json içindeki dokuz özelliği T01–T10 ile gerçek sürümde dene. Her özellik için Q95–Q108 kanıtını değerlendir. Yalnız tamamı doğrulananları işaretle, Accessibility URL ve oyuncu sayfasını kontrol et.

☐ **G18 · Uyum** — Şifreleme kullanımı ve dağıtım bölgelerine göre ihracat sorularını gerçek ikiliyle değerlendir. Üçüncü taraf içerik hakları ve bölgesel izin belgelerini gerekiyorsa sağla.

☐ **G19 · Kalite** — Q01–Q108 matrisinin her satırına yapı, cihaz, işletim sistemi, tarih, sonuç ve kanıt ekle. Kritik sorun kalmadığını doğrula.

☐ **G20 · Arşiv öncesi** — Sürüm yapılandırması, üretim adresleri, imza, simgeler, semboller, gizli veri taraması, çökme raporu ve dağıtım doğrulamasını tamamla. Burada yükleme yetkisi yok.

☐ **G21 · Beta** — Daha sonra yetkili yüklenen yapıda işleme durumunu, TestFlight iç ve gerekiyorsa dış beta incelemesini, deneme talimatını ve hata geri bildirimini kontrol et.

☐ **G22 · Mağaza** — TR ve EN isim, alt başlık, açıklama, anahtar sözcükler, tanıtım, gizlilik, destek ve pazarlama URL’lerini gir. Gerçek yapıdan alınmış altışar kare ekle.

☐ **G23 · İnceleme** — İletişim bilgilerini özel alana gir. Hesapsız ilk tur, Mili, Ustalık, Game Center ve gerçek para paketlerinin giriş yollarını gerçek sürüm üzerinden anlat.

☐ **G24 · Son kapı** — Doğru işlenmiş yapı, ürünler, yaş, fiyat, gizlilik ve içerik hakkı cevaplarını tekrar oku. Açık hata ve eksik alan yoksa imzalı onay kaydı al. İnceleme gönderimini başlatmadan dur.

[Yaş derecesi](https://developer.apple.com/help/app-store-connect/manage-app-information/set-an-app-age-rating/) · [İlk ürün gönderimi](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-an-in-app-purchase/) · [Alan sınırları](https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information) · [Gönderim sırası](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-an-app/)

**İnceleme notu taslağı.** İngilizce metni yalnız doğrulanan yapı ve erişim yollarıyla güncelle. Hesap, parola, anahtar, kişisel telefon ve iletişim ayrıntılarını açık depoya koyma.

> No game account is required. Start offline and tap 1 then 3, 2 then 1, 2 then 3 to clear the tutorial. Tap Mili, then Wardrobe, to try the daisy. Replay a cleared level in Mastery. Go online and tap Rankings to view the Game Center leaderboard or explicitly submit the best total. From level 6 the Shop offers two optional consumable packs through StoreKit. Offline attempts return to the previous local view. Progress and consumable balances are local to the device.

Son kontrol tamamlandığında dur. Bu görevin sınırı plan ve tasarımdır. Uygulama oluşturma, gerçek satış, arşiv yükleme ve incelemeye gönderme sonraki ayrı kararlardır.

## 15 · Kaynakların tasarıma etkisi

| Başvuru | Alınan fikir | Milky Sort kararı |
|---|---|---|
| [Royal Match](https://apps.apple.com/tr/app/royal-match/id1482155847?l=tr) ve [resmî yardım merkezi](https://dreamgames.helpshift.com/hc/en/3-royal-match/) | Ana ekran, yıldızlar, görevler ve koleksiyon | Yerel mandıra, Mili, tarif ve teslimat hedefleri. Tasarım değerleri bu projeye aittir. |
| [Canlar](https://dreamgames.helpshift.com/hc/en/3-royal-match/faq/5-lives/) | Beş can ve süreyle yenileme | Yerel 30 dakika, ücretsiz Ustalık turları |
| [Magic Sort](https://apps.apple.com/tr/app/magic-sort/id6499209744?l=tr) | Şişe silueti ve katmanların ayrışması | Mat aroma, şekil işaretleri ve öncelikli sipariş |
| [Goods Puzzle](https://apps.apple.com/tr/app/goods-sorting-e%C5%9Fle%C5%9Ftirme-oyunu/id6482849843?l=tr) | Yatay raf, gruplanan objeler, araç şeridi | Sınırlı sayıda şişe, sade sayaç ve iki aşamalı seçim |
| [Goods Sort](https://apps.apple.com/tr/app/goods-sort-dolap-oyunu/id1658958534?l=tr) | Hacim, parlak yüzey ve nesne derinliği | Yuvarlak cam, ahşap raf ve özgün Mili maskotu |

Üçüncü taraf oyunların görselleri, karakterleri, yazıları, sesleri veya özgün bölümleri pakete alınmadı. Görsel üretim istemleri [burada](data/art-prompts.txt), Nunito lisansı [burada](assets/OFL.txt). Ödül değerleri ve içerik üretim varsayımları referans oyunlara ait doğrulanmış sayılar olarak kullanılmamalı.

## 16 · Uygulama devri

[Model arşivi](Milky-Models.zip) · [Yerleşim matrisleri](data/mounts.json) · [Doğrulama raporu](data/fit-report.json) · [Lisanslar](THIRD-PARTY.txt)

[Düzenlenebilir tasarım yüzeyleri](artboards.html) · [24 maddelik yayın kontrolü](data/release.json) · [Dosya doğrulama listesi](manifest.json)

[Başlangıç talimatı](START.txt) → [sürüm ve kurallar](data/contract.json) → [Mili verileri](data/mili.json) → [ambalaj kuralları](data/packaging.json) → [tasarım değerleri](data/tokens.json) → [ekran sözleşmeleri](data/screens.json) → [bölümler](data/levels.json) → [alanlar](data/areas.json) → [arayüzler](data/interfaces.json) → [kabul testleri](data/acceptance.json) → [mağaza kaydı](data/store.json). Ekran başına okuma sırası amaç, görsel, eylem, kayıt ve istisna. Çelişkide kullanıcının son kararı, sonra sürümlü sözleşme, sonra metin ve en son örnek resim gelir. Değiştirilen kararın verisini, çizimini ve testini birlikte güncelle.

## 17 · Ekran dizini ve durum geçişleri

Aşağıdaki her satırın hedefi galerideki görseli ve durum örneğini açar. Durumu temsil eden örnek sayılar oturumlar arası kalıcı bakiye sayılmaz. Ekran adları uygulama içinde görünmek zorunda değildir.

### Başlangıç

#### [S01 · Milky Sort](screens.html#S01)

Kayıt sürümünü ve bekleyen işlemleri kontrol et. Yerel sürüm, son sağlam kayıt ve bekleyen tur aynı açılışta okunur. Sistem Launch Screen sabit, burası uygulama içindeki yükleme görünümüdür.

**İstisna** — İlk açılışta bile ağ, mağaza ve Game Center beklenmez.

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

İlerlemeyi sessizce sıfırlamadan kurtar. Bozuk dosyayı karantinaya al, doğrulanan yedeği yükle. Eski ilerleme kopyası güncel ekonomik defteri değiştirmez. Başarılı kurtarmada teslimleri ve tur kimliğini uzlaştır.

**İstisna** — Daha yeni şema varsa yazma yapma, destek ve sürüm bilgisi sun. İptalde dosyalar kalır.

[Yeniden dene → S01](screens.html#S01) · [Destek al → S47](screens.html#S47)

#### [S68 · İlk siparişin!](screens.html#S68)

İlk galibiyeti yeni ödül ve görev hedefiyle bağla. Bölüm 1 zaferini kaydet, başka iki ambalajı ücretsiz aç. İlk açılışı tekrar gösterme. Temiz kurulumda ilk galibiyet sonrası 550 altın ve 1 yıldız. Sıfırlama sonrası bir yıldız ver, daha önce kazanılan altını ve ödül satırını tekrarlama. Seri görünmez. Papatya otomatik olarak dolaba eklenir. S05 tasarımı bölüm 18 için örnektir.

**İstisna** — Kapanıp açılırsa aynı bölümü tekrar ödüllendirme. İlk görev düğmesi bölüm 2 açıldığında görünür.

[Mandıraya dön → S05](screens.html#S05) · [Ambalajları gör → S98](screens.html#S98) · [Mili’ye tak → S31](screens.html#S31)

### Siparişler

#### [S05 · Mandıra](screens.html#S05)

Tek dokunuşla sıradaki bölüme eriş. Tek aktif deneme varsa ana düğme Devam et olur. Her dönüşte cüzdan ve Mili tek kayıt sürümünden okunur.

**İstisna** — Kilitli özellik açılma bölümünü söyler. Sıralama bağlanamazsa bu ekranda kal.

[Bölüm 18 → S07](screens.html#S07) · [Görevler → S19](screens.html#S19) · [Hedefler → S23](screens.html#S23) · [Mili → S30](screens.html#S30) · [Ustalık → S24](screens.html#S24) · [Sıralama → S34](screens.html#S34) · [Dükkân → S36](screens.html#S36) · [Ayarlar → S42](screens.html#S42) · [Profil → S29](screens.html#S29) · [Canlar → S17](screens.html#S17) · [Ödüller → S28](screens.html#S28) · [Atlas → S26](screens.html#S26)

#### [S06 · İlk döküş](screens.html#S06)

Döküşün sonucunu ve ikinci hamleyi göster. 1→3 sonrası şişeler [CC,VVCC,VV]. Sekiz hamle kalır. Eğitim son iki hamleyi oyuncuya yaptırır.

**İstisna** — Bu tasarım bağlantısı iki adımı özetler. Uygulama otomatik çözüm veya atlama vermez.

[Son iki hamle → S68](screens.html#S68) · [Eğitimi tekrarla → S03](screens.html#S03)

#### [S07 · Bölüm 18](screens.html#S07)

Hedef, zorluk ve tur öncesi tercihi açıkla. Başlatırken tek tur kimliği ayır. Seçilen eşyayı ve can yeterliliğini ilk geçerli döküşte tekrar denetle.

**İstisna** — Tekrar dokunma ikinci tur oluşturmaz. Vazgeçme rezervasyonu serbest bırakır.

[Oyna → S08](screens.html#S08) · [Geri → S05](screens.html#S05) · [Can bitti → S17](screens.html#S17) · [Ek şişe seç → S51](screens.html#S51) · [Yetenek seç → S58](screens.html#S58) · [Özel sipariş → S69](screens.html#S69)

#### [S08 · Bölüm 18](screens.html#S08)

Aroma işaretleriyle kaynak ve hedef seç. Seçim geçicidir. Geçerli döküş, sayaç, varsa ek şişe tüketimi ve geri alma geçmişini birlikte kaydet.

**İstisna** — Hızlı ikinci komutu reddet. Arka planda işlemi bir kez tamamlayıp kaydedilen kareye dön.

[Şişe 3’ü seç → S09](screens.html#S09) · [Duraklat → S12](screens.html#S12) · [İpucu → S11](screens.html#S11) · [Hamle bitti → S14](screens.html#S14) · [Zafer → S13](screens.html#S13) · [Sıkışma → S16](screens.html#S16)

#### [S09 · Şişe seçildi](screens.html#S09)

Uyumlu hedefleri göster. 3 numara yükselir. 5 ve 6 numara uygundur. Aynı kaynağa dokunmak seçimi kaldırır.

**İstisna** — Boş kaynağa veya kapalı şişeye dokunulursa açıklama oku, işlem yazma.

[5’e dök → S10](screens.html#S10) · [Seçimi kaldır → S08](screens.html#S08) · [Hatalı hedef → S52](screens.html#S52)

#### [S10 · Döküş tamam](screens.html#S10)

İki ölçünün tek hamle olduğunu göster. 3→5 sonucunda CM ve NN kalır. 14 hamle. Geri al son döküşü ve hamleyi iade eder, ücretsiz hak turda bir, İkinci şans ile iki.

**İstisna** — Geçmiş boşalsa da ilk döküş ve şişe tüketimi kalıcıdır. Eşya iadesi veya ikinci ödül üretme. Hak bitince kontrolü devre dışı bırak.

[Geri al → S08](screens.html#S08) · [Bölümü bitir → S13](screens.html#S13) · [Duraklat → S12](screens.html#S12)

#### [S11 · İpucu](screens.html#S11)

Çözülebilir bir hamle göster. Geçerli pano sürümüne bağlı çözümün ilk hamlesini göster. İlk hak ücretsiz. Keskin göz etkinse ikinci hak da ücretsiz. Sonra envanterden onayla.

**İstisna** — Arama süre aşımı, iptal veya eski sürümde ipucu eksilmez. Çıkmaz kesinleşirse S16.

[Göster → S09](screens.html#S09) · [Vazgeç → S08](screens.html#S08)

#### [S12 · Mola](screens.html#S12)

Turdan çıkma ve devam etme sonuçlarını ayır. Seçimi temizle, sahneyi durdur. Devam aynı turu ve kalan hamleyi yükler.

**İstisna** — Sistem kesintisi kayıp sayılmaz. Geri dönüş hedefi her zaman ilgili tur kimliğidir.

[Devam et → S08](screens.html#S08) · [Çıkışı incele → S15](screens.html#S15) · [Ayarlar → S42](screens.html#S42)

#### [S13 · Sipariş hazır!](screens.html#S13)

Kazanımı göster ve sıradaki hedefi öner. Örnek normal tur ödülü. İlk zaferi ve ilgili defter kayıtlarını tek işlemde yaz. Son hamlede zafer önceliklidir.

**İstisna** — Eğitimde seri satırı gizlidir. Kapatmak yazılmış ödülü silmez, yeniden göstermek tekrarlamaz.

[Mandıraya dön → S05](screens.html#S05) · [Görev yap → S19](screens.html#S19) · [Seriyi gör → S22](screens.html#S22) · [Son bölüm → S27](screens.html#S27) · [Mili büyüdü → S33](screens.html#S33) · [Yeni eşya → S32](screens.html#S32) · [180. zafer → S79](screens.html#S79) · [360. zafer → S80](screens.html#S80) · [İmza ürünü açıldı → S100](screens.html#S100)

#### [S14 · Hamlen bitti](screens.html#S14)

Ücret ve ücretsiz vazgeçme yolunu yan yana sun. Sadece çözülebilir uzatmada ve kullanılmadıysa sun. 300 altın ve +5 hamle aynı işlemde.

**İstisna** — Yetersiz bakiye otomatik satın alma başlatmaz. İkinci bitiş veya çözümsüzlük S15/S16.

[300 altın harca → S08](screens.html#S08) · [Vazgeç → S15](screens.html#S15) · [Bakiye eksik → S74](screens.html#S74) · [Geri alma hakkı → S08](screens.html#S08)

#### [S15 · Turu bırak?](screens.html#S15)

Kesin kaybı açık onayla uygula. Kaynağa göre geri dönüş S12, S14 veya S16. Yalnız ilk döküşten sonra ve korumasızken can düşür.

**İstisna** — İlk döküş öncesi doğrudan ana sayfa. Koruma varsa metinde can kaybı gösterme. Çift onay tek sonuç.

[Tura dön → S12](screens.html#S12) · [Turu bırak → S18](screens.html#S18)

#### [S16 · Yol kapandı](screens.html#S16)

Çözümsüz panoda işe yaramayan ek hamle satma. Yasal ilerleme yok veya eksiksiz arama ile çözüm yok. Ücretsiz hak varsa geri alma öner.

**İstisna** — Süre aşımında çıkmaz ilan etme. Geri alma kullanılamıyorsa sebebini belirt.

[Geri al → S08](screens.html#S08) · [Çıkışı incele → S15](screens.html#S15)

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

[Normal bölüm sonucu → S13](screens.html#S13) · [Mola → S12](screens.html#S12) · [Hazırlık → S07](screens.html#S07)

#### [S74 · Altın yetmiyor](screens.html#S74)

Yetersiz bakiyede turu ve seçenekleri koru. Açık denemeye dokunma. Dükkânı kapatınca S14’e dön. Yeterli bakiye oluşsa da devamı yeniden onaylat.

**İstisna** — İptal veya bağlantı hatası yeni satın alma tetiklemez. Yerel dükkân kilitliyse yalnız tura dönüşü göster.

[Tura dön → S14](screens.html#S14) · [Dükkânı incele → S36](screens.html#S36)

#### [S96 · Poşetle ilk sipariş](screens.html#S96)

İlk bölümde iki döküşten sonraki plastik süt poşetlerini incele. Örnek daima poşet gösterir. 1→3 ve 2→1 sonrasında ilk poşet mühürlenir. 2→3 son hamledir.

**İstisna** — Örneği açmak görünüm tercihini, bölüm kaydını veya hamleleri değiştirmez.

[Ambalajı seç → S95](screens.html#S95) · [Sipariş hazır → S68](screens.html#S68)

#### [S97 · Kutu sütle ilk sipariş](screens.html#S97)

Kutunun saydam gövdesinde dört katmanı ve numaranın yanındaki onay işaretini gör. 1→3 ve 2→1 sonrasında ilk kutunun kapağı kapanır. Son hamle 2→3.

**İstisna** — Bu tasarım örneği tercih kaydetmez, ilerleme veya kilit açma işlemi yapmaz.

[Ambalajı seç → S95](screens.html#S95) · [Sipariş hazır → S68](screens.html#S68)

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

**İstisna** — 30. alanda yeni alan vaadi yerine tamamlandı yaz. Atlanan animasyon ödülü engellemez.

[Yeni alanı gör → S54](screens.html#S54) · [Mandıraya dön → S05](screens.html#S05) · [Son alan → S84](screens.html#S84)

#### [S54 · Alanlar](screens.html#S54)

Tamamlanan alanları ve sıradaki hedefi göster. Aktif alan sırayla açılır. Geçmiş sahneler salt okunur.

**İstisna** — Kilitli kart bir önceki alan koşulunu söyler. Önizleme ilerlemeyi değiştirmez.

[Görevleri gör → S19](screens.html#S19) · [Mandıraya dön → S05](screens.html#S05) · [Chapter seç → S82](screens.html#S82)

#### [S22 · Köpük serisi](screens.html#S22)

Kayıp riskini ve galibiyet bonusunu göster. Bölüm 4 ile başlar. Kesintisiz seriyi say, bonusu üçüncü basamakta sabitle.

**İstisna** — Devam satın alma seriyi korur. Kesin kayıp seriyi sıfırlar. Alıştırma etkilemez.

[Oyna → S07](screens.html#S07) · [Mandıraya dön → S05](screens.html#S05)

#### [S26 · Lezzet Atlası](screens.html#S26)

Mili’nin müzesinde dört ürünü incele. 5, 10, 15 ve 20. bölümlerin ilk zaferleri, dört ürün ve tek kostüm.

**İstisna** — Sonucu henüz yazılmayan keşif kapalı kalır. Ustalık kart vermez.

[Çilekli yoğurt → S99](screens.html#S99) · [Tüm salonlar → S105](screens.html#S105) · [Kilitli ürün → S104](screens.html#S104) · [Mandıraya dön → S05](screens.html#S05)

#### [S17 · Canların](screens.html#S17)

Çevrimdışı dolum veya ücretsiz tekrar seç. İlk eksilmeden itibaren her 30 dakikada bir can ver. Ücreti onay anında denetle.

**İstisna** — Sayaç dolduysa para düşme. Hiç bitmiş bölüm yoksa öğretici açıktır.

[Dolumu incele → S73](screens.html#S73) · [Ustalık turu → S24](screens.html#S24) · [Bekle → S05](screens.html#S05)

#### [S23 · Çiftlik hedefleri](screens.html#S23)

Süresiz yerel hedefleri göster. İlk geçiş sayısından ve keşiflerden türet. Saat veya dönem bitişi yok.

**İstisna** — Sayaç görüntüsü eskiyse kayıt revizyonundan yenile.

[Gelişime bak → S55](screens.html#S55) · [Teslimat yolu → S25](screens.html#S25) · [Lezzet Atlası → S26](screens.html#S26) · [Mandıraya dön → S05](screens.html#S05)

#### [S25 · Teslimat yolu](screens.html#S25)

İlk zaferleri küçük yerel ödüllere bağla. Her yirmilik grupta 5, 10 ve 20. ilk geçişte hak yaz. Hedef ilerlemesi kalıcı.

**İstisna** — Tekrarda ikinci hak yok. Bekleyen ödül bir sonraki gruba taşınır.

[Ödüllerim → S28](screens.html#S28) · [Hedeflere dön → S23](screens.html#S23)

#### [S28 · Ödüllerim](screens.html#S28)

Kazanılmış teslimatları yerelde al. Hak anahtarı mutlak bölüm numarası. Alındı bayrağı ve bakiye aynı yerel işlemde yazılır.

**İstisna** — Disk doluysa hak korunur ve tekrar dene gösterilir. Süre sonu yok.

[100 altını al → S56](screens.html#S56) · [Mandıraya dön → S05](screens.html#S05)

#### [S56 · Ödül teslim edildi](screens.html#S56)

Yazılan hareketi göster. Yalnız başarılı yerel kayıt sonrası kutla.

**İstisna** — İkinci dokunuşta bakiye artmaz.

[Ödüllerim → S28](screens.html#S28) · [Mandıraya dön → S05](screens.html#S05)

#### [S27 · Tüm bölümler bitti](screens.html#S27)

600 galibiyet sonrasında gelişimi sürdür. 600. ilk galibiyet son aksesuarı açar. Alanların son görevleri hâlâ yapılabilir.

**İstisna** — İnternet olmadan dolap, görevler ve tüm tekrarlar çalışır.

[Son evreyi gör → S81](screens.html#S81) · [Ustalık turu → S24](screens.html#S24) · [Mandıraya dön → S05](screens.html#S05)

#### [S29 · İlerlemem](screens.html#S29)

Oyuncunun kişisel istatistiklerini göster. Tek cihaz profili ve ilk geçiş toplamı. Kullanıcı adı, arkadaş listesi ve özel hesap yok.

**İstisna** — Game Center oturumu değişince yerel ilerleme değişmez.

[Ustalık → S24](screens.html#S24) · [Mili → S30](screens.html#S30) · [Mandıraya dön → S05](screens.html#S05)

### Dükkân

#### [S39 · Altınlar eklendi](screens.html#S39)

Tekil teslimi ve son bakiyeyi göster. Doğrulanmış işlem ve altın bu iPhone’a tek sefer yazılınca görünümü yenile ve işlemi bitir.

**İstisna** — Eski işlem yeniden gelirse yeni bakiye farkı veya kutlama üretme.

[Dükkâna dön → S36](screens.html#S36) · [Mandıraya dön → S05](screens.html#S05)

#### [S50 · Altın kullan](screens.html#S50)

Harcama öncesi toplamı ve kalanı göster. Yalnız S36 ipucu seçimi. 100 altını düş ve bir ipucu ekle. İptalde S36 aynı bakiyeyle açılır. Bakiye eksikse sadece inceleme ve iptal.

**İstisna** — Fiyat veya sürüm değişirse güncelle ve yeniden onay iste. Otomatik Apple ödemesi açma.

[100 altını onayla → S36](screens.html#S36) · [Altın eksik → S36](screens.html#S36) · [İptal → S36](screens.html#S36)

#### [S36 · Dükkân](screens.html#S36)

Yerel eşya ve çevrimiçi ödemeyi ayır. Yerel sekme ağsız çalışır. Apple fiyatları yalnız bağlantı ile ürünler yüklenince görünür. Normal girişte S05, S74 üzerinden girişte S14, S73 üzerinden girişte S17 dükkânın kapanış hedefidir. İçerideki işlem veya bağlantı hatası bu hedefi değiştirmez. Yeni harcama için onay gerekir.

**İstisna** — Kese ve sandık modelini çevirmek çevrimdışı çalışır. Fiyatı gör eyleminde bağlantı yoksa S36’ya dön.

[İpucu al → S50](screens.html#S50) · [Paketleri incele → S37](screens.html#S37) · [İşlemler → S41](screens.html#S41) · [İnternet yok → S48](screens.html#S48) · [Geri → S05](screens.html#S05) · [Keseyi çevir → S85](screens.html#S85) · [Sandığı çevir → S86](screens.html#S86) · [Tura geri dön → S14](screens.html#S14) · [Canlara geri dön → S17](screens.html#S17)

#### [S37 · 600 altın](screens.html#S37)

Tek kullanımlık ödeme niyetini doğrula. Product.displayPrice göster. 1.800 paketi aynı şablonu kullanır. Ödeme öncesi ağı ve ürün kimliğini tekrar kontrol et.

**İstisna** — Çevrimdışı veya erişilemeyen üründe sayfayı kapat, S36’ya dön. Ücret ve bakiye oluşturma.

[Apple ile onayla → S38](screens.html#S38) · [Vazgeç → S36](screens.html#S36) · [Bağlantı yok → S48](screens.html#S48)

#### [S38 · Ödeme sonucu](screens.html#S38)

Apple sistem sayfasından gelen sonucu yönet. Apple sayfası bir sistem yüzeyi. Doğrulanmış işlem gelirse bağlantı kesilmiş olsa bile tek teslim yapılır.

**İstisna** — Kaynak ödeme ise S36’ya, teslim denetimi ise S41’e geri dön. Ağ kaybında sonuç belirsizse yeniden satın alma önerme.

[Doğrulandı → S39](screens.html#S39) · [İstek iletildi → S40](screens.html#S40) · [İptal → S36](screens.html#S36) · [Hata → S41](screens.html#S41) · [Ağ kesildi → S48](screens.html#S48)

#### [S40 · İstek iletildi](screens.html#S40)

Apple isteğinden sonra oyuncuyu doğrudan dükkâna döndür. Tek seferlik bilgi. .pending sonucu altın vermez, sürekli bekleme durumu veya işlem satırı oluşturmaz. Sıfırlamayı engelleme.

**İstisna** — Ret bildirimi gelmeyebilir. Sonradan doğrulanan işlemi tek kez teslim et.

[Dükkâna dön → S36](screens.html#S36)

#### [S41 · İşlem geçmişi](screens.html#S41)

Geç ve eksik teslimi incele. Geçmiş yerel defterden gelir. Kontrol düğmesi yeni bir satın alma açmaz. Ask to Buy isteklerini listeleme. Doğrulanamayan teslimde teknik hata ve yeniden deneme göster.

**İstisna** — Doğrulanamayan işlem bitirilmez. İnternet yoksa geçmişe geri dön.

[Kontrol et → S38](screens.html#S38) · [Destek → S47](screens.html#S47) · [İade kaydı → S72](screens.html#S72) · [İnternet yok → S48](screens.html#S48) · [Geri → S36](screens.html#S36)

#### [S72 · İade kaydı](screens.html#S72)

İade ve satın alım geçmişini ayır. Yerelde yalnız doğrulanmış iptal veya geri alma bilgisini bir kez işle. Yeni kredi yazma.

**İstisna** — Tüketilebilir ürünün her iadesinin cihaza ulaşacağını varsayma. Bakiye otomatik eksiye düşmez.

[İşlemlere dön → S41](screens.html#S41) · [Destek → S47](screens.html#S47)

#### [S73 · Canları doldur](screens.html#S73)

Onaydan hemen önce dolumu ve tutarı doğrula. S17’de kaç can eksikse beşe tamamla. Örnek sıfır can içindir. Onay ve iptal sonrası sayaçları yeniden oku.

**İstisna** — Sayaç dolmuşsa para düşme. Miktar değiştiyse yeniden onay al. Paket almadan önce ayrı kullanıcı eylemi gerekir.

[500 altın kullan → S17](screens.html#S17) · [Vazgeç → S17](screens.html#S17) · [Yetersiz bakiye → S36](screens.html#S36)

### Ayarlar

#### [S49 · Erişilebilirlik](screens.html#S49)

Görünüm, hareket, altyazı ve betimleme ayarlarına ulaş. Şekil ve metin her zaman açık. Sistem tercihlerini izle, yardımcı teknoloji durumunu kaydetme.

**İstisna** — Tercihler değişirken seçili kap, hamle ve odak korunur.

[Görünüm ve yazı → S106](screens.html#S106) · [Ses ve altyazı → S107](screens.html#S107) · [Ayarlara dön → S42](screens.html#S42)

#### [S42 · Ayarlar](screens.html#S42)

Yerel tercih ve bilgi sayfalarını aç. Tercihler cihazda kaydedilir. Oyun hesabı, eşitleme veya bildirim izni yok.

**İstisna** — Moladan açıldıysa aynı tur ve mola görünümüne dön.

[Süt ambalajı → S95](screens.html#S95) · [Erişilebilirlik → S49](screens.html#S49) · [Kayıt → S45](screens.html#S45) · [Gizlilik → S43](screens.html#S43) · [Destek → S47](screens.html#S47) · [Kapat → S05](screens.html#S05)

#### [S43 · Gizlilik](screens.html#S43)

Yerel kayıt ile Apple hizmetlerini ayır. Sürümle gelen gizlilik ve koşul metinlerini internet olmadan aç.

**İstisna** — S02’den açılırsa oraya dön. Dış bağlantı çalışmazsa metin ve iletişim görünür kalır.

[Kayıt yönetimi → S45](screens.html#S45) · [Yardım → S47](screens.html#S47) · [Geri → S42](screens.html#S42)

#### [S45 · Cihaz kaydı](screens.html#S45)

Yerel kaydın sınırlarını belirt. Kayıt türü ve sürümünü göster. Ağ gerekmez.

**İstisna** — Bozuk dosyada yıkıcı işlem yapma, S04 ile kurtar.

[İlerlemem → S29](screens.html#S29) · [Sıfırlamayı incele → S65](screens.html#S65) · [Geri → S42](screens.html#S42)

#### [S65 · İlerlemeyi sıfırla?](screens.html#S65)

Silinecek ve korunacak kayıtları ayır. Sadece ilerleme, kombinler, kişisel rekorlar ve görevleri sıfırla. Yerel ekonomik defteri ayrı tut.

**İstisna** — Aktif tur, açık Apple ödeme ekranı veya yerel yazım sürüyorsa ertele. Aile onayı, ret bildirimi veya internet bekleme.

[Vazgeç → S45](screens.html#S45) · [Devam → S66](screens.html#S66)

#### [S66 · Son onay](screens.html#S66)

Geri alınamayan ilerleme kaybını teyit et. İlerleme dönemini artır ve yıldızları sıfırla. Altın, stok, can sayacı, kalıcı ödül ve işlem anahtarlarını koru. Hata halinde dönem de geri alınır.

**İstisna** — Hata veya iptalde önceki kayıt değişmez. Apple hizmetine silme komutu gitmez.

[Vazgeç → S45](screens.html#S45) · [Yerel ilerlemeyi sil → S67](screens.html#S67)

#### [S67 · Yeni başlangıç](screens.html#S67)

Başarılı sıfırlama sonrası sonucu açıkla. Başlangıç hibesi ve tüketilmiş işlem ikinci kez verilmez.

**İstisna** — Açılış yarıda kalırsa tutarlı kayıttan devam et.

[Başlangıç → S02](screens.html#S02) · [Geri → S42](screens.html#S42)

#### [S47 · Yardım](screens.html#S47)

Çevrimdışı kuralları ve adresleri göster. S03 yardım örneği salt okunur. E-posta veya dış web bağlantısı yalnız açık istekle denenir.

**İstisna** — Ağ yoksa uygulamada kal, adresi kopyalama olanağı ver.

[Eğitimi incele → S03](screens.html#S03) · [Ayarlar → S42](screens.html#S42) · [İnternet yok → S48](screens.html#S48)

#### [S48 · İnternet yok](screens.html#S48)

Bağlantı isteyen işlemi kapatıp geldiği ekrana dön. S48 bir bildirimdir. Yeni ekran ekleme. Saklanan yerel dönüş noktasına otomatik dön ve kısa mesajı seslendir.

**İstisna** — Apple onayı başladıysa ödeme iptal edildi deme. Sistem sayfasını zorla kapatma. Tekrar bağlanınca kendiliğinden ödeme veya puan gönderme.

[Dükkân örneği → S36](screens.html#S36) · [Mandıra örneği → S05](screens.html#S05) · [Defter örneği → S24](screens.html#S24) · [Rekor örneği → S71](screens.html#S71) · [İşlem geçmişi → S41](screens.html#S41) · [Yardım → S47](screens.html#S47)

#### [S95 · Süt ambalajı](screens.html#S95)

İlk bölümde bölgenin ambalajıyla oyna. Kazanınca şişe, poşet ve kutu arasında seçim yap. İlk zafer kaydedilene kadar bölgesel görünümü kullan. Sonrasında seçimi cihazda sakla. Elle seçim bölgeden önceliklidir. Önizleme örnekleri kilit açmaz.

**İstisna** — Geri dönmek tercihi korur. Yazma başarısızsa son kayıtlı seçime dön ve yeniden deneme sun. Açık turu değiştirme.

[Ayarlara dön → S42](screens.html#S42) · [Poşet örneği → S96](screens.html#S96) · [Kutu örneği → S97](screens.html#S97) · [Panoya bak → S08](screens.html#S08)

#### [S98 · Ambalajlar açıldı!](screens.html#S98)

İlk sipariş sonrası ücretsiz seçenekleri göster. Bölüm 1 ilk kez kazanıldığında S68 kartından erişilir. Bölgeye göre gelen ambalaj seçili kalır. S95’te değiştirilebilir.

**İstisna** — İptal tercihi değiştirmez, kilitleri kapatmaz ve ödülü yinelemez. Bu ekranı galeriden açmak bölüm kazanmak sayılmaz.

[Ambalajı seç → S95](screens.html#S95) · [Şimdi değil → S05](screens.html#S05)

#### [S106 · Görünüm ve yazı](screens.html#S106)

Sistem görünümünü izle. Aydınlık, koyu ve daha yüksek kontrastlı örnekleri karşılaştır. Bu bağımsız örnekte gövde yazıları iki katına çıkar. Üretimde yazı tercihini küçültme. Sistem AX5’te içerik kayar.

**İstisna** — Kapatırken seçimi koru. Yazma hatasında son sağlam tercihe dön ve yeniden dene.

[Pano önizlemesi → S108](screens.html#S108) · [Erişilebilirliğe dön → S49](screens.html#S49)

#### [S107 · Ses ve altyazı](screens.html#S107)

İlk siparişi eşzamanlı altyazı ve sesli betimlemeyle incele. Sistem altyazı ve betimleme ayarını ilk açılışta ve değiştiğinde uygula. Çevrimdışı yerel dille oynat.

**İstisna** — Sesi durdur veya çık. Kaynak açılamazsa metni koru, eksik betimleme doğrulamasını beklet.

[Sahneyi oynat → S108](screens.html#S108) · [Erişilebilirliğe dön → S49](screens.html#S49)

#### [S108 · Pano önizlemesi](screens.html#S108)

Koyu görünüm, büyüyen yazı ve sıralı kap betimlemelerini oyundan bağımsız dene. Şekil ve isimle seç. Etiket, doluluk, üstten alta katmanlar ve hedef durumu birlikte verilir.

**İstisna** — Örnek oyun kaydını değiştirmez. Kullanıcı durdurunca ses ve bekleyen bildirimler kesilir.

[Sahneyi durdur → S107](screens.html#S107) · [Erişilebilirliğe dön → S49](screens.html#S49)

### Mili

#### [S30 · Mili’nin bahçesi](screens.html#S30)

İneğin büyümesini ve görünümünü birlikte göster. Kalıcı kıyafeti, etkin yeteneği ve farklı kazanılmış bölüm sayısını yerelden getir.

**İstisna** — Dışarı çıkmak gelişimi azaltmaz. Ağ veya saat gerekmez.

[Dolabı aç → S31](screens.html#S31) · [Yetenekler → S58](screens.html#S58) · [Gelişim → S55](screens.html#S55) · [Mandıraya dön → S05](screens.html#S05) · [Kombinler → S59](screens.html#S59) · [Mili’yi sev → S90](screens.html#S90)

#### [S31 · Mili’nin dolabı](screens.html#S31)

Sekiz yuvadan birine eşya tak veya çıkar. Takılı görünümden ayrı taslak oluştur. Aynı yuvada yeni seçim eskisinin yerini alır. Seçiliye yeniden dokunmak çıkarır.

**İstisna** — Kaydetmeden geri dönmek kalıcı görünüme dokunmaz.

[Üzerinde dene → S57](screens.html#S57) · [Kilitli eşya → S60](screens.html#S60) · [Kombinler → S59](screens.html#S59) · [Vazgeç → S30](screens.html#S30) · [İnekler → S76](screens.html#S76) · [Tek parça → S77](screens.html#S77) · [Kombin önerileri → S87](screens.html#S87) · [Tüm yuvalar → S78](screens.html#S78) · [Kaplamalar → S91](screens.html#S91) · [Kaide → S92](screens.html#S92)

#### [S32 · Yeni aksesuar](screens.html#S32)

İlerleme ile yeni açılan kişiselleştirmeyi kutla. Görünüm dolaba eklenmiştir. Kutlamayı atlamak eşyayı kaybettirmez.

**İstisna** — İki kez açıldığında aynı öğe çoğaltılmaz.

[Şimdi dene → S57](screens.html#S57) · [Sonra → S05](screens.html#S05)

#### [S33 · Mili büyüdü!](screens.html#S33)

20. zaferde görünür büyümeyi göster. Mevcut aksesuarları yeni evrenin bağlantı noktalarına taşı. Küçük modeli ve kombini sakla.

**İstisna** — Kapatıp açma ikinci kez ödül vermez. Hareketi azalt açıksa doğrudan son görünüm.

[Dolabı aç → S31](screens.html#S31) · [Sonraki evre → S61](screens.html#S61) · [Mandıraya dön → S05](screens.html#S05)

#### [S55 · Büyüme yolu](screens.html#S55)

Kalıcı gelişimi sayıyla ve görünümle anlat. En yüksek geçilen eşiği uygula. Önceki evreleri albümde görüntüleyebilirsin.

**İstisna** — Önizleme aşamayı geri almaz. Tekrar, satın alma ve başarısızlık sayacı değiştirmez.

[Genç Mili → S33](screens.html#S33) · [Yetişkin Mili → S61](screens.html#S61) · [Yetenekler → S58](screens.html#S58) · [Geri → S30](screens.html#S30) · [180 · Sürü rehberi → S79](screens.html#S79) · [360 · Vadi koruyucusu → S80](screens.html#S80) · [600 · Mandıra efsanesi → S81](screens.html#S81)

#### [S57 · Üzerinde dene](screens.html#S57)

Birden fazla parçayı aynı anda karşılaştır. Örnek 120 zaferi gösterir. Kaydet, türü, kaplamayı ve sekiz yuvayı tek seferde doğrulayıp yazar.

**İstisna** — Kilitli eşya varken kayıt kapalıdır. Başarısız yazımda taslak kalır.

[Kaydet → S30](screens.html#S30) · [Kombine ekle → S59](screens.html#S59) · [Vazgeç → S31](screens.html#S31) · [Yakından incele → S78](screens.html#S78)

#### [S58 · Mili’nin yetenekleri](screens.html#S58)

Turdan önce tek yardımı etkinleştir. Önceden açık bir beceri seçilmişse değiştir. Seçim yeni denemede sabitlenir.

**İstisna** — Ustalıkta etkiler kapalı. Açık denemenin ayarları değişmez.

[Etkinleştir → S62](screens.html#S62) · [Kapalı tut → S30](screens.html#S30) · [Vazgeç → S07](screens.html#S07)

#### [S59 · Kombinlerim](screens.html#S59)

Üç favori görünümü cihazda sakla. Yeni favoriye yalnız açık olan tür, kaplama ve sekiz yuvanın kimliklerini yaz. Kullan komutu taslağa yükler.

**İstisna** — Silinen bir içerik varsa yalnız ilgili alanı boşalt. Kombin yeteneği değiştirmez.

[Kullan → S57](screens.html#S57) · [Üzerine yaz → S63](screens.html#S63) · [Dolaba dön → S31](screens.html#S31)

#### [S60 · Henüz kilitli](screens.html#S60)

Hedefi göster, fiyat gösterme. Gelecek öğenin tek parça önizlemesini ve eşiğini göster. Kilidi açma yalnız yeni zaferde değerlendirilir.

**İstisna** — Kaydet, satış ve bildirim izni yok. Önceki kombin korunur.

[Bölüm oyna → S07](screens.html#S07) · [Dolaba dön → S31](screens.html#S31) · [Tek parçayı incele → S77](screens.html#S77)

#### [S61 · Mili yetişkin oldu](screens.html#S61)

60. zaferde yeni vücut ve yeni aksesuar göster. Eski kıyafetler yeni ölçeğe taşınır. Sonraki büyük hedef 90. zaferde Sakin adım.

**İstisna** — Süre geçmesi, kayıp veya uygulamayı kapatma evreyi değiştirmez.

[Sepeti dene → S57](screens.html#S57) · [Gelişim → S55](screens.html#S55) · [Mandıraya dön → S05](screens.html#S05)

#### [S62 · Keskin göz](screens.html#S62)

Yetenek etkisini uygulamadan önce anlat. 10. ilk zaferden itibaren kullanılabilir. Tur başında iki hak. Kullanılmayan hak taşınmaz.

**İstisna** — Arama başarısızsa hak eksilmez. Ustalıkta araçlar görünmez.

[Seçimi kaydet → S07](screens.html#S07) · [Vazgeç → S58](screens.html#S58)

#### [S63 · Kombini değiştir?](screens.html#S63)

Mevcut favoriyi koruyarak onay al. Yalnız seçilen yuva değişir. Aktif kıyafet için ayrıca Kaydet gerekir.

**İstisna** — Yazım hatasında eski favori ve taslak korunur.

[Vazgeç → S59](screens.html#S59) · [Üzerine yaz → S59](screens.html#S59)

### Ustalık ve Game Center

#### [S24 · Ustalık defteri](screens.html#S24)

Bitmiş bölümleri ücretsiz ve eşit şartlarda tekrarla. Yerel kişisel en iyileri topla. İnternetsiz tekrar serbest. İlerleme koşulu yalnız o bölümün tamamlanması.

**İstisna** — Ana tur açıksa önce onu sürdür veya tamamla. İlk bölüm bitmediyse eğitime yönlendir.

[Bölüm 3’ü oyna → S64](screens.html#S64) · [Sıralama → S34](screens.html#S34) · [Mandıraya dön → S05](screens.html#S05)

#### [S64 · Ustalık turu](screens.html#S64)

Yardımları kapatıp tur kurallarını göster. Özgün pano ve sınırıyla Ustalık denemesi oluştur. S75’te araçları gösterme.

**İstisna** — Kayıp ve bırakmada eski rekor kalır. Ücretli devam, ödül, seri ve Mili ilerlemesi yok.

[Başla → S75](screens.html#S75) · [Vazgeç → S24](screens.html#S24)

#### [S71 · Yeni rekor!](screens.html#S71)

Sadece iyileşen bölüm farkını ekle. Kalıcı rekor her bölümde en yüksek tek bitiriş. Hiçbir ağa yazmadan önce yerel sonuç gösterilir.

**İstisna** — Daha düşük tekrarda eski puan ve toplam korunur. Kayıt hatası puan göndermez.

[Deftere dön → S24](screens.html#S24) · [Game Center → S34](screens.html#S34)

#### [S34 · Game Center](screens.html#S34)

Apple’ın sıralamasını oyuncu isteğiyle aç. Bu yerel bilgilendirme kartı bağlantı varken görünür. Sıralama için GameKit oturum ve kısıt kontrolü yapılır.

**İstisna** — Çevrimdışıysa kartı açmadan önceki ekranda kal. Veri yokken sahte sıralama gösterme. Kapanışta S05, S24 veya S71’den hangisi çağırdıysa ona dön.

[Sıralamayı aç → S35](screens.html#S35) · [Puanımı gönder → S44](screens.html#S44) · [Geri → S05](screens.html#S05) · [İnternet yok → S48](screens.html#S48)

#### [S35 · Sıralamaya geçiş](screens.html#S35)

GameKit’in yerel sistem sunumunun sınırını göster. Bu bir geçiş çizimidir. Gerçek sıralama Apple arayüzünde açılır. Başarıyla kapandığında çağıran ekrana dön.

**İstisna** — İptalde tekrar giriş isteme. Hesap yoksa yerel oyunu koru. Kapanışta S05, S24 veya S71’den hangisi çağırdıysa ona dön.

[Kapat → S05](screens.html#S05) · [Oturum yok → S46](screens.html#S46) · [Bağlantı kesildi → S48](screens.html#S48)

#### [S44 · Puan gönder?](screens.html#S44)

Doğrulanmış Game Center oyuncusunu onayla. Sistem takma adını ve toplamı göster. İptal veya bağlantı kaybında S05, S24 ya da S71 kaynağına dön. Gönderimden hemen önce aynı oyuncu ve aynı revizyonu doğrula.

**İstisna** — Farklı hesaba otomatik aktarım veya yerel tekrar kuyruğu yok. Sonuç belirsizse yeniden sorgula. Kapanışta S05, S24 veya S71’den hangisi çağırdıysa ona dön.

[Onayla → S70](screens.html#S70) · [Vazgeç → S05](screens.html#S05) · [Hesap değişti → S46](screens.html#S46) · [İnternet yok → S48](screens.html#S48)

#### [S46 · Sıralama kapandı](screens.html#S46)

İptal veya hesap kısıtında oyuncuyu geri götür. Sistem akışından çıkınca açan yerel ekrana dön. Neden görünürse erişilebilir kısa bildirim ver.

**İstisna** — Hesap değişiminde eski oyuncunun callback sonucunu yok say. Yeniden giriş yalnız açık komutla. Kapanışta S05, S24 veya S71’den hangisi çağırdıysa ona dön.

[Önceki ekran → S05](screens.html#S05) · [Yerel defter → S24](screens.html#S24)

#### [S70 · Puan gönderildi](screens.html#S70)

GameKit yanıtı ile yerel puanı ayır. İşlem sonucu pozitifse onay ver. Sıra numarası yalnız Game Center’dan gelir.

**İstisna** — Hata veya zaman aşımında başarı gösterme. Yeni ödül verme. Kapanışta S05, S24 veya S71’den hangisi çağırdıysa ona dön.

[Sıralamaya bak → S35](screens.html#S35) · [Kapat → S24](screens.html#S24) · [İnternet yok → S48](screens.html#S48)

#### [S75 · Ustalık · Bölüm 3](screens.html#S75)

Çevrimdışı rekorda eşit koşullu panoyu göster. NVNC, VVCN, CVCN ve iki boş kap. 16 hamlede başla. 10 döküş ve 6 kalan hamle 160 puan getirir. Bitişte yalnız daha yüksek yerel sonucu yaz.

**İstisna** — Yeniden açılışta aynı tur ve pano. Bırakma ya da kayıp, canı ve kişisel en iyiyi değiştirmez. Yardım, ek hamle ve ücretli devam yok.

[Yeni rekor → S71](screens.html#S71) · [Eski rekor korundu → S24](screens.html#S24) · [Bırak → S24](screens.html#S24)

### Mili · 3B atölye

#### [S76 · İnekler](screens.html#S76)

Aynı Mili için farklı tüy, yüz ve boynuz seçenekleri sun. 20 görünümü eşik sırasıyla göster. Seçimi taslakta değiştir, aynı kombin ve gelişim evresini yeni beden bağlantılarına taşı.

**İstisna** — Kilitli tür yalnız önizlenebilir. İptal önceki türe döner.

[Üzerinde dene → S78](screens.html#S78) · [Dolaba dön → S31](screens.html#S31)

#### [S77 · Parça incele](screens.html#S77)

Aksesuarı yatay çevir ve yakından incele. Yerel modeli bağımsız bir köke al. Sürükleme açıyı değiştirir. Düğmeler 45 derece çevirir. Tak yalnız doğru yuvayı günceller.

**İstisna** — Kilitliyse Tak görünmez. Sürükleme iptalinde açıyı tut, ataleti sonlandır.

[Mili’ye tak → S78](screens.html#S78) · [Parçalara dön → S31](screens.html#S31) · [Kilit örneği → S60](screens.html#S60)

#### [S78 · Kombini incele](screens.html#S78)

Sekiz yuvayı aynı gövde üzerinde kaydetmeden önce denetle. Önizlemeyi değer kopyası olarak tut. Kaydet sırasında türü, kaplamayı, yuvaları ve güncel kilitleri bir işlemde doğrula. Kamera açısı kayda girmez.

**İstisna** — Çakışmada veya yazma hatasında taslağı koru ve yeniden deneme sun. Geri kaydırma iptaldir.

[Kaydet → S30](screens.html#S30) · [Vazgeç → S31](screens.html#S31) · [Kombine ekle → S59](screens.html#S59) · [Yakından bak → S88](screens.html#S88) · [Model açılamadı → S89](screens.html#S89) · [Üzerinde incele → S93](screens.html#S93)

#### [S79 · Sürü rehberi](screens.html#S79)

180. ilk zaferde üçüncü büyüme eşiğini kutla. Yetenek seçimini koru. Eski kıyafetlerin gövde, baş ve kuyruk matrislerini yeni evreye geçir.

**İstisna** — Tekrar turunda yeni evre açılmaz.

[Gelişime dön → S55](screens.html#S55) · [Dolabı aç → S31](screens.html#S31)

#### [S80 · Vadi koruyucusu](screens.html#S80)

360. ilk zaferde görünür bir değişimi sun. Kostümler yaş ile yeniden oturur. Geçerli türü zorla değiştirme.

**İstisna** — Sahne yüklenmezse ödülü bir daha verme. Yerel önizlemeye dön.

[Gelişime dön → S55](screens.html#S55) · [Kombinleri gör → S87](screens.html#S87)

#### [S81 · Mandıra efsanesi](screens.html#S81)

600. ilk zaferde Mili’nin son evresini göster. Son evreyi, taç hakkını ve ilk galibiyeti aynı kayıt işleminde yaz. Tacı yalnız taslak üzerinden tak.

**İstisna** — Tamamlanmamış alanlar erişilebilir kalır. Yeniden açılış ikinci bir ödül doğurmaz.

[Tacı dene → S78](screens.html#S78) · [Ustalık turu → S24](screens.html#S24) · [Gelişime dön → S55](screens.html#S55) · [Vitrin örneği → S94](screens.html#S94)

#### [S87 · Hazır kombinler](screens.html#S87)

Önceden uyarlanmış 19 görünümü incelet. Bir kombin yalnız tür ve sekiz parça birlikte açıksa tek taslağa uygulanır. Her parça ayrıca değiştirilebilir.

**İstisna** — Eksik öğe varsa en yüksek eşiği göster. Mevcut seçimin bir bölümünü silme.

[Kombini dene → S78](screens.html#S78) · [Dolaba dön → S31](screens.html#S31)

#### [S88 · Takı ayrıntısı](screens.html#S88)

Öne ve arkaya dönen takıda bağlantıyı denetle. Örnekte ayrı kamerayı takıya yönelt. Normal kadraja geçince yakınlaştırmayı sıfırla. Parçayı veya gövdeyi çevirirken montaj sabit kalsın.

**İstisna** — Küçük ekranda geri ve ortala her zaman erişilebilir.

[Bütünü gör → S78](screens.html#S78) · [Dolaba dön → S31](screens.html#S31)

#### [S89 · Görsel yüklenemedi](screens.html#S89)

Sahne açılamazsa dolabı ve seçimi koru. Görsel yükleme hatası cüzdan ve kıyafet kaydını etkilemez. Etkileşimsiz yerel örneği etiketle.

**İstisna** — Geç gelen yanıtın sahne kimliği güncel değilse sonucu bırak. Tüm oluşturma görevleri iptal edilebilir.

[Yeniden dene → S78](screens.html#S78) · [Dolaba dön → S31](screens.html#S31)

#### [S90 · Mili’yi sev](screens.html#S90)

Dokunmaya kısa bir tepkiyle karşılık ver. Hareketsiz dokunma blink veya baş eğme üretir. Yatay sürükleme ve dikey kaydırma sevme sayılmaz. Hiçbir ödül vermez.

**İstisna** — Hareketi Azalt açıkken metin ve sabit durum yeterli. Arka planda veya görünüm değişiminde animasyonu kes.

[Bahçeye dön → S30](screens.html#S30) · [Dolabı aç → S31](screens.html#S31)

### Chapter · Alan gezisi

#### [S82 · Bölüm alanları](screens.html#S82)

30 Chapter boyunca seviye grupları ve alan inşasını ayrı göster. Her kart kendi 20 bölümünü ve beş görevini gösterir. Alan inşası bir önceki alanın beşinci göreviyle açılır. Bulmaca ilerlemesi görev beklemez.

**İstisna** — Kilitli alanda görsel ve hedef görünür. Harcama ve ileri bölüme atlama kapalıdır.

[Alanı incele → S83](screens.html#S83) · [Haritaya dön → S54](screens.html#S54) · [Albümü aç → S84](screens.html#S84)

#### [S83 · Alanı incele](screens.html#S83)

Görev sonrasındaki değişimi yıldız harcamadan göster. Sahneyi tamamlanan görevlerden kur. Gelecek adım gerekiyorsa hayalet önizleme göster. Yıldız yalnız S19’da onayla düşer.

**İstisna** — Kilitli veya bitmiş alanda Görevlere git yerine Alanlara dön. İptal kalıcı durum yazmaz.

[Görevlere git → S19](screens.html#S19) · [Alanlara dön → S82](screens.html#S82)

#### [S84 · Alan albümü](screens.html#S84)

Bütün inşa görevleri bitince sahneleri yeniden gez. Son alandaki son görev de aynı sandığı yalnız bir kez verir. Görev kimliğiyle albümü yeniden kur.

**İstisna** — Son ana bölümde otomatik tamamlanmaz. Eksik görevler varsa S19’u göster.

[Alanları gez → S82](screens.html#S82) · [Mandıraya dön → S05](screens.html#S05)

### Dükkân · 3B ürün

#### [S85 · Altın kesesi](screens.html#S85)

İlk paketin miktarını ve modelini satıştan önce incelet. Kese modelini yerelden yükle. Döndürme ve kapatma StoreKit çağırmaz. Fiyatı gör ile bağlantı ve ürün kimliğini denetle.

**İstisna** — Ağ yoksa S36’ya dön. Tutar değişmez. Yerel harcama açıktır.

[Fiyatı gör → S37](screens.html#S37) · [Dükkâna dön → S36](screens.html#S36) · [Bağlantı yok → S48](screens.html#S48)

#### [S86 · Altın sandığı](screens.html#S86)

Büyük paketi ayrı ürün kimliğiyle incelet. S37 seçili ürün kimliğini ve 1.800 miktarını taşır. S39 miktarı doğrulanmış işlemin ürününden türetir.

**İstisna** — Yanlış ürün, zaman aşımı veya ağ yokluğunda fiyatı ve ödeme düğmesini kaldır. S36’ya dön.

[Fiyatı gör → S37](screens.html#S37) · [Dükkâna dön → S36](screens.html#S36) · [Bağlantı yok → S48](screens.html#S48)

### Mili · Görünüm ayrıntıları

#### [S91 · Takı kaplaması](screens.html#S91)

Metal ayrıntıları olan parçalarda ortak rengi önizlet. Açık kaplamayı taslağa al. Kaydetmeden önce kaplama eşiğini ve profil sürümünü yeniden denetle.

**İstisna** — Uygun metal detayı yoksa çıngırak örneğini öner. İptal önceki kaplamayı korur.

[Üzerinde dene → S78](screens.html#S78) · [Vazgeç → S31](screens.html#S31) · [Kilit örneği → S60](screens.html#S60)

#### [S92 · Hatıra kaidesi](screens.html#S92)

Mili’nin gelişimine göre değişen sergi kaidesini sun. Gösterme tercihini yerelde sakla. Kaideyi evreden türet. Sadece Mili ile birlikte göster.

**İstisna** — Kullanımdan kaldırılan kaide kimliği ilerlemeyi bozmaz. Ödeme ve yıldız harcaması yok.

[Kaideyi göster → S30](screens.html#S30) · [Vazgeç → S31](screens.html#S31)

#### [S93 · Üzerinde incele](screens.html#S93)

Takılı küpe ile kulak arasındaki bağlantıyı görünür kıl. Açıyı bağlı parçanın dünya konumuna göre güncelle. Tür veya evre değişirse yeni kulağı izle.

**İstisna** — Yuva boşalırsa yüzü göster. Geri dönmek hiçbir eşyayı kendiliğinden takmaz.

[Bütünü gör → S78](screens.html#S78) · [Tek parçaya geç → S77](screens.html#S77)

#### [S94 · Mili’nin vitrini](screens.html#S94)

Son zaferden sonra elde edilebilen bir koleksiyon örneği göster. Kaide, görünüm, kombin ve ilerleme ayrı kalır. Vitrin bir önizlemedir, oyuncunun seçimini değiştirmez.

**İstisna** — Alan albümü yalnız 150 görev tamamlanmışsa açılır. Aksi halde S54 üzerinden sıradaki görevi göster.

[Dolaba dön → S31](screens.html#S31) · [Alan albümü → S84](screens.html#S84) · [Sıradaki görev → S54](screens.html#S54)

### Lezzet Atlası

#### [S99 · Çilekli yoğurt](screens.html#S99)

Kazanılan bir ürünü her açıdan göster. Kart R1.2, ilk geçişten sonra tekrar incelenebilir.

**İstisna** — Sahne açılamazsa yerel görsel ve metni koru.

[Müzeye dön → S26](screens.html#S26) · [20. bölümden sonra → S100](screens.html#S100)

#### [S100 · İmza ürünü](screens.html#S100)

Dördüncü keşfi ve Mili kostümünü birlikte göster. Bölüm 20 zaferi kaydedilince dördüncü kart ve kostüm birlikte açılır.

**İstisna** — Atlamak kostümü ve ürünü geri almaz. Tamamlanmış görev gerekmez.

[Kupu hazırla → S101](screens.html#S101) · [Kostüme bak → S103](screens.html#S103) · [Sonra → S26](screens.html#S26)

#### [S101 · Kupu hazırla](screens.html#S101)

İsteğe bağlı karıştırma hareketini göster. Üç dokunuş ya da yatay sürükleme sonunda tadım. Performans ölçülmez.

**İstisna** — Yarım kalan sunum silinir. Hareketi Azalt ile üç adımlı sabit görseller.

[Karıştır → S102](screens.html#S102) · [Atla → S26](screens.html#S26)

#### [S102 · Tadım zamanı](screens.html#S102)

Mili’nin ürüne özel tepkisini göster. Kısa tadım bir kez oynar. Anlatımı ekranda tut.

**İstisna** — Ses ve hareket kapalıyken tepki yalnız yazıyla verilir.

[Kostüme bak → S103](screens.html#S103) · [Müzeye dön → S26](screens.html#S26)

#### [S103 · Müze kostümü](screens.html#S103)

Kostümü ana kombinden ayrı olarak göster. Önlük ve şapka müzeye özel tam görünüm. Normal yuva veya favorilere yazılmaz.

**İstisna** — Kapatınca Mili’nin önceki görünümü devam eder.

[Tekrar tattır → S102](screens.html#S102) · [Müzeye dön → S26](screens.html#S26)

#### [S104 · Sıradaki keşif](screens.html#S104)

Kilitli ürünü ve eşiği açıkla. Sonuç kaydedilene kadar ürün ve görünüm kilitli.

**İstisna** — Tekrar veya Ustalık skoru keşif açmaz. Kayda hata gelirse S04.

[Bölüm 18 → S07](screens.html#S07) · [Müzeye dön → S26](screens.html#S26)

#### [S105 · Mandıra müzesi](screens.html#S105)

İlerleme ile dolan salonlara göz at. Her salonda dört kaide. Yön düğmeleri ile salonu değiştir, ürüne dokun.

**İstisna** — 3B kullanılamıyorsa aynı sırayla küçük görselleri sun.

[Yoğurt salonu → S26](screens.html#S26) · [Mandıraya dön → S05](screens.html#S05)



## 18 · Kabul senaryoları

[3B denetim raporu](data/fit-report.json) görünürlük, temas ve konum testlerini ayırır. İkili parça kapsaması tüm sekizli kombinasyonların denenmesi anlamına gelmez. [Deneme matrisi](data/fit-matrix.json) her yuvadan tek parça seçen 361 satır içerir. Altı evre ve 20 görünümle 43.320 kombin oluşur. Her birini ayrıntılı modelde 72, sadeleştirilmiş önizlemede 12 açıdan taradık. Toplam 3.638.880 görünümde sınır kırpılması görülmedi. Her takılı parça en az bir açıdan seçilebildi. Sonrasında yedi elbisenin sırt şeridini düzelttik. Bu değişikliği altı evrede 798 kombin ve 57.456 ek görünümle kontrol ettik. Son 240 USDZ örneği Apple doğrulamasından ve macOS SceneKit ile çizim denemesinden geçti. Fiziksel iPhone ölçümleri bekliyor. Q40 içerik kontrolü geçti. 600 çözümde 12.063 geçerli döküş ve 120 doğru öncelikli aroma doğrulandı. Diğerleri uygulama üretildikten sonra çalıştırılacak testlerdir. Tasarım galerisini açmak bir cihaz testinin geçtiği anlamına gelmez.

| Test | Koşul | Eylem | Beklenen |
|---|---|---|---|
| [Q01](screens.html#S01) | Kayıt sağlam | İki kez aç | Tek yerel durum ve bir işlem dinleyicisi |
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
| [Q19](screens.html#S01) | Uçak modu, temiz kurulum | Eğitimi ve ilk 5 bölümü oyna | Giriş ve ağ zorunluluğu yok, papatya ile bere açık |
| [Q20](screens.html#S48) | Çevrimdışı, tur askıda | Gerçek para paketine dokun | Dükkâna hemen dön, tur ve bakiye korunur |
| [Q21](screens.html#S34) | Uçak modu, yerel defter açık | Sıralamayı aç | Deftere dön, Apple giriş penceresi veya otomatik gönderim yok |
| [Q22](screens.html#S36) | Ağ yok, 100 altın var | İpucu al | 0 altın ve +1 ipucu, StoreKit çağrılmaz |
| [Q23](screens.html#S38) | Satın alma iptal | Mağazaya dön | Eksiltme, ekleme veya otomatik tekrar yok |
| [Q24](screens.html#S40) | Onay bekliyor | Uygulamayı kapat, sonra Apple onay verir | Yalnız doğrulanmış teslimde +600 |
| [Q25](screens.html#S41) | Doğrulama başarısız | İşlem yeniden gelir | Altın ve finish yok, destek yolu açık |
| [Q26](screens.html#S39) | Altın yazıldı, finish öncesi kapanma | Aynı işlem iki kaynaktan gelir | Tek +600 ve teslim sonrası finish |
| [Q27](screens.html#S35) | Game Center giriş iptali veya kısıt | Sistem ekranından çık | Çağıran yerel ekrana geri dön, tekrar isteme |
| [Q28](screens.html#S44) | Gönderim onayı sırasında oyuncu değişir | Eski oyuncu sonucunu işle | Yeni oyuncuya gönderim ve eski başarı bildirimi yok |
| [Q29](screens.html#S71) | Önceki bölüm puanı 150 | 140, 160, 160 ile bitir | Toplama yalnız 10 eklenir, ödül ve can etkilenmez |
| [Q30](screens.html#S48) | Apple ödeme sayfası açık | Ağ kopar, sonuç sonra gelir | Güvenli dönüş, iptal iddiası yok, doğrulanırsa tek teslim |
| [Q31](screens.html#S49) | VoiceOver ve azaltılmış hareket | Dolabı gez ve eğitim oyna | Seçili parça, eşik ve hamle sonucu okunur |
| [Q32](screens.html#S08) | En küçük ekran ve uzun metin | 10 şişe ve büyük yazı | Örtüşme yok, her hedef en az 44 pt |
| [Q33](screens.html#S12) | 50 kez tur aç, dolabı kapat | Bellek ve kare sürelerini ölç | Sahne tutulmaz, StoreKit dinleyicisi bir adet |
| [Q34](screens.html#S31) | 1 zafer, papatya açık | Tak, vazgeç, tekrar tak ve kaydet | Vazgeçmede görünüm aynı, kayıt sonrası yeniden açınca takılı |
| [Q35](screens.html#S33) | 19 farklı zafer | 20. bölümü geç ve tekrar et | Tek büyüme, şapka açık, mevcut kombin yeni gövdeye taşınır |
| [Q36](screens.html#S61) | 59 zafer, kayıt hatası | 60. zaferi kaydet ve yeniden dene | Başarılı işlemde tek evre ve tek sepet |
| [Q37](screens.html#S58) | 10, 40 ve 90 farklı zafer | Yeteneği değiştir, ana tur ve ustalık aç | Ana tur tek beceri alır, ustalık hiç almaz |
| [Q38](screens.html#S59) | 600 zafer, üç dolu yuva | Üzerine yazmayı iptal et | Kombinler ve önceki kıyafet korunur |
| [Q39](screens.html#S66) | 8 yıldız, açık tur yok, yerel sıfırlama | İptal ve sonra onay | İptalde değişim yok. Onayda yıldız 8’den 0’a iner, altın, can sayacı, stok ve ödeme defteri korunur |
| [Q40](screens.html#S08) | Tüm 600 tahta | Çözümleri sırayla uygula | Her biri limit içinde, 120 özel sipariş ve 95.100 azami ustalık puanı |
| [Q41](screens.html#S40) | Apple isteği iletildi, ret bildirimi yok | Çevrimdışı sıfırla ve yeniden aç | Sıfırlama çalışır. Kalıcı bekleme, hayalî işlem ve kredi yok |
| [Q42](screens.html#S40) | Aile onayından önce sıfırla | 600 altın onayı sonradan iki kez ulaşır | Tek teslim ve finish, yeni ilerleme değişmez |
| [Q43](screens.html#S66) | İlk iki bölüm ve A1.1 önceden bitmiş | Sıfırla, iki bölümü geç, A1.1’i yap | Yıldız 0 → 2 → 0. Aynı altın veya başlangıç stoğu tekrar verilmez |
| [Q44](screens.html#S53) | Ek şişeyi seç, ilk döküşü yap | Geri al, kapat, aç ve bırak | Bir şişe ve bir can eksilir. Geçmiş boşken de tekrar şişe seçilemez |
| [Q45](screens.html#S71) | S05, S24 ve S71 üzerinden ayrı ayrı giriş | Ağ yok, iptal, hesap değişimi, okuma zaman aşımı ve kapanış | Her seferinde aynı kaynağa dön. Kayıt ve puan korunur |
| [Q46](screens.html#S73) | 0 can ve 1.250 altın | İptal et, yeniden aç ve iki kez onayla | İptalde değişmez. Onayda 5 can ve 750 altın. Zaten dolmuşsa ücret yok |
| [Q47](screens.html#S74) | Kalan 0 hamle, 299 altın ve kanıtlı devam | Dükkânı aç, çevrimdışı pakete dokun, geri dön | S36 ardından S14. Aynı tur, bakiye ve hamle. Otomatik işlem yok |
| [Q48](screens.html#S75) | Ustalık 3, 320 puan ve 0 can | İlkinde bırak, tekrar gir ve 10 döküşte bitir | İlkinde 320, başarıda 480. Yardım ve devam yok. Can ve Mili değişmez |
| [Q49](screens.html#S04) | Eski ilerleme kopyası, sağlam güncel ekonomik defter | Önce iptal et, sonra kurtar | İptalde veri kaybı yok. Güncel bakiye ve teslim anahtarları korunur |
| [Q50](screens.html#S41) | Kontrol sırasında ağ kaybı | Aynı teslimi iki kez al ve tekrar kontrol et | Geçmişe geri dön. Yeni satın alma ve çift kredi yok |
| [Q51](screens.html#S76) | Dört favori parça takılı | Türü değiştir ve vazgeç | Yuva kimlikleri, kalıcı tür ve evre korunur |
| [Q52](screens.html#S77) | Tek parça açık | Yatay sürükle, kes ve dikey kaydır | Açı korunur, atalet kesilir, kaydırma hiçbir parça takmaz |
| [Q53](screens.html#S78) | En küçük ve en büyük gövde | Her yuvadan birer eşya tak, dört açıya dön | Şapka, gözlük, küpe ve bileklik oturur. Kuyruk süsü yeni uca taşınır |
| [Q54](screens.html#S79) | 179 ana zafer | 180. ilk zaferden sonra aynı bölümü tekrarla | Tek büyüme ve tek boncuk |
| [Q55](screens.html#S80) | 359 ana zafer, favori seçili | 360. kayıt yazılırken bağlantıyı kes | Çevrimdışı büyüme tamamlanır. Favori aynı parça kimlikleriyle durur |
| [Q56](screens.html#S81) | 599 zafer | Son zafer, kapanış, yeniden aç ve Ustalık | 600 hak, tek güneş tacı, yinelenen altın yok |
| [Q57](screens.html#S82) | 20 zafer, 4 görev | 21. seviyeyi oyna, ilk alanı sonra bitir | Seviye açıktır. İkinci inşa alanı A1.5 sonrasında açılır |
| [Q58](screens.html#S83) | 3 görev bitti | 4. katmanı önizle, iptal et ve gerçek görevi iki kez onayla | Önizleme bakiyeyi değiştirmez. Onay yalnız 5 yıldız düşer |
| [Q59](screens.html#S84) | 600 zafer, 149 görev ve 6 yıldız | Son görevi iki kez tamamla ve yeniden aç | Sıfır yıldız, 150 görev ve tek sandık. Albüm 30 alan gösterir |
| [Q60](screens.html#S85) | 600 paketi, çevrimdışı | Kese modelini çevir, fiyatı iste | Paket önizlemesi ücretsiz. S36’ya dönüş, çağrılmış ödeme ve kredi yok |
| [Q61](screens.html#S86) | 1800 paketi | Çevir, fiyat değişirse iptal et. Sonra doğrulanmış teslimi tekrarla | İptalde değişim yok. Yeni onay ve doğrulanmış işlemden yalnız 1800 altın |
| [Q62](screens.html#S87) | 167 ana zafer | Yıldız gözlemcisi setini seç. 168. zaferden sonra yeniden dene | İlkinde taslak değişmez. İkincide sekiz parça ve Çimen birlikte denenir |
| [Q63](screens.html#S88) | Yakınlaştırılmış takı | Tüm modele dön ve cihazın metin boyutunu artır | Normal kadrajda model görünür. Yatay dönüş ve kapatma ulaşılabilir |
| [Q64](screens.html#S89) | Sahne yenileniyor | Çizim bağlamını kaybet, seçim değiştir ve kurtar | Yeni seçim durur. Eski sonuç atılır. Çift dinleyici ve ikinci kayıt yok |
| [Q65](screens.html#S90) | Hareketi Azalt ve VoiceOver açık | Bir kez dokun, sonra arka plana geç | Sabit tepki açıklanır. Açık zamanlayıcı, bakım borcu ve ödül yok |
| [Q66](screens.html#S31) | 47 zafer ve çıngırak | Gümüşü seç, 48. zaferden sonra tekrar dene | İlkinde renk kaydolmaz. İkincide çıngırağın metali değişir ve yün aynı kalır |
| [Q67](screens.html#S59) | Gül altın kaplamalı favori | Kombini çağır ve üzerine yazmayı iptal et | Kaplama ve tür geri gelir, ilk favori korunur, evre değişmez |
| [Q68](screens.html#S88) | Küpe ve kuyruk süsü takılı | Yakından modunda kategoriyi değiştir, döndür ve geri dön | Kamera ilgili bağlantıyı izler. Takılı kimlikler, işlem ve ücret aynı kalır |
| [Q69](screens.html#S78) | Kaide etkin, 179 zafer | Yeni ana bölüm kazan. Kapalı bağlantıda tekrar aç ve tek parça incele | 180’de Deniz kabuğu görünür. Tek parça ve paket incelerken kaide gizlenir |
| [Q70](screens.html#S76) | 569 zafer, sekiz yuva dolu | Nova görünümünü dene, 570. bölümden sonra uygula | Kilit önce korur. Açılınca küpe Nova kulağına oturur ve diğer yedi kimlik aynı kalır |
| [Q71](screens.html#S95) | Kayıtsız ilk açılış, uçak modu, Türkçe arayüz ve CA bölgesi | Eğitime gir | Otomatik açık, kesik köşeli poşet, konum izni ve servis çağrısı yok |
| [Q72](screens.html#S95) | Yeni kurulum veya önceki kayıtta tamamlanan bölüm yok | TR, IN, CA, US, DE ve belirsiz bölgeyi dene | Sırayla kutu, poşet, poşet, şişe, kutu ve şişe. Elle seçim kapalı |
| [Q73](screens.html#S95) | Bölüm 1 kazanılmış, CA bölgesi | Şişe seç, kapat, yeniden aç, bölgeyi değiştir ve tekrar CA yap | Elle seçilen şişe kalır. Otomatik seçilince poşet geri gelir |
| [Q74](screens.html#S95) | TR bölgesi ve bölüm 18 devam ediyor | Molada poşet ve şişe seç, sonra otomatiğe dön | Kutu geri gelir. Hamle, seçim geçmişi, envanter ve puan aynı kalır |
| [Q75](screens.html#S96) | İlk bölüm, iki döküş | VoiceOver ile ilk poşeti kontrol et ve 2→3 dök | İlk poşet kapalı, ikinci boşalır, üçüncü mühürlenir, tek zafer |
| [Q76](screens.html#S95) | Bölüm 1 kazanılmış, eksik veya tanınmayan görünüm | Yükle, sonra kaydetmeyi engelle ve görünümü değiştir | Otomatik başlar, hata ile son onaylı tercihe dönülür, ilerleme korunur |
| [Q77](screens.html#S08) | Döküş animasyonu veya kesinti sırasında otomatik mod, TR | Bölgeyi IN yap, tekrar etkinleştir | Animasyon bittiğinde güncel poşet görünümü, tek işlem, tek sayaç, ikinci ödül yok |
| [Q78](screens.html#S95) | Ayarlar moladan açıldı | Değiştirmeden geri dön, sonra ek kapla üç görünümü dene | Tercih korunur, ek kap aynı stoktan bir kez tüketilir, üç görünümde de 44 pt hedef |
| [Q79](screens.html#S03) | Bölüm 1 ilk kez başlıyor | Yanlış hedef seç, yarıda ayrıl ve örnek sonuç ekranını aç | Kilitler korunur. Can, stok ve ödül değişmez |
| [Q80](screens.html#S68) | İlk bölümde iki doğru hamle | Son döküşü tamamla, zafer kaydedildikten sonra yeniden aç | Diğer iki ambalaj bir kez ücretsiz açıldı. Otomatik görünüm korunuyor |
| [Q81](screens.html#S97) | Kutu örneği | Boş, kısmi ve dört eş ölçülü kapları kontrol et | Ön ve yan yüz saydam. Katmanlar net, kapak ve numaranın yanındaki işaret okunuyor. Üç ambalajda etiket yok |
| [Q82](screens.html#S98) | İlk zafer yazımı başarısız | Hata göster, yazmayı yeniden dene, ardından Ustalık modunda tekrar oyna | Onaydan önce kilit açılmaz. Tek zafer kaydı ve ödül. Tekrar oynama yeni hak üretmez |
| [Q83](screens.html#S95) | Kutu seçilmiş, ilk bölüm tamamlanmış | Bölgeyi değiştir, ilerlemeyi sıfırla ve yeniden aç | Sıfırlamaya kadar kutu korunur. Yeni başlangıçta yalnız güncel bölge ambalajı açık |
| [Q84](screens.html#S95) | Eski kayıtta geçerli poşet tercihi var | Bölüm 1 tamamlanmış ve tamamlanmamış kayıtları yükselt | İlk kayıtta poşet ve üç seçenek, ikinci kayıtta yalnız otomatik görünüm. Diğer tercihleri koru |
| [Q85](screens.html#S26) | 0…600 geçerli bölüm | Her ilk zaferden sonra Atlas’ı yeniden aç | Her beşinci bölümde tekil Rn.j, her 20’de bir look-n. 600’de 120 kart ve 30 görünüm |
| [Q86](screens.html#S104) | 19 ilk zafer ve yazma hatası | 20. bölümü bitir, S04 ardından yeniden dene | Yazımdan önce kilitli, başarıdan sonra tek kart ve kostüm. Kayıtta tekrar ödeme yok |
| [Q87](screens.html#S100) | A1.5 eksik, özel sipariş sırası yanlış | 20. bölümü kazan | R1.4 ve look-1 açık. Özel sipariş altını verilmez, yıldız harcanmaz |
| [Q88](screens.html#S101) | İmza açık | Hazırlığı atla, yarıda kapat, tekrar başlat | Kazanım korunur. Animasyon durur ve yeni denemede baştan başlar |
| [Q89](screens.html#S102) | Hareketi Azalt ve VoiceOver | Altı hareketi üç dokunuşla bitir | Ürüne özgü metin okunur. Zorunlu sürükleme yok |
| [Q90](screens.html#S103) | Özel kombin ve favoriler kayıtlı | 30 görünümü incele ve kapat | Evresi doğru, giyim baş ve gövdeyle hareket eder. Dolapta yeni yuva hakkı, favori veya tür değişikliği yok |
| [Q91](screens.html#S105) | İnternet yok | 30 salonu gez, 3B bağlamını kaybet, döndürme düğmesine dön | Yerel görseller ve erişilebilir kartlar çalışır. Ağ veya mağaza çağrısı yok |
| [Q92](screens.html#S99) | Eski kayıtta 17 zafer ve eski R1.1–R1.3 | Geçişi ve Ustalığı iki kez çalıştır | Üç yeni etiket doğru kimlikle görünür. Kostüm, yıldız ve para eklenmez |
| [Q93](screens.html#S26) | 600 zaferden sonra sıfırlama | Eski model yüklemesi geç ulaşır | Kilitler kapalı. Eski yanıt reddedilir. 20’ye yeniden gelince haklar açılır, eski ödemeler tekrarlanmaz |
| [Q94](screens.html#S105) | Hatalı katalog veya eksik dosya | Çakışan kimlik, yanlış eşik ve kayıp WebP dene | Yalnız ilgili yuva boş görünür. Sağlam kartlar ve ilerleme korunur |
| [Q95](screens.html#S03) | iPhone · VoiceOver · T01–T10 · TR/EN | Ekrana bakmadan başlık, durum, kaplar ve eylemler okunur. Odağı kaybetmeden oyna, pencereyi kapat ve kaldığın denemeye dön. | Tüm yaygın görevlerde bağımsız tamamlama. Sürüm ve cihaz kanıtı ekle. Eksik testte beyan verme. |
| [Q96](screens.html#S08) | iPhone · Voice Control · T01–T10 · TR/EN | Ekrana dokunmadan adlar ve numaralarla tüm etkin kontrolleri tetikle. Aynı adlı hedefleri ayır. Sürüklemenin yanında düğme sun. | Tüm yaygın görevlerde bağımsız tamamlama. Sürüm ve cihaz kanıtı ekle. Eksik testte beyan verme. |
| [Q97](screens.html#S07) | iPhone · Larger Text · T01–T10 · TR/EN | Varsayılan, %200, AX3 ve AX5 ile en dar genişlikte oyna. Satırlar uzasın, fiyat, onay ve kapatma kaybolmasın. | Tüm yaygın görevlerde bağımsız tamamlama. Sürüm ve cihaz kanıtı ekle. Eksik testte beyan verme. |
| [Q98](screens.html#S01) | iPhone · Dark Interface · T01–T10 · TR/EN | Açık ve koyu görünüm arasında ekran açıkken geç. Başlatma, pano, 3B arka plan, pencere ve hatalarda aydınlık parlamayı engelle. | Tüm yaygın görevlerde bağımsız tamamlama. Sürüm ve cihaz kanıtı ekle. Eksik testte beyan verme. |
| [Q99](screens.html#S08) | iPhone · Differentiate Without Color Alone · T01–T10 · TR/EN | Gri tonlarda yedi aromayı şekil ve adla ayır. Kaynak, hedef, kilit, başarı, hata ve zorluk metin veya farklı simge taşısın. | Tüm yaygın görevlerde bağımsız tamamlama. Sürüm ve cihaz kanıtı ekle. Eksik testte beyan verme. |
| [Q100](screens.html#S08) | iPhone · Sufficient Contrast · T01–T10 · TR/EN | Açık, koyu ve artırılmış kontrastta gerçek yüzeyi ölç. Metinde en az 4,5:1, büyük metin ve anlamlı grafiklerde en az 3:1. Saydamlığı azaltmayı da dene. | Tüm yaygın görevlerde bağımsız tamamlama. Sürüm ve cihaz kanıtı ekle. Eksik testte beyan verme. |
| [Q101](screens.html#S10) | iPhone · Reduced Motion · T01–T10 · TR/EN | Sistem tercihini hareket ortasında aç. Uçuş, dönme, parçacık, yakınlaşma ve otomatik kamera dursun. Sabit sonuç aynı kazancı göstersin. | Tüm yaygın görevlerde bağımsız tamamlama. Sürüm ve cihaz kanıtı ekle. Eksik testte beyan verme. |
| [Q102](screens.html#S02) | iPhone · Captions · T01–T10 · TR/EN | Sistem altyazısını açıp sesi kapat. Bütün konuşmalar ve anlamlı sesler aynı sahnede okunur. Atla, tekrar ve dil değişiminde eski satır kalmaz. | Tüm yaygın görevlerde bağımsız tamamlama. Sürüm ve cihaz kanıtı ekle. Eksik testte beyan verme. |
| [Q103](screens.html#S03) | iPhone · Audio Descriptions · T01–T10 · TR/EN | Sistem betimlemesiyle görmeden eğitim, görsel ipucu, ödül ve tadımı izle. Konuşma örtüşmesin. Atla ve kesinti sesi durdursun. | Tüm yaygın görevlerde bağımsız tamamlama. Sürüm ve cihaz kanıtı ekle. Eksik testte beyan verme. |
| [Q104](screens.html#S108) | İlk üç kap ve onuncu ek kap | Sesle veya dokunarak yanlış hedef, tekrar seçim, iptal ve doğru döküş | İlk üçünde hak düşmez. Sonuncuda tek hamle ve tek sonuç duyurusu |
| [Q105](screens.html#S107) | Ağ ve yerel konuşma sesi yok | Sahneyi başlat, kes, atla ve tekrar aç | Metin erişilebilir. Eski anlatım başlamaz. Sesli betimleme kanıtı beklemede kalır |
| [Q106](screens.html#S38) | Satın alma veya Game Center etkin | Vazgeç, çevrimdışına geç ve geciken sonucu gözle | Çağıran öğeye dön. Çift bildirim, çift kredi veya istenmeyen gönderim yok |
| [Q107](screens.html#S101) | Tadım veya Mili hareketi sürüyor | Hareketi Azalt ve kontrastı değiştir. Atla, geri dön | Hareket durur. Odak görünür, kilit ve kombin aynı. Eski replik okunmaz |
| [Q108](screens.html#S49) | TR/EN ve en büyük metin | Yazım hatasını, kapatmayı, geri açmayı ve ilerleme sıfırlamayı dene | Kayıt hatasında son sağlam tercihler geri gelir. Erişim ayarları ilerlemeden bağımsızdır |
