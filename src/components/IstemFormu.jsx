import { useState } from 'react'
import { AI_ARACLARI, KATEGORILER } from '../utils/sabitler'
import { etiketleriAyir } from '../utils/yardimcilar'

// Yeni istem ekleme ve var olan istemi düzenleme için açılır pencere (modal).
// duzenlenecek: düzenlenen istem; yeni ekleme yapılıyorsa null
// onKaydet: form gönderilince çalışır, onKapat: pencereyi kapatır
export default function IstemFormu({ duzenlenecek, onKaydet, onKapat }) {
  // Form alanlarının başlangıç değerleri: düzenleme ise eski değerler, değilse boş
  const [form, setForm] = useState({
    baslik: duzenlenecek?.baslik ?? '',
    icerik: duzenlenecek?.icerik ?? '',
    kategori: duzenlenecek?.kategori ?? KATEGORILER[0],
    aiAraci: duzenlenecek?.aiAraci ?? AI_ARACLARI[0],
    etiketler: duzenlenecek?.etiketler.join(', ') ?? '',
  })
  const [hata, setHata] = useState('')

  // Herhangi bir alan değişince sadece o alanı güncelle
  const degistir = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const gonder = (e) => {
    e.preventDefault() // Sayfanın yenilenmesini engeller
    // Basit doğrulama: başlık ve içerik boş olamaz
    if (!form.baslik.trim() || !form.icerik.trim()) {
      setHata('Başlık ve prompt metni boş bırakılamaz.')
      return
    }
    onKaydet({
      ...form,
      baslik: form.baslik.trim(),
      icerik: form.icerik.trim(),
      etiketler: etiketleriAyir(form.etiketler),
    })
  }

  const alanStili =
    'w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none'

  return (
    // Arka plandaki yarı saydam katman; tıklanınca pencere kapanır
    <div className="fixed inset-0 z-10 flex items-center justify-center bg-slate-900/50 p-4" onClick={onKapat}>
      {/* stopPropagation: pencerenin içine tıklayınca kapanmasını engeller */}
      <form
        onSubmit={gonder}
        onClick={(e) => e.stopPropagation()}
        className="max-h-full w-full max-w-lg space-y-4 overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
      >
        <h2 className="text-xl font-bold text-slate-900">
          {duzenlenecek ? "Prompt'u Düzenle" : 'Yeni Prompt Ekle'}
        </h2>

        <label className="block space-y-1">
          <span className="text-sm font-medium">Başlık</span>
          <input name="baslik" value={form.baslik} onChange={degistir} className={alanStili} placeholder="Örn: Kod inceleme asistanı" autoFocus />
        </label>

        <label className="block space-y-1">
          <span className="text-sm font-medium">Prompt metni</span>
          <textarea name="icerik" value={form.icerik} onChange={degistir} rows={6} className={alanStili} placeholder="Yapay zekaya vereceğin talimatı buraya yaz..." />
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="block space-y-1">
            <span className="text-sm font-medium">Kategori</span>
            <select name="kategori" value={form.kategori} onChange={degistir} className={alanStili}>
              {KATEGORILER.map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
          </label>
          <label className="block space-y-1">
            <span className="text-sm font-medium">AI aracı</span>
            <select name="aiAraci" value={form.aiAraci} onChange={degistir} className={alanStili}>
              {AI_ARACLARI.map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
          </label>
        </div>

        <label className="block space-y-1">
          <span className="text-sm font-medium">Etiketler</span>
          <input name="etiketler" value={form.etiketler} onChange={degistir} className={alanStili} placeholder="virgülle ayır: react, kod, hata ayıklama" />
        </label>

        {hata && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{hata}</p>}

        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={onKapat} className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">
            Vazgeç
          </button>
          <button type="submit" className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
            {duzenlenecek ? 'Güncelle' : 'Kaydet'}
          </button>
        </div>
      </form>
    </div>
  )
}
