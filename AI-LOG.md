# Yapay Zekâ Kullanım Günlüğü

Kullanılan araç: Claude Code (Claude Opus 5.6)

## Kayıt 1: Gereksinim analizi, sayfa envanteri ve ajan kuralları

- **Tarih:** 25.12.2026
- **İstem (özet):** Proje gereksinim PDF'i verildi, hedef site olarak Koçtaş seçildi.
- **Üretilen çıktı:** `PLAN.md` (31 sayfalık envanter, render modları, bileşen ve API listesi) ve `AGENTS.md`.
- **Doğrulama:** Bu adımda kod yazılmadı, çalıştırılacak bir şey yoktu.
- **Bilinen eksik:** Ödeme adımları ve hesap içi sayfalar hedef sitede incelenmedi.
- **Değerlendirme:** Hedef siteyi (Koçtaş) öğrenci seçti. İçeriği belirsiz sayfaların kapsam dışı bırakılmasını doğru bulmadı; bu karar Kayıt 3'te değişti.
- **Elle yapılan düzeltmeler:** Yok; düzeltmeler ajana yaptırıldı.

## Kayıt 2: Nuxt 3 iskeleti

- **Tarih:** 25.12.2026
- **İstem (özet):** Node.js kurulduktan sonra proje iskeletinin kurulması istendi.
- **Üretilen çıktı:** Nuxt 3 + Pinia + TypeScript strict kurulumu, 4 layout, `error.vue`, `routeRules` ve her render modu için bir örnek sayfa (`/` SSR, `/kurumsal/hakkimizda` SSG, `/sepet` CSR).
- **Ajanın karşılaştığı sorunlar:** `seroval@1.9.7` paketi yeni yayımlandığı için indirilemedi (404); 22.12.2026 öncesi sürümler kuruldu. CSR sayfada başlık yüklenirken boş kalıyordu; varsayılan başlık eklendi.
- **Doğrulama:** `typecheck`, `build`, `generate` ve temiz kurulum (`npm ci`) hatasız.
- **Değerlendirme:** İskelet çalıştı. Öğrenci logo ve başlıklardaki "klonu" yazılarını istemedi, görünümün Koçtaş'a çok daha yakın olmasını istedi.
- **Elle yapılan düzeltmeler:** Yok; düzeltmeler ajana yaptırıldı.

## Kayıt 3: Header, footer, ana sayfa ve boş sayfalar

- **Tarih:** 25.12.2026
- **İstem (özet):** "Klonu" yazılarının kaldırılması, sayfanın Koçtaş'a neredeyse birebir benzemesi, içeriği belirsiz sayfaların boş olarak var olması istendi.
- **Üretilen çıktı:** Header, açılır kategori menüsü, mobil menü, footer, ana sayfanın tüm bölümleri ve bütün bağlantıların boş sayfaları. Görseller yer tutucu; ürün, marka ve yorumlar uydurma.
- **Ajanın hataları:** Belirsiz sayfaları önce kapsam dışı bıraktı, sonra bağlantılarını pasif yapmayı planladı; öğrenci düzeltti. Bir komutta yanlış klasöre dosya yazdı ve taşıdı.
- **Doğrulama:** 168 adres 200 döndü; `typecheck`, temiz kurulum, `build` ve `generate` hatasız; masaüstü, tablet ve mobil görünüm kontrol edildi.
- **Değerlendirme:** Öğrenci, fotoğraf yerine kullanılan ikonları benzerlik açısından yetersiz buldu; bunun üzerine Kayıt 4 yapıldı.
- **Elle yapılan düzeltmeler:** Yok; düzeltmeler ajana yaptırıldı.

## Kayıt 4: Görsel desteği

- **Tarih:** 25.12.2026
- **İstem (özet):** İkonların yerine gerçek fotoğraf kullanılması istendi. Öğrencinin aktardığına göre öğretim üyesi hedef sitenin görsellerine izin verdi.
- **Üretilen çıktı:** `assets/images` klasörüne listedeki adla konan fotoğraf, kod değişmeden ilgili yerde görünür (`utils/findImage.ts`).
- **Ajanın sınırı:** Koçtaş'ın telifli fotoğraflarını indirip kopyalamadı.
- **Doğrulama:** Slider, vitrin, ürün, kategori, kampanya ve blog için birer deneme görseliyle kontrol edildi; `typecheck` hatasız.
- **Değerlendirme:** Yöntem işe yaradı; Kayıt 9'daki 87 fotoğraf kod değişmeden yerine oturdu.
- **Elle yapılan düzeltmeler:** Yok.

