import { useState } from "react";
import { hariIni, idDompetTransaksi, ikonDompet, KATEGORI } from "../utils";

const kelasInput =
  "w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-700";

// awal = transaksi yang sedang diedit, atau null kalau mode tambah
function FormTransaksi({ awal, dompet, onSimpan, onBatal }) {
  const mengedit = awal !== null;

  const [deskripsi, setDeskripsi] = useState(mengedit ? awal.deskripsi : "");
  const [jumlah, setJumlah] = useState(mengedit ? String(awal.jumlah) : "");
  const [tipe, setTipe] = useState(mengedit ? awal.tipe : "pemasukan");
  const [kategori, setKategori] = useState(
    mengedit ? awal.kategori || "Lainnya" : KATEGORI.pemasukan[0],
  );
  const [dompetId, setDompetId] = useState(
    mengedit ? idDompetTransaksi(awal) : dompet[0].id,
  );
  const [tanggal, setTanggal] = useState(mengedit ? awal.tanggal : hariIni());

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
      dompet: dompetId,
      deskripsi: deskripsi.trim(),
      jumlah: angka,
      tanggal: tanggal,
    });

    setDeskripsi("");
    setJumlah("");
  }

  return (
    <form
      id="form-transaksi"
      onSubmit={kirim}
      className="space-y-3 rounded-xl bg-white p-4 shadow dark:bg-slate-800"
    >
      <h2 className="font-semibold">
        {mengedit ? "Edit Transaksi" : "Tambah Transaksi"}
      </h2>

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

      <select
        name="dompet"
        className={kelasInput}
        value={dompetId}
        onChange={(e) => setDompetId(e.target.value)}
      >
        {dompet.map((d) => (
          <option key={d.id} value={d.id}>
            {ikonDompet(d.jenis)} {d.nama}
          </option>
        ))}
      </select>

      <input
        type="date"
        name="tanggal"
        className={kelasInput}
        value={tanggal}
        onChange={(e) => setTanggal(e.target.value)}
      />

      <button
        type="submit"
        className="w-full cursor-pointer rounded-lg bg-indigo-600 py-2 font-medium text-white hover:bg-indigo-700"
      >
        {mengedit ? "Simpan Perubahan" : "Tambah"}
      </button>

      {mengedit && (
        <button
          type="button"
          onClick={onBatal}
          className="w-full cursor-pointer text-sm text-slate-500 hover:underline"
        >
          Batal edit
        </button>
      )}
    </form>
  );
}

export default FormTransaksi;
