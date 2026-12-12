## 0.3.120
- Reorder the 22 department tiles to the requested professional priority. Warehouse remains covered by Logistics rather than duplicated.
- Remove redundant ready counts and compact cards while retaining 3D icons, known counts and progress bars.

## 0.3.119
- Keep the three learner release choices on a single row with concise labels. Owner retains a single Update button without confirmation.

## 0.3.118
- Place compact original 3D Archive and My Vocabulary shortcuts to the right of Departments, centered vertically with symmetrical spacing. Remove department count and fixed bottom bar.

## 0.3.117
- Two small fixed 3D shortcuts at the bottom of Vocabulary; departments start immediately below the unchanged hero. Remove photo summary and catalog footer.
- Optional simple Update button without additional confirmation on the existing legacy device; invited users retain postpone and skip choices.

## 0.3.116
- Compact side-by-side Archive and My Vocabulary shortcuts with unchanged premium 3D icons; keep My Vocabulary on one line.
- Remove utility buttons from Modes. Retain Backup in menu and optional import/visual tools under Settings.
- Move the original photo attribution, source, license and display modification notice to About & Credits.

## 0.3.115
- Invitation link opens a dedicated installation page with browser-provided confirmation or platform instructions.
- First-time invited or installed learners choose a local username; existing records and icons remain unchanged. Firebase stays disabled.

## 0.3.114
- Add local, separately stored named profiles with optional password protection of the original profile. Password verifiers use salted PBKDF2; no server authentication or cloud synchronization is implied.
- Preserve original learning records and scope new profile preferences, learning data, and speech permissions separately.
- Pin selected application version in browser storage, retain complete downloaded shells, and provide update now, remind later, and skip version choices. Version pinning starts with 0.3.114 and depends on retained browser storage.

## 0.3.113
- Add a separate My Vocabulary area for restored personal cards; keep the department catalog unchanged.
- Personal cards in My Vocabulary use existing full card controls and return to Archive after rating.

## 0.3.112
- Show personally added vocabulary in orange in Archive, without changing learning-level colours.
- Update mobile regression to match current per-example audio controls.

## 0.3.111
- Tap words in Learning Coach or Vocabulary examples, or use Add to Archive in Translator, to prepare a personal vocabulary card.
- Preserve original example context, avoid duplicate personal entries, and save cards under the existing three learning levels. Rename Archive (Kumbara) to Archive.
- Keep personal records in a separate, backward-compatible top-level backup field without changing department pack targets.

## 0.3.110 — Original Vocabulary More examples

- Remove shared sentence templates. Reviewed examples for 16 audit terms; other cards generate five meaning-specific examples on demand using the existing on-device AI, with duplicate and format rejection and retry instead of template fallback. Generated examples are not editorially verified. Ratings and existing examples are unchanged.

## 0.3.109
- Complete main Learning Coach overview across relevant tenses, modals, negatives, conditionals, inversions and WH questions; focused cards stay grammar-specific.
- Add a complete round of new examples per construction and expand older saved passive overviews without discarding their orange examples.

## 0.3.108
- Distinguish added Learning Coach examples in orange below originals; preserve all examples and original boundaries in Saved lessons.
- Show less hides added examples first, then collapses originals to two. More examples restores originals, then added examples, before generating new ones.

## 0.3.107
- Include Had inversion directly in the passive comparison and upgrade old saved lessons when opened.
- Add different subjects and verbs for More examples, with a full nine-pattern batch for the comparison card. Remove the More examples Cancel button.

## 0.3.106
- Keep all Learning Coach examples when collapsing a topic; reopen the full set before requesting new examples.
- Update only the selected topic. Add instant contextual examples, cancellation and a 45-second limit for AI requests.
- Teach standard and inverted third conditional side by side; request equivalent grammatical alternatives in generated lessons.

## 0.3.105
- Edit the suggested Learning Coach title before starring the lesson; retain the custom title on subsequent updates.
- Move the original saved date and time to the bottom of each saved card and the lesson detail.

## 0.3.104
- Saved Learning Coach lessons use a concise topic title, original question preview and expandable full question history.
- Display the original favorite date and time; sort by creation date, not modification date. Preserve manual titles and old records.

## 0.3.103
- Learning Coach displays bilingual examples without explanatory paragraphs by default.
- Only an explicit follow-up explanation request reveals explanations in its new response; explanations remain available internally and saved lesson data is preserved.

## 0.3.102
- Context-first Learning Coach with reviewed passive and active question forms, comparison lessons and contextual follow-ups.
- Exact topic matching, current-question-first prompt with prior answer, cancellation, visible failure reason and copy-to-ChatGPT fallback.
- Saved data and speech preferences preserved.

## 0.3.101
- Pin Previous, Next and the card position counter to the bottom of the viewport on active vocabulary and archive cards.
- Reserve space below card content so ratings remain accessible; keep the menu and notification layers clear of navigation.

## 0.3.100
- Keep the active vocabulary card when returning from Pexels, Pixabay, Unsplash or the Android photo picker.
- Preserve a saved photo-return location on reload and restore archive card context when valid.
- Keep explicit launcher starts opening Modes as before; align offline shell release metadata.

## 0.3.99
- Removed the definition and Examples heading audio buttons; definition uses the full card width.
- Each example, including More examples, plays only its own sentence; word pronunciation remains separate.
- Aligned offline shell cache with the release and current module versions.

## 0.3.98
- Compact vocabulary card: definition first, centered photo, one-row photo actions and automatic file selection upload.
- Individual consistent audio controls, existing examples preserved, five additional contextual practice sentences behind a closed More examples disclosure.
- No learning data schema change.