## Kayıt 5: Express API ve örnek ürünler

- **Tarih:** 25.12.2026
- **İstem (özet):** Express API'nin ve ürünlerin yapılmasına başlanması istendi.
- **Üretilen çıktı:** 15 uçlu Express API, JSON verisi (143 ürün, 12 kategori, 34 marka), ortak tipler. Ana sayfa ve kategori menüsü API'ye bağlandı.
- **Tasarım kararı:** Kategori menüsü tarayıcıda yüklenir; böylece statik sayfaların build'i API açık olmadan da çalışır.
- **Doğrulama:** Uçlar, filtreler, hatalı parametreler ve menü bağlantıları için 56 kontrol geçti; `typecheck`, temiz kurulum, `build` ve `generate` hatasız.
- **Değerlendirme:** API ihtiyacı karşıladı. Sonraki adımlarda iki uç ve bir filtre daha gerektiği için uç sayısı 17'ye çıktı.
- **Elle yapılan düzeltmeler:** Yok.

## Kayıt 6: Listeleme ve ürün detay sayfaları

- **Tarih:** 25.12.2026
- **İstem (özet):** Kategori, ürün ve bunlar için gereken diğer parçaların yapılmasına başlanması istendi.
- **Üretilen çıktı:** Kategori, marka, kampanya, arama, ürün detay, markalar ve kampanyalar sayfaları; filtre paneli, sıralama, sayfalama, arama önerileri; sepet ve favori store'ları.
- **Tasarım kararı:** Filtreler adres çubuğunda tutulur; sayfa yenilenince veya bağlantı paylaşılınca aynı sonuç açılır.
- **Bulunan hata:** Tarayıcıda saklanan sepet, sayfa hazır olmadan okunduğu için hydration uyuşmazlığı oluştu. Okuma `onNuxtReady` sonrasına alındı.
- **Doğrulama:** Filtre, sıralama, sayfalama, öneri, sepete ekleme ve olmayan adresler (404) tarayıcıda denendi; `typecheck`, temiz kurulum, `build` ve `generate` hatasız.
- **Değerlendirme:** Listeleme doğru çalıştı. Hydration hatası yalnızca tarayıcı konsoluna bakınca fark edildi.
- **Elle yapılan düzeltmeler:** Yok.

## Kayıt 7: Ürün sayfasının tamamlanması

- **Tarih:** 25.12.2026
- **İstem (özet):** Ürün sayfasındaki eksik bölümlerin tamamlanması istendi.
- **Üretilen çıktı:** Çoklu görselli galeri, yorum listesi, kargo/mağaza teslim seçimi, son incelenenler, birlikte alınanlar, yapışkan sepet çubuğu, benzer ürün paneli. API'ye iki uç ve `ids` filtresi eklendi.
- **Tasarım kararı:** Seçenek, adet ve teslimat bilgisi sayfada tutulur; ürün özeti ve yapışkan çubuk aynı seçimi sepete ekler.
- **Öğrencinin kararı:** Ürün başına üç ayrı fotoğraf aranmaması, aynı görselin farklı arka planla da kullanılabilmesi istendi; ek fotoğraf yoksa ana görselin yakın çekimi ve renkli zeminli hâli gösterilir.
- **Örnek veri:** Yorumlar uydurmadır. "Birlikte alınanlar" sipariş geçmişi olmadığı için diğer kategorilerin çok satanlarından oluşur.
- **Doğrulama:** Bölümler masaüstü ve mobilde denendi; 56 API kontrolü, `typecheck`, `build` ve `generate` hatasız.
- **Değerlendirme:** Bölümler tamamlandı. Ürün açıklamaları şablondan üretildiği için birbirine benziyor.
- **Elle yapılan düzeltmeler:** Yok.

## Kayıt 8: Sepet ve ödeme adımları

