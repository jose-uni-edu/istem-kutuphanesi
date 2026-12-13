import { AI_ARACLARI, KATEGORILER } from '../utils/sabitler'

// Arama kutusu, kategori ve AI aracı seçimleri, "sadece favoriler" düğmesi.
// filtre: { arama, kategori, aiAraci, sadeceFavori } nesnesi
// setFiltre: filtreyi güncelleyen fonksiyon (App'ten gelir)
export default function FiltreCubugu({ filtre, setFiltre }) {
  // Tek bir alanı değiştirip diğerlerini koruyan yardımcı fonksiyon
  const guncelle = (alan, deger) => setFiltre({ ...filtre, [alan]: deger })

  const secimStili =
    'rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none'

  return (
    <section className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm md:flex-row md:items-center">
      <input
        type="search"
        value={filtre.arama}
        onChange={(e) => guncelle('arama', e.target.value)}
        placeholder="🔍 Başlık, içerik veya etiket ara..."
        className={`${secimStili} flex-1`}
      />

      <select value={filtre.kategori} onChange={(e) => guncelle('kategori', e.target.value)} className={secimStili}>
        <option value="">Tüm kategoriler</option>
        {KATEGORILER.map((k) => (
          <option key={k}>{k}</option>
        ))}
      </select>

      <select value={filtre.aiAraci} onChange={(e) => guncelle('aiAraci', e.target.value)} className={secimStili}>
        <option value="">Tüm AI araçları</option>
        {AI_ARACLARI.map((a) => (
          <option key={a}>{a}</option>
        ))}
      </select>

      <button
        onClick={() => guncelle('sadeceFavori', !filtre.sadeceFavori)}
        className={`rounded-lg border px-3 py-2 text-sm font-medium transition ${
          filtre.sadeceFavori
            ? 'border-amber-400 bg-amber-100 text-amber-800'
            : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-50'
        }`}
      >
        ⭐ Sadece favoriler
      </button>
    </section>
  )
}
