import { useState } from "react";
import { JENIS_DOMPET } from "../utils";

const kelasInput =
  "w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-700";

// awal = dompet yang sedang diedit, atau null kalau mode tambah
function FormDompet({ awal, onSimpan, onBatal }) {
  const mengedit = awal !== null;

  const [nama, setNama] = useState(mengedit ? awal.nama : "");
  const [jenis, setJenis] = useState(
    mengedit ? awal.jenis : JENIS_DOMPET[0].nama,
  );
  const [saldoAwal, setSaldoAwal] = useState(
    mengedit ? String(awal.saldoAwal) : "",
  );

  function kirim(e) {
    e.preventDefault();

    if (!nama.trim()) {
      alert("Isi nama dompet dulu ya.");
      return;
    }

    onSimpan({
      nama: nama.trim(),
      jenis: jenis,
      saldoAwal: Number(saldoAwal) || 0,
    });
  }

  return (
    <form
      onSubmit={kirim}
      className="space-y-3 rounded-lg border border-slate-200 p-3 dark:border-slate-700"
    >
      <h3 className="text-sm font-semibold">
        {mengedit ? "Edit Dompet" : "Tambah Dompet"}
      </h3>

      <input
        type="text"
        name="nama-dompet"
        placeholder="Nama (mis. BCA, DANA, Celengan)"
        className={kelasInput}
        value={nama}
        onChange={(e) => setNama(e.target.value)}
      />

      <div className="grid grid-cols-2 gap-3">
        <select
          name="jenis-dompet"
          className={kelasInput}
          value={jenis}
          onChange={(e) => setJenis(e.target.value)}
        >
          {JENIS_DOMPET.map((j) => (
            <option key={j.nama} value={j.nama}>
              {j.ikon} {j.nama}
            </option>
          ))}
        </select>
        <input
          type="number"
          name="saldo-awal"
          placeholder="Saldo awal (boleh kosong)"
          className={kelasInput}
          value={saldoAwal}
          onChange={(e) => setSaldoAwal(e.target.value)}
        />
      </div>

      <div className="flex gap-2">
        <button
          type="submit"
          className="flex-1 cursor-pointer rounded-lg bg-indigo-600 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          {mengedit ? "Simpan Perubahan" : "Tambah Dompet"}
        </button>
        <button
          type="button"
          onClick={onBatal}
          className="cursor-pointer px-3 text-sm text-slate-500 hover:underline"
        >
          Batal
        </button>
      </div>
    </form>
  );
}

export default FormDompet;
