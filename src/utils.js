export function formatRupiah(angka) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(angka);
}

export function hariIni() {
  return new Date().toLocaleDateString("en-CA");
}

export const KATEGORI = {
  pemasukan: ["Gaji", "Bonus", "Lainnya"],
  pengeluaran: [
    "Makan",
    "Transport",
    "Belanja",
    "Tagihan",
    "Hiburan",
    "Lainnya",
  ],
};

// semua nama kategori tanpa duplikat (Set membuang yang kembar)
export const SEMUA_KATEGORI = [
  ...new Set([...KATEGORI.pemasukan, ...KATEGORI.pengeluaran]),
];