## 0.3.97
- Optionally remember the personal Pexels API key in local browser storage (not encrypted), restore it after reload, and support disconnect/forget. Device-key helper tests passed.
- Add clickable green/yellow/red vocabulary review groups by department and in Archive, full card review with previous/next, rerating, and restore to active/unrated cards. Preserve photos and learning content. App syntax checks passed; full browser and phone tests pending.

## 0.3.96
- Replace Vocabulary automatic Openverse/Commons suggestions and batch search with direct Pexels, Pixabay and Unsplash exact-word search links on each card. Keep manual local photo upload and optional Pexels API selection. Existing photos and learning progress remain intact. Local and cloud original files are not deleted. Syntax and search link checks passed; live mobile and full browser tests pending.

## 0.3.95
- Vocabulary local photo upload now requires only a selected image and Add photo. Remove mandatory source field and repeated confirmation. Mark user-supplied files as source unspecified, retain provider attribution for API photos, and resize local originals up to 60 megapixels subject to existing 20 MB limit. Syntax/source checks passed; browser regression and actual device testing pending.

## 0.3.94
- Show direct Pexels search on all vocabulary cards. Connect a personal API key once per open session; select photos with one tap. Use Pexels for further searches while connected. Preserve the existing photo until replacement is selected. Live API and browser regression tests remain unverified.

## 0.3.93
- Add exact-word search links to Pexels, Pixabay and Unsplash, and licensed local photo import when automatic search is insufficient. Add optional personal Pexels API access for explicit single-card searches; key is memory-only, not stored in the repository or backups. No new automatic bulk stock-provider queries. Expand compliance-specific search scenes. Source-link and candidate validation checks plus app syntax check passed; live API, browser and phone tests remain unverified.

## 0.3.92
- Target two photo choices on phones and four on larger screens. Expand and rotate short scene queries across multiple search rounds before returning a partial batch. Actual availability remains dependent on public image providers. Adaptive count and query rotation checks passed; full phone and browser tests are pending.

## 0.3.91
- Vocabulary photo selection now shows up to four different, directly selectable photos in a responsive 2×2 grid. Find another photo rejects the displayed batch and searches fresh results; selected photos are saved locally. Filter duplicate sources, similar titles and perceptual thumbnail hashes, and diversify scene queries for selected abstract terms. Show an honest count if fewer than four distinct results are available. Isolated diversity and syntax checks passed; full browser and provider tests are not yet verified.

## 0.3.90
- Replace Vocabulary photo candidate grid and approval step with one automatically saved candidate at a time. Find another photo removes the rejected image and records its identity per word, rotates cached alternatives, and searches additional result pages. Show a retryable message when candidates are exhausted or providers are unavailable. Preserve speech controls, vocabulary ratings and existing photos until explicitly rejected. Isolated identity/filter and syntax checks passed; full browser and live provider tests remain necessary.

## 0.3.89
- Add separate speaker controls for English definitions and sequential playback of all example sentences on Vocabulary and Archive cards. Reuse existing speech engine and pronunciation settings. Retain 0.3.88 photo and manual speech review changes. Add simulated playback regression checks; real-device audio remains unverified.

## 0.3.88
- Learning Coach retains original speech, highlights suspect phrases for manual editing and removes alternative transcription lists. Nine isolated review tests passed.
- Vocabulary: remove repeated photo-search and replacement confirmation dialogs for explicit user actions; fix missing replacement-results container when a photo is already saved. Hide attribution below saved photos while retaining credits in the enlarged view. Add cancellable, user-initiated missing-photo search across the catalogue with saved-photo counts. Automatically found candidates are not independently verified, and network, licensing and storage limits may leave cards without a photo. Existing photos and learning records are preserved.

## 0.3.87
- Keep separately recorded questions on separate lines and review each question independently, including accumulated text without punctuation. Expand recognition-error suggestions for the reported six suspect spans. Preserve user approval and fast speech mode. Eight isolated regression tests passed; full app and phone tests still required.

## 0.3.86
- Add context-aware term review for Turkish comparison and usage questions, phonetic/spelling similarity against grammar and business vocabulary, plus regression tests for the four reported phone samples. Keep raw text and explicit OK approval. Fast speech engine unchanged. Unknown or ambiguous errors may still be missed; suggestions can be incorrect.

## 0.3.85
- Add phonetic variants for reported speech errors (buld have, coult ev) and test red review spans. Persist explicit phone speech permission in device IndexedDB as well as localStorage, restore on startup, and expose revocation. Permission is excluded from learning backups. Fast recognition and manual lesson generation remain unchanged; unknown speech errors may still escape highlighting.

## 0.3.84
- Prefer fast Turkish browser speech recognition on first launch where supported, with explicit consent before audio can be sent externally. Recognized text remains editable. Flag known phonetic aliases in a red review preview; tapping selects the corresponding original words. OK/Enter submits the reviewed question. Other speech modes remain available, and alternative results are collapsed in fast modes. Manual lesson generation remains unchanged. Unknown recognition errors may not be flagged; actual phone performance needs verification.

## 0.3.83
- Add explicitly opt-in browser speech recognition in Turkish or English. Offline fast mode uses a single Turkish-conditioned inference; detailed mode retains multiple hypotheses. Show total elapsed recording/recognition time. Browser multilingual accuracy and real device speed remain unverified. Lesson generation is unchanged.

## 0.3.82
- Learning Coach offers dictionary-based phonetic corrections for selected English grammar and business terms in mixed Turkish-English speech. Original transcripts are preserved; users explicitly choose suggested text. Manual lesson generation is unchanged. These corrections do not constitute a general bilingual recognition engine.

