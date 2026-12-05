# İNGİLİZCE v0.2.3 — Görsel denetim sonuçlarının güvenli aktarımı

Bağımsız Erkan/İngilizce projesi. Genel geliştirme onayı alındı. Bu sürüm tam V1.0 değildir. Duru/Öğretmenim ile dosya veya veritabanı paylaşmaz. Ücretli API yok.

## Kurulum
1. GitHub'da yeni `Erkan-Ingilizce` (veya `Erkan` altında bağımsız `İngilizce`) deposu oluşturun. Ücretsiz GitHub Pages için public repo kullanılabilir; yalnızca uygulama kodunu yükleyin, kişisel notları asla yüklemeyin.
2. Yayın ZIP'ini açıp içindeki `index.html`, `style.css`, `src`, `vendor`, `manifest.webmanifest`, `service-worker.js` ve ikonları **klasör yapısı bozulmadan** repo köküne yükleyin. `.nojekyll` dahil. Ana depo ayrı olsun; Öğretmenim'e dokunmayın.
3. Settings > Pages > Build and deployment > Deploy from a branch > main > /(root) > Save. GitHub'ın oluşturduğu gerçek HTTPS adresini kullanın.
4. Android Chrome ile açın; menüden Ana ekrana ekle / Uygulamayı yükle (tarayıcı destekliyorsa). Güncellemeler için yedek alıp yeni sürümde sayfayı yenileyin.
5. Bilgisayarda yerel test: Python 3 yüklüyse bu klasörde `python -m http.server 8000`, sonra http://localhost:8000. HTML dosyasına çift tıklamak ES modules ve PWA için yeterli değildir.

## İlk çalışma
Eğitim Koçu > "I wouldnt tell, would have told gibi cümleleri kuramıyorum" > Konuyu analiz et > eşleşen ders > Program oluştur. Ses ayarlarından cihazda bulunan İngilizce sesi seçin. Diyaloğu dinleyin, çoktan seçmeli anlama sorusunu cevaplayın, ardından sesli cevap veya kayıt deneyin. Konuşma tanıma cihazda desteklenmeli; dış servis varsayılan kapalıdır. Live Conversation > talimatı kopyala > harici öğretmen sitesini aç; talimatı kendiniz iletin. Özetini kaynak onay kuyruğuna aktarabilirsiniz.

## Uygulanan kapsam
- IndexedDB'de bağımsız yerel saklama; TXT/CSV/MD, WhatsApp TXT/ZIP; DOCX metin, XLSX hücre ayrıştırma kodu. Fotoğraf/PDF/ses orijinalleri saklanır; OCR/PDF metin çıkarımı yok.
- Aday kayıt, manuel çift dil doğrulaması, tekil/toplu onay, düzenleme, silme, tekrar denetim, dosya/mesaj hash ile tekrar önleme; kategori oluşturma/yeniden adlandırma.
- Kelime kütüphanesi ve manuel metadata; onaylı çiftlerden üç temel soru biçimi; beceri bazlı basit aralıklı tekrar; gerçek kayıtlar üzerinden istatistik.
- 4 yerleşik konu, 8 diyalog; hedef kalıp tespiti, sesli anlatım, dinleme soruları, açık uçlu speaking, kayıt, minimal çiftler, harici öğretmen talimatı. Tanınmayan konular için yerleşik ders uydurulmaz.
- TTS, tarayıcı STT ve MediaRecorder entegrasyon kodu; metin eşleşmesi gerçek telaffuz değildir. 10 dış platform bağlantısı ve manuel geçmiş. PWA manifest + çevrimdışı uygulama kabuğu, ZIP yedekleme/geri yükleme kodu. Bunların gerçek tarayıcı testi henüz tamamlanmadı.

## Bilinen eksikler ve doğrulama
17 Node otomatik testi geçti; JavaScript sözdizimi kontrolü geçti. Yerel web adresini engelleyen yönetici tarayıcı politikası nedeniyle gerçek tarayıcı arayüzü, PWA, mikrofon, TTS, STT, DOCX/XLSX DOM ayrıştırma ve ZIP yedek geri yükleme uçtan uca doğrulanmadı. GitHub bağlantısı yalnızca Öğretmenim deposunu gösterdi, yeni repo/Pages oluşturma aracı yok; yayın yapılmadı. Npm erişimi DNS hatası nedeniyle yok; JSZip yerel kurulumdan alındı. PDF.js/Tesseract, gerçek akustik motor, Whisper, FSRS, tam CEFR müfredatı, kapsamlı otomatik ders üretimi, program adaptasyonu, tam TR/EN çeviri, şifreli yedek, ileri sınav türleri sonraki kapsam. Program süreleri hedef; otomatik günlük plan veya akustik ölçüm yok. Cihazda ses bulunmazsa açık uyarı. Harici platform kotaları ve gerçek görüşme henüz doğrulanmadı.

