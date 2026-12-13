import { enCokKategori } from '../utils/yardimcilar'

// Üstteki 3 özet kartı: toplam istem, favori sayısı, en çok kullanılan kategori.
// istemler: tüm istemlerin dizisi
export default function OzetKartlari({ istemler }) {
  const favoriSayisi = istemler.filter((i) => i.favori).length

  // Kartları bir dizi olarak tanımlayıp map ile çiziyoruz (kod tekrarını önler)
  const kartlar = [
    { baslik: 'Toplam Prompt', deger: istemler.length, ikon: '📚', renk: 'bg-indigo-50 text-indigo-700' },
    { baslik: 'Favoriler', deger: favoriSayisi, ikon: '⭐', renk: 'bg-amber-50 text-amber-700' },
    { baslik: 'En Çok Kullanılan Kategori', deger: enCokKategori(istemler), ikon: '🏷️', renk: 'bg-emerald-50 text-emerald-700' },
  ]

  return (
    <section className="grid gap-4 sm:grid-cols-3">
      {kartlar.map((kart) => (
        <div key={kart.baslik} className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className={`flex h-12 w-12 items-center justify-center rounded-lg text-2xl ${kart.renk}`}>
            {kart.ikon}
          </div>
          <div>
            <p className="text-sm text-slate-500">{kart.baslik}</p>
            <p className="text-2xl font-bold text-slate-900">{kart.deger}</p>
          </div>
        </div>
      ))}
    </section>
  )
}
