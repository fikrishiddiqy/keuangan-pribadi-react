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

export const ID_DOMPET_UTAMA = "utama";

export const DOMPET_BAWAAN = [
  { id: ID_DOMPET_UTAMA, nama: "Utama", jenis: "Tunai", saldoAwal: 0 },
];

export const JENIS_DOMPET = [
  { nama: "Bank/ATM", ikon: "🏦" },
  { nama: "Dompet digital", ikon: "📱" },
  { nama: "Tunai", ikon: "💵" },
  { nama: "Celengan", ikon: "🐷" },
  { nama: "Lainnya", ikon: "👛" },
];

export function ikonDompet(jenis) {
  return JENIS_DOMPET.find((j) => j.nama === jenis)?.ikon ?? "👛";
}

// dompet milik sebuah transaksi (transaksi lama belum punya field dompet)
export function idDompetTransaksi(t) {
  return t.dompet || ID_DOMPET_UTAMA;
}

// saldo = saldo awal + pemasukan - pengeluaran, plus transfer yang keluar atau masuk
export function hitungSaldoDompet(dompet, transaksi) {
  return transaksi.reduce((saldo, t) => {
    const asal = idDompetTransaksi(t) === dompet.id;

    if (t.tipe === "pemasukan" && asal) return saldo + t.jumlah;
    if (t.tipe === "pengeluaran" && asal) return saldo - t.jumlah;

    if (t.tipe === "transfer") {
      if (asal) return saldo - t.jumlah; // uang keluar dari dompet ini
      if (t.dompetTujuan === dompet.id) return saldo + t.jumlah; // uang masuk ke dompet ini
    }

    return saldo;
  }, dompet.saldoAwal);
}

// apakah transaksi ini menyentuh dompet tertentu (sebagai asal, atau tujuan transfer)
export function transaksiDiDompet(t, idDompet) {
  return idDompetTransaksi(t) === idDompet || t.dompetTujuan === idDompet;
}