`npm test` (Node 22) bağımlılık kurulumu olmadan çalışır. `TEST_SENARYOLARI.md` güncel sonuç ve bekleyen testleri içerir.

## 0.1.1 — 2026-12-05 — Görsel OCR
New Words WhatsApp notlarının ekran görüntülerinden okunması önceliklendirildi. PNG/JPG/WEBP/BMP, doğrudan veya ZIP içinden; İngilizce ve Türkçe Tesseract.js 6.0.1, core 6.0.0; opt-in, sandbox iframe + WebAssembly/worker. Kod ve model dosyaları jsDelivr'dan alınır; OCR yerel yürütülür, dış OCR servisine görüntü yükleme yapılmaz. Model önbelleği sandbox nedeniyle garanti edilmez; ilk ve gerekirse sonraki oturumlarda internet gerekir. Metin ve orijinal görsel saklanır; adaylar onay bekler. Okunamayan görsel kaybolmaz; yeniden yüklenebilir. OCR güvenirliği anlam doğruluğu değildir. PDF OCR/karma tablo eşleştirme/otomatik çeviri doğrulama yok. Mevcut veri şeması korunur. Yayın deposu: oktay3111oktay/EO-Ingilizce, Pages ana ekranı 0.1.0 telefonda açılmıştır. 0.1.1 gerçek OCR ve mobil cihaz testi henüz yapılmamıştır. Duru/Öğretmenim değiştirilmedi.

## 0.1.2 — 2026-12-05 — OCR örnek grupları ve kaynak yönetimi
391 kaynak aktarımı ve entail örneği kullanıcı ekranında doğrulandı; tüm kaynakların OCR doğruluğu bilinmiyor. Açıkça etiketlenmiş, numaralı ve alternatif cümleli İngilizce OCR örnekleri yapılandırılır; satır bölünmeleri birleştirilir, bilinen arayüz metinleri dışarıda bırakılır. Benzer kelimeler adaydır; Türkçe anlam yoksa boş kalır. Diğer formatlar eski onay hattında korunur. Mevcut OCR metinlerini yeniden ayrıştırma kullanıcı onaylıdır; tanınan, düzenlenmemiş bekleyen satırlar silinmeden arşivlenir, onaylılar ve kaynaklar korunur. Yedek önerilir. Kaynak ve onay kuyruğunda 20'li sayfalama, arama ve OCR sayıları; örnekleri sesli dinleme/tekrar. Örnek metin üzerinden bağımsız parser doğrulaması başarılı; tüm Node testleri ve gerçek mobil UI regresyonu henüz çalıştırılmadı. Duru/Öğretmenim değiştirilmedi.

## 0.1.3 — 2026-12-05 — English-first öğrenme
Kullanıcı tercihi: önce İngilizce tanım, benzer ifadeler ve örnekler; Türkçe anlam/çeviri yalnızca isteğe bağlı açılır alan. Vocabulary, tekrar, sınav geri bildirimi ve gramer/koç örneklerinde çeviriler kapalı başlar. Onay ekranında Türkçe alanı açılabilir, zorunlu değildir; EN ifade ve TR anlam veya EN tanım/örnek gerekir. İngilizce tanım elle girilebilir; 9 başlangıç tanımı ayrı olarak yerleşik ek bilgi şeklinde etiketlenir, diğer eksik tanımlar uydurulmaz. Varsayılan test EN tanım→kelime, English dictation; iki dilli testler açık seçimle kullanılabilir. Mevcut IndexedDB ve orijinal kaynaklar değiştirilmez. Çeviri verisi varsa gösterilir; eksik çeviriler otomatik tamamlanmaz. İzole JS mantık kontrolleri ve app sözdizimi kontrolü başarılı; gerçek cihaz ve tam regresyon henüz yapılmadı. Duru/Öğretmenim değiştirilmedi.

## 0.1.4 — 2026-12-05 — Ayrıştırma teşhisi
Kullanıcı cihazında 391 kaynak, 390 OCR metni ve 0 yeni/0 arşiv sonucu görüldü. Kesin neden cihaz verisi olmadan doğrulanmadı. Katı parser korunup açık kelime başlığı ve tamamlanmış numaralı örnekleri tanıyan kısmi fallback eklendi. Kısmi/önceden değiştirilmiş kayıtlar arşivlenmez; yeni adaylar onay bekler. Kalıcı ayrıştırma raporu taranan, yeni, kısmi, önceki, tanınmayan ve arşivlenen sayıları gösterir; JSON raporu sadece kaynak adı/durum içerir. Mobil menü kaydırma düzeltmesi. 5 parser koşulu ve app sözdizimi kontrolü geçti; cihazdaki gerçek 390 kaynak ve mobil UI henüz test edilmedi. Veriler yerel kalır; Duru/Öğretmenim değiştirilmedi.