- **Tarih:** 25.12.2026
- **İstem (özet):** Sepet ve ödeme sayfalarına başlanması istendi.
- **Üretilen çıktı:** Sepet, mini sepet, adres ekleme/düzenleme penceresi, kargo seçimi, kart formu, sipariş onayı; `useFormValidation`, `useCart`, `useOrders`; sepet boşken veya adres seçilmeden ilerlemeyi engelleyen iki middleware.
- **Tasarım kararı:** Tutarlar tek bir saf fonksiyonda hesaplanır (`utils/orderSummary.ts`). Sepet açılınca fiyat ve stok API'den yenilenir.
- **Güvenlik:** Ödeme simülasyondur ve sayfada bu yazılıdır. Kartın yalnızca son dört hanesi saklanır.
- **Doğrulama:** Tarayıcıda baştan sona sipariş verildi; hatalı promosyon kodu, boş adres formu, yanlış kart numarası ve geçmiş tarih denendi. `typecheck`, `build` ve `generate` hatasız.
- **Değerlendirme:** Akış baştan sona çalıştı. Adres ve siparişlerin tarayıcıda durması geçiciydi, Kayıt 10'da Firebase'e taşındı.
- **Elle yapılan düzeltmeler:** Yok.

## Kayıt 9: Fotoğrafların eklenmesi

- **Tarih:** 25.12.2026
- **İstem (özet):** Sitede kullanılacak fotoğrafların bulunması istendi.
- **Üretilen çıktı:** Wikimedia Commons'tan ücretsiz lisanslı 87 fotoğraf `assets/images` klasörüne eklendi; kaynak, fotoğrafçı ve lisans bilgisi `assets/images/KAYNAKLAR.md` dosyasında.
- **Öğrencinin kararı:** Seçilen liste indirmeden önce öğrenciye gösterildi ve onaylandı.
- **Düzeltme:** İlk listedeki iki slider fotoğrafı (`banner-b1`, `banner-b4`) kaynağı uygun bulunmadığı için, öğrencinin onayıyla başka fotoğraflarla değiştirildi.
- **Eksikler:** Dört ürüne uygun fotoğraf bulunamadı; bunlarda ikon görünür.
- **Doğrulama:** Ana sayfa, ürün ve liste sayfaları tarayıcıda denendi; `build` ve `generate` hatasız.
- **Değerlendirme:** Benzerlik belirgin biçimde arttı. İlk seçimde kaynağı uygun olmayan iki fotoğrafın çıkması, listenin önceden kontrol edilmesinin gerekli olduğunu gösterdi.
- **Elle yapılan düzeltmeler:** Yok.

## Kayıt 10: Giriş, üyelik ve hesap sayfaları

- **Tarih:** 25.12.2026
- **İstem (özet):** Giriş, üyelik ve hesap sayfalarına başlanması istendi.
- **Üretilen çıktı:** Giriş, üye olma, şifre sıfırlama; siparişler, sipariş detayı ve iptali, adresler, favoriler, değerlendirmeler, üyelik bilgileri; giriş penceresi, hesap menüsü; `services/`, `useAuth`, `useAddresses`, `useReviews`; `auth` ve `guest` middleware'leri; `firestore.rules`; deneme kullanıcısı için `npm run seed`.
- **Tasarım kararı:** Firebase'e yalnızca `services/` klasöründen erişilir. Misafirin sepeti tarayıcıda durur, girişte hesaptaki sepetle birleşir. Ödeme için üyelik gerekir.
- **Güvenlik:** Herkes yalnızca kendi kaydını okuyup yazabilir. Sipariş sonradan değiştirilemez, yalnızca hazırlanırken iptal edilebilir. Şifre sıfırlama, e-postanın kayıtlı olup olmadığını söylemez.
- **Bulunan ve düzeltilen hatalar:** Mobilde çıkış düğmesi yoktu; sipariş kartı mobilde taşıyordu; internet yokken listeler hata yerine boş görünebiliyordu.
- **Doğrulama:** Yerel Firebase emülatöründe 39 güvenlik kuralı denemesi geçti; üyelikten siparişe, yoruma ve çıkışa kadar akış tarayıcıda denendi. Gerçek Firebase projesinde ve Google ile girişte henüz denenmedi.
- **Değerlendirme:** Akış çalıştı ancak mobil ve bağlantı hataları ilk sürümde gözden kaçtı, denemede bulundu. Test aracı için önce uygun olmayan Java sürümü indirildi.
- **Elle yapılan düzeltmeler:** Yok.

## Kayıt 11: Hızlı bakış, bilgi sayfaları, testler ve belgeler

