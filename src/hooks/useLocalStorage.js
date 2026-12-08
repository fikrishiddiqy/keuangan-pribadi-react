import { useEffect, useState } from "react";

// seperti useState, tapi nilainya otomatis dibaca dari dan disimpan ke localStorage
export function useLocalStorage(kunci, nilaiAwal) {
  const [nilai, setNilai] = useState(() => {
    try {
      const data = localStorage.getItem(kunci);
      return data ? JSON.parse(data) : nilaiAwal;
    } catch {
      return nilaiAwal;
    }
  });

  useEffect(() => {
    localStorage.setItem(kunci, JSON.stringify(nilai));
  }, [kunci, nilai]);

  return [nilai, setNilai];
}
