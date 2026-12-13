// Sayfanın en üstündeki başlık alanı ve "Yeni İstem" butonu.
// onYeniClick: butona basılınca App'teki formu açan fonksiyon
export default function Baslik({ onYeniClick }) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-lg font-bold text-white shadow">
          AI
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Prompt Kütüphanesi</h1>
          <p className="text-sm text-slate-500">
            İşe yarayan yapay zeka prompt'larını kaydet, bul ve tek tıkla kopyala.
          </p>
        </div>
      </div>
      <button
        onClick={onYeniClick}
        className="rounded-lg bg-indigo-600 px-4 py-2.5 font-medium text-white shadow transition hover:bg-indigo-700"
      >
        + Yeni Prompt
      </button>
    </header>
  )
}