- **Tarih:** 25.12.2026
- **İstem (özet):** Öğrenci Firebase kurulumunu daha sonra yapacağını söyledi ve o sırada kalan işlerin tamamlanmasını istedi.
- **Üretilen çıktı:** `catalog` store'u, hızlı ürün önizleme penceresi, 8 bilgi sayfası, yenilenen hata sayfası, sayfa geçişi, 27 birim testi; README, rapor taslağı ve video planı.
- **Tasarım kararı:** Seçenek düğmeleri `VariantPicker` bileşenine ayrıldı; ürün sayfası ve hızlı bakış aynı bileşeni kullanır. Hızlı bakış düğmesi dokunmatik ekranda gizlidir, karta dokunmak ürün sayfasını açar.
- **Bulunan ve düzeltilen hata:** Bilgi sayfalarındaki yan menünün çerçevesi sayfa yoluna da uygulanıyordu.
- **Doğrulama:** Üretim sürümünde bağlantılardan ulaşılan 330 adres hatasız açıldı, olmayan adresler 404 verdi. Temiz kurulum, `typecheck`, testler, `build` ve `generate` hatasız.
- **Değerlendirme:** Zorunlu sayfa ve pencere listesi tamamlandı. Bilgi sayfalarının metinleri ajan tarafından yazıldı; Koçtaş'ın metinleri değildir.
- **Elle yapılan düzeltmeler:** Yok.

## Kayıt 12: Erişilebilirlik, hız ve savunma notları

- **Tarih:** 25.12.2026
- **İstem (özet):** Öğrenci Firebase kurulumuna kadar çalışmaya devam edilmesini istedi; konuları ajan seçti.
- **Üretilen çıktı:** "İçeriğe geç" bağlantısı, sayfa değişiminin ekran okuyucuya bildirilmesi, klavye odağını içeride tutan mobil menü, hareketi azaltma tercihine uyum, küçük slider görselleri, sıkıştırılmış JS/CSS; `SAVUNMA-NOTLARI.md`.
- **Doğrulama:** Sekiz sayfada isimsiz düğme, açıklamasız görsel ve etiketsiz alan bulunmadı. Mobil menü ve klavye kullanımı tarayıcıda denendi; `typecheck`, testler, `build` ve `generate` hatasız.
- **Değerlendirme:** Turuncu üzerine beyaz yazının kontrastı düşük; Koçtaş'ın rengine benzemesi için değiştirilmedi. Lighthouse puanı ölçülmedi.
- **Elle yapılan düzeltmeler:** Yok.

## Kayıt 13: Gerçek Firebase bağlantısı

- **Tarih:** 25.12.2026
- **İstem (özet):** Öğrenci Firebase projesini açtı, girişi etkinleştirdi ve kuralları yayınladı; ayar dosyasının doldurulmasını ve sitenin denenmesini istedi.
- **Üretilen çıktı:** `.env` içindeki dört web ayarını (tarayıcıya zaten giden, gizli olmayan değerler) öğrencinin isteğiyle ajan yazdı. Deneme hesabının şifresini öğrenci belirledi; ajana verilmedi. `npm run seed` çalıştırıldı.
- **Doğrulama:** Öğrenci tarayıcıda giriş yaptı. Adres, favori, sepet, sipariş verme ve iptal, yorum yazma ve silme gerçek projede denendi; hepsi çalıştı.
- **Değerlendirme:** Google ile giriş ve şifre sıfırlama e-postası gerçek projede denenmedi.
- **Elle yapılan düzeltmeler:** Firebase konsolundaki bütün adımları öğrenci yaptı.

## Kayıt 14: Şartların ve ekran boyutlarının denetimi

- **Tarih:** 25.12.2026
- **İstem (özet):** Öğrenci mevcut bölümlerin tamamlanmasını ve ödevdeki teknoloji yığınının kontrol edilmesini istedi.
- **Üretilen çıktı:** 26 adres telefon, tablet ve masaüstü genişliğinde tarandı; ödevdeki teknolojiler ve asgari sayılar koddan ölçüldü.
- **Bulunan ve düzeltilen hatalar:** Hesap sayfaları konsola sayfa geçişi uyarısı yazıyordu; boş sepette sayfa başlığı yoktu. İlk düzeltme yeni bir uyarı doğurdu, tekrar denenince görüldü ve giderildi.
- **Doğrulama:** Düzeltmelerden sonra sayfalar yeniden açılıp konsola bakıldı.
- **Değerlendirme:** Taşma, kırık görsel ve hidrasyon hatası bulunmadı; asgari sayıların hepsi karşılanıyor. Hesap ve ödeme sayfaları Koçtaş'ın üyelere açık ekranları görülmeden tasarlandı; öğrencinin göndereceği görüntülerle karşılaştırılacak.
- **Elle yapılan düzeltmeler:** Yok.

