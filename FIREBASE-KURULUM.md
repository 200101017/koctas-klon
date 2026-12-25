# Firebase kurulumu

Giriş, üyelik, sipariş ve hesap sayfaları için gerekir. Katalog ve sepet bu adımlar olmadan da çalışır.

1. <https://console.firebase.google.com> adresinde Google hesabınızla **Proje oluştur** deyin. Google Analytics gerekmez.
2. **Authentication > Başlayın > Oturum açma yöntemi** bölümünde **E-posta/Şifre** seçeneğini açın. "Google ile giriş" düğmesi de çalışsın istiyorsanız **Google** seçeneğini de açın.
3. **Firestore Database > Veritabanı oluştur** deyin, Avrupa'da bir konum seçin ve **üretim modunda** başlatın.
4. Firestore'da **Kurallar** sekmesini açın, oradaki metni silip `firestore.rules` dosyasının tamamını yapıştırın ve **Yayınla** deyin.
5. **Proje ayarları > Genel > Uygulamalarınız** bölümünde web (`</>`) uygulaması ekleyin. Hosting gerekmez. Size `apiKey`, `authDomain`, `projectId` ve `appId` değerlerini gösterir.
6. Proje klasöründe `.env.example` dosyasını `.env` adıyla kopyalayın ve bu dört değeri yazın:

   ```bash
   cp .env.example .env
   ```

7. `.env` içindeki `SEED_PASSWORD` için bir deneme şifresi belirleyin (en az 8 karakter, başka yerde kullanmadığınız bir şifre). Sonra deneme kullanıcısını ve örnek siparişi oluşturun:

   ```bash
   npm run seed
   ```

8. `npm run dev` çalışıyorsa durdurup yeniden başlatın.

`.env` dosyası Git'e eklenmez. Şifre veya anahtarları sohbete, rapora ya da ekran görüntüsüne koymayın.

## Yerel emülatör (isteğe bağlı)

Kurallar gerçek projeye dokunmadan denenebilir. Java 25 veya üstü gerekir. `.env` içine `NUXT_PUBLIC_FIREBASE_EMULATOR=true`,
`NUXT_PUBLIC_FIREBASE_API_KEY=demo` ve `NUXT_PUBLIC_FIREBASE_PROJECT_ID=demo-koctas` yazılır, sonra:

```bash
npx firebase-tools emulators:start --project demo-koctas
```
