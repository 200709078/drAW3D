# drAW3D yol haritası

Geçişten (`docs/gecis-plani.md`) sonra yapılacak işler. Kullanıcı 2026-10-24'te
nesne kartlarını, komut girişini ve önerilen özelliklerin hepsini plana aldı.
Uygulananlar "Uygulandı" notuyla işaretlidir. Sıra bir öneridir; neyin ne zaman
yapılacağına kullanıcı karar verir ve her adımdan sonra durulur.

## Play Console önerileri (2026-12-29, üretim sürüm kontrol panelinden; öneri, kodlanmadı)

Kullanıcı: "diğer uygulamalarda da buna benzer öneriler varsa dikkate alalım gerekli olanları". Yayını
engellemiyorlar; kullanıcı istemeden uygulanmaz. Kilitlenme ve ANR yok.
- **Kenardan kenara ekran (Android 15, SDK 35+):** Play `EdgeToEdge.enable()` çağırmayan her uygulamaya bu uyarıyı
  veriyor. Uygulama Capacitor 8 (hedef SDK 36); Capacitor'ın SystemBars'ı içeriği sistem çubuklarının dışında
  tutuyor, telefonda çubuk altında kalan içerik görülmedi. Değerlendirme: şimdilik gerekli değil; Android 15+ bir
  cihazda (çentikli, gezinme çubuklu) bir kez bakılmalı.
- **R8 (minify) kapalı:** isteğe bağlı; paketin çoğu web dosyası olduğundan kazanç küçük, Capacitor eklentileri için
  keep kuralları ve cihazda deneme gerekir. Değerlendirme: gerekli değil.

## Debian paketi ve lintian (2026-12-28, kullanıcı isteği: drAW'daki düzeltmeler drAW2D, drAW3D, awPDF, awDOC ve awCELL'e de)

drAW'da yapılanın aynısı (Pardus Yazılım Merkezi başvurusu hazırlığı; bkz. drAW `docs/yol-haritasi.md`).
- `lintian` (Debian trixie, Docker'da) resmî 0.1.9 deb'inde: E boş kısa açıklama, telif dosyası yok, libc6 bağımlılığı
  yok, çalıştırılabilir `.so` dosyaları, soyulmamış `libvulkan.so.1`; ayrıca Electron'dan gelen `dir-or-file-in-opt` ve
  `embedded-library`.
- Düzeltmeler (`package.json` `build`): `deb.fpm` ile Türkçe kısa ve uzun açıklama (Play'de ve web'de yayında olduğu
  yazılı); `build/linux/copyright` (DEP-5; MIT, Electron/Chromium lisanslarının yeri; iletişim Adem VAROL
  <ademvarol@madematik.com>) → `/usr/share/doc/draw3d/copyright`; `deb.depends`'e `libc6`;
  `scripts/after-pack-linux.cjs` (afterPack, yalnız Linux; drAW, drAW2D, drAW3D, awPDF, awDOC, awCELL'de aynı dosya):
  uygulama klasöründen grup/herkes yazma iznini kaldırır, `.so` dosyalarını 0644 yapıp soyar; `files`'a
  `!node_modules/@capacitor/**` (Capacitor yalnız Android'de, `dist/`'e zaten gömülü).
- Sonra: yalnız Electron'un iki hatası kalır (`/opt`'a kurulum, gömülü Chromium kitaplıkları). Kullanıcı kararı
  (2026-12-28): olduğu gibi kalır; Pardus deposundaki ~32 Electron uygulaması da böyle. Paketlenmiş uygulama
  denetlendi (açılış, temel işlevler).
- Bir sonraki sürümle GitHub paketlerine girer.

## Paket bilgisindeki e-posta (2026-11-06, kullanıcı bildirdi)

Pardus ETAP tahtada Paket Kurucu'nun Detaylar sekmesinde drAW ailesinde olmayan `madematik@madematik.com` görünüyordu,
awPDF'te `ademvarol@madematik.com`. Kaynak 2026-11-03'te düzeltilmişti ama o tarihten sonra sürüm çıkmamıştı;
yeni sürüm bu adresi taşır. **Yapıldı (2026-11-06).**

## Planlanan sıra (2026-10-24)

**Bekliyor (2026-10-24):** Kullanıcı geçişten sonra bu listedeki işleri beklemeye
aldı; aynı gün Y1, Y2 ve Y3'ü, ardından Y4 ve Y5'i, sonra Y6–Y9'u istedi (sürüm
0.1.1). A1 ve A2 bekliyor; kullanıcı istemeden başlatılmaz.

1. Ortak paket (A1) — ertelendi, bkz. A1.
2. Nesne kartları ve görünüm ayarları (Y1). **Uygulandı (2026-10-24).**
3. Komut girişi, parametreler ve karttan yeniden tanımlama (Y2). **Uygulandı (2026-10-24).**
4. Ölçümler (Y3). **Uygulandı (2026-10-24).**
5. Görünüm: standart görünümler, eksenler, etiketler, gizli kenarlar (Y4). **Uygulandı (2026-10-24).**
6. Yapı araçları (Y5). **Uygulandı (2026-10-24).**
7. Kaydetme, açma, otomatik kayıt ve dışa aktarma (Y6). **Uygulandı (2026-10-24).**
8. Açınımı gerçek ölçekte yazdırma ve PDF olarak dışa aktarma (Y7). **Uygulandı (2026-10-24).**
9. Kesit (Y8). **Uygulandı (2026-10-24).**
10. Yeni cisimler ve açınım seçenekleri (Y9). **Uygulandı (2026-10-24).**
11. Android/iOS paketleme (A2). Önce Android, yalnız drAW3D'de (2026-10-25). **Android uygulandı (2026-10-25)**; imza anahtarı ve telefonda deneme bekleniyor. iOS beklemede.
12. Cihaza göre görüntü ayarları: telefon, akıllı tahta, PC, web (Y10). **Uygulandı (2026-10-25)**, gerçek cihazda denenmeyi bekliyor. Akıllı tahta görünümünün boyutları 2026-10-28'de tahtada görüntü olarak uygun bulundu (bkz. "Akıllı tahta bulguları"); dokunma ve tahta donanımında akıcılık bekliyor.
13. Dar ekranda araç çubuğunun düzeni (Y11) — not, acil değil.
14. İkinci telefon denemesinden notlar: standart görünüm, klavye yüksekliği, logo (Y12). Standart görünüm, klavye ve logo **uygulandı (2026-10-25)**.

**Telefonda deneme (2026-10-25, kullanıcı):** SVG kaydı çalışıyor. Belge `.drw3.json`
adıyla kaydediliyordu ve PNG kaydı uygulamayı çökertiyordu (dosya boş kalıyordu).
İkisi de düzeltildi, bkz. A2.

## Altyapı

### A1. drAW2D ile ortak paket

Geçiş sırasında drAW2D ile aynı API'yle yazılan ortak parçalar tek kaynağa
taşınır: Electron kabuğu ve betikler, başlık çubuğu, toast, araç kaydı ve araç
çubuğu, yan/alt panel, kart paneli, komut girişi, öneri/şablon, yardım penceresi,
matematik klavyesi, stiller, belge çekirdeği (ID, ad, snapshot geçmişi,
`graph-equality`), kare biriktirici ve test yardımcıları.

Kartlar (Y1) ve komut girişi (Y2) de bu paket üzerine kurulacağı için bu iş önce
gelir. Seçenekler: projeleri tek depoda npm workspaces ile toplamak (önerilen)
veya ayrı bir ortak paket deposu. Depo yapısı kullanıcının kararıdır. Ertelenirse
Y1 ve Y2 için drAW2D modülleri aynı API ile kopyalanır.

**Ertelendi (2026-10-24):** Kullanıcı tek depoya toplamayı şimdilik istemiyor.
Üçüncü bir uygulama olan drAW (`../drAW`) da var; gerekirse üçü birlikte ortak
depoya taşınacak. O zamana kadar ortak modüller drAW2D'deki dosyaların aynı API'li
kopyaları olarak kalır ve birlikte güncel tutulur.

**Yine ertelendi (2026-10-25):** Kullanıcı tek depo/ortak paketi ertelemeye devam ediyor.
Ortak kodların (matematik klavyesi, başlık çubuğu vb.) zamanla farklılaşması sorun
değil; kopyaları birebir aynı tutmak zorunlu değildir, yararlı düzeltmeler diğer
projeye aktarılır. Tek depoya geçişin bedeli: her depodaki
`releases/latest/download/...` bağlantı düzeni bozulur, iş akışları ve etiketler
yeniden düzenlenir. Sürüm iş akışı ve `release-assets.mjs` üç projede aynı kalır.

### A2. Android/iOS paketleme

Capacitor ile aynı `dist/` çıktısı paketlenir. Mobil WebView'da WebGL, bellek ve
ısınma kontrol edilir; piksel oranı ve gölgeler cihaza göre ayarlanır (bkz. Y10).

**Kullanıcı kararları (2026-10-25):** Henüz kodlanmayacak, yalnız not alındı.

1. **Android şimdilik yalnız GitHub Releases'te** yayımlanır, ama ileride Play Store'a
   geçilebilecek şekilde tasarlanır.
2. **iOS beklemede.** (iOS paketi yalnız macOS'ta derlenir; GitHub'dan dosya olarak
   kurulamaz, App Store/TestFlight ve yıllık Apple Developer hesabı gerekir.)
3. **Önce yalnız drAW3D'de denenir.** Eksik, fazla ve hatalı yönler görüldükten sonra
   drAW ve drAW2D'ye eklenir. O zamana kadar drAW3D'nin `release.yml` ve
   `release-assets.mjs` dosyaları diğer iki projedekinden bilerek farklı olur;
   uygulanınca CLAUDE.md'deki "üç projede aynı dosya" kuralına bu geçici istisna yazılır.

