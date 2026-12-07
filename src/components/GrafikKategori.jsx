import { formatRupiah } from "../utils";

function GrafikKategori({ transaksi }) {
  // 1) jumlahkan pengeluaran per kategori
  const perKategori = {};
  transaksi
    .filter((t) => t.tipe === "pengeluaran")
    .forEach((t) => {
      const nama = t.kategori || "Lainnya";
      perKategori[nama] = (perKategori[nama] || 0) + t.jumlah;
    });

  // 2) ubah jadi array [nama, nilai], urutkan dari yang terbesar
  const baris = Object.entries(perKategori).sort((a, b) => b[1] - a[1]);
  const total = baris.reduce((jumlah, item) => jumlah + item[1], 0);

  return (
    <section className="rounded-xl bg-white p-4 shadow dark:bg-slate-800">
      <h2 className="mb-3 font-semibold">Pengeluaran per Kategori</h2>

      {baris.length === 0 ? (
        <p className="text-sm text-slate-500">Belum ada pengeluaran.</p>
      ) : (
        <div className="space-y-3">
          {baris.map(([nama, nilai]) => {
            const persen = Math.round((nilai / total) * 100);

            return (
              <div key={nama}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{nama}</span>
                  <span className="text-slate-500">
                    {formatRupiah(nilai)} ({persen}%)
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-700">
                  <div
                    className="h-2 rounded-full bg-rose-500"
                    style={{ width: persen + "%" }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default GrafikKategori;
