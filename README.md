# 📚 Prompt Kütüphanesi

Yapay zeka araçlarıyla çalışırken işe yarayan prompt'ları (istemleri) kaybetmemek için hazırlanmış bir web uygulaması. Kullanıcı prompt'larını başlık, kategori, etiket ve hangi AI aracı için yazıldığı bilgisiyle kaydeder; daha sonra arar, filtreler, favorilere ekler ve tek tıkla kopyalar.

🔗 **Canlı demo:** [istem-kutuphanesi.netlify.app](https://istem-kutuphanesi.netlify.app)

![Uygulamanın ekran görüntüsü](docs/ekran-goruntusu.png)

## ✨ Özellikler

- **Prompt ekleme, düzenleme ve silme** (CRUD) — açılır pencere (modal) form ile
- **Arama:** başlık, prompt metni ve etiketler içinde anlık arama
- **Filtreleme:** kategoriye, AI aracına (ChatGPT, Claude, Gemini, Copilot, Midjourney) ve favorilere göre
- **Favoriler:** yıldıza tıklayarak prompt'u favorilere ekleme
- **Tek tıkla kopyalama:** prompt metni panoya kopyalanır, kopyalanma sayısı tutulur
- **Özet kartları:** toplam prompt, favori sayısı, en çok kullanılan kategori
- **Örnek veriler:** ilk açılışta 6 örnek prompt gelir
- **Kalıcı veri:** tüm veriler tarayıcının **LocalStorage**'ında saklanır, sayfa yenilense de kaybolmaz
- **Duyarlı (responsive) tasarım:** telefon, tablet ve bilgisayarda düzgün görünür

![Yeni prompt ekleme formu](docs/ekran-goruntusu-form.png)

## 🛠️ Kullanılan Teknolojiler

| Teknoloji | Ne için kullanıldı |
| --- | --- |
| [React 19](https://react.dev) | Kullanıcı arayüzü ve bileşenler |
| [Vite](https://vite.dev) | Geliştirme sunucusu ve derleme aracı |
| [Tailwind CSS 4](https://tailwindcss.com) | Stil ve tasarım |
| LocalStorage | Verilerin tarayıcıda saklanması |
| [Netlify](https://netlify.com) | Canlıya alma (yayınlama) |

## 🚀 Kurulum

Bilgisayarınızda [Node.js](https://nodejs.org) (20.19 veya üzeri) kurulu olmalıdır.

```bash
# 1. Depoyu bilgisayarınıza indirin
git clone https://github.com/jose-uni-edu/istem-kutuphanesi.git
cd istem-kutuphanesi

# 2. Gerekli paketleri yükleyin
npm install

# 3. Geliştirme sunucusunu başlatın
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini açın.

Yayın için derleme almak isterseniz: `npm run build` (çıktı `dist/` klasörüne yazılır).

## 📁 Klasör Yapısı

```
src/
├── components/          # Arayüz bileşenleri
│   ├── Baslik.jsx         # Üst başlık ve "Yeni İstem" butonu
│   ├── OzetKartlari.jsx   # Toplam / favori / en çok kategori kartları
│   ├── FiltreCubugu.jsx   # Arama kutusu ve filtreler
│   ├── IstemListesi.jsx   # Kartları ızgara düzeninde listeler
│   ├── IstemKarti.jsx     # Tek bir prompt kartı (kopyala, düzenle, sil, favori)
│   └── IstemFormu.jsx     # Ekleme / düzenleme penceresi
├── hooks/
│   └── useLocalStorage.js # Veriyi LocalStorage'da tutan özel hook
├── utils/
│   ├── sabitler.js        # Kategori ve AI aracı listeleri
│   └── yardimcilar.js     # id üretme, etiket ayırma, tarih biçimleme
├── data/
│   └── ornekIstemler.js   # İlk açılıştaki örnek prompt'lar
├── App.jsx                # Ana bileşen: veriyi tutar, işlemleri yönetir
├── main.jsx               # Uygulamanın başlangıç noktası
└── index.css              # Tailwind CSS
```

## ⚙️ Uygulama Nasıl Çalışır?

1. **Veri nerede?** Tüm prompt'lar `App.jsx` içinde tek bir dizi (state) olarak tutulur. Bu dizi `useLocalStorage` hook'u ile oluşturulduğu için her değişiklik otomatik olarak LocalStorage'a yazılır. LocalStorage boşsa `ornekIstemler.js` içindeki örnekler yüklenir.
2. **Veri akışı:** `App` veriyi ve işlem fonksiyonlarını (`kaydet`, `sil`, `favoriDegistir`, `kopyala`) **props** ile alt bileşenlere gönderir. Bileşenler veriyi kendileri değiştirmez, sadece bu fonksiyonları çağırır.
3. **Filtreleme:** Arama metni ve seçili filtreler ayrı bir state'te tutulur. Her çizimde prompt'lar `filter()` ile süzülür ve sadece eşleşenler listelenir.
4. **Kopyalama:** `navigator.clipboard.writeText()` ile metin panoya kopyalanır ve prompt'un `kopyalanma` sayısı 1 artırılır.

## 🤖 Yapay Zekanın Kullanımı

Bu projenin geliştirilmesinde yapay zeka asistanı (Claude) aşağıdaki aşamalarda kullanıldı:

| Aşama | Yapay zeka nasıl kullanıldı |
| --- | --- |
| **Planlama** | Proje fikri (prompt kütüphanesi) seçildi; özellik listesi, veri yapısı (bir prompt'un hangi alanlardan oluşacağı) ve klasör yapısı yapay zekayla birlikte planlandı. |
| **Bileşen üretimi** | React bileşenleri (`IstemKarti`, `IstemFormu`, `FiltreCubugu` vb.), `useLocalStorage` hook'u ve Tailwind sınıfları yapay zekaya prompt yazılarak üretildi; kodlara açıklayıcı Türkçe yorumlar eklettirildi. |
| **Hata ayıklama** | Panoya kopyalama bazı tarayıcılarda izin hatası verebildiği için yedek bir kopyalama yöntemi eklendi. Ekleme, arama, filtreleme, silme, düzenleme ve sayfa yenilendikten sonra verinin korunması otomatik tarayıcı testiyle kontrol edildi. |
| **Dokümantasyon** | Bu README dosyası, kurulum adımları ve "uygulama nasıl çalışır" açıklaması yapay zeka yardımıyla yazıldı. |

**Öğrendiklerim:** Yapay zekaya ne istediğimi net, adım adım ve örneklerle anlattığımda daha iyi sonuç aldım. Üretilen kodu satır satır okuyup anlamak ve tarayıcıda denemek, hataları erken fark etmemi sağladı.

## 📄 Lisans

Bu proje eğitim amacıyla hazırlanmıştır.
