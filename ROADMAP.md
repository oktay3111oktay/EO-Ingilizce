# Yol haritası
| Sürüm | Kapsam | Kabul kapısı |
|---|---|---|
| 0.0.1 | İlk tasarım ve araştırma | Önceki tasarım |
| 0.0.2 | Live Conversation kapsamı, ekran taslağı ve güvenlik | Yeni modül kapsamı onaylandı; genel geliştirme onayı bekleniyor |
| 0.0.3 | Eğitim Koçu, hedef odaklı Listening/Speaking, avatar senaryosu, sesli eğitim | Genel geliştirme onayı bekleniyor |
| 0.1.0 | Ayrı origin planı; PWA iskeleti, DB, i18n, yedek/göç; TTS + Pronunciada/Whisper ayrı PoC | Mobil/masaüstü gerçek cihaz ölçümü, ağ/gizlilik, yedek doğrulama |
| 0.2.0 | Kaynak kütüphanesi, WhatsApp TXT/ZIP, PDF, Office, görsel OCR, medya, onay | Tüm sayfalar, yeniden yükleme idempotansı, denetim ve kaynak izi |
| 0.3.0 | Vocabulary, Grammar, Reading, Writing, Comprehension, sınav üretimi; Grammar Academy konu haritası, tanı ve onaylı ders şablonları | Doğru/tekil cevap, kullanıcı onayı, yanlış varyantlar |
| 0.4.0 | Listening, Speaking, kayıt ve STT; Live Conversation platform yönetimi, bağlantı açma, senaryo, geçmiş ve onaylı özet aktarımı; hedef diyaloglar, rol değiştirme, sesli koç ve avatar talimatları | Gizli metin, doğru metin hizalama, kayıt silme, yerel/izinli ağ; harici link/kota/gizlilik, aktarım ve metrik ayrımı |
| 0.5.0 | Akustik telaffuz (PoC geçerse), minimal çiftler, geçmiş | Fonem ve vurgu karşılaştırması, güvenilirlik; geçmezse ölçülmedi ve kayıtlı karşılaştırma |
| 0.6.0 | FSRS beceri bazında, Business English, diyalog, gelişim; adaptif koç programı ve beceri bazında zayıf alan tekrarları | Ayrı skorlar, tarih, veri yedeği ve regresyon |
| 1.0.0 | Kullanılabilir yayın, tüm desteklenen fonksiyonlar | Masaüstü/mobil, PWA, gizlilik, geri yükleme, regresyon ve kullanıcı kabulü |

Her sürümde çalışan dosyaların tamamı, sürüm numarası, test sonucu, changelog ve geri dönüş planı. Doğrulanmayan özellik tamamlandı olarak işaretlenmez. Ücretli servis yok. Duru deposuna erişim/değişiklik yok.

## Gerçekleşen V0.1.0 ve sıradaki kabul kapıları
V0.1.0 önizleme kodu hazır, 17 Node testi başarılı. Tamamlandı anlamına gelmez. Önce ayrı GitHub deposu/Pages kurulumu, Android/masaüstü gerçek tarayıcı kabul testi ve mikrofon izin/gizlilik testi. Ardından PDF.js/Tesseract (yerel, tüm sayfalar), doğrulanmış XLSX/DOCX örnekleri, WhatsApp medya ilişkilendirme ve gerçek yedek testleri; yerel Whisper/Pronunciada fizibilitesi ve lisans kontrolü; FSRS, tam CEFR içeriği, performansa göre adaptif eğitim, ileri sınav türleri, tam dil çevirisi ve grafikler. Tam V1.0 ancak kabul kriterleri geçtikten sonra.

