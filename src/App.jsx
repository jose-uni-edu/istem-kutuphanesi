import { useState } from 'react'
import Baslik from './components/Baslik'
import OzetKartlari from './components/OzetKartlari'
import FiltreCubugu from './components/FiltreCubugu'
import IstemListesi from './components/IstemListesi'
import IstemFormu from './components/IstemFormu'
import { useLocalStorage } from './hooks/useLocalStorage'
import { ORNEK_ISTEMLER } from './data/ornekIstemler'
import { DEPOLAMA_ANAHTARI } from './utils/sabitler'
import { idUret } from './utils/yardimcilar'

// Ana bileşen: tüm veriyi (istemleri) burada tutar ve alt bileşenlere dağıtır.
export default function App() {
  // İstemler LocalStorage'da saklanır. İlk açılışta kayıt yoksa örnek istemler gelir.
  const [istemler, setIstemler] = useLocalStorage(DEPOLAMA_ANAHTARI, ORNEK_ISTEMLER)

  // Arama ve filtre seçimleri
  const [filtre, setFiltre] = useState({ arama: '', kategori: '', aiAraci: '', sadeceFavori: false })

  // Form penceresinin durumu: kapalıysa false, açıksa { istem: null (yeni) veya düzenlenen istem }
  const [formDurumu, setFormDurumu] = useState(false)

  // ---- CRUD işlemleri (Ekle, Oku, Güncelle, Sil) ----

  const kaydet = (veri) => {
    if (formDurumu.istem) {
      // Düzenleme: aynı id'li istemi yeni verilerle değiştir
      setIstemler(istemler.map((i) => (i.id === formDurumu.istem.id ? { ...i, ...veri } : i)))
    } else {
      // Yeni ekleme: listenin başına ekle
      const yeni = { ...veri, id: idUret(), favori: false, kopyalanma: 0, olusturma: Date.now() }
      setIstemler([yeni, ...istemler])
    }
    setFormDurumu(false)
  }

  const sil = (id) => {
    if (confirm("Bu prompt'u silmek istediğine emin misin?")) {
      setIstemler(istemler.filter((i) => i.id !== id))
    }
  }

  const favoriDegistir = (id) => {
    setIstemler(istemler.map((i) => (i.id === id ? { ...i, favori: !i.favori } : i)))
  }

  const kopyala = async (istem) => {
    // Panoya (clipboard) kopyala ve kopyalanma sayısını 1 artır
    try {
      await navigator.clipboard.writeText(istem.icerik)
    } catch {
      // Bazı tarayıcılarda clipboard izni yoksa eski yöntemle kopyala
      const alan = document.createElement('textarea')
      alan.value = istem.icerik
      document.body.appendChild(alan)
      alan.select()
      document.execCommand('copy')
      alan.remove()
    }
    setIstemler((onceki) => onceki.map((i) => (i.id === istem.id ? { ...i, kopyalanma: i.kopyalanma + 1 } : i)))
  }

  // ---- Filtreleme ----
  // Her render'da istemleri filtre seçimlerine göre süzüyoruz
  const aranan = filtre.arama.toLocaleLowerCase('tr')
  const gorunenler = istemler.filter((i) => {
    const metin = `${i.baslik} ${i.icerik} ${i.etiketler.join(' ')}`.toLocaleLowerCase('tr')
    return (
      metin.includes(aranan) &&
      (filtre.kategori === '' || i.kategori === filtre.kategori) &&
      (filtre.aiAraci === '' || i.aiAraci === filtre.aiAraci) &&
      (!filtre.sadeceFavori || i.favori)
    )
  })

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <Baslik onYeniClick={() => setFormDurumu({ istem: null })} />
      <OzetKartlari istemler={istemler} />
      <FiltreCubugu filtre={filtre} setFiltre={setFiltre} />

      <p className="text-sm text-slate-500">
        {gorunenler.length} / {istemler.length} prompt gösteriliyor
      </p>

      <IstemListesi
        istemler={gorunenler}
        onFavori={favoriDegistir}
        onKopyala={kopyala}
        onDuzenle={(istem) => setFormDurumu({ istem })}
        onSil={sil}
      />

      {/* Form sadece formDurumu doluyken görünür */}
      {formDurumu && (
        <IstemFormu duzenlenecek={formDurumu.istem} onKaydet={kaydet} onKapat={() => setFormDurumu(false)} />
      )}

      <footer className="pt-6 text-center text-xs text-slate-400">
        Veriler yalnızca bu tarayıcıda (LocalStorage) saklanır. · React + Vite + Tailwind CSS
      </footer>
    </div>
  )
}
