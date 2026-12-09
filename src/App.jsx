import { useEffect, useState } from "react";
import {
  DOMPET_BAWAAN,
  hariIni,
  ID_DOMPET_UTAMA,
  idDompetTransaksi,
  totalPerTipe,
  transaksiDiDompet,
} from "./utils";
import { useLocalStorage } from "./hooks/useLocalStorage";
import Header from "./components/Header";
import Dompet from "./components/Dompet";
import FilterBulan from "./components/FilterBulan";
import Ringkasan from "./components/Ringkasan";
import GrafikKategori from "./components/GrafikKategori";
import Anggaran from "./components/Anggaran";
import FormTransaksi from "./components/FormTransaksi";
import DaftarTransaksi from "./components/DaftarTransaksi";
import Backup from "./components/Backup";

const KUNCI_TRANSAKSI = "keuangan-transaksi";
const KUNCI_ANGGARAN = "keuangan-anggaran";
const KUNCI_DOMPET = "keuangan-dompet";
const KUNCI_TEMA = "keuangan-tema";

function App() {
  const [transaksi, setTransaksi] = useLocalStorage(KUNCI_TRANSAKSI, []);
  const [anggaran, setAnggaran] = useLocalStorage(KUNCI_ANGGARAN, {}); // contoh: { Makan: 1000000 }
  const [dompet, setDompet] = useLocalStorage(KUNCI_DOMPET, DOMPET_BAWAAN);
  const [bulan, setBulan] = useState(hariIni().slice(0, 7)); // contoh: "2026-12"
  const [dompetFilter, setDompetFilter] = useState(""); // "" = semua dompet
  const [idEdit, setIdEdit] = useState(null); // null = mode tambah
  const [versiDaftar, setVersiDaftar] = useState(0); // naik tiap tambah, buat mereset pencarian
  const [gelap, setGelap] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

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
      setVersiDaftar(versiDaftar + 1); // reset pencarian dan filter kategori di daftar
    } else {
      // mode edit: ganti isi transaksi yang id-nya cocok
      setTransaksi(
        transaksi.map((t) => (t.id === idEdit ? { id: t.id, ...data } : t)),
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

  function simpanDompet(data, id) {
    if (id === null) {
      // mode tambah
      setDompet([...dompet, { id: "d" + Date.now(), ...data }]);
    } else {
      // mode edit
      setDompet(dompet.map((d) => (d.id === id ? { ...d, ...data } : d)));
    }
  }

  function hapusDompet(id) {
    if (id === ID_DOMPET_UTAMA) {
      alert("Dompet Utama tidak bisa dihapus, tapi namanya boleh diganti.");
      return;
    }

    if (
      transaksi.some(
        (t) => idDompetTransaksi(t) === id || t.dompetTujuan === id,
      )
    ) {
      alert(
        "Dompet ini masih punya transaksi, jadi tidak bisa dihapus. Kamu bisa mengganti namanya saja.",
      );
      return;
    }

    if (!window.confirm("Hapus dompet ini?")) return;
    setDompet(dompet.filter((d) => d.id !== id));

    if (id === dompetFilter) {
      setDompetFilter(""); // dompet yang sedang difilter dihapus, kembali ke semua
    }
  }

  function imporTransaksi(data, anggaranBaru, dompetBaru) {
    // gabungkan, lewati transaksi dan dompet yang id-nya sudah ada
    const idAda = new Set(transaksi.map((t) => t.id));
    const baru = data.filter((t) => !idAda.has(t.id));

    const idDompetAda = new Set(dompet.map((d) => d.id));
    const dompetTambah = dompetBaru.filter((d) => !idDompetAda.has(d.id));

    setTransaksi([...transaksi, ...baru]);
    setAnggaran({ ...anggaran, ...anggaranBaru });
    setDompet([...dompet, ...dompetTambah]);

    return { transaksi: baru.length, dompet: dompetTambah.length };
  }

  function ubahAnggaran(kategori, nilai) {
    const angka = Number(nilai);
    const baru = { ...anggaran }; // salin dulu, jangan ubah state langsung

    if (nilai === "" || angka <= 0) {
      delete baru[kategori]; // kosong atau 0 = tanpa anggaran
    } else {
      baru[kategori] = angka;
    }

    setAnggaran(baru);
  }

  // data turunan: dihitung ulang tiap render, TIDAK disimpan sebagai state
  const sedangDiedit = transaksi.find((t) => t.id === idEdit) ?? null;

  // filter bulan saja (dipakai anggaran, karena anggaran berlaku untuk semua dompet)
  const terBulan = bulan
    ? transaksi.filter((t) => t.tanggal.startsWith(bulan))
    : transaksi;

  // filter bulan + dompet (dipakai ringkasan, grafik, dan daftar)
  const terfilter = dompetFilter
    ? terBulan.filter((t) => transaksiDiDompet(t, dompetFilter))
    : terBulan;

  const pemasukan = totalPerTipe(terfilter, "pemasukan");
  const pengeluaran = totalPerTipe(terfilter, "pengeluaran");

  return (
    <div className="min-h-screen bg-slate-100 p-4 text-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:[color-scheme:dark]">
      <main className="mx-auto max-w-2xl space-y-6">
        <Header gelap={gelap} onGanti={gantiTema} />
        <Dompet
          dompet={dompet}
          transaksi={transaksi}
          onSimpan={simpanDompet}
          onHapus={hapusDompet}
        />
        <FilterBulan
          bulan={bulan}
          onUbah={setBulan}
          dompet={dompet}
          dompetFilter={dompetFilter}
          onUbahDompet={setDompetFilter}
        />
        <Ringkasan pemasukan={pemasukan} pengeluaran={pengeluaran} />
        <GrafikKategori transaksi={terfilter} />
        <Anggaran
          transaksi={terBulan}
          bulan={bulan}
          anggaran={anggaran}
          onUbah={ubahAnggaran}
        />
        <FormTransaksi
          key={idEdit ?? "baru"}
          awal={sedangDiedit}
          dompet={dompet}
          onSimpan={simpanTransaksi}
          onBatal={() => setIdEdit(null)}
        />
        <DaftarTransaksi
          key={versiDaftar}
          transaksi={terfilter}
          dompet={dompet}
          onEdit={setIdEdit}
          onHapus={hapusTransaksi}
        />
        <Backup
          transaksi={transaksi}
          anggaran={anggaran}
          dompet={dompet}
          onImpor={imporTransaksi}
        />
      </main>
    </div>
  );
}

export default App;