## Kayıt 15: Üyelik ve sepet ekranlarının benzetilmesi

- **Tarih:** 25.12.2026
- **İstem (özet):** Öğrenci Koçtaş'ta deneme hesabı açıp 12 ekran görüntüsü aldı; sayfaların bunlara göre yapılmasını ve farklı olanların değiştirilmesini istedi.
- **Üretilen çıktı:** Yeni hesap menüsü ve profil doluluk oranı, iki sütunlu üyelik formu, kupon sayfası, satıcıya göre bölünen sepet, "sepete eklendi" penceresi, üst menüde açılan hesap ve sepet panelleri, üyelik kutlama penceresi, altı yeni hesap sayfası.
- **Doğrulama:** Sepete ekleme, profil kaydı ve geçersiz tarih uyarısı tarayıcıda denendi. On beş adreste telefon genişliğinde taşma görülmedi. Testler (30), `typecheck`, `build` ve `generate` hatasız.
- **Değerlendirme:** Satıcı adları ve puanları örnektir. Satıcı soruları, satıcı değerlendirmeleri, montaj ve hijyen iadeleri sayfaları yalnızca boş durumu gösterir. Teslimat, kargo ve kart adımlarının görüntüsü olmadığı için bunlar karşılaştırılmadı. Üyelik penceresi yeni hesap açılarak değil, elle tetiklenerek denendi.
- **Elle yapılan düzeltmeler:** Yok.

## Kayıt 16: Boş sepet ve kalan sayfalar

- **Tarih:** 25.12.2026
- **İstem (özet):** Öğrenci boş sepetin görüntüsünü gönderdi, üstteki üç simgenin farklı göründüğünü söyledi ve yalnız başlığı olan sayfaların doldurulmasını istedi.
- **Üretilen çıktı:** Görüntüye göre boş sepet ve dolu simgeler; 26 sayfanın içeriği. Blog ve başvuru formu için üç yeni API ucu, hazır yanıt ve ürün aramasıyla çalışan asistan, günün ürünü, fatura sorgulama, usta arama, çerez tercihi.
- **Bulunan ve düzeltilen hatalar:** Boş sepetteki düğmeye başka bir kutunun stili de uygulanmıştı; ekran görüntüsünde fark edildi. Asistan uzun yanıtın sonuna kayıyordu.
- **Doğrulama:** 26 sayfa masaüstü genişliğinde açıldı; taşma ve konsol uyarısı yok. Başvuru formu, asistan, çerez kaydı ve fatura sorgulama denendi. Testler (32), `typecheck`, `build` ve `generate` hatasız.
- **Değerlendirme:** Bu sayfaların Koçtaş'taki hâlleri görülmeden, ajan tarafından yazıldı; düzenleri Koçtaş'tan farklı olabilir. Mobil görünümleri kontrol edilmedi.
- **Elle yapılan düzeltmeler:** Yok.

## Kayıt 17: Sayfaların Koçtaş'taki hâlleriyle karşılaştırılması

- **Tarih:** 26.12.2026
- **İstem (özet):** Öğrenci, görülmeden yazılan sayfaların Koçtaş'taki hâllerine ajanın bakmasını istedi; yalnız farklı olanların değil, eksik olanların da eklenmesi gerektiğini belirtti.
- **Yöntem:** Ajan yaklaşık 25 sayfayı tarayıcıda açıp ekranına baktı ve kurumsal menüdeki başlık ve bağlantı listesini okudu. API'lerine istek atılmadı, form gönderilmedi; logo, fotoğraf ve metin alınmadı. Kurumsal menü başlıkları benzer tutuldu, sayfa metinlerini ajan yazdı.
- **Üretilen çıktı:** Blog (slayt, arama, kategoriler, içindekiler), satıcı ol, toptan satış, B2B, Export, Fix, Yanı Başında, hizmetler, tedarikçi formu, e-arşiv, iletişim, markalar ve hata sayfası yeniden düzenlendi. Eksik olan 34 kurumsal alt sayfa, taksit seçenekleri, dört kısa oyun, başvuru sorgulama, çerez izni penceresi ve iki hesap sayfası eklendi.
- **Bulunan ve düzeltilen hatalar:** "Yanı Başında" ilk hâlinde mağazadan teslim sanılmıştı; aslında okullarla ilgili bir programdır, sayfa baştan yazıldı. Hizmetler sayfasındaki soru balonları ve tedarikçi formunun geniş alanları bozuktu; ekran görüntüsünde görüldü.
- **Doğrulama:** Yeni sayfaların hepsi açıldı. Formlar, oyunlar, blog araması, çerez izni ve e-arşiv denendi. 21 sayfada telefon genişliğinde taşma yok. Testler (32), `typecheck`, `build` ve `generate` hatasız.
- **Değerlendirme:** Koçtaş'ta kataloglar sayfası açılmıyor (404); usta bul, asistan ve bilgi toplumu başka sitelere gidiyor. Bu yüzden bu dördü karşılaştırılamadı. Canlı yayın ve ödeme adımları da görülmedi.
- **Elle yapılan düzeltmeler:** Yok.

