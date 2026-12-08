import { formatRupiah, KATEGORI } from "../utils";

function warnaBar(persen) {
  if (persen > 100) return "bg-rose-500";
  if (persen >= 80) return "bg-amber-500";
  return "bg-emerald-500";
}

function Anggaran({ transaksi, bulan, anggaran, onUbah }) {
  // total pengeluaran per kategori (transaksi sudah difilter per bulan oleh induk)
  const terpakai = {};
  transaksi
    .filter((t) => t.tipe === "pengeluaran")
    .forEach((t) => {
      const nama = t.kategori || "Lainnya";
      terpakai[nama] = (terpakai[nama] || 0) + t.jumlah;
    });

  // kategori yang sudah punya anggaran
  const berAnggaran = KATEGORI.pengeluaran.filter((nama) => anggaran[nama] > 0);

  return (
    <section className="rounded-xl bg-white p-4 shadow dark:bg-slate-800">
      <h2 className="mb-3 font-semibold">Anggaran Bulanan</h2>

      {!bulan ? (
        <p className="text-sm text-slate-500">
          Pilih satu bulan di atas untuk melihat anggaran.
        </p>
      ) : berAnggaran.length === 0 ? (
        <p className="text-sm text-slate-500">
          Belum ada anggaran. Atur di bagian bawah.
        </p>
      ) : (
        <div className="space-y-3">
          {berAnggaran.map((nama) => {
            const batas = anggaran[nama];
            const pakai = terpakai[nama] || 0;
            const persen = Math.round((pakai / batas) * 100);
            const selisih = batas - pakai;

            return (
              <div key={nama}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{nama}</span>
                  <span className="text-slate-500">
                    {formatRupiah(pakai)} / {formatRupiah(batas)}
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-700">
                  <div
                    className={"h-2 rounded-full " + warnaBar(persen)}
                    style={{ width: Math.min(persen, 100) + "%" }}
                  />
                </div>
                <p
                  className={
                    "mt-1 text-xs " +
                    (selisih < 0
                      ? "text-rose-600 dark:text-rose-400"
                      : "text-slate-500")
                  }
                >
                  {selisih < 0
                    ? "Melebihi " + formatRupiah(-selisih)
                    : "Sisa " + formatRupiah(selisih)}{" "}
                  ({persen}%)
                </p>
              </div>
            );
          })}
        </div>
      )}

      <details className="mt-4">
        <summary className="cursor-pointer text-sm text-indigo-600 dark:text-indigo-400">
          Atur anggaran per kategori
        </summary>

        <div className="mt-3 space-y-2">
          {KATEGORI.pengeluaran.map((nama) => (
            <label
              key={nama}
              className="flex items-center justify-between gap-3 text-sm"
            >
              <span>{nama}</span>
              <input
                name={"anggaran-" + nama}
                type="number"
                min="0"
                placeholder="Tanpa batas"
                className="w-40 rounded-lg border border-slate-300 px-3 py-1 dark:border-slate-600 dark:bg-slate-700"
                value={anggaran[nama] ?? ""}
                onChange={(e) => onUbah(nama, e.target.value)}
              />
            </label>
          ))}
        </div>
      </details>
    </section>
  );
}

export default Anggaran;
