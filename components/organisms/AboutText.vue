<script setup lang="ts">
const isExpanded = ref(false)
</script>

<template>
  <section class="container about">
    <h2>Koçtaş İle Evinizi Güzelleştirin!</h2>
    <p>
      Koçtaş’ın hikâyesi 1955 yılında Koç Ticaret A.Ş. ile başladı. Uzun süre toptan satış yapan şirket, ilk mağazasını 1996’da
      İzmir Bornova’da açtı ve iki yıl sonra Antalya ile İzmir Balçova’ya da ulaştı. 2000 yılında ev geliştirme alanının önde gelen
      gruplarından Kingfisher’ın B&amp;Q markasıyla ortaklık kuruldu. 2006’da koctas.com.tr açılınca mağazalardaki ürünler internetten de
      satın alınabilir oldu. 2013’te mahalle aralarına giren küçük mağazalar için Koçtaş Fix doğdu, 2018’de ise yeni fikirlerin
      geliştirildiği Ar-Ge merkezi kuruldu. Bugün farklı satıcıların ürünleri de aynı sitede yer alıyor; böylece mobilyadan boyaya,
      bahçe aletinden aydınlatmaya kadar çok geniş bir seçki tek sepette toplanabiliyor. Ne aradığınızı biliyorsanız arama kutusu ve
      filtreler sizi birkaç adımda doğru ürüne götürür. Henüz karar vermediyseniz çok satanlara, müşteri yorumlarına ve blogdaki
      fikirlere göz atabilirsiniz. Siparişinizi ister adresinize ister size yakın mağazaya gönderebilir, montaj gereken ürünlerde
      destek alabilir, fikriniz değişirse kolayca iade edebilirsiniz. Kısacası taşınırken, tadilat yaparken veya yalnızca bir köşeyi
      yenilerken ihtiyacınız olan her şey burada. Aynı hesapla siparişlerinizi takip edebilir, beğendiğiniz ürünleri favorilerinize
      ekleyebilir ve size özel kuponları görebilirsiniz. Peşin fiyatına taksit seçenekleri büyük alışverişleri kolaylaştırırken haftalık
      fırsatlar ve outlet ürünleri bütçenize yer açar. Nasıl yapıldığını bilmediğiniz bir iş için adım adım anlatımlara, elinizden
      gelmeyen işler için ustalara ulaşabilirsiniz. Evinizi güzelleştirmek için büyük bir plana gerek yok; bir duvar, bir raf veya bir
      saksıyla başlamak yeterli.
    </p>

    <!-- Metin sayfanın HTML'inde hep bulunur; yalnızca görünürlüğü değişir -->
    <div v-show="isExpanded" id="hakkinda-devami">
      <h2>Yaşam Alanlarınızı Yenileyecek Ürünler Koçtaş’ta!</h2>
      <p>
        Evde küçük bir değişiklik bile havayı değiştirir. Salona yeni bir <NuxtLink to="/kategori/halilar">halı</NuxtLink>, koltuğun yanına
        sıcak ışıklı bir <NuxtLink to="/kategori/abajur">abajur</NuxtLink> veya boş duvara bir <NuxtLink to="/kategori/duvar-dekorasyonu">duvar dekoru</NuxtLink>
        eklemek çoğu zaman yeterlidir. Dekorasyona renklerden başlamak işinizi kolaylaştırır: önce bir ana renk seçin, sonra ona uyan iki
        tonla devam edin. <NuxtLink to="/kategori/ev-tekstili">Ev tekstili</NuxtLink> ürünleri mevsime göre değiştirilebildiği için
        en ekonomik yenileme yollarından biridir.
      </p>
      <p>
        Düzen de en az dekorasyon kadar önemlidir. <NuxtLink to="/kategori/saklama-kutulari">Saklama kutuları</NuxtLink> ile dolap içlerini
        ayırabilir, az kullandığınız eşyaları yatak altına kaldırabilirsiniz. Kutuları almadan önce dolabın içini ölçmeyi unutmayın.
      </p>

      <h2>Her Bütçeye Uygun Modern Mobilyalar</h2>
      <p>
        <NuxtLink to="/kategori/mobilya">Mobilya</NuxtLink> seçerken önce odanın ölçüsünü, sonra kullanım alışkanlığınızı düşünün. Küçük
        salonlarda ayaklı ve alçak <NuxtLink to="/kategori/koltuk-takimlari">koltuk takımları</NuxtLink> alanı ferah gösterir;
        <NuxtLink to="/kategori/tv-uniteleri">TV üniteleri</NuxtLink> kapaklı olduğunda kablolar ve küçük eşyalar gözden kaybolur. Yatak
        odasında sürgülü <NuxtLink to="/kategori/gardiroplar">gardıroplar</NuxtLink> kapı açma payı istemediği için dar odalara uygundur.
      </p>
      <p>
        Evden çalışıyorsanız <NuxtLink to="/kategori/calisma-masalari">çalışma masasını</NuxtLink> ışığı yandan alacak şekilde yerleştirin.
        Çocuk odalarında ise <NuxtLink to="/kategori/yatak-ve-ranza">ranzalar</NuxtLink> oyun alanı kazandırır. Ürün sayfasındaki ölçü ve
        özellik tablosu, seçtiğiniz mobilyanın odanıza uyup uymadığını anlamanıza yardım eder.
      </p>

      <h2>Hayalinizdeki Bahçe ve Balkon İçin Aradığınız Her Şey</h2>
      <p>
        Balkonunuz küçük de olsa katlanan bir masa ve iki sandalye onu günün en keyifli köşesine çevirebilir.
        <NuxtLink to="/kategori/bahce-mobilyalari">Bahçe mobilyalarında</NuxtLink> güneşe ve yağmura dayanıklı malzemeleri tercih edin.
        Bitki yetiştirmeye yeni başlıyorsanız doğru <NuxtLink to="/kategori/toprak-ve-bitki">toprak</NuxtLink> ve altı delikli bir saksı
        işin yarısıdır. Geniş bahçelerde <NuxtLink to="/kategori/bahce-makineleri">bahçe makineleri</NuxtLink> zaman kazandırır.
      </p>
      <p>
        Hafta sonu planları için <NuxtLink to="/kategori/mangal">mangal</NuxtLink> ve
        <NuxtLink to="/kategori/kamp-malzemeleri">kamp malzemeleri</NuxtLink> kategorilerine bakabilir, kış gelmeden önce mobilyalarınızı
        koruyacak örtüleri hazırlayabilirsiniz.
      </p>

      <h3>Tadilat ve Yapı İşlerinizin Yardımcısı</h3>
      <p>
        Boya yapmadan önce duvarı temizlemek ve <NuxtLink to="/kategori/astarlar">astar</NuxtLink> kullanmak, boyanın daha uzun süre yeni
        kalmasını sağlar. <NuxtLink to="/kategori/ic-cephe-boyalar">İç cephe boyalarında</NuxtLink> silinebilir ürünler, çocuklu evlerde
        işinizi kolaylaştırır. Zeminde <NuxtLink to="/kategori/parke">parke</NuxtLink> veya <NuxtLink to="/kategori/seramik">seramik</NuxtLink>
        düşünüyorsanız kesim payı için ölçünüzden biraz fazla ürün alın.
      </p>
      <p>
        Evde bir <NuxtLink to="/kategori/matkaplar">matkap</NuxtLink> ve temel <NuxtLink to="/kategori/el-aletleri">el aletleri</NuxtLink>
        bulundurmak küçük onarımların çoğuna yeter. Banyoda ise yeni bir <NuxtLink to="/kategori/bataryalar">batarya</NuxtLink> veya
        <NuxtLink to="/kategori/dusakabin">duşakabin</NuxtLink>, büyük bir tadilata girmeden fark yaratır. Isınma için
        <NuxtLink to="/kategori/kombi">kombi</NuxtLink> ve <NuxtLink to="/kategori/klima">klima</NuxtLink> seçerken odanın büyüklüğünü ve
        enerji sınıfını karşılaştırın.
      </p>

      <h3>Koçtaş Mağazalarındaki Özel Hizmetler</h3>
      <p>
        Mobilya montajı, ölçüye göre kesim ve istediğiniz tonda boya hazırlama gibi hizmetleri
        <NuxtLink to="/hizmetlerimiz">hizmetlerimiz</NuxtLink> sayfasında bulabilirsiniz. Size en yakın noktayı görmek için
        <NuxtLink to="/magazalar">mağaza bul</NuxtLink> ekranını kullanın. Nereden başlayacağınızı bilmiyorsanız
        <NuxtLink to="/kundu">Kundu’ya sorabilir</NuxtLink>, <NuxtLink to="/blog">Yaşayan Evler Blog</NuxtLink> yazılarından fikir alabilirsiniz.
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
