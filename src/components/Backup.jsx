import { useRef } from "react";
import { hariIni, KATEGORI } from "../utils";

const kelasTombol =
  "cursor-pointer rounded-lg border border-indigo-600 py-2 font-medium text-indigo-600 hover:bg-indigo-50 dark:border-indigo-400 dark:text-indigo-400 dark:hover:bg-slate-700";

// file dari luar tidak bisa dipercaya, jadi bentuknya dicek dulu
function dataValid(t) {
  return (
    t &&
    typeof t.id === "number" &&
    (t.tipe === "pemasukan" ||
      t.tipe === "pengeluaran" ||
      t.tipe === "transfer") &&
    typeof t.deskripsi === "string" &&
    typeof t.jumlah === "number" &&
    t.jumlah > 0 &&
    typeof t.tanggal === "string" &&
    (t.kategori === undefined || typeof t.kategori === "string") &&
    (t.dompet === undefined || typeof t.dompet === "string") &&
    (t.tipe !== "transfer" || typeof t.dompetTujuan === "string")
  );
}

// ambil hanya kategori pengeluaran yang dikenal, dengan nilai angka > 0
function bersihkanAnggaran(a) {
  const hasil = {};

  if (a && typeof a === "object" && !Array.isArray(a)) {
    KATEGORI.pengeluaran.forEach((nama) => {
      if (typeof a[nama] === "number" && a[nama] > 0) {
        hasil[nama] = a[nama];
      }
    });
  }

  return hasil;
}

function Backup({ transaksi, anggaran, onImpor }) {
  const fileRef = useRef(null);

  function eksporData() {
    const isi = JSON.stringify({ versi: 2, transaksi, anggaran }, null, 2);
    const blob = new Blob([isi], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "keuangan-backup-" + hariIni() + ".json";
    a.click();

    URL.revokeObjectURL(url);
  }

  async function imporData(e) {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const teks = await file.text();
      const data = JSON.parse(teks);

      // format lama: array transaksi saja. format baru: { transaksi, anggaran }
      const formatLama = Array.isArray(data);
      const daftar = formatLama ? data : data.transaksi;

      if (!Array.isArray(daftar) || !daftar.every(dataValid)) {
        throw new Error("Format tidak sesuai");
      }

      const anggaranFile = formatLama ? {} : bersihkanAnggaran(data.anggaran);
      const jumlahBaru = onImpor(daftar, anggaranFile);
      const jumlahAnggaran = Object.keys(anggaranFile).length;

      alert(
        jumlahBaru +
          " transaksi berhasil diimpor" +
          (jumlahAnggaran > 0
            ? ", " + jumlahAnggaran + " anggaran diperbarui."
            : "."),
      );
    } catch {
      alert("Gagal impor: file tidak valid.");
    }

    e.target.value = ""; // supaya file yang sama bisa dipilih lagi
  }

  return (
    <section className="space-y-3 rounded-xl bg-white p-4 shadow dark:bg-slate-800">
      <h2 className="font-semibold">Backup Data</h2>

      <div className="grid grid-cols-2 gap-3">
        <button onClick={eksporData} className={kelasTombol}>
          ⬇️ Export
        </button>
        <button onClick={() => fileRef.current.click()} className={kelasTombol}>
          ⬆️ Import
        </button>
      </div>

      <input
        ref={fileRef}
        type="file"
        accept=".json,application/json"
        className="hidden"
        onChange={imporData}
      />
    </section>
  );
}

export default Backup;
