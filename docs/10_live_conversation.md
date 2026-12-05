# Live Conversation — ekran taslağı (V0.0.2)
Bu bir statik taslak, çalışan uygulama değildir. Mevcut 0.0.1 PNG'lerinin yerini almaz; ana ekrana yeni Live Conversation kartı eklenir.

```text
İNGİLİZCE                              TR / EN
Günlük çalışma | Kaynak kütüphanesi | WhatsApp
Vocabulary | Grammar | Reading | Writing
Listening | Speaking | Pronunciation | Comprehension
LIVE CONVERSATION  ← yeni ana ekran kartı
Business English | Sınavlar | Yanlışlar | İstatistik
Ayarlar | Yedekleme
```

```text
LIVE CONVERSATION / CANLI İNGİLİZCE KONUŞMA
[Platformlar] [Senaryo oluştur] [Geçmiş] [Yönet]

Görüntülü konuşma
  Nuance Labs             [Başlat]  Önizleme
  HeyGen LiveAvatar       [Başlat]  Sınırlı deneme
  AI Studios              [Başlat]  Sınırlı deneme
Sesli konuşma
  Gliglish                [Başlat]  Günlük kota
  LinguaLive              [Başlat]  Günlük kota
  Talkfirst               [Başlat]  Haftalık kota
  ConvoLive               [Başlat]  Günlük kota
  ChatGPT Voice           [Başlat]  Koşullara bağlı
  Copilot Voice           [Başlat]  Koşullara bağlı
  Gemini Live             [Başlat]  Koşullara bağlı
  [+ Platform ekle]

Dış servis: mikrofon/kamera izinleri ve gizlilik ayrı.
Ücretsiz koşullar değişebilir; son kontrol gösterilir.
```

## Alt ekranlar
| Senaryo oluştur | Konuşma geçmişi | Platform yönetimi |
|---|---|---|
| Konu / özel konu | Tarih ve platform | Ad / URL / kategori |
| A1–C2 / aksan / süre | Konu ve gerçek süre (manuel) | Ücretsiz türü / kota / son kontrol |
| Düzeltme tercihi | Yeni kelimeler ve hatalar | Favori / ekle / düzenle / sil |
| Talimat önizleme, düzenleme, kopyalama | Özet yapıştır / denetle / onayla | Platform başlatma bağlantısı |

Akış: senaryo seç → talimatı kopyala → dış platformu aç → kullanıcı konuşur → geçmişi manuel kaydet → özeti yapıştır → kaynak denetimi → kullanıcı onayı → tekrar programı. Konuşma süresi yerel ölçümden ayrı, fonem puanı yalnız doğrulanmış analizden gelir.

## Başlangıç platformları
| Platform | Bağlantı | Tür | Ücretsiz kullanım bilgisi (ön araştırma; değişebilir) |
|---|---|---|---|
| Nuance Labs | https://app.nuancelabs.ai/try | Görüntülü/sesli | Araştırma önizlemesi; kalıcı ücretsiz erişim garanti değil |
| HeyGen LiveAvatar | https://www.heygen.com/ | Görüntülü/sesli | Sınırlı deneme; başlangıçta yeniden doğrula |
| AI Studios | https://interactive.aistudios.com/ | Görüntülü/sesli | Tek seferlik sınırlı deneme; başlangıçta yeniden doğrula |
| Gliglish | https://gliglish.com/free | Sesli dil pratiği | Ön araştırmada 10 dk/gün |
| LinguaLive | https://www.lingualive.ai/ | Sesli dil pratiği | Ön araştırmada 5 dk/gün |
| Talkfirst | https://talkfirst.io/english/ | Sesli dil pratiği | Ön araştırmada 10 dk/hafta |
| ConvoLive | https://convolive.com/en/learn/english/ | Sesli dil pratiği | Sınırlı günlük ücretsiz kullanım |
| ChatGPT Voice | https://chatgpt.com/ | Genel amaçlı sesli | Hesap/plan ve kota koşullarına bağlı |
| Copilot Voice | https://copilot.microsoft.com/ | Genel amaçlı sesli | Hesap/bölge ve kullanım koşullarına bağlı |
| Gemini Live | https://gemini.google.com/ | Genel amaçlı sesli | Desteklenen mobil uygulama/hesap koşullarına bağlı |

## V0.0.3 bağlantısı
Kişisel Eğitim Koçu içinden doğrulanmış hedef dil yapıları ve senaryo ile harici konuşma başlatma: kullanıcı düzenlenebilir talimatı kopyalar veya sözlü iletir. Platform destek durumu ve kota gösterilir; dış oturumu otomatik yönetme veya izleme yok. Dönüşte özet kullanıcı tarafından içe aktarılır ve onaylanır.