## 0.3.81
- Reviewed modal lessons now include might have and must have, with business examples and explicit three-example requests. Invalid AI output is retried using a simpler labeled format; incomplete output is rejected without losing the question. Mixed-language speech recognition remains unchanged.

## 0.3.80
- Learning Coach compares Turkish-conditioned, automatic and short-segment multilingual transcriptions. Offers alternative text choices and an optional larger local model. No clear button; existing composer behavior retained. Real mixed-language Android speech accuracy still requires verification.

## 0.3.79
- Remember the translation engine only after explicit online consent. Explain first-use downloads and network failures; reset failed translation workers. Improve quiet dictation, empty/undecodable recording diagnostics and cancellation. Android verification remains necessary.

## 0.3.78
- Translator defaults to private local translation and retries failed requests. Dictation retains quiet recordings for PCM validation, supports longer pauses, shows download progress and worker errors, and uses one mixed-language inference pass. Added synthetic microphone UI regression; real Android microphone still requires device verification.

## 0.3.77
- All 22 departments have 200 core cards and a 50-card expansion. Includes specialist headwords, shared business terms and explicitly labelled professional verb–noun expressions. Existing starter ranks and IDs preserved. New examples follow contextual templates. Automatic licensed photo suggestions when opening cards; existing approved photos retained. Photo matches are not individually verified or guaranteed.

## 0.3.76
- Three glossy Review folders for Vocabulary, Grammar and Sentences. Independent snapshots of mastered cards and starred lessons, initial migration, search, playback, and Review-only deletion with persistent seen keys. Old review tools remain in the menu. ZIP backup includes snapshots. Updated acceptance tests for new headings.

## 0.3.75
- Unframed star saves the whole Learning Coach lesson locally; searchable Saved Lessons with category filtering, rename and continuation. Added examples and follow-ups update the saved lesson; ZIP backup includes records. Remove textarea resize grip. Update legacy program test route.

## 0.3.74
- Compact Learning Coach: one mixed-language microphone per composer, explanation cards with independent expandable bilingual examples, optional local AI for new questions and examples. Previous study programs remain accessible in the menu. Preserve file-picker routes on resume.

# Değişiklik geçmişi

## 0.3.73 — 2026-12-07
- Android ana ekranından açılış Modes sayfasına yönlendirilir. Manifest başlangıç adresi ve launch handler güncellendi; kurulu PWA ilk açılışta eski Translator fragmentini temizler. Android mevcut pencereyi geri getirirse 1,5 saniye üzeri arka plan dönüşlerinde, aktif kayıt/işlem yoksa Modes'a döner. Normal tarayıcı derin bağlantıları korunur; öğrenme verileri ve modeller silinmez. Kurulu görünüm simülasyon testleri eklendi, gerçek Android başlatıcısı doğrulanmadı.

## 0.3.72 — 2026-12-07
- Ana ekran simgesi premium lacivert zemin ve altın EN konuşma balonu olarak yenilendi. 192/512 PNG, SVG ve maskable manifest desteği; uygulama kimliği ve öğrenme verileri değişmedi.

## 0.3.71 — 2026-12-07
- Translator: model indirmeyen, açık izinli MyMemory çevrim içi modu ve ayrı Offline modu. İlk seçim yapılmadan model indirilmez veya metin gönderilmez. Çevrim içi çeviri 850 ms yazma duraklamasıyla otomatik başlar, eski istekler iptal edilir, 12 sn zaman aşımı ve oturum içi tekrar önbelleği vardır. Ücretsiz servis kotalıdır (5.000 karakter/gün anonim), gizli metinler için Offline seçeneği korunur. Gerçek cihazda servis hızı henüz doğrulanmadı.

## 0.3.70 — 2026-12-07
- Translator başlığı kaldırıldı; mikrofonlar iki dilin başlık satırına taşındı, metin alanları kompaktlaştırıldı. Yazma sonrası gecikmeli onay penceresi kaldırıldı, cihaz içi model 300 ms duraklama sonrası otomatik başlatılır. Model yükleme durumu ve hata mesajları görünür; Android klavye composition/change olayları da işlenir. Model indirmeleri doğrulanmış ONNX depolarından; çeviri metni yerelde işlenir. Gerçek iki yönlü model testleri CI'a eklendi, mobil görünürlük ve eski yanıt iptali testleri genişletildi. Ana ekran SVG metin kaynaklı test hatası giderildi.

## 0.3.69 — 2026-12-07
- Translator, ana ekranda Progress yerine eklendi; Progress menüde korunur. Türkçe üstte, İngilizce altta, iki yönde 450 ms yazma duraklaması sonrası otomatik yerel Marian çevirisi. İki mikrofon, ayrı kopyalama ve ortak silme; eski yanıtlar yeni giriş üzerine yazılmaz. Model ilk kullanımda indirilir; ses ve gerçek model performansı cihazda doğrulanmadı. Arayüz testleri sahte worker ile iki yönü ve silmeyi sınar.

## 0.3.68 — 2026-12-07
- AI konuşması varsayılan ve hazır soru modu ayrı seçim. Model yavaş veya başarısızsa sessizce hazır sorulara geçilmez. AI ve Whisper otomatik oturum boyunca bellekte tutulur; uygun tarayıcı konuşma tanıma kullanılır (uzak tanıma yalnız mevcut açık izinle). WebGPU desteklenirse denenir, CPU yedeği vardır. AI cevabı gerçek soruyu yanıtlamaya odaklanır; tekrar ve yavaş konuşma komutları doğrudan işlenir. Düzeltmeler ayrı panel ve transkriptte gösterilir; AI önerileri doğrulanmış kurallardan ayrılır. Cihazdaki hız ve serbest yanıt kalitesi henüz doğrulanmadı.

