import IstemKarti from './IstemKarti'

// Filtrelenmiş istemleri ızgara (grid) düzeninde listeler.
// Hiç sonuç yoksa bilgilendirme mesajı gösterir.
export default function IstemListesi({ istemler, ...islemler }) {
  if (istemler.length === 0) {
    return (
      <div className="rounded-xl border-2 border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
        <p className="text-4xl">🗂️</p>
        <p className="mt-2 font-medium">Gösterilecek prompt bulunamadı.</p>
        <p className="text-sm">Filtreleri değiştirmeyi ya da yeni bir prompt eklemeyi dene.</p>
      </div>
    )
  }

  return (
    <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {istemler.map((istem) => (
        // ...islemler: onFavori, onKopyala, onDuzenle, onSil fonksiyonlarını karta aynen aktarır
        <IstemKarti key={istem.id} istem={istem} {...islemler} />
      ))}
    </section>
  )
}