## Kayıt 18: Teslim öncesi eksik kontrolü

- **Tarih:** 26.12.2026
- **İstem (özet):** Öğrenci her şeyin eklenip eklenmediğinin ve her butonun bir işe yarayıp yaramadığının kontrol edilmesini istedi.
- **Yöntem:** Ajan sitedeki 372 iç bağlantıyı açtı, butonları kodda taradı ve Koçtaş'ın ana sayfa, kategori, ürün listesi, ürün ve mağaza sayfalarına tarayıcıda baktı.
- **Üretilen çıktı:** Geri sayımlı haftalık fırsat kutusu, konum seçme penceresi, alt kategorileri satır satır gösteren ana kategori sayfası, "Mağaza Bul" düzeni, renk ve "Yeni Ürün" filtreleri eklendi. Alt menüdeki sosyal medya simgeleri bağlantı değildi, bağlandı.
- **Bulunan ve düzeltilen hatalar:** Bozuk bağlantı çıkmadı. Kaydırılacak ürün yokken görünen oklar gizlendi; ana kategoride "Temizle" listeden çıkarıyordu.
- **Doğrulama:** Yeni bölümler tarayıcıda denendi. Testler (35), `typecheck`, `build` ve `generate` hatasız.
- **Değerlendirme:** Kategori satırlarında alt başlık yerine o kategorinin ürünleri görünür; örnek veride üçüncü kategori düzeyi yoktur. Konum penceresinde ilçe ve mahalle listeden seçilmez, yazılır. Koçtaş'ın ödeme adımları yine görülmedi.
- **Elle yapılan düzeltmeler:** Yok.

## Kayıt 19: Kundu, logo ve yukarı çıkma düğmesi

- **Tarih:** 26.12.2026
- **İstem (özet):** Öğrenci Koçtaş'ın Kundu sayfasıyla projedeki asistanı yan yana gösterdi; adının, logosunun ve açılan sayfanın aynı olmasını, Koçtaş logosunun düzeltilmesini ve sağ altta yukarı çıkma düğmesi bulunmasını istedi.
- **Üretilen çıktı:** Asistan sayfası, kendi menüsü olan Kundu sayfasına dönüştü: dört konu, hazır sorular, tarayıcıda saklanan sohbet geçmişi. Koçtaş logosu SVG olarak yeniden çizildi. Yukarı çıkma düğmesi artık yalnız ana düzende değil, bütün sayfalarda ve daha erken görünür.
- **Bulunan ve düzeltilen hatalar:** Konuya tıklanınca sohbet açılmıyordu; kayıtlı sohbetler ikinci kez okunup yenisini siliyordu. Testlerde değil, tarayıcıda denenince görüldü.
- **Doğrulama:** Hazır soru, ürün arama, sohbet geçmişi ve eski `/asistan` adresinin yönlendirmesi denendi. Testler (35), `typecheck`, `build` ve `generate` hatasız.
- **Değerlendirme:** Kundu görseli öğrencinin ekran görüntüsünden kesildiği için küçüktür. Koçtaş'taki sohbet ekranı görülemedi, çünkü sayfa insan doğrulaması istedi; sohbetin görünüşü ajanın tasarımıdır. Konu yanıtlarını ajan yazdı.
- **Elle yapılan düzeltmeler:** Yok.

## Kayıt 20: Alt menü logoları, QR kod ve tanıtım yazısı