## 0.1.5 — 2026-12-05 — OCR metinlerini dışa aktar
Gerçek cihaz sonucu: 390 OCR metni, 1 önceden yapılandırılmış, 389 biçim tanınmadı. Büyük yedek ZIP dosyasının ChatGPT'ye aktarımında kullanıcı zorlandı. Kaynak kütüphanesinde bütün OCR metinlerini tek TXT olarak indirme ve yapılandırılmamış kaynaklardan eşit aralıklı 10 örneği hazırlama/kopyalama eklendi. Dosya adları ve OCR metinleri dahil; görseller, sesler, öğrenme geçmişi dahil değil. Kullanıcı paylaşmadan önce kontrol eder; otomatik dış veri gönderimi yok. Yerel kaynaklar değiştirilmez. 6 izole mantık kontrolü ve app sözdizimi kontrolü geçti. Gerçek cihaz kopyalama ve tam regresyon bekliyor. Ayrıştırıcı henüz değiştirilmedi; gerçek metin örnekleri gerekli. Duru/Öğretmenim değiştirilmedi.

## 0.1.6 — 2026-12-05 — Çok biçimli OCR
Kullanıcının 10 OCR örneğini temel alan çok kayıtlı ayrıştırıcı: numaralı İngilizce alternatif cümleler, TR etiketli gramer bölümleri, İngilizce tanım, kelime listesi, bağlamsal tanım, sınırlı deyim ipuçları, phrasal verb ve bağlam adayları. Bozuk diyalog aday yapılmaz. 12 ek yerleşik İngilizce tanım (orijinal dışı olarak etiketli). Kaynak başına birden çok aday; eski kayıtlar silinmez/arşivlenmez; aynı kaynak ve hedef için yapılandırılmış kayıt tekrar eklenmez. Onay kuyruğunda yapılandırılmış aday filtresi varsayılan, eski kayıtlar düğmeyle erişilebilir. Türkçe çeviri kapalı. 10 örneği temsil eden test metinlerinde 9 kaynak/12 aday ve 1 tanınmayan diyalog; örnek/çeviri kontrolleri ve JS sözdizimi başarılı. Tüm 390 gerçek metin ve telefon testi henüz yapılmadı. Otomatik anlam doğrulama yok, genel biçim kapsaması sınırlı. Duru/Öğretmenim değiştirilmedi.


## 0.1.7 — Genişletilmiş OCR ayrıştırma
Başlık, kelime ve ifade ipuçları, iki dilli karşılaştırmalar ve numaralı örnekler için ek kurallar. Yerel 390 OCR metniyle test: 169 kaynak tanındı, 199 aday üretildi, 221 kaynak tanınmadı. Bu rakamlar doğruluk veya onay oranı değildir. Adaylar manuel doğrulama gerektirir. Ham kaynaklar yayınlanmadı; eski kartlar korunur.


## 0.1.8 — Yerel OCR aday aktarımı
Kaynak kütüphanesinden kişisel aday JSON dosyası yüklenebilir. Kaynak adı ve OCR metninin SHA-256 özeti eşleşmelidir. Adaylar onay bekler, önceki kartlar değişmez, tekrar aktarım mükerrer aday oluşturmaz. Kaynak dosyası ve kişisel aday JSON'u depoya eklenmez. Sentetik testte eşleşme, farklı özet, eksik kaynak ve mükerrer aktarım kontrol edildi; cihazda ayrıca test edilmelidir.

## 0.1.7 — 2026-12-05 — Tam arşiv üzerinde ölçüm
Kullanıcı kitaplığındaki 390 OCR metni incelendi; 370 kaynak için hedef kelime/ifade ipuçları derlendi. Orijinal metin, görsel ve dosya adları repoya eklenmedi; yalnızca metin parmak izi ve eğitim hedefleri saklandı. Uygulama kendi yerel OCR metninden aday örnekleri çıkarır. Kaynak başına çoklu aday, mevcut yapılandırılmış hedeflerin tekrar eklenmemesi ve eski kayıtları koruma devam eder. Tam OCR metin arşivi üzerinde 370/390 kaynakta 464 aday; 363 adayda örnek veya kaynak tanımı, diğerlerinde eksik alan olabilir. Bu bir doğruluk veya onay oranı değildir; manuel inceleme gereklidir. Belirsiz OCR kaynağı atlanır. Sonuçtan onay kuyruğuna doğrudan geçiş eklendi. Gerçek telefon test edilmedi. Duru/Öğretmenim değiştirilmedi.


