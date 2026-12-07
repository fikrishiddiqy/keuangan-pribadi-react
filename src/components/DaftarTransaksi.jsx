import { formatRupiah } from "../utils";

function DaftarTransaksi({ transaksi, onEdit, onHapus }) {
  // urutkan: tanggal terbaru di atas (salin dulu supaya data asli tidak berubah)
  const urut = [...transaksi].sort(
    (a, b) => b.tanggal.localeCompare(a.tanggal) || b.id - a.id,
  );

  return (
    <section className="rounded-xl bg-white p-4 shadow dark:bg-slate-800">
      <h2 className="mb-3 font-semibold">Daftar Transaksi</h2>

      {urut.length === 0 ? (
        <p className="py-3 text-sm text-slate-500">Belum ada transaksi.</p>
      ) : (
        <ul className="divide-y divide-slate-200 dark:divide-slate-700">
          {urut.map((t) => {
            const masuk = t.tipe === "pemasukan";
            const warna = masuk
              ? "text-emerald-600 dark:text-emerald-400"
              : "text-rose-600 dark:text-rose-400";

            return (
              <li key={t.id} className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium">{t.deskripsi}</p>
                  <p className="text-xs text-slate-500">
                    {t.tanggal} • {t.kategori || "Lainnya"}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <p className={"font-semibold " + warna}>
                    {masuk ? "+" : "-"}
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