- **Tarih:** 26.12.2026
- **İstem (özet):** Öğrenci en alttaki banka kartı ve uygulama mağazası logolarının düzeltilmesini, QR kod konmasını ve ana sayfadaki tanıtım yazısının Koçtaş'taki gibi uzun ve açılır olmasını istedi. Sonra Yaşayan Evler Blog logosunun da benzemediğini söyledi.
- **Üretilen çıktı:** 11 kart, üç uygulama mağazası, beş sosyal medya, Koç ve B&Q logosu basit SVG şekilleriyle çizildi. Alt menüye ve giriş sayfasına QR kod eklendi. Tanıtım yazısı altı başlığa çıkarıldı; devamı "Daha fazla göster" ile açılır. Yaşayan Evler Blog logosu blog sayfasında ve ana sayfada yeniden çizildi, Google giriş simgesi renklendirildi.
- **Doğrulama:** QR kod okuyucuyla denendi, mobil uygulama sayfasının adresini veriyor. Masaüstü ve telefon genişliğinde alt menüye bakıldı. Testler (35), `typecheck`, `build` ve `generate` hatasız.
- **Değerlendirme:** Logolar yaklaşık çizimlerdir, yazı tipleri asıllarıyla aynı değildir. Tanıtım metnini ajan yazdı; kuruluş yılları Koçtaş'ın sayfasından alındı. Koçtaş'ta QR kodun altında resmî kayıt (ETBİS) ibaresi vardır; bu proje kayıtlı olmadığı için yazılmadı.
- **Elle yapılan düzeltmeler:** Yok.

## Kayıt 21: Slider arka planı

- **Tarih:** 26.12.2026
- **İstem (özet):** Öğrenci ekran görüntüsü atıp ana sayfadaki slider'ın etrafına Koçtaş'taki "KOÇTAŞ'TA VAR YA!" yazılı kaplamanın eklenmesini istedi.
- **Üretilen çıktı:** `HeroPattern` bileşeni eklendi. Yazılar SVG eğrileri üzerinde (`textPath`) akar.
- **Doğrulama:** Aynı pencere genişliğinde Koçtaş'ın sayfasıyla yan yana bakıldı. Testler, `typecheck`, `build` ve `generate` çalıştırıldı.
- **Değerlendirme:** Koçtaş'ın resim dosyası indirilmedi, desen yeniden çizildi. Yazı tipi yakındır, aynısı değildir. Telefonda gösterilmez.
- **Elle yapılan düzeltmeler:** Yok.

## Kayıt 22: Slider, rozetler ve canlı yayın logosu

- **Tarih:** 26.12.2026
- **İstem (özet):** Öğrenci, ajanın ekran görüntüsünde fark ettiği üç şeyin yapılmasını istedi: "koçtaş live" logosu, slider'da 10 slayt ve ürün rozetleri.
- **Üretilen çıktı:** Logo ve rozetler SVG olarak çizildi. Slider 10 slayta çıktı; fotoğrafın yanına renkli başlık alanı kondu. "Koçtaş Öneriyor" ve "Peşin Fiyatına 7 Taksit" rozetleri eklendi.
- **Doğrulama:** Koçtaş'ın sayfasıyla yan yana bakıldı, telefon genişliği denendi. Testler, `typecheck`, `build`, `generate` ve bağlantı denetimi çalıştırıldı.
- **Değerlendirme:** Rozetler örnek veridir: puan, fiyat ve yorum sayısına göre dağıtıldı, birkaçı elle değiştirildi. Yeni dört slayt projedeki fotoğrafları kullanır.
- **Elle yapılan düzeltmeler:** Yok.

## Kayıt 23: Tanıtım yazısı

- **Tarih:** 26.12.2026
- **İstem (özet):** Ana sayfanın altındaki yazının Koçtaş'takiyle aynı olması istendi.
- **Üretilen çıktı:** Öğrencinin Koçtaş'tan alıp verdiği metin yerleştirildi, 11 bağlantı projedeki kategorilere yönlendirildi.
- **Doğrulama:** Açılıp kapanması denendi; testler ve bağlantı denetimi hatasız.
- **Değerlendirme:** Metin Koçtaş'a aittir; ajanın Kayıt 20'de yazdığı metnin yerine geçti.
- **Elle yapılan düzeltmeler:** Metni öğrenci sağladı.

## Kayıt 24: Gereksinim belgesiyle son karşılaştırma

- **Tarih:** 26.12.2026
- **İstem (özet):** Öğrenci, teknoloji kurallarına ve belgedeki isteklere uyulduğunun kontrol edilmesini istedi.
- **Üretilen çıktı:** Giriş, kayıt, sepet ve şifre sıfırlama sayfalarına açıklama ve Open Graph etiketleri, günlüğe eksik başlıklar eklendi.
- **Doğrulama:** Asgari sayılar, açık `any` kullanımı, bileşen bağımlılık yönü ve render modları koddan ölçüldü. Testler, `typecheck`, `build` ve `generate` hatasız.
- **Değerlendirme:** Teknik şartlar karşılanıyor. Logolar ve tanıtım yazısı belgedeki telif notundan ayrılıyor; öğrenci, öğretim üyesinin buna sözlü izin verdiğini aktardı.
- **Elle yapılan düzeltmeler:** Yok.

