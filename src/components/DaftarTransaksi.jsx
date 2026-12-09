import { useState } from "react";
import { formatRupiah, idDompetTransaksi, SEMUA_KATEGORI } from "../utils";

const kelasInput =
  "rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-700";

function DaftarTransaksi({ transaksi, dompet, onEdit, onHapus }) {
  // state pencarian hanya dipakai di sini, jadi disimpan di sini
  const [cari, setCari] = useState("");
  const [kategori, setKategori] = useState("");

  const kataKunci = cari.trim().toLowerCase();
  const aktif = kataKunci !== "" || kategori !== "";

  // saring dulu, lalu urutkan: tanggal terbaru di atas
  // (filter menghasilkan array baru, jadi sort tidak mengubah data asli)
  const hasil = transaksi
    .filter(
      (t) =>
        !kategori ||
        (t.tipe !== "transfer" && (t.kategori || "Lainnya") === kategori),
    )
    .filter((t) => !kataKunci || t.deskripsi.toLowerCase().includes(kataKunci))
    .sort((a, b) => b.tanggal.localeCompare(a.tanggal) || b.id - a.id);

  function namaDompet(id) {
    return dompet.find((d) => d.id === id)?.nama ?? "?";
  }

  return (
    <section className="rounded-xl bg-white p-4 shadow dark:bg-slate-800">
      <h2 className="mb-3 font-semibold">Daftar Transaksi</h2>

      <div className="mb-3 flex gap-2">
        <input
          type="search"
          name="cari"
          placeholder="Cari deskripsi..."
          className={kelasInput + " min-w-0 flex-1"}
          value={cari}
          onChange={(e) => setCari(e.target.value)}
        />
        <select
          name="filter-kategori"
          className={kelasInput}
          value={kategori}
          onChange={(e) => setKategori(e.target.value)}
        >
          <option value="">Semua kategori</option>
          {SEMUA_KATEGORI.map((nama) => (
            <option key={nama} value={nama}>
              {nama}
            </option>
          ))}
        </select>
      </div>

      {aktif && (
        <p className="mb-2 text-xs text-slate-500">
          Menampilkan {hasil.length} dari {transaksi.length} transaksi
        </p>
      )}

      {hasil.length === 0 ? (
        <p className="py-3 text-sm text-slate-500">
          {transaksi.length === 0
            ? "Belum ada transaksi."
            : "Tidak ada transaksi yang cocok."}
        </p>
      ) : (
        <ul className="divide-y divide-slate-200 dark:divide-slate-700">
          {hasil.map((t) => {
            const masuk = t.tipe === "pemasukan";
            const transfer = t.tipe === "transfer";

            let warna = "text-rose-600 dark:text-rose-400";
            let tanda = "-";
            if (masuk) {
              warna = "text-emerald-600 dark:text-emerald-400";
              tanda = "+";
            }
            if (transfer) {
              warna = "text-indigo-600 dark:text-indigo-400";
              tanda = "";
            }

            const dompetAsal = namaDompet(idDompetTransaksi(t));
            const infoDompet = transfer
              ? dompetAsal + " → " + namaDompet(t.dompetTujuan)
              : dompetAsal;
            const jenisLabel = transfer ? "Transfer" : t.kategori || "Lainnya";

            return (
              <li key={t.id} className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium">{t.deskripsi}</p>
                  <p className="text-xs text-slate-500">
                    {t.tanggal} • {jenisLabel} • {infoDompet}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <p className={"font-semibold " + warna}>
                    {tanda}
                    {formatRupiah(t.jumlah)}
                  </p>
                  <button
                    onClick={() => onEdit(t.id)}
                    aria-label="Edit transaksi"
                    className="cursor-pointer text-slate-400 hover:text-indigo-600"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => onHapus(t.id)}
                    aria-label="Hapus transaksi"
                    className="cursor-pointer text-slate-400 hover:text-rose-600"
                  >
                    🗑️
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

export default DaftarTransaksi;
