# Test senaryoları — 0.0.3
Durum: **Planlandı / çalıştırılmadı.** Uygulama kodu yok. Gerçek kullanıcı verisi yerine sentetik fixture kullanılacak.

| ID | Test | Beklenen |
|---|---|---|
| T01 | TR/EN WhatsApp tarih biçimi, multiline, sistem ve medya | İçerik korunur, sistem ayrılır, doğru konum |
| T02 | Aynı ZIP iki kez, daha sonra ek mesajlı ZIP | Yalnız yeni içerik; önceki onay ve geçmiş aynı |
| T03 | Aynı kelime farklı anlam ve iki kaynak | Anlamlar ayrı; kaynaklar bağlı; yanlış birleştirme yok |
| T04 | 5 sayfalı karma PDF, 3 sayfa tarama | 5 sayfa raporu; OCR, başarısız sayfa açık |
| T05 | DOCX tablo/görsel/dipnot, XLSX çok sayfa/hidden | Erişilebilir içerik tüm sayfalardan, destek dışı rapor |
| T06 | Bozuk/şifreli belge, eski DOC, codec yok | Açık hata, orijinal korunur, sahte başarı yok |
| T07 | ZIP bombası/HTML script/path traversal | Engelle; ağ/çalıştırma yok; diğer işler güvenli |
| T08 | OCR belirsiz çeviri, çelişki, toplu onay/recheck | Kırmızı; açık doğrulama; onaylı revizyon değişmez |
| T09 | Kategori/CEFR manuel, bilinmeyen seviye | Filtre doğru; alt kategori, id sabit |
| T10 | Kaynak silme/editleme | Geçmiş tutarlı; soru snapshot korunur |
| T11 | TTS US/UK yok, boundary yok, 5 hız, stop/pause/resume | Yalnız gerçek ses; doğru fallback; gizlilik |
| T12 | Mic izin reddi, navigation, hata, recording opt-out | Track kapanır; gösterge doğru; kayıt saklanmaz |
| T13 | Local STT yok, remote consent reddi | Uzak ağ çağrısı yok; manuel fallback |
| T14 | Whisper model indirme, offline tekrar, düşük RAM | Ağda sadece model; graceful fail; cache/limit |
| T15 | ASR hedef: eksik/fazla/değişen kelimeler | Doğru token hizalama, WER ve match; gerçek telaffuz etiketi yok |
| T16 | Pronunciada Android/iOS/desktop, cold/warm | Model MB/RAM/latency ölçülür; crash yok veya açık fallback |
| T17 | Fonem/vurgu US/UK, minimal çiftler, gürültü, Türkçe ana dil | İnsan etiketli bağımsız örneklerle hata/yanlış alarm/correlation; kabul kriteri PoC öncesi belirlenir; geçmezse puan yok |
| T18 | Ölçülemeyen prosody/intonation | null ve ölçülmedi, 0 puan değil |
| T19 | Kendi sesi A/B, tekil/toplu silme | Kayıt oynar, silme blobu temizler, metrik geçmişi tercihe göre |
| T20 | Dinleme metni gizleme, yanlış, tekrar, hız | Cevap öncesi sızıntı yok; dinleme ayrı metrik |
| T21 | Açık uçlu konuşma/çeviri/yazma | Belirsiz cevap manuel; sahte puan yok |
| T22 | Sınav filtre, varyant, doğru cevap tekilliği | Onaylı kaynak, uygun seviye/kategori, güvenilir soru |
| T23 | FSRS anlam doğru / dinleme yanlış | Ayrı kart ve tekrar tarihi; yanlış öncelik |
| T24 | İstatistikler no-data / günlük-haftalık-aylık | null doğru, yüzde paydası ve süre doğru |
| T25 | Yedek/restore, ses dahil/hariç, bozuk yedek | Sayım/hash tutarlı; rollback; gizlilik |
| T26 | DB migration, PWA update, kota/persistence | Eski veri kaybolmaz; düşük kota uyarısı |
| T27 | Ağ denetimi import/OCR/voice, ayrı origin | Kişisel payload dışarı çıkmaz izinsiz; Duru erişimi yok |
| T28 | 360px mobil/tablet/desktop, klavye/ekran okuyucu | Taşma yok, dokunma hedefleri, renk dışı metin |
| T29 | 1000+ mesaj, büyük arşiv, iptal/yeniden başlat | Arayüz kilitlenmez; kısmi durum güvenli |
| T30 | Tam sürüm regresyonu | Eski modül testleri başarılı; sürüm ve belge uyumlu |
| T31 | Live Conversation ana ekran ve Speaking bağlantısı, mobil TR/EN | Modüle erişim; görüntülü/sesli ayrımı; Nuance öncelikli |
| T32 | Harici URL, zararlı protokol, yeni sekme, offline | HTTPS güvenliği; noopener/noreferrer; ağ yoksa açık uyarı |
| T33 | Platform ücretsiz kota, deneme, değişiklik, ekle/düzenle/sil | Kullanım türü ve son kontrol açık; sınırsız ücretsiz iddiası yok |
| T34 | Senaryo A1–C2, mesleki/özel konu, aksan, süre, hata politikası | Talimat doğru oluşur, kullanıcı düzenler/kopyalar; kişisel veri otomatik iletilmez |
| T35 | Harici site açma ve kamera/mikrofon | Gizlilik uyarısı; yerel mikrofon kapalı; kişisel dosya veya kayıt dış servise gitmez |
| T36 | Harici oturum geçmişi ve süre | Link tıklaması süre sayılmaz; manuel süre, düzenle/sil, dış pratik ayrı |
| T37 | Özet aktarımı, tekrar yükleme, şüpheli çeviri | Orijinal korunur; mükerrer önlenir; onaysız aday öğrenmeye girmez |
| T38 | Harici skor ve yerel fonem/STT metrikleri | Kaynak ve ölçüm türü ayrı; sahte telaffuz skoru yok |
| T39 | Yeni depolar, yedek/restore, migration, Duru izolasyonu | Platformlar/geçmiş/presetler yedekte; mevcut veri kaybolmaz; Duru değişmez |
| T40 | Platform gerçek görüşme erişimi, Android/iOS/desktop | Güncel link/kota/hesap koşulları kaydedilir; destek yoksa açık durum; ücretli API yok |

