<script setup lang="ts">
const isExpanded = ref(false)
</script>

<template>
  <section class="container about">
    <h2>Koçtaş İle Evinizi Güzelleştirin!</h2>
    <p>
      Koç Ticaret A.Ş. adıyla 1955 yılında kurulan Koçtaş, yaşam alanlarını güzelleştirme ve geliştirme amaçlarıyla
      hizmet veriyor. Uzun yıllar toptancı olarak hizmet veren şirket 1996 yılında İzmir Bornova’da ilk mağazasını
      açtıktan sonra 1998 yılında Antalya Topçular’da ve İzmir Balçova’da açtığı diğer mağazalarıyla Türkiye’nin dört
      bir yanında yapı market perakendeciliğini yenilikçi ve modern çizgilerle sunmaya başladı. 2000 yılında ev
      geliştirme sektöründe en güçlü dünya markalarından biri olan Kingfisher grubunun B&amp;Q firmasıyla ortaklık
      anlaşması imzalayarak rakiplerine karşı üstünlük kazandı. Türkiye’de perakende alanında 30 yıldır varlığını
      sürdürmeye devam eden Koçtaş 2006 yılında fiziksel mağazalarının yanı sıra koctas.com.tr’yi kullanıma sunarak
      dijital kanallarda da müşterilerine hizmet sunmaya başladı. 2013 yılında yepyeni bir formatla Koçtaş Fix ile
      mahallelerde küçük format mağazacılığa başlayarak çoklu kanal yapılanmasını güçlendirdi. 2018 yılında Ar-Ge
      merkezini kurarak inovatif projeler geliştirme konusunda bir adım attı. Koçtaş’ın dijital mağazası olan
      koctas.com.tr, ev geliştirme sektöründe Türkiye’nin ilk ve tek pazaryeri oldu. Yaşam alanlarıyla ilgili tüm
      ürünleri ve çözüm önerilerini bir arada sunan koctas.com.tr, geniş tedarikçi ağıyla yüz binlerce ürün seçeneğini
      Koçtaş garantili satış sonrası hizmet avantajıyla müşterileriyle buluşturmayı sürdürüyor. Ustabilir platformu ile
      ustalar ve müşterileri bir araya getirerek sektörde önemli bir ihtiyaca çözüm sundu. Bugün Türkiye’nin birçok
      şehrinde 100’den fazla mağazası, online alışveriş sitesi ve mobil uygulamasıyla hizmet veren Koçtaş, müşterilerine
      keyifli ve sürdürülebilir yaşam alanları oluşturma konusunda ilham veriyor.
    </p>

    <!-- Metin sayfanın HTML'inde hep bulunur; yalnızca görünürlüğü değişir -->
    <div v-show="isExpanded" id="hakkinda-devami">
      <h2>Yaşam Alanlarına Yenilik Katacak Tüm Ürünler Koçtaş’ta!</h2>
      <p>
        Yapı market ve yapı marketi perakendeciliği alanında, kurulduğu günden beri en iyi hizmetleri en iyi ürünlerle
        birlikte sunmaya devam eden Koçtaş’ta; evinize, yaşam alanlarınıza, ofisinize, inşaatlarınıza ve hayatın daha
        pek çok noktasında ihtiyaç duyduğunuz tüm yapı market ürünlerine ulaşmanız mümkün. Koçtaş yapı market, Koçtaş
        Fix, Koçtaş web sitesi ve Koçtaş mobil uygulaması üzerinden ulaşabileceğiniz binlerce yapı marketi ürünü yaşamı
        geliştirmek ve güzelleştirmek için sizleri bekliyor. Hırdavattan aydınlatmaya, bahçe mobilyalarından beyaz
        eşyaya, banyo dolaplarından mutfak dolaplarına, klimalardan boyalara ve diğer tüm yapı market ürünlerine en
        rahat ve en güvenli şekilde sahip olmak için Koçtaş’ı güvenle tercih edebilirsiniz. Her alana, her bütçeye ve
        her dekorasyon stiline hitap edebilecek yenilikçi, kaliteli, güvenli ve modern yapı market ürünleri ile yaşam
        alanlarınızı sıfırdan inşa edebilir, yenileyebilir ve kişiselleştirerek en güzel haline ulaştırabilirsiniz.
      </p>

      <h2>Modern &amp; Yenilikçi Çizgilerle Tasarlanan Bütçe Dostu Mobilyalar</h2>
      <p>
        Her evin, ofisin vb. çoklu kullanım alanının ihtiyacı olan
        <NuxtLink to="/kategori/mobilya">mobilyalar</NuxtLink>, kullanıcının hem ihtiyacına hem de bütçesine yönelik
        modern tasarımlar ve çizgilerle buluşan en güvenli parçalarla oluşturularak kullanıcılara sunulur. Her alanda
        depolama amaçlı mutlaka kullanılması gereken gardıropların kapaklı, sürgülü ve bez türlerine ait binlerce farklı
        tasarımı ve modeli yer alır. Şifonyerler, takı dolapları, portmanto ve askılıklar, ayakkabılıklar, kitaplıklar,
        çok amaçlı dolaplar, komodinler, dekoratif raflar gibi mobilyalar da en sık tercih edilen depolama
        mobilyalarındandır. Koçtaş yapı marketlerinde mutfak ve banyolardaki depolama ihtiyaçlarınız için tasarlanan
        mutfak dolapları ve banyo dolaplarına ait farklı model ve seçeneklere göz atabilirsiniz.
      </p>
      <p>
        Yemek odaları ve mutfakların vazgeçilmez parçası olan
        <NuxtLink to="/kategori/mobilya">masa ve masa takımlarının</NuxtLink> en keyifli anlarınıza eşlik edecek
        modelleri Koçtaş yapı marketlerinde. Sandalyeler, masalar ve masa takımları arasından dilediğinizi seçerek
        mutfak ve yemek odalarınızda en keyifli anlarınıza eşlik edecek mobilyaları seçebilirsiniz.
      </p>
      <p>
        Salonlar, oturma odaları, ofisler, oturma alanları, bekleme salonları ve daha pek çok yerde kullanılan
        <NuxtLink to="/kategori/koltuk-takimlari">koltuk ve kanepeler</NuxtLink> her alana yönelik gereksinimlerin
        karşılanacağı, çok çeşitli, renkli ve modern tasarımlarıyla kullanıcılara sunulur. Köşe koltuklar, tekli koltuk
        ve berjerler, bank ve benchler, puflar, armut koltuklar gibi pek çok farklı koltuk seçeneğinin adresi Koçtaş
        yapı marketleri.
      </p>
      <p>
        Tv ünitesi ve sehpalar, evler, ofisler gibi farklı alanlarda kullanıcılar tarafından en sık tercih edilen
        mobilyalardandır. <NuxtLink to="/kategori/tv-uniteleri">Tv ünitesi</NuxtLink> ve sehpaların günümüzde sürekli
        değişen teknolojik gelişmelere entegre edilebilir modern ve şık tasarımlarına, kullanıcı dostu uzun ömürlü
        modellerini Koçtaş yapı marketlerinde inceleyebilir ve dilediğinizi yaşam alanlarınızda konumlandırabilirsiniz.
      </p>
      <p>
        Yatak odalarında kullanılmak üzere ergonomik ve modern çizgilerle donatılmış yatak ve baza seçenekleri arasından
        size ve konumlandırmak istediğiniz alana en uygun modeli seçerek yaşam alanlarınızda gelişme sağlayabilirsiniz.
        <NuxtLink to="/kategori/yatak-ve-ranza">Çift kişilik yataklar</NuxtLink> veya
        <NuxtLink to="/kategori/yatak-ve-ranza">tek kişilik yataklar</NuxtLink> arasından seçim yaparken istediğiniz
        ölçü ve özelliklere sahip farklı üretim malzemelerinden tasarlanmış ve oluşturulmuş modelleri
        inceleyebilirsiniz. Yatakları tamamlayıcı parçalar olan baza, karyola ve yatak başlığı modelleri içerisinden
        depolama ihtiyaçlarınıza en uygun bazaları, yatağınıza en uygun ölçü ve yapıdaki karyolaları ve en şık yatak
        başlığı modellerini seçebilirsiniz.
      </p>
      <p>
        Koçtaş yapı marketlerinde yer alan bebek mobilyalarının farklı modelleri içerisinden tercih yaparak bebek
        masaları ve sandalyeleri, bebek karyolaları, bebek yatakları, bebek beşikleri, bebek odası takımları, bebek
        gardıropları, çocuk odası aydınlatmaları, çocuk güvenlik malzemeleri, çocuk odası duvar stickerları ve çocuk
        odası duvar kağıtlarıyla güvenli, güzel bebek ve çocuk odaları oluşturabilirsiniz. Koçtaş yapı marketlerinde
        sunulan ofis koltuğu ve sandalyeleri, oyuncu koltukları,
        <NuxtLink to="/kategori/calisma-masalari">bilgisayar ve çalışma masaları</NuxtLink> ile çalışma ve ofis
        alanlarında en verimli ve en şık ortamları oluşturabilirsiniz.
      </p>

      <h2>Hayalinizdeki Bahçe İçin Peyzaj ve Bahçe Ürünlerine Dair Aradığınız Her Şey Koçtaş Yapı Marketlerinde!</h2>
      <p>
        Peyzaj ve bahçe düzenlemelerinde ihtiyaç duyulabilecek
        <NuxtLink to="/kategori/bahce-mobilyalari">bahçe mobilyaları</NuxtLink>, bahçe aydınlatmaları, bahçe peyzaj
        ürünleri, bahçe aydınlatmaları, bahçe salıncakları, bahçe makineleri, çardak ve şemsiyeler, mangal ve
        barbeküler, sulama aparatları, toprak ve bitkilere dair aradığınız her şeye Koçtaş yapı marketlerinden
        ulaşabilirsiniz.
      </p>

      <h3>İnşaat ve Ahşap İşlerinizin Yardımcısı Olan Yapı Marketi Ürünleri</h3>
      <p>
        İnşaatlar, atölyeler, tamir ve hobi işleri için gereken ürünlerden olan parkeler, duvar kağıtları, menfezler,
        parke profil ve aksesuarları, inşaat ve izolasyon malzemeleri, tesisat ve tamir malzemeleri, inşaat makineleri,
        mekanik el aletleri, hırdavat malzemeleri ve çeşitlerine dair binlerce ürünü Koçtaş yapı marketlerinde
        bulabilirsiniz.
      </p>

      <h3>Koçtaş Yapı Marketlerinde Müşterilere Sunulan Özel Hizmetler</h3>
      <p>
        Müşterilerine en güvenli ve en rahat satış, nakliye politikalarını benimseyen Koçtaş, yapı marketlerinde ürün
        taleplerinden teslimine ve satış sonrasında dahi kullanıcılarına en iyi hizmetleri sunmayı hedefliyor.
        Müşterilerine on binlerce farklı ürün çeşidi, her bütçeye uygun fiyat avantajı, uygun ödeme koşulları ve iyi
        hizmet araçlarıyla hareket etme olanağı sunma misyonuyla birleşen, Türkiye ve çevresindeki ülkelerde dünya
        standartlarında ev geliştirme perakendeciliği yapan lider kuruluş olma vizyonu, her geçen gün yaşam
        standartlarını yükseltmeye devam ediyor. Müşteri odaklı olma ve değer yaratma anlayışlarıyla geliştirilen
        hizmetler arasında nakliye hizmeti, montaj hizmeti, antibakteriyel hijyen hizmeti ve evde destek paketi yer
        alır. Antibakteriyel hijyen hizmeti, virüs vb. hastalık yapıcı etkenlerle mücadele kapsamında sunulan temizlik
        hizmetidir. Temizliği yapılacak alanda gerekli incelemeler gerçekleştirildikten sonra gerekli işlemler teslimat
        öncesinde uygulanır. Nakliye hizmeti ise ürünün satın alınması işleminin ardından planlanan teslimat tarihinde
        yapılır. Teslimat tarihinden önceki gün müşteri bilgilendirilerek teslimat günü konusunda teyit alınır. Nakliye
        sırasında oluşabilecek tüm problemlerde Koçtaş garantisi sunulur.
      </p>
      <p>
        Koçtaş yapı marketleri tarafından sağlanan montaj hizmeti; alanında uzman kadro tarafından yerinde keşif
        yapılarak, mobilya montajı, mutfak dolabı montajı, banyo dolabı montajı, parke montajı,
        <NuxtLink to="/kategori/dusakabin">duşakabin</NuxtLink> montajı, bahçe mobilyası montajı, avize, tavan
        vantilatörü montajı, korniş, jaluzi, stor perde montajı, <NuxtLink to="/kategori/kombi">kombi</NuxtLink> montajı
        ve <NuxtLink to="/kategori/klima">klima</NuxtLink> montajı olarak gerçekleştirilir. Ayrıca seçili alışveriş ile
        dönemsel kampanyalara özel, bazı montaj hizmetleri müşteri memnuniyeti adına ücretsiz olarak da sunulur.
      </p>
      <p>
        Ayrıca “Koçtaş Usta Bul” ve “Evde Destek Paketi” hizmetleri ile yaptırılacak olan işlemlerde müşteriye en
        güvenli ve en pratik süreç haritası çizilir. Kurumsal hizmet çözümleriyle güvenli alışverişin adresi olan
        Koçtaş, hayatın her alanında yanınızda olmaya devam ediyor!
      </p>
    </div>

    <button type="button" :aria-expanded="isExpanded" aria-controls="hakkinda-devami" @click="isExpanded = !isExpanded">
      {{ isExpanded ? 'Kısalt' : 'Daha fazla göster' }}
    </button>
  </section>
</template>

<style scoped>
.about {
  padding-block: 32px 48px;
}

h2,
h3 {
  margin-bottom: 10px;
  font-size: 24px;
}

h3 {
  font-size: 20px;
}

p {
  margin-bottom: 16px;
  font-size: 16px;
  line-height: 1.5;
}

p a {
  font-weight: 700;
}

p a:hover {
  color: var(--color-primary);
}

button {
  font-weight: 700;
  text-decoration: underline;
}
</style>