## 0.3.67 — 2026-12-07
- Sesli Tutor başlangıcında model çıkarımı beklenmez: Alex anında yerel selamlama ve konuya uygun açılış sorusu okur. AI yanıt üretimi ilk yanıttan sonra başlar; yükleme/çıkarım süresi sınırlandı, geç kalırsa açıkça belirtilen hazır konu sorularına geçilir. Ses testi ve ayar bağlantısı eklendi, izinli başka İngilizce aksana geri dönüş ve ses zaman aşımı eklendi. Durum etiketleri güncellendi. Cihazdaki ses gecikmesi henüz doğrulanmadı.

## 0.3.66 — 2026-12-07
- Personal AI Tutor: ücretsiz yerel SVG avatar, konuşurken yaklaşık dudak hareketi, Türkçe/İngilizce sesli konu girişi, süre sayacı ve otomatik sırayla konuşma. Ses bitimi enerji tabanlı sessizlik algılamasıyla tanınır; model yanıtından sonra mikrofon kendiliğinden açılır. Süre dolduğunda, uygulama gizlendiğinde veya kullanıcı bitirdiğinde mikrofon ve modeller durdurulur. Manuel yazma isteğe bağlı kapalı bölümde kalır. Cihazda gerçek mikrofon ve doğal konuşma gecikmesi henüz doğrulanmadı. Önceki gizli ders testinin görünürlük hatası düzeltildi.

## 0.3.65 — 2026-12-07
- Live Conversation: kişisel AI Tutor, Türkçe/İngilizce konu ve ilgili kırmızı/sarı/yeşil kelimelerle tekrar. Seviye, departman, hedef süre, sınırlı doğrulanmış dilbilgisi kontrolleri ve özet. Yerel model deneysel; gerçek cihazda konuşma ve Türkçe anlama doğrulanmadı. Dış kaynaklar kompakt listeye alındı, 5 kaynak ve doğrulanan kota bilgileri eklendi. Önceki veriler korunur.

## 0.3.64 — 2026-12-07
- Exams ana ekran ve navigasyon menüsünden geçici olarak gizlendi. Sınav içerikleri, rotası ve geçmiş kayıtları korunur. Altı görünür mod iki sütunlu düzende gösterilir; Live Conversation ve Learning Coach en altta kalır.

## 0.3.63 — 2026-12-07
- Speaking ve Grammar ana ekran ve navigasyondan geçici olarak gizlendi. Ders içerikleri, rotaları ve öğrenme verileri korunur. Ana ekranda 7 çalışma modu; ilk sırada Vocabulary, Engoo ve Exams, ikinci sırada Review ve Progress, en altta Live Conversation ve Learning Coach.

## 0.3.62 — 2026-12-07
- Engoo departman düğmeleri tek açılır listeyle değiştirildi. 22 departman ve tümü seçeneği, seviye ve başlık araması korundu. Başlık, kaynak düğmesi ve filtre alanı sıkıştırıldı; makale listesi daha yukarı taşındı. Mobil görünürlük ve filtre testleri güncellendi.

## 0.3.61 — 2026-12-07
- Engoo ekranı sadeleştirildi; resmi Materials düğmesi ve departman bazlı 26 seçilmiş makale başlığı, 22 departman filtresi, seviye filtresi ve başlık araması eklendi. Doğrudan adresi bulunamayan makaleler açıkça kaynak liste bağlantısı olarak işaretlenir. Özgün 3D departman ikonları kullanılır; makale metinleri kopyalanmaz, katalog otomatik güncellenmez.

## 0.3.60 — 2026-12-07
- Business English çalışma kutusu ve menü kısayolu kaldırıldı; eski senaryo içeriği ve kayıtları korunur. Dokuz çalışma modu, özel Live Conversation ve Learning Coach kutuları, her departmana özgü 3D görünümlü metalik SVG ikonlar, Kumbara ve kartlarda lacivert-altın tasarım. Kelime fotoğrafları ve içerik sayısı değişmedi.

## 0.3.59 — 2026-12-07
- Pronunciation, Writing, Reading ve Listening ana ekran ve navigasyon menüsünden kaldırıldı; ilgili eski kayıtlar ve ders içi bağlantılar korunur. Engoo ayrı bir çalışma kutusu olarak eklendi ve resmi ders materyallerine bağlandı. Live Conversation ve Learning Coach en altta korunur.

## 0.3.58 — 2026-12-07
- Tüm sayfalardaki sabit alt ses kontrol bandı ve düğmeleri kaldırıldı. Alt boşluk ve menü yüksekliği geri kazanıldı; kelime seslendirmesi, ders içi ses işlevleri ve ekran okuyucu durum bildirimi korundu.

## 0.3.57 — 2026-12-07
- Ana ekranın 13 çalışma modu geri getirildi. Vocabulary altında 22 departman ve Kumbara; Business English eski mesleki senaryo içeriğiyle geri geldi. Eski kaynak kartları korundu. Her departman için ayrı 200 temel kelime hedefi ve tekrar tekrar +50 ek kelime paketi (250, 300, 350...) açma altyapısı eklendi. İlk 200 öğrenilmeden veya yeni tam paket hazır değilse düğme kilitli. Mevcut 145 başlangıç kartı korunur, içerik genişletilmesi henüz yapılmadı.