| T41 | TR/EN yazılı veya sesli “I wouldn't tell” konu tarifi | Aday konular, kısa tanı ve onay; İngilizce STT modeli Türkçe diye kullanılmaz |
| T42 | Belirsiz konu, kütüphanede ders yok | Belirsizlik gösterilir, yanlış kesin tanı/uydurma ders yok |
| T43 | Yalnız sesli mod, yazma kapalı | Anlatım/sorular/geribildirim dinlenebilir, sesli cevap veya seçim; klavye zorunlu değil |
| T44 | 20 dk plan, süre ve dağılım değiştirme | Hedef süre toplamı tutarlı; gerçek süre ayrı, listening/speaking öncelikli |
| T45 | Hedef would have / should have doğal diyalog | Onaylı doğal bağlam, hedef yoğunluğu, farklı örnekler ve anlam kontrolü |
| T46 | Dinleme öncesi gizli metin | Metin/çeviri cevap sonrası; hız, tekrar, konuşmacı sırası ve gerçek ses desteği |
| T47 | Rol değiştirme ve hedef yapıyı kullandırma | Açık uçlu yönlendirici soru, ipucu, yeniden sesli cevap, doğru alternatife haksız hata yok |
| T48 | STT hatası / serbest cevap belirsiz | Tanıma ve gramer ayrımı; tekrar/manuel değerlendirme, sahte skor yok |
| T49 | Düşük başarı ve sonraki gün | Konu ve beceri bazlı ek çalışma, farklı bağlam, aralıklı tekrar |
| T50 | Yüksek başarı / az örnek | Tek doğruya göre tam öğrenildi denmez; kanıt sayısı ve farklı bağlam dikkate alınır |
| T51 | Avatar talimatı oluşturma | Hedef yapılar, bağlam, konuşma sırası, düzeltme, özet; kullanıcı düzenleyebilir |
| T52 | Avatar konu desteği bilinmiyor, ücretsiz kota dolu | Uyarı; manuel sözlü talimat, başka ücretsiz seçenek/yerel diyalog; ücretli otomatik geçiş yok |
| T53 | Dış oturum aç, özet aktar | Kaynak/kişisel ses otomatik gitmez; süre manuel, onaylı hata/kelime aktarımı, dış skor ayrı |
| T54 | Koç planları ve konu denemeleri yedekle/restore | Yeni depolar ve revizyonlar korunur; eski veriler aynı, Duru bağımsız |
| T55 | Tekil modüller ve koç birlikte, mobil/masaüstü | Regresyon, mikrofon izinleri, navigasyon, PWA, TTS/ASR gerçek destek yoksa alternatif |