## 0.1.1 — 2026-12-05 — Görsel OCR
New Words WhatsApp notlarının ekran görüntülerinden okunması önceliklendirildi. PNG/JPG/WEBP/BMP, doğrudan veya ZIP içinden; İngilizce ve Türkçe Tesseract.js 6.0.1, core 6.0.0; opt-in, sandbox iframe + WebAssembly/worker. Kod ve model dosyaları jsDelivr'dan alınır; OCR yerel yürütülür, dış OCR servisine görüntü yükleme yapılmaz. Model önbelleği sandbox nedeniyle garanti edilmez; ilk ve gerekirse sonraki oturumlarda internet gerekir. Metin ve orijinal görsel saklanır; adaylar onay bekler. Okunamayan görsel kaybolmaz; yeniden yüklenebilir. OCR güvenirliği anlam doğruluğu değildir. PDF OCR/karma tablo eşleştirme/otomatik çeviri doğrulama yok. Mevcut veri şeması korunur. Yayın deposu: oktay3111oktay/EO-Ingilizce, Pages ana ekranı 0.1.0 telefonda açılmıştır. 0.1.1 gerçek OCR ve mobil cihaz testi henüz yapılmamıştır. Duru/Öğretmenim değiştirilmedi.

## 0.1.2 — 2026-12-05 — OCR örnek grupları ve kaynak yönetimi
391 kaynak aktarımı ve entail örneği kullanıcı ekranında doğrulandı; tüm kaynakların OCR doğruluğu bilinmiyor. Açıkça etiketlenmiş, numaralı ve alternatif cümleli İngilizce OCR örnekleri yapılandırılır; satır bölünmeleri birleştirilir, bilinen arayüz metinleri dışarıda bırakılır. Benzer kelimeler adaydır; Türkçe anlam yoksa boş kalır. Diğer formatlar eski onay hattında korunur. Mevcut OCR metinlerini yeniden ayrıştırma kullanıcı onaylıdır; tanınan, düzenlenmemiş bekleyen satırlar silinmeden arşivlenir, onaylılar ve kaynaklar korunur. Yedek önerilir. Kaynak ve onay kuyruğunda 20'li sayfalama, arama ve OCR sayıları; örnekleri sesli dinleme/tekrar. Örnek metin üzerinden bağımsız parser doğrulaması başarılı; tüm Node testleri ve gerçek mobil UI regresyonu henüz çalıştırılmadı. Duru/Öğretmenim değiştirilmedi.

## 0.1.3 — 2026-12-05 — English-first öğrenme
Kullanıcı tercihi: önce İngilizce tanım, benzer ifadeler ve örnekler; Türkçe anlam/çeviri yalnızca isteğe bağlı açılır alan. Vocabulary, tekrar, sınav geri bildirimi ve gramer/koç örneklerinde çeviriler kapalı başlar. Onay ekranında Türkçe alanı açılabilir, zorunlu değildir; EN ifade ve TR anlam veya EN tanım/örnek gerekir. İngilizce tanım elle girilebilir; 9 başlangıç tanımı ayrı olarak yerleşik ek bilgi şeklinde etiketlenir, diğer eksik tanımlar uydurulmaz. Varsayılan test EN tanım→kelime, English dictation; iki dilli testler açık seçimle kullanılabilir. Mevcut IndexedDB ve orijinal kaynaklar değiştirilmez. Çeviri verisi varsa gösterilir; eksik çeviriler otomatik tamamlanmaz. İzole JS mantık kontrolleri ve app sözdizimi kontrolü başarılı; gerçek cihaz ve tam regresyon henüz yapılmadı. Duru/Öğretmenim değiştirilmedi.

## 0.1.4 — 2026-12-05 — Ayrıştırma teşhisi
Kullanıcı cihazında 391 kaynak, 390 OCR metni ve 0 yeni/0 arşiv sonucu görüldü. Kesin neden cihaz verisi olmadan doğrulanmadı. Katı parser korunup açık kelime başlığı ve tamamlanmış numaralı örnekleri tanıyan kısmi fallback eklendi. Kısmi/önceden değiştirilmiş kayıtlar arşivlenmez; yeni adaylar onay bekler. Kalıcı ayrıştırma raporu taranan, yeni, kısmi, önceki, tanınmayan ve arşivlenen sayıları gösterir; JSON raporu sadece kaynak adı/durum içerir. Mobil menü kaydırma düzeltmesi. 5 parser koşulu ve app sözdizimi kontrolü geçti; cihazdaki gerçek 390 kaynak ve mobil UI henüz test edilmedi. Veriler yerel kalır; Duru/Öğretmenim değiştirilmedi.
