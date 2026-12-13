import { useState } from 'react'
import { tarihYaz } from '../utils/yardimcilar'

// Tek bir istemi gösteren kart.
// istem: gösterilecek istem nesnesi
// onFavori, onKopyala, onDuzenle, onSil: butonlara basılınca çalışacak fonksiyonlar
export default function IstemKarti({ istem, onFavori, onKopyala, onDuzenle, onSil }) {
  // "Kopyalandı!" yazısını 1.5 saniye göstermek için küçük bir durum (state)
  const [kopyalandi, setKopyalandi] = useState(false)

  const kopyala = async () => {
    await onKopyala(istem)
    setKopyalandi(true)
    setTimeout(() => setKopyalandi(false), 1500)
  }

  return (
    <article className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      {/* Üst kısım: başlık ve favori yıldızı */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-slate-900">{istem.baslik}</h3>
        <button
          onClick={() => onFavori(istem.id)}
          title={istem.favori ? 'Favorilerden çıkar' : 'Favorilere ekle'}
          className="text-xl leading-none transition hover:scale-110"
        >
          {istem.favori ? '⭐' : '☆'}
        </button>
      </div>

      {/* Kategori ve AI aracı rozetleri */}
      <div className="mt-2 flex flex-wrap gap-2 text-xs font-medium">
        <span className="rounded-full bg-indigo-100 px-2.5 py-1 text-indigo-700">{istem.kategori}</span>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-700">🤖 {istem.aiAraci}</span>
      </div>

      {/* İstem metni: en fazla 4 satır gösterilir (line-clamp-4) */}
      <p className="mt-3 line-clamp-4 flex-1 whitespace-pre-line text-sm text-slate-600">{istem.icerik}</p>

      {/* Etiketler */}
      {istem.etiketler.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {istem.etiketler.map((etiket) => (
            <span key={etiket} className="text-xs text-indigo-600">
              #{etiket}
            </span>
          ))}
        </div>
      )}

      {/* Alt kısım: bilgiler ve butonlar */}
      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
        <span className="text-xs text-slate-400">
          {tarihYaz(istem.olusturma)} · {istem.kopyalanma} kez kopyalandı
        </span>
        <div className="flex gap-1">
          <button
            onClick={kopyala}
            className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
              kopyalandi ? 'bg-emerald-100 text-emerald-700' : 'bg-indigo-600 text-white hover:bg-indigo-700'
            }`}
          >
            {kopyalandi ? '✓ Kopyalandı' : 'Kopyala'}
          </button>
          <button onClick={() => onDuzenle(istem)} title="Düzenle" className="rounded-md px-2 py-1 text-sm hover:bg-slate-100">
            ✏️
          </button>
          <button onClick={() => onSil(istem.id)} title="Sil" className="rounded-md px-2 py-1 text-sm hover:bg-red-50">
            🗑️
          </button>
        </div>
      </div>
    </article>
  )
}