## 0.1.0 gerçek sonuçlar (2026-12-05)
- `npm test`: 17/17 geçti. Konu eşleşmesi, bilinmeyen konu, metin mesafesi, ek sözcük, WhatsApp satır temizliği, onay, eksik iki dil, tekrar, onaysız soru yok, null ölçüm, talimat, hash, çok anlamlı soru, TXT çift aktarım, güncellenmiş WhatsApp, ZIP çoklu dosya ve okunamayan PDF işaretleme.
- `node --check` tüm src JS ve service-worker: geçti.
- Playwright mobil 390×844 Chromium testi denendi: ilk `http://localhost:8765` açılışında `net::ERR_BLOCKED_BY_ADMINISTRATOR`; mikrofon da politika ile kapalı. Bu nedenle UI, IndexedDB tarayıcı persistence, yedekleme, PWA, ses ve mobil entegrasyon testleri çalıştırılmış sayılmaz. `tests/browser_smoke.py` daha sonra yetkili gerçek ortamda çalıştırılabilir.
- Önceden planlanan 55 senaryo bu sonuçlarla topluca geçmiş sayılmaz. Gerçek ses/fonem motorları, DOCX/XLSX tarayıcı, OCR/PDF, yük/performans, cihaz değişimi, dış avatar görüşmesi ve yayın kabulü bekliyor.

## 0.1.1 — 2026-12-05 — Görsel OCR
New Words WhatsApp notlarının ekran görüntülerinden okunması önceliklendirildi. PNG/JPG/WEBP/BMP, doğrudan veya ZIP içinden; İngilizce ve Türkçe Tesseract.js 6.0.1, core 6.0.0; opt-in, sandbox iframe + WebAssembly/worker. Kod ve model dosyaları jsDelivr'dan alınır; OCR yerel yürütülür, dış OCR servisine görüntü yükleme yapılmaz. Model önbelleği sandbox nedeniyle garanti edilmez; ilk ve gerekirse sonraki oturumlarda internet gerekir. Metin ve orijinal görsel saklanır; adaylar onay bekler. Okunamayan görsel kaybolmaz; yeniden yüklenebilir. OCR güvenirliği anlam doğruluğu değildir. PDF OCR/karma tablo eşleştirme/otomatik çeviri doğrulama yok. Mevcut veri şeması korunur. Yayın deposu: oktay3111oktay/EO-Ingilizce, Pages ana ekranı 0.1.0 telefonda açılmıştır. 0.1.1 gerçek OCR ve mobil cihaz testi henüz yapılmamıştır. Duru/Öğretmenim değiştirilmedi.

OCR kabul: (1) net EN/TR PNG ve JPG, (2) WhatsApp ZIP içinde TXT+çoklu görsel, (3) aynı dosya ikinci kez, (4) eski OCR'siz görseli yeniden yükleme, (5) internet yok/bozuk görsel, (6) düşük güven ve orijinal karşılaştırması, (7) OCR kapalıyken ağ isteği yok, (8) tarayıcı Network kaydında görüntü yüklemesi yok, (9) 0.1.0 verileri/güncellenmiş PWA korunur. Üç yeni otomatik test mock OCR ile ayrıştırma/tekrar kontrolünü sınar; motoru test etmez.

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

## 0.1.7 — 2026-12-05 — Tam arşiv üzerinde ölçüm
Kullanıcı kitaplığındaki 390 OCR metni incelendi; 370 kaynak için hedef kelime/ifade ipuçları derlendi. Orijinal metin, görsel ve dosya adları repoya eklenmedi; yalnızca metin parmak izi ve eğitim hedefleri saklandı. Uygulama kendi yerel OCR metninden aday örnekleri çıkarır. Kaynak başına çoklu aday, mevcut yapılandırılmış hedeflerin tekrar eklenmemesi ve eski kayıtları koruma devam eder. Tam OCR metin arşivi üzerinde 370/390 kaynakta 464 aday; 363 adayda örnek veya kaynak tanımı, diğerlerinde eksik alan olabilir. Bu bir doğruluk veya onay oranı değildir; manuel inceleme gereklidir. Belirsiz OCR kaynağı atlanır. Sonuçtan onay kuyruğuna doğrudan geçiş eklendi. Gerçek telefon test edilmedi. Duru/Öğretmenim değiştirilmedi.