**Tasarım notları (Play Store'a geçişi kolaylaştıracak seçimler):**

- **Uygulama kimliği** `com.madematik.draw3d` (Electron'daki `AppUserModelId` ile aynı).
  Play Store'da yayımlandıktan sonra değiştirilemez; baştan böyle sabitlenir.
- **Sürüm:** `versionName` `package.json`'dan, `versionCode` ondan türetilir
  (ör. `major·10000 + minor·100 + patch`), hep artar. Tek sürüm kaynağı yine `package.json`.
- **İmza (2026-10-25'te netleşti):** Tek bir imza anahtarı (keystore) oluşturulur: RSA
  4096, en az 30 yıl geçerli (Play en az 25 yıl ister). Dosya ve parolaları GitHub
  secrets'ta saklanır, kullanıcı ayrıca güvenli bir yedek tutar (kaybolursa GitHub
  sürümü güncellenemez). Play Store'a geçerken Play App Signing'de Google'ın yeni anahtar
  üretmesi seçilmez; bu anahtar Google'a **uygulama imza anahtarı** olarak verilir
  (PEPK aracıyla şifreli). Böylece GitHub APK'sı ile Play sürümü aynı imzayı taşır,
  kullanıcı silmeden (verisini kaybetmeden) Play'den güncelleme alır. Play'e yükleme
  için ayrı bir **yükleme anahtarı** oluşturulur (Google'ın önerisi; kaybolursa Google
  yeniler). Releases'teki APK'lar asıl anahtarla imzalanmaya devam eder.
  Anahtar kullanıcının bilgisayarında (`keytool`) oluşturulur, yedeğini kullanıcı tutar
  (kullanıcı onayı, 2026-10-25); depoya hiç girmez (`*.jks`, `*.keystore` `.gitignore`'a
  eklenir), GitHub'a yalnız secret olarak (base64) yüklenir.
- **Çıktılar:** Releases için imzalı `drAW3D-android.apk` (sürümsüz ad,
  `releases/latest/download/drAW3D-android.apk` bağlantısı sabit kalır); `SHA256SUMS.txt`
  ve Türkçe sürüm notları bu dosyayı da içerir. Play Store'un istediği AAB
  (`bundleRelease`) aynı Gradle projesinden üretilebilir durumda tutulur, şimdilik
  yayımlanmaz.
- **Derleme:** Sürüm iş akışına `ubuntu-latest` üzerinde ayrı bir Android işi: JDK ve
  Android SDK kurulur, `npm run build` → `npx cap sync android` → Gradle. Testler Linux
  işindeki gibi önce çalışır; bir adım başarısızsa sürüm yayımlanmaz. Elle yükleme yok.
- **Proje:** Capacitor'ın `android/` klasörü depoya girer (simgeler, açılış ekranı,
  izinler orada ayarlanır). İnternet izni gerekmez; uygulama paketin içinden açılır.
- **Platforma özel kod:** `app/files.ts` üçüncü platform olarak Android'i alır:
  açma/kaydetme Capacitor Filesystem ve dosya seçiciyle, PNG/SVG/PDF paylaşım menüsüyle
  (Share); yazdırma Android'in yazdırma servisiyle. `.drw3` dosyalarının uygulamayla
  açılması (intent filter) sonraki adımdır.
- **Android'e özgü davranış:** Geri tuşu önce açık menü/pencereyi kapatır, sonra
  uygulamadan çıkar. Otomatik kayıt uygulama arka plana geçerken de yapılır.
- **Denenecekler:** Gerçek cihazlarda (düşük ve orta seviye telefon, tablet) WebGL2,
  bellek, ısınma ve pil; en düşük Android sürümü (minSdk) bu denemeye göre seçilir.

**Android uygulandı (2026-10-25):** Capacitor 8 projesi `android/` depoda. Yukarıdaki
tasarım notları uygulandı: kimlik `com.madematik.draw3d`, sürüm adı ve kodu
`package.json`'dan (0.1.1 → 101), imza ortam değişkenlerinden (anahtar depoya girmez),
Android 7.0+ (minSdk 24). Dosya açma/kaydetme Android'in belge seçicileriyle (izin
istemez; açılan dosyaya Kaydet aynı dosyaya yazar), PNG/SVG kaydı aynı yolla, açınım
Android'in yazdırma servisiyle yazdırılır (oradan PDF de kaydedilir) — küçük bir yerel
eklenti (`DrawFilesPlugin.java`). Geri tuşu önce açık menü/pencere/aracı kapatır, sonra
uygulamayı arka plana alır; arka plana geçerken belge otomatik kaydedilir. Simgeler ve
açılış ekranı `public/img/app-icon.png`'den (`scripts/android-icons.sh`). Sürüm iş
akışında Android işi APK'yı üretip imzasını denetler, GitHub sürümüne
`drAW3D-android.apk` olarak koyar; `SHA256SUMS.txt` ve sürüm notu APK'yı ve kurulum
adımını içerir. Yerelde test anahtarıyla imzalı APK derlendi ve denetlendi.

**İmza anahtarı (2026-10-25):** Kullanıcı anahtarı oluşturdu, yedekledi ve GitHub
secret'larına ekledi; yayımlamadan yapılan derlemede APK bu anahtarla imzalandı
(`CN=mADEMatik`, sertifika SHA-256 `84f78df0…b856f1fa96`).

**Ortak anahtar (2026-10-25, kullanıcı kararı):** drAW2D de aynı anahtarı kullanır; dosyanın
adı `draw3d-release.jks` iken `draw-general-release.jks` oldu. Ad imzayı ve secret'ları
etkilemez. İmza ortam değişkenleri iki projede ortak adlarla `ANDROID_KEYSTORE*` oldu;
`android/app/build.gradle` eski `DRAW3D_*` adlarını da okur.

**Anahtarın yeni adı (2026-11-03, kullanıcı kararı):** dosya `~/Belgeler/YEDEKLER/madematik-release.jks`,
takma adı `madematik` oldu; `ANDROID_KEYSTORE_BASE64` ve `ANDROID_KEY_ALIAS` secret'ları dört depoda
yenilendi. Sertifika (`CN=mADEMatik`, SHA-256 `84f78df0…b856f1fa96`) aynı kaldı, imza değişmedi.

**İlk telefon denemesi (2026-10-25):** SVG kaydı çalıştı. İki hata bulundu ve
düzeltildi:
- Belge `ad.drw3.json` olarak kaydediliyordu: türü `application/json` verilince Android
  adın sonuna `.json` ekliyor. Belge artık `application/octet-stream` türüyle
  kaydedilir, ad `.drw3` olarak kalır.
- PNG kaydı uygulamayı çökertiyor, dosya boş kalıyordu: seçici açıkken Android bekleyen
  eklenti çağrısını etkinliğin saklanan durumuna koyar; birkaç MB'lık PNG verisi bu
  durumun ~1 MB sınırını aşınca uygulama kapanıyordu. Kaydetme artık iki adımdır:
  önce yalnız ad ve türle yer sorulur (`create`), veri yer seçildikten sonra ayrı
  çağrıyla yazılır (`write`).

**İkinci telefon denemesi (2026-10-25):** PNG, SVG ve `.drw3` kaydı (adı artık yalnız
`.drw3`), açınımı yazdırma ve PDF olarak kaydetme, geri tuşu (menü, araç, klavye, alt
panel, yardım, sonra arka plan) ve otomatik kayıt (uygulama kapatılıp açılınca, arka
plana geçerken) çalışıyor. Yeni notlar Y12'de.

**`.drw3` dosyalarının drAW3D ile açılması uygulandı (2026-10-25):** Manifest'te iki
`VIEW` filtresi: `application/octet-stream` türü (Android `.drw3` için tür bilmez; dosya
yöneticileri onu böyle verir, drAW3D de öyle kaydeder) ve adresinde `.drw3` uzantısı
olan dosyalar. Bu yüzden drAW3D, türü bilinmeyen dosyalarda da "Birlikte aç" listesinde
görünür; içerik açılırken denetlenir, drAW3D belgesi değilse bildirilir. Uygulama
kapalıyken dokunulan dosya açılışta (`App.getLaunchUrl`), açıkken dokunulan dosya hemen
(`appUrlOpen`) açılır; açmak tek geçmiş adımıdır (Geri Al önceki çizime döner).
Eklentinin `read` yöntemi dosyayı verilen izinle okur; Kaydet o dosyaya yazamazsa
(çoğu uygulama yalnız okuma izni verir) kaydet penceresi açılır. Bilinen sınır:
uygulama Android tarafından kapatılıp son uygulamalardan yeniden açılırsa Android
aynı dosyayı yeniden verebilir; o zaman dosya yeniden açılır (Geri Al ile önceki
çizime dönülür).

**Bekleyen (A2):** Dosyaya dokunarak açmanın telefonda denenmesi; ilk Android'li sürümün
yayımlanması; uzun kullanımda ısınma ve pil; AAB/Play Store sonra.

## Özellikler

### Y1. Nesne kartları ve görünüm ayarları

drAW2D'deki kart paneli: geniş ekranda yan panel, dar ekranda alt panel. Kartlar
nesne ID'sine göre yerinde güncellenir, en yeni en üstte durur. Kartta ad, tanım
ve değer (koordinat, uzunluk, açı…) bulunur; gizle/göster düğmesi vardır.

Ayarlar: renk, boyut, çizgi stili, saydamlık, etiket, yüzleri ve kenarları ayrı
ayrı gösterme. Prizma ve piramitte kenar sayısı, açınım yapılabilen cisimlerde
açınım açısı kaydırıcısı karta taşınır.

