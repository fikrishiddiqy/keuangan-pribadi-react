import { useRef } from "react";
import { hariIni } from "../utils";

const kelasTombol =
  "cursor-pointer rounded-lg border border-indigo-600 py-2 font-medium text-indigo-600 hover:bg-indigo-50 dark:border-indigo-400 dark:text-indigo-400 dark:hover:bg-slate-700";

// file dari luar tidak bisa dipercaya, jadi bentuknya dicek dulu
function dataValid(t) {
  return (
    t &&
    typeof t.id === "number" &&
    (t.tipe === "pemasukan" || t.tipe === "pengeluaran") &&
    typeof t.deskripsi === "string" &&
    typeof t.jumlah === "number" &&
    t.jumlah > 0 &&
    typeof t.tanggal === "string" &&
    (t.kategori === undefined || typeof t.kategori === "string")
  );
}

function Backup({ transaksi, onImpor }) {
  const fileRef = useRef(null);

  function eksporData() {
    const isi = JSON.stringify(transaksi, null, 2);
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

      if (!Array.isArray(data) || !data.every(dataValid)) {
        throw new Error("Format tidak sesuai");
      }

      const jumlahBaru = onImpor(data);
      alert(jumlahBaru + " transaksi berhasil diimpor.");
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
