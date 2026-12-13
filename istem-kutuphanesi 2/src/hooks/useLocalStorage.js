import { useEffect, useState } from 'react'

// Özel hook: useState gibi çalışır ama değeri tarayıcının LocalStorage'ına da kaydeder.
// Böylece sayfa yenilense bile veriler kaybolmaz.
// anahtar: LocalStorage'daki kayıt adı, baslangicDegeri: kayıt yoksa kullanılacak değer
export function useLocalStorage(anahtar, baslangicDegeri) {
  // 1) İlk açılışta LocalStorage'da kayıt var mı diye bak
  const [deger, setDeger] = useState(() => {
    try {
      const kayitli = localStorage.getItem(anahtar)
      return kayitli !== null ? JSON.parse(kayitli) : baslangicDegeri
    } catch {
      // Bozuk veri varsa başlangıç değerine dön
      return baslangicDegeri
    }
  })

  // 2) Değer her değiştiğinde LocalStorage'a yaz
  useEffect(() => {
    localStorage.setItem(anahtar, JSON.stringify(deger))
  }, [anahtar, deger])

  return [deger, setDeger]
}