## Kayıt 25: Mağaza haritası, Hizmetlerimiz ve Satıcı Ol

- **Tarih:** 26.12.2026
- **İstem (özet):** Öğrenci mağaza sayfasında harita istedi; hizmet görsellerinin ve Satıcı Ol içeriğinin Koçtaş'takine benzemediğini söyledi.
- **Üretilen çıktı:** OpenStreetMap kareleriyle çalışan `StoreMap.vue`, 16 örnek mağaza, StockSnap'ten beş ücretsiz fotoğraf, çizilmiş yüzler ve resimler. Başlıklar, sorular ve sıralama Koçtaş'takine göre düzenlendi.
- **Bulunan ve düzeltilen hatalar:** Seçilen mağazanın iğnesi büyümüyor, sürüklenen harita fareyi geriden izliyordu.
- **Doğrulama:** Üç sayfa tarayıcıda Koçtaş'ınkiyle karşılaştırıldı, telefon genişliği denendi. Testler (36), `typecheck`, `build`, `generate` ve bağlantı denetimi çalıştırıldı.
- **Değerlendirme:** Koçtaş'ın fotoğrafları alınmadı, benzerleri kullanıldı; açıklama ve yanıtlar yeniden yazıldı. Mağaza adresleri örnek, konumlar yaklaşıktır.
- **Elle yapılan düzeltmeler:** Yok.

## Kayıt 26: Ödeme düğmesi ve Koçtaş Live

- **Tarih:** 26.12.2026
- **İstem (özet):** Öğrenci kart bilgilerini girince siparişi tamamlayamadığını, Koçtaş Live sayfasının benzemediğini ve kampanya başlığının "Mega Haftasonum Fırsatları" olması gerektiğini bildirdi.
- **Üretilen çıktı:** Koçtaş Live sayfası baştan yazıldı: yayın kapağı, ürün ve yorum sekmeleri, dikey video kartları (`LiveCover.vue`, `LiveClip.vue`). Başlık düzeltildi.
- **Bulunan ve düzeltilen hatalar:** Sözleşme onaylanmadığında uyarı ekranın dışında çıkıyor, düğme çalışmıyor gibi görünüyordu. Eksik bilgi artık düğmenin altında yazar ve ilgili alana gidilir.
- **Doğrulama:** Boş formla, onay kutusu işaretsizken ve eksiksiz bilgiyle denendi; deneme siparişi onay sayfasına ulaştı. Testler, `typecheck`, `build`, `generate` ve bağlantı denetimi çalıştırıldı.
- **Değerlendirme:** Hatayı öğrenci kullanırken fark etti; önceki denemelerde kutu hep işaretlendiği için görülmemişti. Sayfada gerçek video yoktur.
- **Elle yapılan düzeltmeler:** Yok.

## Kayıt 27: Teslimat aşamaları ve ürün değerlendirme

- **Tarih:** 26.12.2026
- **İstem (özet):** Öğrenci yorum ve puanı yalnızca satın alanların verebilmesini, siparişlerin 5'er saniyelik aşamalarla kendiliğinden teslim edilmesini istedi.
- **Üretilen çıktı:** `currentOrderStatus`, `useOrderStatus`, `combineRating`, `ProductReviews.vue`; ürün sayfasına "Ürünü Değerlendir" düğmesi.
- **Karar:** Durum Firestore'a yazılmaz, sipariş saatinden hesaplanır. Böylece güvenlik kuralları değişmedi. "Teslim Aldım" düğmesi seçeneği elendi.
- **Doğrulama:** Deneme siparişi tarayıcıda yaklaşık 5 ve 10. saniyede ilerledi; 1 yıldızlı yorum 4,5 olan ortalamayı 3,3 yaptı. Üç yeni birim testi yazıldı.
- **Değerlendirme:** Satın alma ve teslim şartı yalnızca arayüzde denetlenir. İptal süresi 5 saniyeye indi; öğrenci bunu kısa bulunca ilk aşama 10 saniyeye çıkarıldı.
- **Elle yapılan düzeltmeler:** Yok.
