import { useEffect, useState } from "react";
import { hariIni } from "./utils";
import Header from "./components/Header";
import FilterBulan from "./components/FilterBulan";
import Ringkasan from "./components/Ringkasan";
import GrafikKategori from "./components/GrafikKategori";
import FormTransaksi from "./components/FormTransaksi";
import DaftarTransaksi from "./components/DaftarTransaksi";
import Backup from "./components/Backup";

const KUNCI_STORAGE = "keuangan-transaksi";
const KUNCI_TEMA = "keuangan-tema";

function muatData() {
  try {
    const data = localStorage.getItem(KUNCI_STORAGE);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function App() {
  const [transaksi, setTransaksi] = useState(muatData);
  const [bulan, setBulan] = useState(hariIni().slice(0, 7)); // contoh: "2026-12"
  const [idEdit, setIdEdit] = useState(null); // null = mode tambah
  const [gelap, setGelap] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

  // simpan transaksi tiap kali berubah
  useEffect(() => {
    localStorage.setItem(KUNCI_STORAGE, JSON.stringify(transaksi));
  }, [transaksi]);

  // pasang atau copot class "dark" di <html> tiap tema berubah
  useEffect(() => {
    document.documentElement.classList.toggle("dark", gelap);
  }, [gelap]);

  // saat mulai mengedit, gulung layar ke form
  useEffect(() => {
    if (idEdit !== null) {
      document
        .getElementById("form-transaksi")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [idEdit]);

  function gantiTema() {
    const baru = !gelap;
    setGelap(baru);
    localStorage.setItem(KUNCI_TEMA, baru ? "gelap" : "terang");
  }

  function simpanTransaksi(data) {
    if (idEdit === null) {
      // mode tambah
      setTransaksi([...transaksi, { id: Date.now(), ...data }]);
    } else {
      // mode edit: ganti isi transaksi yang id-nya cocok
      setTransaksi(
        transaksi.map((t) => (t.id === idEdit ? { ...t, ...data } : t)),
      );
      setIdEdit(null);
    }

    // kalau filter bulan aktif, pindah ke bulan transaksi ini
    if (bulan) {
      setBulan(data.tanggal.slice(0, 7));
    }
  }

  function hapusTransaksi(id) {
    if (!window.confirm("Hapus transaksi ini?")) return;
    setTransaksi(transaksi.filter((t) => t.id !== id));

    if (id === idEdit) {
      setIdEdit(null); // yang dihapus sedang diedit, keluar dari mode edit
    }
  }

  function imporTransaksi(data) {
    // gabungkan, lewati transaksi yang id-nya sudah ada
    const idAda = new Set(transaksi.map((t) => t.id));
    const baru = data.filter((t) => !idAda.has(t.id));

    setTransaksi([...transaksi, ...baru]);
    return baru.length;
  }

  // data turunan: dihitung ulang tiap render, TIDAK disimpan sebagai state
  const sedangDiedit = transaksi.find((t) => t.id === idEdit) ?? null;

  const terfilter = bulan
    ? transaksi.filter((t) => t.tanggal.startsWith(bulan))
    : transaksi;

  const pemasukan = terfilter
    .filter((t) => t.tipe === "pemasukan")
    .reduce((total, t) => total + t.jumlah, 0);

  const pengeluaran = terfilter
    .filter((t) => t.tipe === "pengeluaran")
    .reduce((total, t) => total + t.jumlah, 0);

  return (
    <div className="min-h-screen bg-slate-100 p-4 text-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:[color-scheme:dark]">
      <main className="mx-auto max-w-2xl space-y-6">
        <Header gelap={gelap} onGanti={gantiTema} />
        <FilterBulan bulan={bulan} onUbah={setBulan} />
        <Ringkasan pemasukan={pemasukan} pengeluaran={pengeluaran} />
        <GrafikKategori transaksi={terfilter} />
        <FormTransaksi
          key={idEdit ?? "baru"}
          awal={sedangDiedit}
          onSimpan={simpanTransaksi}
          onBatal={() => setIdEdit(null)}
        />
        <DaftarTransaksi
          transaksi={terfilter}
          onEdit={setIdEdit}
          onHapus={hapusTransaksi}
        />
        <Backup transaksi={transaksi} onImpor={imporTransaksi} />
      </main>
    </div>
  );
}

export default App;
