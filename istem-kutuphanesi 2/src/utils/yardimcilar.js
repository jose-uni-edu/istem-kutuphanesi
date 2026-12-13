// Küçük yardımcı fonksiyonlar

// Benzersiz bir kimlik (id) üretir
export function idUret() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}

// "react, vite ,  tailwind" gibi bir metni ["react", "vite", "tailwind"] dizisine çevirir
export function etiketleriAyir(metin) {
  return metin
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter((e) => e !== '')
}

// Bir dizideki en sık geçen kategoriyi bulur (özet kartı için)
export function enCokKategori(istemler) {
  if (istemler.length === 0) return '—'
  const sayac = {}
  istemler.forEach((i) => {
    sayac[i.kategori] = (sayac[i.kategori] || 0) + 1
  })
  // Sayıya göre büyükten küçüğe sırala, ilkini al
  return Object.entries(sayac).sort((a, b) => b[1] - a[1])[0][0]
}

// Tarihi "12 Ara 2026" biçiminde gösterir
export function tarihYaz(zamanDamgasi) {
  return new Date(zamanDamgasi).toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}