**Uygulandı (2026-10-24):** drAW2D'nin yan paneli (`ui/side-panel.ts`, aynı API)
ve kart paneli (`ui/object-panel.ts`, 3B görünüm ayarlarıyla) geldi. Dar ekranda
panel alt paneldir, Cebir ve Araçlar sekmeleri vardır; araç çubuğundaki ok paneli
açıp kapatır. Kartlar nesne kimliğine göre yerinde güncellenir, en yeni üstte;
cisimlerin yardımcıları (C noktası, köşeler, AB kenarı) kart göstermez. Değerler
(`app/object-cards.ts`): doğru parçasında uzunluk, düzlemde denklem (`y − z = 0`),
açıda derece, kürede yarıçap, yüzey alanı, hacim; prizma ve piramitte taban alanı,
yüzey alanı, hacim; silindir ve konide r, h, yüzey alanı, hacim. Renkli düğme gizler
ve gösterir, çöp kutusu siler. Sahnede seçilen nesnenin kartı öne gelir ve vurgulanır,
karta tıklamak nesneyi seçer. Görünüm düğmesi seçili kartta açılır: renk, boyut
(noktalar) ya da kalınlık (doğrular, açılar), çizgi stili (kalın doğrularda kesikli
ve noktalı parçalar; cisim kenarlarında kesikli/noktalı çizgi), saydamlık, etiket
(adı sahneye yazar), yüzler ve kenarlar. Varsayılana dönen ayar alanı modelden siler.
Cismin AB kenarı cismin kenar ayarlarını izler. Kenar sayısı ve açınım kaydırıcıları
seçili cismin kartındadır; panel kapalıyken aynı kaydırıcılar sahnenin üzerinde
çıkar, prizma ve piramit araçları kenar sayısını yine oradan alır. Kaydırıcı ve
ayar değişiklikleri bırakılınca tek geçmiş adımıdır.

### Y2. Komut girişi, parametreler ve karttan yeniden tanımlama

drAW2D'deki giriş dili tablosu (`language.ts`), ayrıştırıcı, ifade doğrulama
(math.js 15.2.0), öneri ve şablonlar, yardım penceresi ve matematik klavyesi,
3B'ye uyarlanır. Bir komut ya tamamen başarılı olur ya da belgeye hiç dokunmaz.

