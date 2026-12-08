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

// jumlah semua transaksi dengan tipe tertentu ("pemasukan" atau "pengeluaran")
export function totalPerTipe(transaksi, tipe) {
  return transaksi
    .filter((t) => t.tipe === tipe)
    .reduce((total, t) => total + t.jumlah, 0);
}

// total pengeluaran per kategori, contoh hasil: { Makan: 16000, Lainnya: 500000 }
export function pengeluaranPerKategori(transaksi) {
  const hasil = {};

  transaksi
    .filter((t) => t.tipe === "pengeluaran")
    .forEach((t) => {
      const nama = t.kategori || "Lainnya";
      hasil[nama] = (hasil[nama] || 0) + t.jumlah;
    });

  return hasil;
}