## 0.1.9 — Toplu içerik denetimi
Kaynak kütüphanesinde yeni Toplu içerik denetimi bölümü: bekleyen yapılandırılmış OCR ve OCR dışı kartlar için 100 kartlık veya tüm adayları içeren JSON dışa aktarımı. ChatGPT yanıtı yerelde önizlenir, kimlik ve SHA-256 içerik revizyonu karşılaştırılır; onaylı veya değişmiş kartlar korunur, geçersiz alanlar reddedilir. Değişiklikler eski/yeni ve kaynak/AI ayrımıyla gösterilir. Eksik anlam/tanım/iki dilli örnek, bağlamsal hedef veya yinelenen hedef yeşil toplu onaydan çıkarılır. Onay kullanıcı onayı gerektirir; sarı öneriler tekil uygulanabilir, kırmızı uygulanmaz. Orijinal kaynak, önceki alanlar ve öğrenme geçmişi korunur. CEFR tahmini, eş anlam ve dilbilimsel doğruluk kullanıcı doğrulaması gerektirir. Otomatik birleştirme yok. Sentetik işlev ve sözdizimi testleri başarılı; gerçek cihaz/JSON denetimi henüz test edilmedi. Kişisel notlar GitHub’a eklenmedi.


## 0.2.0 — Görsel notlarının korunması
Görsel kartlarında ve denetim önizlemesinde orijinal görsel ve tam ham OCR metnine erişim; yapılandırılmamış görselleri ZIP olarak yerel dışa aktarma; görsel ve diğer kaynakları ayrı denetim paketlerine alma; daha önce denetlenmiş bekleyen kayıtları yeniden dışa aktarma. Metin kaynaklarının kart bazındaki orijinallerinin tek kaynak altında yanlışlıkla boş bırakılması düzeltildi; eski JSON revizyon doğrulaması değişmedi. Yeşil ve sarı önerileri tek işlemde uygulama seçeneği kayıtları pending durumunda tutar. Kırmızı öneriler uygulanmaz. Sentetik testlerde kaynak metinleri, kaynak filtresi, onaysız uygulama ve yeniden dışa aktarma başarılı. Orijinal görüntülerin OCR doğruluğu, tüm örnekler ve canlı cihaz henüz doğrulanmadı. Kişisel dosya ve adaylar repoya eklenmedi.


## 0.2.1 — Görselden kurtarılan notlar
Yerel aday aktarımı artık ocr-visual-candidates-v2 biçimini de kabul eder. Kaynak adı ve SHA-256 ile mevcut görsele bağlanır, ham OCR ve eski kartlar değiştirilmez. Görselden elle okunan metin, kullanım notu, ek tanım, Türkçe anlam ve kökeni etiketli örnekler ayrı tutulur. Fotoğraftan çıkarılan hedefler manuel doğrulama gerektirir. Yeni kayıtlar pending durumunda; eski biçim desteklenmeye devam eder. Sentetik test: yeni biçim, tekrar aktarım, yanlış parmak izi, eski biçim başarılı. Gerçek cihaz testi yapılmadı. Kişisel kaynaklar ve aday dosyaları repoya yüklenmedi.


## 0.2.2 — Orijinal görsel denetim paketleri
Görselden kurtarılmış notu bulunmayan kaynaklar 25'er görsellik ZIP paketlerine ayrılır. Paket orijinal görselleri, OCR metnini, mevcut yapılandırılmış kartları ve revizyon kimliklerini içerir. Dışa aktarma kayıtları değiştirmez. Paket sayısı kaynak sayısına bağlıdır; görüntü doğruluğu veya içerik eksiksizliği otomatik onaylanmaz. 390/21 örnekli paketleme testi ve JS sözdizimi kontrolü başarılı; gerçek cihaz testi yapılmadı. Görseller GitHub'a yüklenmez.


## 0.2.3 — Görsel denetim sonucu aktarımı
Tam görsel denetim paketi JSON sonucu, kaynak parmak izi ve mevcut kart revizyonları eşleştiğinde yerel olarak uygulanır. Okunan kaynak notu ve Türkçe çeviri ayrı tutulur; kesik görüntüler işaretlenir. Mevcut kart kimliği, öğrenme geçmişi, önceki alanlar, ham OCR ve orijinal dosyalar korunur. Eksik hedef ifadeler yeni bekleyen kart olarak eklenebilir. Onaylı kart, güncellenmiş kart, taslak veya mükerrer sonuç korunur; otomatik onay yok. Sentetik testler ve sözdizimi kontrolü başarılı; telefon testi yapılmadı. Kişisel görseller ve sonuç dosyaları repoya eklenmedi. Paket seçimi kalan kaynaklara göre yeniden hesaplanır.
