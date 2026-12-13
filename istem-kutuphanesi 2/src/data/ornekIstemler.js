// Uygulama ilk kez açıldığında (LocalStorage boşken) gösterilen örnek istemler.
// "simdi" değişkeni, örneklerin tarihlerini birbirinden biraz farklı yapmak için kullanılıyor.
const simdi = Date.now()
const gun = 24 * 60 * 60 * 1000

export const ORNEK_ISTEMLER = [
  {
    id: 'ornek-1',
    baslik: 'Kod inceleme asistanı',
    icerik:
      'Aşağıdaki kodu deneyimli bir yazılımcı gibi incele. Hataları, güvenlik açıklarını ve okunabilirliği artıracak önerileri madde madde yaz. Her öneri için düzeltilmiş kod örneği ver.\n\n[KODU BURAYA YAPIŞTIR]',
    kategori: 'Yazılım',
    aiAraci: 'Claude',
    etiketler: ['kod', 'inceleme', 'hata ayıklama'],
    favori: true,
    kopyalanma: 7,
    olusturma: simdi - 6 * gun,
  },
  {
    id: 'ornek-2',
    baslik: 'Konuyu 5 yaşındaki çocuğa anlat',
    icerik:
      '[KONU] konusunu 5 yaşındaki bir çocuğun anlayacağı şekilde, günlük hayattan bir benzetme kullanarak 5 cümleyle anlat.',
    kategori: 'Eğitim',
    aiAraci: 'ChatGPT',
    etiketler: ['basit anlatım', 'öğrenme'],
    favori: false,
    kopyalanma: 3,
    olusturma: simdi - 5 * gun,
  },
  {
    id: 'ornek-3',
    baslik: 'Instagram gönderi metni',
    icerik:
      '[ÜRÜN/HİZMET] için samimi bir dille, emoji içeren, en fazla 3 cümlelik bir Instagram gönderi metni yaz. Sonuna 5 adet Türkçe hashtag ekle.',
    kategori: 'Pazarlama',
    aiAraci: 'Gemini',
    etiketler: ['sosyal medya', 'metin yazarlığı'],
    favori: true,
    kopyalanma: 2,
    olusturma: simdi - 4 * gun,
  },
  {
    id: 'ornek-4',
    baslik: 'React bileşeni üret',
    icerik:
      'React ve Tailwind CSS kullanarak [BİLEŞEN AÇIKLAMASI] yapan bir bileşen yaz. Düz JavaScript kullan, props açıklamalarını Türkçe yorum satırı olarak ekle.',
    kategori: 'Yazılım',
    aiAraci: 'Copilot',
    etiketler: ['react', 'tailwind', 'bileşen'],
    favori: false,
    kopyalanma: 4,
    olusturma: simdi - 3 * gun,
  },
  {
    id: 'ornek-5',
    baslik: 'Toplantı notlarını özetle',
    icerik:
      'Aşağıdaki toplantı notlarını özetle. Sonucu şu başlıklarla ver: Alınan kararlar, Yapılacaklar (kim, ne zamana kadar), Açık sorular.\n\n[NOTLAR]',
    kategori: 'Verimlilik',
    aiAraci: 'Claude',
    etiketler: ['özet', 'toplantı'],
    favori: false,
    kopyalanma: 1,
    olusturma: simdi - 2 * gun,
  },
  {
    id: 'ornek-6',
    baslik: 'Minimalist logo fikri',
    icerik:
      'minimalist flat logo for a coffee shop named "[İSİM]", single line art, warm brown and cream colors, white background --v 6',
    kategori: 'Tasarım',
    aiAraci: 'Midjourney',
    etiketler: ['logo', 'görsel'],
    favori: false,
    kopyalanma: 0,
    olusturma: simdi - 1 * gun,
  },
]
