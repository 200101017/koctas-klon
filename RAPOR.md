# Dönem Projesi Raporu: Koçtaş Ön Yüzü

**Öğrenci:** ........................ **Numara:** ................ **Ders / Dönem:** ........................

## Proje

Koçtaş'ın internet sitesinin ön yüzü Nuxt 3, Vue 3, TypeScript ve Pinia ile yeniden geliştirildi. Ürün, kategori, marka ve
kampanya verisi Express ile yazılan 17 uçlu yerel bir API'den gelir. Üyelik, sepet, favori, adres, sipariş ve yorumlar
Firebase'de tutulur. Projede 60 sayfa, 4 layout, 88 bileşen, 10 Pinia store ve 4 route middleware vardır.

Herkese açık sayfalar sunucuda (SSR), bilgi sayfaları build sırasında (SSG), sepet ve hesap sayfaları tarayıcıda (CSR) oluşturulur.

## Karşılaşılan zorluklar

**Sepet ile sunucu çıktısının uyuşmaması.** Misafirin sepeti tarayıcıda saklanır, sunucu bunu bilmez. Sepet sayfa hazır olmadan
okunduğunda sunucunun ve tarayıcının ürettiği HTML farklı oldu (hydration uyuşmazlığı). Okuma, sayfa hazır olduktan sonraya alındı.

**Misafir sepetinin hesaba geçmesi.** Giriş yapınca tarayıcıdaki sepet hesaptakiyle birleşir. Tarayıcıdaki kopya
silinmeseydi sonraki girişte ürünler iki kez eklenirdi; bu yüzden birleştirmeden sonra temizlenir.

**Güvenlik kuralları.** Firebase'e tarayıcıdan erişildiği için güvenliği arayüz değil kurallar sağlar. "Kullanıcı yalnızca kendi
kaydına erişir" ve "sipariş yalnızca hazırlanırken iptal edilebilir" gibi kurallar yerel emülatörde 39 denemeyle doğrulandı.

**İnternet kesintisi.** Firestore bağlantı yokken hata vermek yerine boş liste döndürebiliyordu; kullanıcı siparişlerinin
silindiğini sanabilirdi. Listeler artık doğrudan sunucudan okunur ve hata ekranı gösterilir.

## Yapay zekanın katkısı

Kodlama ajanı olarak Claude Code kullanıldı. Kodun, örnek verinin, testlerin ve belgelerin tamamına yakınını ajan yazdı.
Hedef siteyi, sayfa kapsamını ve görsel yaklaşımını öğrenci belirledi; fotoğraf listesini indirilmeden önce onayladı.
Ajana verilen kurallar `AGENTS.md`, yapılan işler ve kararlar `AI-LOG.md` dosyasındadır.

En çok yararı tekrar eden işlerde görüldü: aynı kurallara uyan çok sayıda bileşen, 143 örnek ürün ve yapılan her değişiklikten
sonra tip denetimi, build ve tarayıcı kontrolü.

## Yetersiz kaldığı noktalar

- İlk ana sayfa Koçtaş'a yeterince benzemiyordu. Hangi bölümün eksik olduğu ve fotoğraf yerine ikon kullanılmasının uygun
  olmadığı öğrencinin geri bildirimiyle düzeldi.
- Kapsamı yanlış yorumladı: içeriği belirsiz sayfaları tamamen dışarıda bıraktı. Öğrenci, bu sayfaların boş da olsa bulunmasını istedi.
- Fotoğraf ararken kaynağı uygun olmayan iki görsel seçti; bunlar listeden çıkarıldı.
- Test aracı için yanlış Java sürümünü indirdi, sürüm gereksinimini baştan kontrol etmedi.
- Mobil görünümde taşan sipariş kartı ve eksik çıkış düğmesi gibi hatalar kodda değil, ancak tarayıcıda denenince ortaya çıktı.

## Sonuç

Kod üretmek hızlandı; asıl iş neyin yapılacağına karar vermek, sonucu hedef siteyle karşılaştırmak ve çalıştırıp denemek oldu.
Bilinen eksikler `README.md` dosyasında listelenmiştir.
