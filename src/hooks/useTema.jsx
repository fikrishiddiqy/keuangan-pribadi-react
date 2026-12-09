import { useEffect, useState } from "react";

const KUNCI_TEMA = "keuangan-tema";

// tema gelap atau terang
// nilai awalnya dibaca dari class di <html>, yang dipasang oleh script di index.html
export function useTema() {
  const [gelap, setGelap] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

  // pasang atau copot class "dark" di <html> tiap tema berubah
  useEffect(() => {
    document.documentElement.classList.toggle("dark", gelap);
  }, [gelap]);

  function gantiTema() {
    const baru = !gelap;
    setGelap(baru);
    localStorage.setItem(KUNCI_TEMA, baru ? "gelap" : "terang");
  }

  return [gelap, gantiTema];
}
