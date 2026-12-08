import { useState } from "react";
import { hariIni, KATEGORI } from "../utils";

const kelasInput =
  "w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-700";

// awal = transaksi yang sedang diedit, atau null kalau mode tambah
function FormTransaksi({ awal, onSimpan, onBatal }) {
  const [deskripsi, setDeskripsi] = useState("");
  const [jumlah, setJumlah] = useState("");
  const [tipe, setTipe] = useState("pemasukan");
  const [kategori, setKategori] = useState(KATEGORI.pemasukan[0]);
  const [tanggal, setTanggal] = useState(hariIni());

  function ubahTipe(tipeBaru) {
    setTipe(tipeBaru);
    setKategori(KATEGORI[tipeBaru][0]);
  }

  function kirim(e) {
    e.preventDefault();

    const angka = Number(jumlah);
    if (!deskripsi.trim() || angka <= 0 || !tanggal) {
      alert("Isi deskripsi, jumlah (lebih dari 0), dan tanggal dulu ya.");
      return;
    }

    onSimpan({
      tipe: tipe,
      kategori: kategori,
      deskripsi: deskripsi.trim(),
      jumlah: angka,
      tanggal: tanggal,
    });

    setDeskripsi("");
    setJumlah("");
  }

  return (
    <form
      onSubmit={kirim}
      className="space-y-3 rounded-xl bg-white p-4 shadow dark:bg-slate-800"
    >
      <h2 className="font-semibold">Tambah Transaksi</h2>

      <input
        type="text"
        name="deskripsi"
        placeholder="Deskripsi (mis. Gaji)"
        className={kelasInput}
        value={deskripsi}
        onChange={(e) => setDeskripsi(e.target.value)}
      />

      <div className="grid grid-cols-2 gap-3">
        <input
          type="number"
          name="jumlah"
          placeholder="Jumlah"
          className={kelasInput}
          value={jumlah}
          onChange={(e) => setJumlah(e.target.value)}
        />
        <select
          name="tipe"
          className={kelasInput}
          value={tipe}
          onChange={(e) => ubahTipe(e.target.value)}
        >
          <option value="pemasukan">Pemasukan</option>
          <option value="pengeluaran">Pengeluaran</option>
        </select>
      </div>

      <select
        name="kategori"
        className={kelasInput}
        value={kategori}
        onChange={(e) => setKategori(e.target.value)}
      >
        {KATEGORI[tipe].map((nama) => (
          <option key={nama} value={nama}>
            {nama}
          </option>
        ))}
      </select>

      <input
        name="tanggal"
        type="date"
        className={kelasInput}
        value={tanggal}
        onChange={(e) => setTanggal(e.target.value)}
      />

      <button
        type="submit"
        className="w-full rounded-lg bg-indigo-600 py-2 font-medium text-white hover:bg-indigo-700"
      >
        Tambah
      </button>
    </form>
  );
}

export default FormTransaksi;