## 0.3.56 — 2026-12-07
- Business English için lacivert-altın ana ekran; bağımsız Vocabulary kutusu ve menüsü kaldırıldı. 22 eşit departman, Audit içinde Investigation, ayrı Risk & Compliance ve Legal. 145 başlangıç kartı (Audit 30, Risk & Compliance 15, kalan 20 departmanda 5'er). Üç örnek, Türkçe açılır anlam, İngilizce tanım, kelime sesi. 100/50/0 kayıtları ve geri alınabilir arşiv cihazda yedeklenir. 200 temel +50 ek hedefi henüz tamamlanmadı; frekans sırası doğrulanmadı. Lisanslı fotoğraf arama/onaylama eklendi; kart fotoğrafları henüz topluca doğrulanmadı. Eski öğrenci verileri korunur.

## 0.3.55 — 2026-12-07
- Ana ekran, seçilen 4. tasarım doğrultusunda lacivert/mor ve rose-gold renklerle yeniden tasarlandı. 13 mod korunarak sıra Vocabulary, Grammar, Reading, Business English, Pronunciation ile başlar; Live Conversation ve Learning Coach en altta ayrı renklerde büyük kutulardır. Özgün yerel SVG ikonlar, kabartma gölgeler, açık/koyu tema ve erişilebilir odak stilleri kullanılır. Mobil ve masaüstü sıra testi eklendi.

## 0.3.54 — 2026-12-07
- İç ekranlardaki tekrar eden sayfa başlıkları kaldırıldı. Ana ekranın Modes başlığı ve mod kutularının isimleri, geri dönüş bağlantısı, ders/konu başlıkları ve erişilebilir sayfa adı korundu. Mobil ve masaüstü rota testleri güncellendi.

## 0.3.53 — 2026-12-07
- Vocabulary ekranında üst başlık ve English definition etiketi kaldırıldı. Tanım ve örnek cümleler görünür; seslendirme düğmesi yalnızca kelime başlığında kalır. Benzer ve zıt kelimeler de ek seslendirme düğmesi olmadan gösterilir.

## 0.3.52 — 2026-12-07
- Vocabulary çalışma ekranı sadeleştirildi: İngilizce tanımlar ve örnek cümleler sürekli görünür, Türkçe anlam ve örnek çevirileri kapalı/açılabilir. Content audit, Edit card, Search & filters, kaynak notları ve yönetim kontrolleri kart ekranından çıkarıldı. Onaylı kartlar, mevcut görseller ve kaynak/denetim verileri korunur. Birleştirilmiş kartlarda örnekler anlamlarına göre açık görünür.

## 0.3.51 — 2026-12-07
- Vocabulary ileri/geri düğmelerinin ana menü CSS kuralları nedeniyle kartın üstüne açılması düzeltildi. Menü seçicileri #nav ile sınırlandı, kart düğmeleri normal belge akışına alındı. Mobil ve masaüstünde düğme satırının görseli ve içeriği kapatmadığını denetleyen geometrik regresyon testi eklendi.

## 0.3.50 — 2026-12-07
- Vocabulary tek kart görünümüne geçirildi. İlk ekranda kelime, mevcut görsel, dinleme düğmesi ve ileri/geri; anlam, tanım, örnekler ve ayrıntılar açılır. Arama, filtre, kaynak notları ve görsel yönetimi kartın altında. Liste görünümü kaldırıldı; mevcut kart verisi ve fotoğraflar değişmedi.

## 0.3.49 — 2026-12-07
- Karma dil için isteğe bağlı Whisper Small q8 modeli; standart Base varsayılan olarak korunur, büyük model indirme onayı gerekir. İki ortak test cümlesinde Base/Small karşılaştırması. WhatsApp ek arşiv aktarım kılavuzu ve onaylı kart/öğrenme geçmişi koruma regresyon testi. Fonem ve vurgu özelliklerinde işlev değişikliği yok; fotoğraf çalışması askıda.

## 0.3.48 — 2026-12-07
- 0.3.47 yerel sohbet talimatındaki JavaScript dize sözdizimi hatası giderildi. Kalite ve model testleri yeniden başlatılır.

## 0.3.47 — 2026-12-07
- Karma dil için aynı kayıttan Türkçe koşullu ve duraklamalara göre bağımsız çözümleme alternatifleri; özgün metin kullanıcı onayı olmadan değiştirilmez. Fonem dizisi hizalama ve ham CTC kanıtı; akustik puan yok. Kelime vurgusu için enerji bölgeleri, süre ve perde tahmini; güvenilir bölge sayısı yoksa sonuç verilmez. Yerel AI kısa, seviyeye uygun takip sorusu ve sınırlı doğrulanmış gramer örneği; yanıt token sınırı azaltıldı. Doğruluk ve fiziksel cihaz performansı ölçülmeden kesin iyileşme iddiası yok.

## 0.3.46 — 2026-12-07
- Fonem motorunda tokenizer.json bulunamadığı için oluşan yükleme hatası giderilmeye çalışıldı: AutoModelForCTC doğrudan akustik çıkarım, modelin vocab.json ve tokenizer_config.json dosyalarıyla CTC çözümleme, çok karakterli fonemlerin korunması, boş/sessiz ses ve geçersiz logit kontrolü. Testler gerçek modelde yeniden çalıştırılacak; klinik/öğrenci telaffuz puanı verilmez.

## 0.3.45 — 2026-12-07
- V1.0 öncesi kabul aşaması: cihaz uygunluk ve depolama tanılama ekranı, sınavda ses başarıyla çalınmadan dinleme puanı verilmemesi, yerel sohbetin önceki açık model onayıyla otomatik yeniden hazırlığı ve ayrı konuşma iptali. Geçersiz model girişleri indirme öncesi reddedilir. Tüm fotoğraf dışı ekranlar için mobil/masaüstü kabul testi; gerçek ONNX çıkarımı için ayrı, kamuya açık yapay test sesli CI iş akışı. Fiziksel cihazda doğruluk ve performans henüz kanıtlanmadı.

## 0.3.44 — 2026-12-07
- Sürüm öncesi entegrasyon denetimi: iptal edilen TTS sözünün kapanması, mikrofon izin kontrolü çakışması ve iptali; yedek yapısının daha sıkı kontrolü, 100 MB metadata sınırı ve geri yüklemeden önce kayıt sayısı; sürüme özel cache-first dosya erişimi; Live Conversation ekranı yeniden çizildiğinde geçici sohbet girdisi ve görünüm korunur. Gerçek cihaz/model doğrulaması ve fotoğraf çalışması bekliyor.

## 0.3.43 — 2026-12-07
- Deneysel Phoneme Lab: Apache-2.0 Wav2Vec2 LJSpeech Gruut ONNX q4 (~90 MB), yerel ve hedeften bağımsız fonem çıktısı, 16 Amerikan İngilizcesi referans kelime, açık indirme onayı ve iptal. Güvenilirliği öğrenci sesinde henüz doğrulanmadığı için hata/aksan puanı yok. 10 kelimelik ana vurgu dinleme/bilgi çalışması. Yerel sohbet tekrar hazırlığında oturum içi indirme onayı korunur, çıktı rolü kontrol edilir. Model çıkarımı ve gerçek mikrofon testi bekliyor. Fotoğraflar değişmedi.

## 0.3.42 — 2026-12-07
- İsteğe bağlı deneysel Local AI Conversation: SmolLM2-360M-Instruct-ONNX q4, yerel WASM worker, açık model indirme onayı, süre/bağlam sınırı ve iptal, mikrofonla doğrulanmış metin veya yazılı cevap, seslendirme. Model ağırlıkları yaklaşık 386 MB, çalışma zamanı ek. Sohbet geçmişi kalıcı saklanmaz. Kural tabanlı öğretmen korunur. Gerçek model çıkarımı ve mobil bellek performansı doğrulanmadı; fonem skoru eklenmedi. Fotoğraflara dokunulmadı.

## 0.3.41 — 2026-12-07
- A1–C2 altı yeni gramer dersi, 18 örnek, alıştırma ve konuşma senaryosu. Voice Tutor yanıt sonucuna göre hedefli ipucu, farklı takip sorusu veya örnek göstererek sonraki senaryoya geçiş sunar. Oturum sonunda tespit edilen kural hataları ve düzeltmeler listelenir. Serbest üretken AI sohbeti veya fonem puanı değildir. Fotoğraf ve kullanıcı verilerine dokunulmadı.

## 0.3.40 — 2026-12-07
- Coach, Voice Tutor, Speaking ve Pronunciation için ortak, yerel Whisper kayıt akışı; uzaktan tanıma yalnız mevcut izinle. Model hazırken ekran geçişinde gereksiz sonlandırma yapılmaz. Speaking yazılı cevap, iptal ve durum metni. Mikrofon izin isteğinde çakışma/cancel güvenliği. Model yükleme/on-device tanıma gerçek cihazda henüz doğrulanmadı; fonem puanı eklenmedi. Fotoğraf ve kişisel veriler değişmedi.

## 0.3.39 — 2026-12-07
- Reading, Listening ve Speaking hazır çalışma kütüphaneleri için CEFR/konu filtresi, 8 öğelik sayfalama, küçük ekranda tek sütun. Soru sıralamasında Fisher–Yates, yedekten geri yüklemede geçici okuma/dinleme/yazma oturumlarının sıfırlanması. Öğrenme geçmişi, kaynaklar ve fotoğraflar korunur.

## 0.3.38 — 2026-12-07
- Yerel akustik perde tahmini (70–400 Hz), zaman çizgisi ve güvenilir veri yoksa sonuç üretmeme. Fonem, vurgu veya aksan puanı değildir. Dokuz yeni minimal pair; çakışan pair-answer işleyicisi düzeltildi ve ses çalınmadan puanlamaya izin verilmez (Pronunciation). Konuşmada kaydedilen kural hataları Grammar Review içinde yeni pekiştirme sorularına dönüştürülür; kelime hata hafızası ilgili soru biçimini açar. Fotoğraflar değişmedi.

## 0.3.37 — 2026-12-07
- Kişisel hata hafızası ve son 30 gün çözülen/çözülmeyen maddeler, günlük/7/30 günlük ilerleme, adaptif sınav (seçenekli/yardımsız cevap/dikte), dört mesleki İngilizce dersi ve 12 senaryo. CEFR zorluğu ölçülmez; soru biçimi değişir. Fotoğraflar ve mevcut kayıtlar korunur.

## 0.3.36 — 2026-12-07
- Doğrudan Speaking dinleme sorusunun tekrar tıklanarak yapay puan üretmesi engellendi. Günlük plan aktif programın ders kimliğini doğru kullanır. Güncel mobil smoke testi (geçici tarayıcı profili, yazılı cevap, yedek, offline), GitHub Actions kalite iş akışı. Gerçek mikrofon/fonem testi değildir. Fotoğraf sistemi değişmedi.

## 0.3.35 — 2026-12-07
- Voice Tutor: yerel İngilizce Whisper seçeneği, onaylanmış metinden kural tabanlı dönüt, farklı takip soruları, yeni kural pekiştirme ve oturum özeti. Günlük plan konuşma görevi geçmiş kural hatalarına göre ders seçer ve bitirilen rehberli oturumla tamamlanır. Modal perfect, be uyumu, can + yalın fiil, have/has ve did + yalın fiil için sınırlı kontrol. Ham ASR metni gramer hatası sayılmaz. Gerçek fonem/telaffuz puanlaması, serbest AI sohbeti ve cihaz testi yok. Fotoğraf işlemleri değişmedi.

## 0.3.34 — 2026-12-07
- Fotoğraf geliştirmesi donduruldu. Grammar Academy: altı yeni konu, 18 örnek/soru ve 18 kısa diyalog. Önceki 24 Academy dersine 48 farklı dinleme/konuşma örneği; yeni programlarda kullanılır, eski programların senaryo sırası korunur. Türkçe ve İngilizce konu anahtarları, karma ses transkriptinde seçilebilir sınırlı modal düzeltme önerisi (ham metin otomatik değişmez), küçük ekran çalışma kontrolleri. Hazır ders seviyesinin kendiliğinden değişmediği açıkça belirtilir. Gerçek cihaz ses doğruluğu ve mobil test bekliyor.

## 0.3.33 — 2026-12-07
- Alternatif fotoğraf sorgularında orijinal anlam kontrolü, hissedar ve paydaş için ayırt edici terimler, aynı başlık/önizleme eleme. İlk iki kelime için kaynak açıklaması incelenmiş dosya adları öncelikli sorgulanır; lisans canlı API ile kontrol edilir. Fotoğraf ilerleme göstergesi çizimleri tamamlanmış saymaz. Diğer kartlarda anlamsal uygunluk garantisi yok; gerçek indirme ve toplu değişim bekliyor.

## 0.3.32 — 2026-12-07
- Openverse photograph kategorisi ve açık lisans filtresi; Commons ikinci kaynak. Başlık/etiket eşleşmesi, alakasız sonuçların elenmesi, iki sorunlu iş İngilizcesi sorgusu için alternatif ifadeler. Çizimler ancak onaylı fotoğrafla değiştirilir. Kaynakların erişilebilirliği ve gerçek fotoğraf uygunluğu cihazda doğrulanmalıdır; arama motoru anlamsal doğruluğu garanti etmez. Mevcut plan ve çalışma geçmişi korunur.

## 0.3.31 — 2026-12-07
- Fotoğraf arama planını kart kimliği ve revizyon doğrulamasıyla cihazda yükleme; sayfa başına toplu lisanslı fotoğraf araması, seçili fotoğrafları tek onayla kaydetme. Gerçek fotoğraf ve kelime anlamı eşleşmesini kullanıcı doğrular. Mevcut fotoğraflar, kartlar ve geçmiş korunur. Kaynak erişimi veya indirme başarısız olursa çizimler korunur. Kullanıcıya ait arama planı depoya eklenmedi. Canlı tarayıcı/API testi bekliyor.

## 0.3.30 — 2026-12-07
- Fotoğraf öncelikli kartlar: eksik görseller ve çizimler aynı filtrede, mevcut fotoğraflar toplu aktarımda korunur; çizimler geçerli fotoğrafla değiştirilebilir. Wikimedia Commons lisanslı görsel adayları; kullanıcı gerçek fotoğraf ve anlam uygunluğunu doğrular; kaynak/lisans saklanır. Arama ve indirme cihaz üzerinden, açık onayla. Mobil buton ve aday görsel düzeni. Mevcut cihaz verileri değişmedi; gerçek fotoğraf seçimi, tarayıcı ve canlı API testi bekliyor.

## 0.3.29 — 2026-12-07
- Stabilizasyon: Grammar Academy konuşma bağlantısı doğru ekrana geçer; doğrudan konuşma seçenekleri karıştırılır. Sesli öğretmenin taslağı ve devam butonu yeniden çizimde korunur. İngilizce ve çok dilli Whisper worker kimliği ayrılır. Çevrimdışı cache ile iç import sürümleri eşitlenir. Yedek geri yüklemede eski oturum/filtre/quiz ve ses durumu temizlenir, yedek verisi değiştirilmez. Node test dosyası eklendi. Gerçek cihaz/mikrofon testi henüz yapılmadı.

## 0.3.26–0.3.28 — 2026-12-07
- Grammar Academy: A1–C2 seviyelerinin her birine dört yeni ders (24 yeni konu, 72 iki dilli örnek ve 72 boşluk doldurma, 24 kısa diyalog ve dinleme/konuşma soruları). Seviyeye göre listeleme ve sesli öğretmen bağlantısı. CEFR eşleştirmesi pedagojik öneridir, tam müfredat değildir.
- Pronunciation: yerel Whisper kaydından süre ve enerji tabanlı duraklama tahmini; minimal pair dinleme ayrımı ve transkript temelli sözcük tekrarı. Fonem, vurgu ve gerçek telaffuz doğruluğu puanlanmaz.
- Live Conversation: dahili kural tabanlı sesli öğretmen, TTS, mikrofon veya yazı, doğrulama, sınırlı geri bildirim, tekrar ve takip sorusu. Tarayıcı ASR izinlerine tabidir; ücretli API yok. Serbest AI sohbeti veya canlı avatar değildir. Cihaz testi bekliyor.

## 0.3.25 — 2026-12-07
- Adaptif günlük plan: son 30 günün ölçülmüş sonuçları, vadesi gelen kelimeler, son çözülmemiş gramer maddeleri ve dinleme performansına göre ağırlıklı süre dağıtımı. Yeni gün için otomatik önizleme, ilk görevde kayıt, tamamlanan görevleri koruyarak kalan planı uyarlama. Doğrulanmamış ses tanıma dışarıda; en zayıf ölçülen beceri için en az üç deneme. Gramer tekrarında çözülmemiş cümleler öncelikli. Kural tabanlıdır, CEFR ölçümü veya dinamik AI ders üretimi değildir. 7 izole mantık testi ve app/worker sözdizimi kontrolü başarılı. Gerçek telefon testi bekliyor.

## 0.3.24 — 2026-12-07
- Speaking / Learning Coach: ham ses transkripti gramer puanı üretmez. Kullanıcı gerçek söylediği metni doğrular veya düzeltir. Sınırlı modal perfect + V3 kuralı, düzeltme, sesli örnek ve seçili fiiller için farklı pekiştirme sorusu. Tanınmayan hedef yapı gramer hatası sayılmaz; kapsamlı gramer, telaffuz ve anlam kontrolü değildir. Tekrar doğrulama ile çift kayıt engellenir; mevcut kayıtlar korunur. 7 izole JS kontrolü ve app/worker sözdizimi kontrolü. Gerçek Android ve mikrofon testi bekliyor.

## 0.3.23 — 2026-12-07
- Learning Coach dinleme: Fisher–Yates karıştırma, aynı soru boyunca sabit seçenek sırası, çözüm ve diyalog kanıtı, yeniden deneme. Modal dersindeki 7 senaryoya 7 ayrı diyalog temelli pekiştirme sorusu; diğer konularda mevcut soru tekrar edilir. Son dinleme sonucu yanlış olan program günleri için tekrar önerisi. Pekiştirme girişimleri ayrı quizRound ile kaydedilir; eski öğrenme kayıtları korunur. Karma dil mikrofonu değişmedi. Dört saf JS kontrolü başarılı; gerçek telefon testi bekliyor.

## 0.3.22 — 2026-12-07
- Learning Coach: ayrı Türkçe ve İngilizce mikrofonları yerine tek mikrofon; cihaz üzerinde çok dilli Whisper Base (ONNX, q8, WASM), otomatik dil algılama, çeviri değil transkripsiyon. En fazla 15 saniye kayıt, durdur/iptal, düzenlenebilir metin. İlk indirme açık onayla, Wi-Fi önerilir. Ses kaydı saklanmaz, uzak ASR kullanılmaz. Telaffuz modunun İngilizce Whisper Tiny modeli korunur; mod değişiminde worker kapatılır. Karma dil doğruluğu ve Android performansı gerçek cihazda doğrulanmamıştır. Veritabanı şeması değişmedi.
## 0.0.3 — 2026-12-05
- Kişisel Eğitim Koçu, zayıf konu tanısı, A1–C2 Grammar Academy hedefi, adaptif program, sesli eğitim ve hedef odaklı dinleme/konuşma tasarımı eklendi.
- Hedef yapıyı doğal diyaloglarda kullandıran alıştırma, harici avatar konu talimatı, ayrı metrikler ve 15 kabul testi eklendi.
- Tüm eski görseller korundu; yeni metinsel ekran taslağı eklendi. Kod, gerçek ses veya avatar testi yok; genel onay bekleniyor.

## 0.0.2 — 2026-12-05
- Kullanıcı talebiyle Live Conversation, Conversation Builder, Conversation History, Conversation Import ve Platform Management tasarıma dahil edildi.
- 10 harici platform adayı, gizlilik, kullanım kotası, bağımsız metrikler, navigasyon, yeni ekran taslağı ve kabul testleri eklendi.
- Kod, gerçek cihaz testi, yayın ve harici görüşme testi yok; genel geliştirme onayı bekleniyor.

## 0.0.1 — 2026-12-05
- Gereksinimlerin analiz ve tasarım kaydı; yerel öncelikli mimari, veri izolasyonu, onaylı kaynak hattı, ses motorları araştırması.
- Statik ekran taslakları, roadmap, test senaryoları, proje hafızası.
- Uygulama kodu, dağıtım, gerçek veri ve fonksiyonel test yok. Onay bekleniyor.

## 0.1.0 — 2026-12-05
- Genel onay sonrası ilk uygulama kodu: mobil uyumlu yerel kütüphane, koç, dinleme/konuşma, harici öğretmen talimatı, temel sınav ve istatistik.
- TXT/ZIP/WhatsApp ayrıştırma, DOCX/XLSX metin ayrıştırma kodu, yerel IndexedDB, ses arayüzü, yedek, PWA kabuğu. Onaylı çiftlerden soru; çok anlamlı kartlar elenir.
- 17 otomatik Node testi başarılı. Gerçek tarayıcı testi yönetici politikası nedeniyle engellendi. GitHub yayını bekliyor. PDF/OCR, gerçek fonem, Whisper, FSRS, tüm müfredat ve ileri özellikler henüz yok.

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

## 0.1.7 — 2026-12-05 — Tam arşiv üzerinde ölçüm
Kullanıcı kitaplığındaki 390 OCR metni incelendi; 370 kaynak için hedef kelime/ifade ipuçları derlendi. Orijinal metin, görsel ve dosya adları repoya eklenmedi; yalnızca metin parmak izi ve eğitim hedefleri saklandı. Uygulama kendi yerel OCR metninden aday örnekleri çıkarır. Kaynak başına çoklu aday, mevcut yapılandırılmış hedeflerin tekrar eklenmemesi ve eski kayıtları koruma devam eder. Tam OCR metin arşivi üzerinde 370/390 kaynakta 464 aday; 363 adayda örnek veya kaynak tanımı, diğerlerinde eksik alan olabilir. Bu bir doğruluk veya onay oranı değildir; manuel inceleme gereklidir. Belirsiz OCR kaynağı atlanır. Sonuçtan onay kuyruğuna doğrudan geçiş eklendi. Gerçek telefon test edilmedi. Duru/Öğretmenim değiştirilmedi.