Taslak komutlar (Y2'de netleşir):

- `A=(1,2,3)`
- `Doğru(A,B)`, `DoğruParçası(A,B)`, `Işın(A,B)`
- `Düzlem(A,B,C)`, `Açı(A,B,C)`
- `Küre(A,B)`, `Küre(A,r)`
- `Prizma(A,B,n)`, `Piramit(A,B,n)`, `Silindir(A,B)`, `Koni(A,B)`
- `Açınım(Cisim, açı)`

`a=2` gibi parametreler kaydırıcı kartı olur. Parametreye bağlı nesneler
tanımlarından yeniden hesaplanır. Kart düzenlenerek ad ve tanım değiştirilebilir.

**Uygulandı (2026-10-24):** `src/commands/language.ts` giriş dilinin tek tablosudur
(komut adları ve eş adları, şablonlar, yardım konuları ve örnekleri); öneriler,
şablonlar, yardım penceresi ve matematik klavyesinin Komutlar sekmesi buradan
üretilir. Komutlar: `(x, y, z)`, `A=(1,2,3)`, `Doğru`, `DoğruParçası`, `Işın`,
`Düzlem`, `Açı(A,B,C)`, `Küre(M,N)`, `Küre(M,r)` (yarıçapla; tepedeki mor nokta
yarıçapı değiştirir), `Prizma/Piramit(A,B[,n[,h]])`, `Silindir/Koni(M,N[,h])`,
`Açınım(cisim, açı)` (var olan cismi açar), ölçümler (Y3) ve `ad = değer`
parametreleri. Sayılar sabit ya da parametre ifadesi olabilir (`(a,0,1)`,
`Prizma(A,B,n,2*h)`); ifadeler math.js 15.2.0 ile, yalnız sayısal işlemlere izin
veren bir ağaç denetiminden sonra hesaplanır (`commands/expressions.ts`). Nesne
ifadeyi `definition` alanında saklar; her yenilemede parametrelerin güncel
değeriyle hesaplanır (`document/definitions.ts`), kenar sayısı değişince köşe
noktaları da eşitlenir. Parametre başka parametrelerin ifadesi olabilir
(`b=a+1`, döngü engellenir); kaydırıcı yalnız sayı değerli parametrede çıkar,
sınırları seçili kartta düzenlenir. Elle sürüklenen ya da kaydırıcıyla değiştirilen
bir değerin ifadesi bırakılır. Komut hazırlığı (`commands/prepare.ts`) belgeyi
değiştirmez: hatalı komut kimlik, ad ve geçmiş tüketmez. Kullanılan bir adla
yazılan komut o nesneyi yeniden tanımlar (`A=(1,2,3)` A'yı taşır, `a=3` a'yı
değiştirir). Karttan düzenleme (`document/redefine.ts`) `ad: tanım` metnini
uygular: ad değişince parametre ifadeleri izler; tanım değişince nesne kimliği,
rengi, yardımcıları ve ona bağlı her şey korunarak yerinde güncellenir. Aynı aile
içinde tür değişebilir (doğru/doğru parçası/ışın, prizma/piramit, silindir/koni);
nesne kendisine ya da ona bağlı bir nesneye başvuramaz; gerektiğinde belge
bağımlılık sırasına yeniden dizilir. Nesneye bağlı noktaya yazılan koordinatlar
noktayı nesnesi üzerinde en yakın yere taşır. Cisimlerin yardımcı kenarları kısa
adları kullanmaz (`kenar1`, `yarıçap1`), böylece `a`, `b` gibi adlar kullanıcıya
kalır.

**Klavyede büyük/küçük harf (2026-10-25, kullanıcı isteği):** matematik klavyesinin
harf sekmesine ⇧ tuşu eklendi (drAW2D ile aynı): bir kez basınca sonraki harf büyük,
iki kez basınca kilitli, üçüncüde kapalı; Türkçe büyük harfler (i → İ, ı → I).

### Y3. Ölçümler

Uzunluk, uzaklık (nokta-doğru, nokta-düzlem, doğru-doğru), açı (iki doğru,
doğru-düzlem, iki düzlem), alan, yüzey alanı ve hacim. Kartta ve komut olarak
(`Uzunluk`, `Uzaklık`, `Alan`, `YüzeyAlanı`, `Hacim`) kullanılır.

**Uygulandı (2026-10-24):** `geometry/measures.ts` saf fonksiyonları:
`Uzunluk(doğru parçası)`; `Uzaklık(a, b)` nokta, doğru, doğru parçası, ışın ve
düzlemin her ikilisi için (aykırı doğrular, uç noktalara kırpılan doğru parçaları,
paralel düzlemler; kesişenler 0); `Açı(a, b)` iki doğru, doğru-düzlem ve iki düzlem
arasındaki dar açı; `Alan(cisim)` taban alanı (`TabanAlanı` eş adı),
`YüzeyAlanı(cisim)` ve `Hacim(cisim)` prizma, piramit, silindir, koni ve kürede.
Ölçüm kendi nesnesidir (`measure`): kartında değeri, sahnede `ad = değer` yazısı
bulunur; uzaklık en kısa bağlantıyı kesikli çizgiyle gösterir. Ölçülen nesne
değişince değer izler, silinince ölçüm de silinir, tanımsızsa değer ∅ olur. Cisim,
küre ve doğru parçası kartları ayrıca kendi ölçülerini gösterir (Y1).

### Y4. Görünüm

Not (2026-10-24): Kartın görünüm ayarlarındaki "Etiket" seçeneği (Y1) bir nesnenin
adını sahneye yazar; adların varsayılan olarak gösterilmesi bu maddededir.

- Standart görünümler: önden, üstten, yandan, izometrik.
- Perspektif ve ortografik arasında geçiş.
- Koordinat eksenleri ve nokta koordinatları.
- Nesne etiketleri (A, B, C…).
- Gizli kenarların ders kitaplarındaki gibi kesikli çizgiyle gösterilmesi.

**Uygulandı (2026-10-24):** Araç çubuğundaki Görünüm menüsü (`ui/view-menu.ts`):
standart, önden, üstten, yandan ve izometrik bakış (hedef ve uzaklık korunur;
Standart her şeyi sıfırlar); Ortografik (dik izdüşüm) kamera — geçişte görünen boyut
korunur, yakınlaştırma çalışır (`app/camera-state.ts`); renkli x, y (yukarı), z
eksenleri, ok uçları, adları ve 5 birimde bir sayılarıyla; etiketleme (Hiçbiri,
Yalnız noktalar — varsayılan —, Tüm nesneler); nokta koordinatları (`A(1, 2, 0)`);
gizli kenarların kesikli çizilmesi (varsayılan açık). Dışbükey cisimde iki yüzü de
arkaya bakan kenar gizlidir (`geometry/visibility.ts`); silindir ve konide taban
çemberleri parça parça ayrılır ve yan yüzün görünür sınır çizgileri çizilir; kamera
dönerken her karede güncellenir. Kartın "Etiket" kutusu nesnenin kendi ayarıdır ve
etiketleme modunu geçer; mod ile aynı olan ayar saklanmaz. Görünüm ayarları belge
geçmişine girmez, tarayıcıda hatırlanır.

### Y5. Yapı araçları

Orta nokta; doğru-düzlem, düzlem-düzlem ve doğru-küre kesişimleri; dik ve paralel
doğru ile düzlem; bir noktanın düzleme izdüşümü. Hem araç çubuğunda hem komut
olarak sunulur.

**Uygulandı (2026-10-24):** Yapılmış noktalar tek bir kuralla kurulur
(`construct`: orta nokta, kesişim, izdüşüm; `geometry/derived.ts`): koyu gri çizilir,
sürüklenmez, kaynakları değişince izler, tanımsızken gizlenir ve geri gelir. Dik ve
paralel doğrular ve düzlemler, iki düzlemin kesişim doğrusu sıradan doğru/düzlem
nesneleridir; ikinci (ve üçüncü) noktaları sahnede görünmeyen, seçilmeyen iç
yardımcılardır (`yardımcı1…`), nesneyle silinir. Komutlar: `OrtaNokta(A,B)`,
`OrtaNokta(s)`, `Kesiştir(a,b)` (doğru-doğru, doğru-düzlem, doğru-küre iki nokta,
düzlem-düzlem doğru), `İzdüşüm(P, düzlem veya doğru)`, `DikDoğru(P, düzlem veya
doğru)`, `ParalelDoğru(P, d)`, `DikDüzlem(P, d)`, `ParalelDüzlem(P, p)`. Araçlar:
Nokta grubunda Orta Nokta, Kesiştir, İzdüşüm; Doğrular grubunda Dik ve Paralel Doğru;
Düzlem grubunda Dik ve Paralel Düzlem. Araçlar nokta adımlarının yanında nesne seçer
(uymayan nesne yok sayılır) ve aynı komut yolundan kurar; kurulamayan seçim bildirilir.
Kartlarda tanım (`M: OrtaNokta(A, B)`, `n: DikDoğru(P, p)`) görünür ve düzenlenerek
değiştirilebilir.

### Y6. Kaydetme, açma, otomatik kayıt ve dışa aktarma

**Dosya uzantısı (2026-10-24, kullanıcı isteği):** drAW3D belgeleri `.drw3` uzantısını
alır. Ailenin kuralı: drAW `.drw`, drAW2D `.drw2`, drAW3D `.drw3`.

Belge JSON olarak kaydedilir ve açılır. Otomatik kayıt yapılır. Görünüm PNG
olarak dışa aktarılır. Electron'da dosya erişimi preload/IPC üzerinden olur,
web'de dosya indirme ve yükleme kullanılır.

**Uygulandı (2026-10-24):** Araç çubuğunun başındaki Dosya menüsü (`ui/file-menu.ts`):
Yeni (geri alınabilir), Aç (Ctrl+O), Kaydet (Ctrl+S), Farklı Kaydet (Ctrl+Shift+S),
Görüntüyü PNG olarak kaydet. Belge biçimi `document/file-format.ts`:
`{ app: 'drAW3D', format: 1, objects, camera }` JSON'u, `.drw3` uzantısı; açarken türler,
kimlikler, başvurular ve koordinatlar denetlenir, geometri çözülemezse belge değişmez.
Açmak tek geçmiş adımıdır. Masaüstünde dosyalar yerel diyaloglarla açılıp kaydedilir
(`window.drAW3DDesktop.files`, `file:*` IPC; ana süreç yalnızca diyalogda seçilen yollara
yazar); Chromium tabanlı tarayıcılarda File System Access API ile aynı dosyaya
kaydedilir, diğerlerinde indirme ve dosya seçici kullanılır (`app/files.ts`). Belge her
değişiklikten bir saniye sonra ve sayfa kapanırken tarayıcıya kaydedilir; açılışta son
çalışma geri yüklenir ve geçmiş oradan başlar (`GeometryDocument.reset`). PNG, WebGL
tuvali ile HTML etiketlerinin birlikte çizilmesiyle elde edilir.

### Y7. Açınımı ölçekli yazdırma ve PDF

90°'deki açınım ağı gerçek ölçekte (mm) SVG veya PDF olarak çıkarılır; yapıştırma
payları isteğe bağlıdır. Öğrenci yazdırıp kesip katlayabilir. Electron'da
`printToPDF`, web'de yazdırma sayfası kullanılır.

**Uygulandı (2026-10-24):** Dosya menüsünün "Açınım (seçili cisim)" bölümü: Gerçek
ölçekte SVG olarak kaydet, Yazdır, masaüstünde PDF olarak kaydet; "Yapıştırma payları"
seçeneği hatırlanır. `geometry/net-sheet.ts` tamamen açılmış ağı düzleme indirir:
çokyüzlülerde kök yüzün düzlemi, katlanan kenarlar kesikli, kesilen her kenar iki kez;
payla her kesilen kenar çiftinin birine yamuk bir pay eklenir (yüzü örtmeyen taraf
yeğlenir). Silindir ve konide ağ doğrudan 2B hesaplanır: dikdörtgen veya daire dilimi
(kesik konide halka dilimi), kapaklar yan yüze teğet; paylar dikiş kenarında ve
kapakların çevresinde dişler halinde. `rendering/net-svg.ts` A4 dikey sayfa (mm) çizer:
1 birim = 1 cm, sığmazsa önce 5°'lik adımlarla döndürülür, yine sığmazsa en az
küçültülür ve alt yazıda belirtilir. Yazdırma gizli bir çerçeveyle (`@page` A4, kenar
boşluksuz) yapılır; tarayıcının yazdırma penceresi PDF kaydını da sunar. Masaüstünde
PDF, betik çalıştırmayan gizli bir pencerede `printToPDF` ile üretilir.

### Y8. Kesit

Bir cisim bir düzlemle kesilir; kesit çokgeni gösterilir, isteğe bağlı olarak
alanı da. Kesen düzlem sürüklendikçe kesit canlı güncellenir.

**Uygulandı (2026-10-24):** `Kesit(cisim, düzlem)` komutu ve Düzlem grubunda Kesit aracı
(önce cisim, sonra düzlem). Kesit, düzlemin cismin kenarlarıyla (yuvarlak cisimlerde
ana doğrular ve çemberlerle) kesişim noktalarından oluşan dışbükey çokgendir; kürede
çemberdir (`geometry/section.ts`). Kart alanı yazar, `Alan(kesit1)` ölçülür; düzlem veya
cisim değişince kesit izler, düzlem cismi kesmeyince tanımsız olur. Kesmeyen düzlemle
komut verilirse bildirilir.

### Y9. Yeni cisimler ve açınım seçenekleri

- Kesik koni ve kesik piramit.
- Düzgün çokyüzlüler (dörtyüzlü, küp, sekizyüzlü, onikiyüzlü, yirmiyüzlü).
- Küpün 11 farklı açınımı arasından seçim.
- Açınım için oynat ve durdur düğmesi.

Kürenin düzleme açınımı yoktur; Y9'a girmez.

**Uygulandı (2026-10-24):** Kesik piramit (`KesikPiramit(A, B, n, h, k)`) ve kesik koni
(`KesikKoni(M, N, h, k)`) piramit ve koninin `topRatio` (üst/alt oranı k, 0–1) alanlı
halidir; kartta Oran kaydırıcısı, üst köşeler gri kilitli noktalar. Düzgün çokyüzlüler
(`Dörtyüzlü`, `Küp`, `Sekizyüzlü`, `Onikiyüzlü`, `Yirmiyüzlü`, araç çubuğunda ayrı grup)
bir kenarın iki ucundan kurulur (`geometry/polyhedra.ts`); prizmanın varsayılanı da küp
olmaya devam eder, ama küp aracındaki cisim sürüklense de küp kalır ve 11 açınımı
yalnız onda vardır. Açınım her çokyüzlüde yüz ağacı üzerinden yapılır
(`geometry/nets.ts`): menteşe, yüz komşusunun düzlemine gelene kadar döner. Küpün 11
açınımı yüz grafiğinin kapsayan ağaçlarının düzlemdeki biçimine göre sınıflanır;
`Açınım(küp1, 90, 3)` veya kartın Biçim kaydırıcısı seçer. Kesik koni tam koninin bir
bandı olarak açılır, üst kapak iç yaya teğet katlanır. Kartlarda ve yüzen denetimde
▶/⏸ düğmesi açınımı saniyede 60° açar (açıksa kapatır); bir oynatma tek geçmiş adımıdır.

**Karar (2026-10-25, kullanıcı):** Küp ayrı araç olarak (Düzgün Çokyüzlüler grubunda)
kalır. Prizma aracı da küple başlamaya devam eder; 11 açınım seçimi yalnız küp
aracındaki cisimdedir.

### Y10. Cihaza göre görüntü ayarları

**Kullanıcı isteği (2026-10-25):** Görüntü ayarları telefon, akıllı tahta, PC ve web
için ayrı ayrı uygun olmalı. Kullanıcıya göre PC ve web'de şu an sorun görünmüyor.
Henüz kodlanmayacak, yalnız not alındı.

- **Telefon/tablet:** Piksel oranı sınırı (şu an 2) ve gölgeler cihazın gücüne göre
  düşürülür; kenar yumuşatma gerekirse kapanır. Sahne zaten yalnız değişince çizildiği
  için ısınma çoğunlukla dokunma ve açınım oynatma sırasında olur; bunlar denenir.
  Dar ekran düzeni ve dokunma toleransı (22 px) zaten var; küçük ekranda kart ve
  menülerin sığması kontrol edilir.
- **Akıllı tahta:** Büyük ekran, uzaktan bakılır, parmak ya da kalemle kullanılır.
  Daha büyük düğmeler ve dokunma hedefleri, daha kalın çizgiler, daha büyük noktalar ve
  etiketler gerekir. Tahta ayırt edilemediği için (çoğu Windows PC veya Android'dir)
  Görünüm menüsünde seçilebilen bir "Tahta / sunum" ölçeği olur; dokunmatik büyük ekranda
  öneri olarak sunulabilir.
- **PC ve web:** Bugünkü ayarlar varsayılan kalır.
- Seçim görünüm ayarı gibi cihazda (localStorage) saklanır, belgeye girmez.
- Akıllı tahta ve telefonda gerçek cihazla denenmeden "bitti" denmez.

**Uygulandı (2026-10-25):** Görünüm menüsünde "Ekran türü": Otomatik (bu cihazda neyi
seçtiğini yazar), Bilgisayar, Telefon / tablet, Akıllı tahta; seçim cihazda saklanır.
Profiller `rendering/display.ts`'te:

| | Çizim çözünürlüğü | Gölge haritası | Arayüz | Nokta ve kalın çizgiler | Kenar çizgisi |
|---|---|---|---|---|---|
| Bilgisayar (bugünkü görünüm) | ekranın, en çok 2× | 2048 | 1× | 1× | 1 piksel |
| Telefon / tablet | en çok 1,5× | 1024 | 1× | 1× | ~1 piksel |
| Akıllı tahta | en çok 1,5× | 2048 | 1,4× | 1,6× | 2,5 piksel |

- Otomatik: dokunmatik ve kısa kenarı 900 pikselden küçük ekran telefon/tablet, diğerleri
  bilgisayar. Tahta ayırt edilemediği için hiçbir zaman kendiliğinden seçilmez; büyük
  dokunmatik ekranda bir kez "Görünüm → Ekran türü → Akıllı tahta" önerisi gösterilir.
- Kenarlar artık genişliği ayarlanabilen çizgilerle çizilir (Three.js `LineSegments2`,
  `rendering/edge-lines.ts`): WebGL'in kendi çizgileri hep 1 piksel olduğu için tahtada
  kalınlaştırılamıyordu. Bilgisayarda genişlik yine 1 çizim pikselidir.
- Tahtada arayüz sayfanın CSS `zoom`'uyla büyür; tuval üzerindeki konumlar ekran
  pikselinde kalır, etiketler buna göre yerleştirilir, dokunma toleransı da büyür. Yan
  panelin genişliği ve sürüklenmesi büyütülmüş sayfada doğru çalışır (`side-panel.ts`,
  drAW2D'deki kopyadan bu yüzden ayrıldı).
- Bilinen sınır: CSS `zoom`'un tutarlı davranışı Chromium 128+ ve Firefox 126+ ister.
  Masaüstü uygulaması kendi Chromium'unu taşır; çok eski tarayıcılı tahtalarda masaüstü
  uygulaması önerilir.
- **Bekleyen:** Telefon (ısınma, pil, okunabilirlik) ve akıllı tahta (uzaktan okunurluk,
  dokunma) gerçek cihazda denenmedi; değerler denemeye göre ayarlanacak.

### Y11. Dar ekranda araç çubuğu

**Kullanıcı notu (2026-10-25, telefonda deneme, acil değil):** Henüz kodlanmayacak.

- Üstteki işlem düğmeleri (dosya, geri al/yinele, sil, gizle, görünüm, yardım vb.) dar
  ekranda tek satırda, yana kaydırılarak duruyor. İki satır ya da bir menü (örneğin
  "⋯" düğmesinin altında toplanan işlemler) daha iyi olabilir.
- Alt paneli açıp kapatan düğmenin üst çubukta olması garip duruyor. Düğme panelin
  kendi üzerinde (örneğin panelin tutamacında) ya da başka bir yerde olmalı.

### Y12. İkinci telefon denemesinden notlar

**Kullanıcı notları (2026-10-25):** Henüz kodlanmayacak. Ekran görüntüleri kullanıcının
masaüstünde ("şu anki standart görünüm", "standart görünüm bence böyle biraz uzak
olmalı", "klavye-1", "klavye-2").

1. **Standart görünüm telefonda çok yakın.** Kamera hep aynı noktadan bakıyor
   (`STANDARD_POSITION` = (18, 15, 18), dikey görüş açısı 75°). Dikey tutulan telefonda
   yatay görüş çok dar kaldığı için bir silindir bile ekranı kaplıyor. İstenen: ikinci
   ekran görüntüsündeki gibi cisim ortada, zemin ızgarası bütünüyle görünür. Olası
   yollar: standart görünümde uzaklığı ekranın en/boy oranına göre ayarlamak (dar
   ekranda kamerayı geri çekmek) ya da çizimdeki nesneleri ekrana sığdırmak.
2. **Matematik klavyesinin yüksekliği sabit olmalı.** "123" sekmesinde klavye uzun ve
   giriş alanının üstünü kapatıyor; "Komutlar" sekmesinde yüksekliği farklı. Sekmeler
   arasında geçince yükseklik değişmesin; giriş alanı ve kartın üstü açık kalsın. Aynı
   değişiklik drAW2D'nin klavyesine de yapılacak (drAW'da matematik klavyesi yok).
3. **Logo/simge:** Şu anki simgede küpün içinde "G" harfi var. Küpün içinde "AW" olan
   daha sade bir simge ya da başka bir tasarım düşünülüyor; kullanıcı kararını
   vermedi. drAW2D'nin simgesi için de not alındı (drAW2D yol haritası). Simge
   değişince `public/img/app-icon.png`, `favicon.png` ve Android simgeleri
   (`scripts/android-icons.sh`) yeniden üretilir.

**Uygulandı (2026-10-25):**
- **Standart görünüm:** Kamera aynı yönden bakar; uzaklığı ekranın en/boy oranından
  hesaplanır (`CameraState.standardDistance`). Yatay ekranda bugünkü uzaklık
  (`STANDARD_POSITION`) kalır; dikey ekranda kamera, aynı bölge (merkezden 18 birim)
  yatayda da sığacak kadar geri çekilir. Açılışta ekranın boyutu bilinince standart
  görünüm yeniden kurulur.
- **Klavye:** Bütün sekmeler en uzun sekme kadar (beş satır) sabit yüksekliktedir; az
  satırlı sekmelerin tuşları uzar, komutlar sayfanın içinde kayar. Dar ekranda klavye
  açıkken alt panel uzar (`clamp(42%, 440px, 80%)`), giriş alanı ve bir kartın üstü
  klavyenin üstünde kalır. Aynı değişiklik drAW2D'de de yapıldı.
- **Logo taslakları (karar bekleniyor):** Kullanıcının masaüstünde, projedeki simgeye
  dokunulmadı. A: tel kafes küp, içinde noktalar ve doğru parçalarıyla çizilmiş AW.
  B: dolu mavi küp, ön yüzünde AW. C (kullanıcının isteğiyle A'dan): AW küpün sol ön
  dikey kenarından sağ arka dikey kenarına uzanan köşegen düzlemde, küpün yüzleri hafif
  saydam renkli. D: C'de harfler köşegen düzlemde daha ortada.
- **Logo seçildi (2026-10-25, kullanıcı):** E taslağı — A'daki gibi ön yüze paralel,
  noktalar ve doğru parçalarıyla çizilmiş AW; küpün yüzleri C'deki gibi hafif saydam,
  gizli kenarlar kesikli. Kaynağı `public/img/app-icon.svg`; web, masaüstü paketleri
  (`build/icons`, `build/icon.ico`) ve Android simgeleri `scripts/icons.sh` ile ondan
  üretilir.


## Akıllı tahta testleri — yöntem (2026-10-26)

**Kullanıcı kararı:** Projelerde biraz daha ilerledikten sonra yapılacak; gerekirse üç yol sırayla
denenir:

1. **HDMI + dokunmatik USB ile tahta bilgisayara bağlı:** tahta büyük bir dokunmatik ekran olur;
   `npm run dev` ile anında deneme. Dokunma, iki parmak, araç çubuğu, kalınlık/renk görünürlüğü
   için. Tahta görünümü Görünüm menüsünden "Akıllı tahta" seçilerek açılır; dokunuş kayarsa ekran yansıtılır ya da
   dokunmatik HDMI çıkışına eşlenir. Çizimi bilgisayar yaptığı için tahtadaki gecikmeyi göstermez.
2. **Tahtanın kendi bilgisayarında, kurmadan:** `npm run dev -- --host`, tahtanın tarayıcısında
   `http://<bilgisayar-IP>:5173/`. Gerçek tahta donanımında web sürümü; gecikme için. Aynı
   ağ gerekir (okul ağı ayırıyorsa telefon paylaşımı). Electron'a özgü işleri sınamaz.
3. **Kurulu paketle (.deb / AppImage):** ETAP'a özgü maddeler (ETA Klavye, ekran alıntısı, klasör
   bağı, paket davranışı) ve sürüm öncesi son kontrol.

## Akıllı tahta bulguları (2026-10-28)

Yol 1: tahta dizüstünün ikinci ekranı (HDMI, 1920×1080), güncel kod `npm run dev` ile, Görünüm →
Ekran türü **Akıllı tahta**; tahtanın dokunmatiği bu düzende çalışmadı (drAW
`docs/tahta-test-notlari.md`), deneme fareyle. Örnek: altıgen prizma, küp, küre, koni.

- **Kullanıcı değerlendirmesi:** düğme, kart ve menü boyutları uygun; cisim kenarları ve gizli
  kenarlar sınıfın arkasından seçiliyor; noktalar ve köşe adları yaklaştırınca okunuyor; kart
  ölçüleri (hacim, yüzey alanı) okunuyor; açınım oynatma akıcı (çizim dizüstünde, tahta
  donanımında değil).
- **Gözlem (Claude, ekran görüntüsü):** açılışta kamera eksenleri ±20 gösterecek uzaklıkta;
  2–3 birimlik cisimler ekranın ortasında küçük kalıyor ve köşe adları üst üste biniyor.
  **Öneri:** cisim eklenince (ya da Ana görünüm düğmesinde) kamerayı nesnelere sığdırmak.
  **Uygulandı (2026-10-28, kullanıcı onayıyla):** yeni bir cisim ya da küre (komut, araç,
  dosya) eklenince kamera bakış yönünü koruyarak görünen bütün cisimlere ve kürelere yaklaşır
  ya da uzaklaşır (en az 4 birim yarıçaplık bir bölge, çevresinde %25 pay); Ana görünüm
  standart yönden yine cisimlere sığdırır. Geri al, yinele ve otomatik kayıttan açılış
  kamerayı oynatmaz; kamerası kayıtlı dosya kendi kamerasıyla açılır.
- **Masaüstü sürüm (Electron), tahtada, 2026-10-28:** dokunmatik gelmediği için "Otomatik"
  ekran türü doğru biçimde "Bilgisayar" seçti; menüden "Akıllı tahta" seçilince başlık çubuğu,
  araç çubuğu ve kartlar web'deki gibi büyüdü. Dört örnek cisim komutla oluştu.
- **Bulunan ve düzeltilen (2026-10-28):** fiziksel klavyeyle `(` yazınca `)` kendiliğinden
  ekleniyor ama elle yazılan `)` üzerinden geçmiyordu; `Küre((5,0,0),1.5)` → "Parantezler dengeli
  olmalı". Artık geçiyor (drAW2D'de de; `command-input.ts` iki projede aynı).
- **Kullanıcı bulgusu — yardımdaki "Komut ara" kutusunda hiçbir klavye açılmıyor.** **Uygulandı
  (2026-10-28):** drAW2D'deki gibi matematik klavyesi odaklanan her yazı alanına yazar (komut
  kutusu, düzenlenen kart, yardım araması), yardım penceresine taşınıp kapanınca panele döner;
  dokunmatik ekranda (fare gibi tanıtılan tahta dokunmatiği dahil) kendiliğinden açılır.
  `tests/math-keyboard.spec.ts`.
- **Kullanıcı kararı (2026-10-28):** matematik klavyesinin 123 sekmesinde `a` kalır; drAW3D'de
  `x` kullanılmaz (x, y, z ayrılmış; denklem yok). Düzlem denklemi eklenirse yeniden düşünülür.
- **Bekleyen:** dokunma (tek parmakla döndürme, iki parmakla yakınlaştırma, araç hareketleri),
  "Otomatik" ekran türünün tahtayı tanıması ve akıcılık tahtanın kendi bilgisayarında (Yol 2/3).

## Mobilde yatay kullanım (2026-10-28)

**Kullanıcı isteği (2026-10-28, yalnız not):** mobilde yatay kullanıma izin vermesek nasıl olur?
Değerlendirme (öneri): Android'de yön `MainActivity` / manifestte `screenOrientation` ile
kilitlenebilir; ama kilit yalnız **telefonlara** uygulanmalı (en küçük ekran genişliği < 600 dp).
Tabletler ve Android'li akıllı tahtalar yatay ekranlıdır, dikeye kilitlemek onları bozar. Web'de
yön ancak tam ekranda kilitlenebilir (`screen.orientation.lock`); kilitsiz yatayda bir "telefonu
dik tutun" uyarısı alternatif. Açık sorular: yalnız telefonda mı, yalnız Android paketinde mi,
web'de de mi? Kullanıcı kararı bekliyor.

## Ortak araç çubuğu stili (2026-11-10, kullanıcı isteği; awCELL, awPDF, drAW, drAW2D, drAW3D; kodlanmadı)

Kullanıcı: "Bu menü sistemini awPDF ve drAW kardeşlerde de uygulayabileceğimiz bir şey olmalı. Aynı stile çekebilmek
için." awCELL'de araç çubuğu 39 düğmeden 13 düğmeye indirilirken kararlaştırıldı.

**Ortak kurallar** (beş projenin yol haritasında aynı; birinde değişirse ötekiler de güncellenir; ayrıntılı not ve
gerekçeler `awCELL/docs/yol-haritasi.md`'de):

1. **Taşma menüsü ☰ / ✕:** Sığmayan düğmeler sondan başlayarak ☰ menüsüne geçer; açıkken düğme ✕ olur ("Menüyü Aç" /
   "Menüyü Kapat"). "⋯" ve kaydırma okları kullanılmaz; pencere boyutu değişince yeniden hesaplanır. Örnek: awPDF
   `src/ui/toolbar.ts` (`mountOverflowMenu`).
2. **Kapanma:** ✕, dışarıya dokunma, Esc, Android geri düğmesi, menüden bir iş seçme (art arda seçim yapılan gruplar
   hariç).
3. **Gruplar:** Çubukta grup başına tek düğme ve ▾; tıklayınca açılır, üstüne gelince değil; aynı anda tek pencere.
4. **Son kullanılan:** Grup düğmesi son seçilen aracı/işi gösterir (drAW2D'deki gibi).
5. **Durum gösterimi:** Grubun içindeki etkin seçim grup düğmesinden de anlaşılır.
6. **☰ menüsünün içi:** Grup başlıkları simge ve etiketle görünür, yerinde (akordeon gibi) açılır, aynı anda tek grup
   açık. Herkesin tanıdığı simgeler grup içinde yalnız simge olarak yan yana; yanlış anlaşılabilecekler simge ve
   etiketle. Tek düğmeler simge ve etiketle, doğrudan iş yapar. Gerekçe: dokunmatikte ipucu (`title`) çıkmaz.
7. Dokunma alanları çubukta ve menüde aynı büyüklükte kalır.

Ortak kod paketi yok; her proje kendi kopyasını yazar, davranış aynı tutulur. Önce awCELL'de uygulanacak; bu proje
sonra, kullanıcı onayıyla.

**drAW3D'ye uyarlama (öneri, açık sorular):**
- Gruplar ve son kullanılan aracı gösteren grup düğmesi drAW2D'deki gibi zaten var.
- Kodda "⋯" taşma menüsü bulunmadı; dar ekranda alt paneldeki Araçlar sekmesi kullanılıyor. Geniş düzende çubuk
  taşarsa ☰ / ✕ menüsü eklenir.
- Açık soru: dar düzendeki alt panel kalsın mı, yoksa ☰ menüsüyle mi birleşsin? (drAW2D ile aynı karar verilir.)

## Hakkında penceresi (2026-11-10, kullanıcı kararı; drAW2D'de uygulandı; bu projede kodlanmadı)

Kullanıcı: "Hakkında yardım gibi ayrı pencerede açılsa nasıl olur?" → "tamam öyle yapalım. Diğer kardeşlere de bunu not et
(özellikle hakkında kısmı hepsinde olmalı)." Aile kuralı: drAW, drAW2D, drAW3D, awPDF ve awCELL'in **hepsinde** Hakkında olur.

- **Ayrı küçük pencere:** uygulamanın yardım/diyalog pencereleriyle aynı görünüş (başlık şeridi, ×). Kapanma: ×, dışarıya
  dokunma, Esc, Android geri tuşu.
- **İçerik:** uygulamanın simgesi, adı ve sürümü (`package.json`'dan otomatik), bir satırlık açıklama; mADEMatik Solutions ve
  madematik.com bağlantısı; indirme bağlantısı madematik.com'daki proje sayfasının indirme bölümüne (`https://madematik.com/projelerim/draw3d#indirmeler`; kullanıcı kararı 2026-11-10); lisans MIT; "İletişim: ademvarol@madematik.com" (seçilebilir düz yazı; e-posta bağlantıları tahtada ve telefonda çoğu zaman bir şey açmaz).
- **Bağlantılar** sistemin tarayıcısında açılır (Electron: `shell.openExternal`; Android: uygulamanın içinde değil, tarayıcıda).
- **Yer:** Dosya menüsünün en altı (drAW2D kararı); Yardım da hem çubukta hem Dosya menüsünde kalır.
- **drAW3D'ye uyarlama:** drAW2D ile aynı: Dosya menüsünün en altında Yardım ve Hakkında; Hakkında, Yardım penceresiyle
  aynı görünüşte ayrı küçük pencere.

## Ortak araç çubuğu, alt panel tutamacı, iki hata, Yardım ve Hakkında (2026-11-10, kullanıcı isteği; uygulandı)

Kullanıcı: "drAW3D'de ☰ / ✕ taşma menüsünü ekleyelim; alt paneli açan düğmeyi drAW2D ile aynı şekilde yapalım; drAW2D'de
düzeltilen iki hata (Android yazı büyütme, telefonda görünen kısayollar) burada da düzeltilsin; yardım, hakkında vb. unutma."

**Uygulandı (2026-11-10):**
- **☰ / ✕ taşma menüsü** (drAW2D'nin `main-toolbar.ts` kopyası): çubuk sığmayınca sırayla Yardım, Standart Görünüm, Düzlemi
  Gizle/Göster, Tümünü Göster, Gizle, Sil, sonra sondaki araç grupları menüye geçer; Dosya, Geri Al, Yinele, Görünüm (kendi
  menüsü var) ve panel düğmesi çubukta kalır. ☰ sağ uçta. Menüde gruplar kapalı başlık, dokununca yerinde açılır; devre dışı
  işlem menüde de devre dışı ve adıyla (durum açıklaması değil) görünür. Telefonda düğme dizisinin yana kaydırılması kalktı.
  (Bu son iki iyileştirme drAW2D'ye de geçti.) Y11 notundaki iki konu (dar ekranda kaydırılan düğmeler, panel düğmesinin üst
  çubukta olması) bununla ve alt panel tutamacıyla çözüldü.
- **Alt panel telefonda kendi tutamacıyla** açılıp kapanır (drAW2D ile aynı): ok yok; kapalı panel altta tutamaç ve Cebir /
  Araçlar sekmelerini bırakır; dokunma, yukarı kaydırma ya da sekme açar; dokunma, aşağı sürükleme ya da geri tuşu kapatır.
- **Android yazı büyütme:** `MainActivity` WebView yazı ölçeğini 100'de tutar.
- **Kısayollar:** klavyesiz dokunmatik cihazda Dosya menüsü kısayol ipuçlarını göstermez.
- **Yardım ve Hakkında:** Dosya menüsünün en altında; Yardım ayrıca çubukta, F1 ile açılır, Esc ile kapanır. Hakkında drAW2D'deki
  küçük pencere (simge, sürüm, "3B geometri ve cisim açınımları", mADEMatik Solutions, İndir → madematik.com/projelerim/draw3d,
  MIT, İletişim).
- Dosya simgesi açık gri (drAW2D ile aynı `toolbar.css`).
- Test: `tests/shell-integration.spec.ts`; bütün testler geçti (207). Telefonda ve tahtada denenmedi.

## Yayın 0.1.6 (2026-11-10, kullanıcı izniyle)

GitHub sürümü v0.1.6 (apk, deb, AppImage, exe; iş akışı elle başlatıldı, etiketi iş akışı açtı) ve madematik.com/drAW3D canlıda. İçinde: ☰ menüsü, alt panel tutamacı, Yardım ve Hakkında, Android yazı ölçeği, telefonda gizlenen kısayollar, açık renk Dosya simgesi. Site indirme kayıtları için SQL: `~/Masaüstü/madematik_indirmeler_2026-11-11.sql`.

## Google Play yayını (2026-11-16, kullanıcı kararı: drAW, drAW2D, drAW3D ve awCELL şimdiden)

Kullanıcı, awPDF'in üretime geçmesini beklemeden dört uygulamayı da Play'e çıkarmaya karar verdi. Sürüm numarası sıfırlanmaz:
Play yalnız `versionCode`'un (a·10000 + b·100 + c) her yüklemede büyümesini ister; GitHub APK'sını kuranlar aynı imzayla
Play'den güncelleme alabilsin diye mevcut sürümden (0.1.6, kod 106) başlanır.

**Hazırlandı (2026-11-16):** `public/gizlilik.html` (madematik.com/drAW3D/gizlilik.html), `docs/play/magaza.md` (ad, kısa
ve tam açıklama, kategori, beyan önerileri, 0.1.6 sürüm notu; `node scripts/play/sinirlar.mjs` sınırları denetler),
`docs/play/` simge, öne çıkan görsel, telefon / 7" / 10" tablet ekran görüntüleri (`npm run play:gorseller`). WebGL, testlerdeki gibi SwiftShader ile.
İmzalı AAB: v0.1.6 sürüm iş akışının `play-Android` artifact'ı. Dosyalar `~/Belgeler/Play/drAW3D/` (geçici; kullanıcı silecek).

**Play Console adımları** (awPDF'teki sırayla):
1. Uygulama oluştur: ad "drAW3D: 3B Geometri ve Açınım", dil Türkçe, Uygulama, Ücretsiz.
2. Uygulama bütünlüğü → Uygulama imzalama → "Anahtarı değiştir" → "Bu geliştirici hesabındaki başka bir uygulamayla aynı
   anahtarı kullan" → awPDF (PEPK gerekmez). Doğrulama: SHA-256 `84:F7:8D:F0:…`.
3. Mağaza kaydı ve uygulama içeriği beyanları (`docs/play/magaza.md`).
4. Dahili test: AAB'yi yükle, telefonda Play'den kurup dene.
5. Kapalı test: en az 12 testçi, kesintisiz 14 gün (awPDF'in "awPDF" testçi listesi kullanılır; her uygulamanın 14 günü ayrı).
6. Üretim erişimi başvurusu ve yayın.

## Görüntüyü kopyala (2026-11-17, kullanıcı onayı awDOC üzerinden: "önerdiğin sırayla devam et")

awDOC'un 4. aşamasında görsel ekleme için önerilen "drAW2D / drAW3D'den görsel olarak kopyala" yapıldı. Dosya ▾ →
Dışa Aktar altında **"Görüntüyü kopyala"**: görüntü (PNG kaydetmedeki çizimin aynısı) panoya gider; awDOC'ta (ya
da başka bir yerde) Ctrl+V ile yapıştırılır. Panoya resim yazamayan yerlerde (bazı Android WebView'leri) madde
görünmez; yazma reddedilirse "PNG olarak kaydedin" denir. Playwright testi eklendi; uçtan uca (kopyala →
awDOC'a yapıştır) tarayıcıda denendi. Electron'da ve telefonda denenmedi. Kullanıcı 2026-11-18'de onayladı ("hepsini yap"): commit edildi ve gönderildi.

## Araçlar / cebir paneli açıkken sahne kıpırdamasın (2026-11-17, kullanıcı bildirdi; sonra denetlenip düzeltilecek)

Kullanıcı: "drAW3D de araçlar menüsünde düğmelere tıklarken veya gezinirken arka plandaki sahne de hareket ediyor.
araçlar veya cebir paneli açıkken sahne hareket etmemeli. drAW2D de aynı sorun var mı bilmiyorum. Her iki projeye de
bunu not et. kontrol edelim ve düzeltelim daha sonra." Kullanıcı bu sorunu drAW3D'de gördü.
- Kullanıcının açıklaması: "araçlar/cebir panelinin arkasına dokunuşlar sızmamalı demek istiyorum yani."
- Beklenen: araçlar menüsünün ya da cebir panelinin üstündeki dokunuş, tıklama, sürükleme ve kaydırma (tekerlek,
  parmakla kaydırma) panelin arkasındaki sahneye (kamera / görünüm) sızmaz. Sahne yalnız panelin dışındaki
  dokunuşlarla hareket eder.
- **İlk denetim (2026-11-17):** Kullanıcı sızmayı **başka bir telefonda** hissetmiş. Kendi telefonunda (Xiaomi
  2201116TG) denedi, sızdıramadı. Claude'un denetimi:
  - **Gerçek telefon:** Aynı telefonda Play'deki drAW3D'de Araçlar sekmesinin araç satırları gerçek dokunuşla
    (`adb shell input swipe`) iki yöne kaydırıldı. Sahnenin ekran görüntüsü piksel piksel aynı kaldı.
  - **Öykünme:** Chromium'da (400×800, dokunmatik) şunlarda sahne (kamera) kıpırdamadı:
    - Araçlar panelinde dikey kaydırma.
    - Masaüstünde araçlar ve cebir panelinde tekerlek, sürükleme ve tıklama.
  - **Kod:** Kamera (OrbitControls) yalnız `#scene` tuvalini dinliyor. Panel (`#rightWrapper`) tuvalin
    içinde değil, yanında; kodda paneldeki dokunuşu sahneye taşıyan bir yol görünmüyor.
  - **Sonraki adım:** Sızmanın görüldüğü öbür telefon bağlanınca orada denenecek (kullanıcı takabileceğini
    söyledi). Olası nedenler: o telefonun eski WebView sürümü, farklı ekran boyutunda panelin sahneyle
    çakışması, iki parmakla yakınlaştırmanın panelin üstünden başlaması.
  - **Yan bulgu:** Tarayıcıdaki sürümde ekranın sol kenarına yakın başlayan yana kaydırma, tarayıcının
    "geri" hareketini tetikleyebiliyor (öykünmede sayfa boşa döndü). Android uygulamasında olmaz; web
    sürümü için `overscroll-behavior-x: none` düşünülebilir.
- Henüz kodlanmadı. Denetlerken: işaretçi olaylarının panelden sahneye taşması (`pointerdown` / `wheel` /
  `touchmove` yayılması ve varsayılan davranışı), panel kaydırmasının sahne yakınlaştırmasına dönüşmesi.

## Yayın 0.1.7 (2026-11-18, kullanıcı isteği)

Kullanıcı: "değişen uygulamaların hepsini github a gönder, yeni versiyon yayınla, play consola da yeni sürümle yükle." GitHub sürümü v0.1.7 (apk, deb, AppImage, exe; imza 84:F7:8D:F0… denetlendi). Play için imzalı AAB ve sürüm notu `~/Belgeler/Play/drAW3D/0.1.7/`; bu oturumda tarayıcı aracı olmadığı için Play Console'a yüklemeyi kullanıcı yapar. Site indirme kayıtları için SQL: `~/Masaüstü/madematik_indirmeler_2026-11-18.sql` (yerel veritabanında iki kez denendi). Web sürümü madematik.com'a bu yayınla yüklenmedi; kullanıcıya soruldu.

**Eşitleme (2026-12-13, kullanıcı isteği; sonraki sürümlerde yayınlanır):** Beş uygulamada (awCELL, drAW2D, drAW3D, awDOC,
awPDF) ☰ düğmesinin adı aynı: kapalıyken **"Menüyü Aç"**, açıkken **"Menüyü Kapat"** (ipucu ve ekran okuyucu; önce awCELL
"Menüyü aç/kapat", drAW2D, drAW3D ve awPDF "Diğer Araçlar" diyordu). Araç çubuğu ve menü düğmelerinin üstüne gelince
grileşmesi yalnız fareyle olur (`@media (hover: hover)`): dokunmatikte dokunulan düğme gri kalıyordu. drAW'da ☰ hâlâ
"Diğer Araçlar" (kullanıcı drAW'ı bu eşitlemenin dışında tuttu).

## Kalemle açıklama çizimi (2026-12-13, kullanıcı isteği: "draw3d ye de aynı stilde ekleyelim bunu"; uygulandı)

drAW2D 0.1.10'daki kalem (kullanıcı telefonda denedi: "güzel olmuş") aynı stilde drAW3D'ye eklendi:
- Araç çubuğunda Taşı'nın yanında **Kalem** grubu: kalem, fosforlu kalem, kalem silgisi. Üstte renk ve kalınlık çubuğu ile
  **Kalemi Temizle** (drAW2D'deki renkler ve kalınlıklar; seçim cihaz tercihi olarak saklanır).
- **Uzayda yeri:** çizgi, çizmeye başlandığı andaki bakışa dik ve sahnenin merkezinden (kameranın baktığı nokta) geçen düzleme
  çizilir; sahne döndürülünce şekille birlikte döner, yakınlaştırınca kalınlığı ekranda aynı kalır. Şekillerin önünde durur
  (asetat gibi, cismin arkasına gizlenmez). Fosforlu kalem kendi üstüne binen yerlerde koyulaşmaz.
- Tek parmak / fare / kalem çizer ve kalem seçiliyken sahneyi döndürmez; ikinci parmak çizgiyi bırakır, sahneyi yakınlaştırır.
  Esc ve Android geri tuşu Taşı'ya döner. Kalem silgisi üstünden geçtiği çizgiyi bütünüyle siler.
- Geri Al / Yinele şekiller ve kalem için tek zaman çizelgesi; kalem seçiliyken kullanılınca kalem seçili kalır. drAW3D'de
  Temizle düğmesi yok: Dosya → Yeni şekilleri ve kalemi, Kalemi Temizle yalnız kalemi siler.
- `.drw3`'te isteğe bağlı `ink` alanı (biçim 1 kalır, eski sürüm dosyayı açar ve kalemi görmez); otomatik kayıt, PNG ve
  Görüntüyü Kopyala kalemi de içerir.
- Doğrulama: `tests/ink.spec.ts` (4 test: çizim, kameranın dönmemesi, geri al / yinele, Kalemi Temizle, silgi, otomatik kayıt,
  dokunmatikte ikinci parmak, dosya biçimi).

## Yayın 0.1.8 (2026-12-13, kullanıcı isteği: "yeni sürümleri her yerde yayınlayalım. maDEMatikte de")

İçinde: kalemle açıklama çizimi, ☰ düğmesinin "Menüyü Aç / Menüyü Kapat" adı ve dokunmatikte gri kalmayan düğmeler.
drAW2D 0.1.10 ile birlikte: GitHub sürümü (etiketi elle başlatılan iş akışı açar), Google Play (`play-Android` AAB'si),
madematik.com web sürümü ve Projelerim indirme kayıtları.


**Sonuç (2026-12-13):** GitHub sürümü v0.1.8 yayında; madematik.com/drAW3D/ web sürümü yüklendi; Play üretim (%100, 178 ülke) 108 (0.1.8) kullanıcı onayıyla incelemeye gönderildi; Projelerim indirme kayıtları için SQL `~/Masaüstü/madematik_projelerim_indirmeler_2026-12-13.sql` (yerel veritabanında denendi, canlıya kullanıcı aktarır); .deb `~/Masaüstü/DEBLER/drAW3D_0.1.8_amd64.deb`.

## Yardımdaki komutlar alfabetik sırada (2026-12-24, kullanıcı isteği; seçenek 1 seçildi; 2026-12-27 yerelde uygulandı)

Kullanıcı: "drAW2D-3D de yardım menüsündeki komutlar alfabetik sırada olmalılar." drAW2D ve drAW3D'de birlikte
yapılacak; kullanıcı açıkça istemeden kodlanmaz.

- **Bugün:** yardım penceresi (`src/ui/help-popup.ts`) `src/commands/language.ts`'ten üretilir; konular
  `HELP_TOPICS` sırasıyla, her konunun komutları `LANGUAGE` tablosundaki sırayla gelir. Bu sıra öğretim sırasıdır
  (Nokta → Doğru → Doğru Parçası …), alfabetik değildir.
- **Öneri:** sıralama tabloyu elle dizerek değil, pencere üretilirken yapılsın: `localeCompare(…, 'tr')` ile
  (Ç, Ğ, İ, Ö, Ş, Ü doğru yerde; büyük/küçük harf farkı gözetilmez). Böylece sonradan eklenen komutlar da
  kendiliğinden sırada olur; komut girişindeki öneriler ve arama etkilenmez.
- **Seçenekler (karar kullanıcıda):**
  1. Konular da alfabetik, her konunun içindeki komutlar da alfabetik (önerilen).
  2. Konular bugünkü öğretim sırasında kalır, yalnız konuların içindeki komutlar alfabetik olur.
  3. Konu başlıkları kalkar, bütün komutlar tek alfabetik listede.
- **Kullanıcı kararı (2026-12-24):** seçenek 1 — "hem konular hem konunun içindeki komutlar alfabetik".
  Kodlama için kullanıcının ayrıca "uygula" demesi beklenir.
- **Dikkat:** konular sıralanırsa bugünkü öğretim sırası kaybolur. "Eğimli Doğru: ax + b",
  "(<Apsis>, <Ordinat>)", "Kaydırıcı: ad = değer" gibi komut adı olmayan söz dizimi satırları göründükleri ilk
  sözcüğe göre sıralanır; parantezle başlayanlar en başa düşer (istenirse konunun sonuna alınabilir).

## Matematik klavyesinde daha büyük yazı (2026-12-26, kullanıcı isteği; 2026-12-27 yerelde uygulandı)

Kullanıcı: "drAW2D de (gerekiyorsa 3D de) klavyedeki harfler/sayılar bir tık daha büyük olsun. Bunu da uygulamayı
unutmayalım. Şimdilik not edelim." drAW2D ve drAW3D'de birlikte yapılır (iki klavye aynı kopya).

- **Bugün:** `src/styles/styles.css` `.math-key` 14 px, komut sekmesindeki tuşlar
  (`.math-keyboard-commands .math-key`) 11 px.
- **Öneri:** 14 → 16 px, 11 → 12 px; tuş boyu değişmez. Telefonda dar düzende ve tahta kipinde taşma olmadığı
  denetlenir.
- **drAW2D'de uygulandı (2026-12-26/27):** tuşlar 16 px, komut tuşları 13 px (panelin `#rightWrapper *` 12 px kuralı
  14/11 px'i hiç uygulatmıyormuş; `:is(#rightWrapper, .math-keyboard) .math-key` ile aşıldı). Aynı turda ⌫ ← → ⇥ ⏎
  karakter yerine çizili SVG simge oldu (⏎ açık mavi, ⌫ açık kırmızı) ve alt panelin Araçlar sekmesinde klavye
  gizlenir oldu (`setPaused`). drAW3D'ye taşınması kullanıcı isteyince yapılır.

### Uygulama (2026-12-27, kullanıcı: "evet, alfabetik yardımı ve klavyeyi drAW3D'de yerelde uygula.")

drAW2D 0.1.11'deki değişiklikler aynı kopyalara taşındı:
- **Yardım:** `language.ts` `helpInOrder` (Türkçe sıralayıcı; konular ve konu içindeki satırlar alfabetik); yardım
  penceresi onu kullanır. Konular: Açı, Açınım, Ad Verme, Cisimler, Doğrular, Düzgün Çokyüzlüler, Düzlem, Kesit, Nokta,
  Ölçümler, Parametre, Yapılar. Parantezle başlayan satırlar (ör. `(<x>, <y>, <z>)`) konunun başına düşer.
- **Klavye:** tuşlar 16 px, komut tuşları 13 px (`:is(#rightWrapper, .math-keyboard) .math-key`); ⌫ ← → ⇥ ⏎ çizili SVG
  simgeli, ⏎ açık mavi, ⌫ açık kırmızı; telefonda alt panelin Araçlar sekmesinde klavye gizlenir, Cebir'de olduğu gibi
  geri gelir (`setPaused`, `side-panel.ts` `onTab`).
- **Testler:** `panel-integration.spec.ts` (yardım sırası, pencerede de), `math-keyboard.spec.ts` "telefon" (yazı boyu,
  simgeler ve renkler, Araçlar sekmesi).

## Yayın 0.1.9 (2026-12-27, kullanıcı isteği: "denedim sorun yok, gönder ve her yerde yayınla")

İçinde: yardımda alfabetik sıra, matematik klavyesinde büyük yazı, çizili ⌫ ← → ⇥ ⏎ simgeleri (⏎ açık mavi, ⌫ açık
kırmızı) ve Araçlar sekmesinde gizlenen klavye. Kullanıcı önce geçici APK'yı telefonda denedi. GitHub sürümü elle
başlatılan iş akışıyla; Play'e `play-Android` AAB'si telefondaki Chrome'dan; madematik.com web sürümü; Projelerim indirme
SQL'i drAW2D 0.1.11 ile birlikte.

**Sonuç (2026-12-27):** GitHub sürümü v0.1.9 yayında (iş akışı testleriyle geçti); madematik.com/drAW3D/ web sürümü
yüklendi; Play üretim (%100, hedeflenen tüm ülkeler) 109 (0.1.9) yüklendi ve kullanıcı onayıyla incelemeye gönderildi
(not `docs/play/magaza.md`'den; AAB + not `~/Belgeler/Play/drAW3D/0.1.9/`); Projelerim indirme SQL'i drAW2D 0.1.11 ile
birlikte `~/Masaüstü/madematik_projelerim_indirmeler_2026-12-27_drAW2D-0.1.11_drAW3D-0.1.9.sql` (yerel veritabanında
denendi, canlıya kullanıcı aktarır); .deb `~/Masaüstü/drAW3D_0.1.9_amd64.deb`. Deneme APK'sı telefondan kaldırıldı.

## Pardus Yazılım Merkezi başvurusu (2026-12-29)

Kullanıcı: "evet hazırla, sürümleri de çıkar. her yerde de yayınla. her birinin pardusa gönderme mesajlarını da hazırla
göreyim. benden onay almadan pardusa gönderme." drAW'ın başvurusu 2026-12-29'da webden gönderildi (ayrıntılar drAW'ın
yol haritasında); bu uygulamanınki hazırdı; kullanıcı onayıyla ("diğer uygulamaların formlarını da gönderelim beklemeyelim") **2026-12-29 08:57 (ilk deneme 08:45'te Pardus'un art arda gönderim sınırına takıldı: `{"status": false, "flood": true}`) webden gönderildi**, sunucu "Başarılı !" yanıtı verdi. Pardus art arda gönderimi sınırlıyor; formlar 15 dakika arayla gönderildi. Gönderilen öneriler hiçbir yerde listelenmez; yanıt ademvarol@madematik.com'a gelir.

- README: indirme bağlantıları (Google Play, web dahil) ve "Pardus'ta kurulum ve kaldırma" bölümü eklendi.
- Paket: drAW3D 0.1.10 çıktı (GitHub, web, USB, Play incelemede, Projelerim SQL'i). GitHub deb'inde izinler 0755/0644, Türkçe açıklama, telif dosyası var; lintian'da yalnız
  `dir-or-file-in-opt` ve `embedded-library` kaldı (kullanıcı kararıyla kalıyor).
- Kaldırma denemesi (bu bilgisayarda): `apt remove draw3d` ve `apt purge draw3d` programı, komutu ve menü kaydını siler;
  `~/.config/drAW3D` yerinde kalır; son sürüm temiz kuruldu, yazılabilir dosya yok, `.desktop` geçerli.
- Öneri formu (apps.pardus.org.tr/suggestapp, webden): Uygulama Adı drAW3D; Web Sitesi madematik.com; Adınız Adem VAROL;
  E-Posta ademvarol@madematik.com (telefon formda yok, yazılmaz). "Neden" taslağı (447 karakter, sınır 500;
  drAW'ın onaylanan metniyle aynı kalıpta, kullanıcıya gösterilecek):
  "drAW3D, ücretsiz ve açık kaynaklı (MIT) bir 3B geometri ve cisim açınımı uygulamasıdır; prizma, piramit, silindir, koni, küre ve düzgün çokyüzlüler, kaydırıcıyla açılan cisim açınımları, açınımı gerçek ölçekte yazdırma ve düzlemle kesit alma gibi özellikler sunar. Reklam ve veri toplama yoktur. Android sürümü Google Play'de, web sürümü madematik.com/drAW3D adresinde yayınlanmıştır. Kaynak kodu ve deb paketi: https://github.com/200709078/drAW3D"
