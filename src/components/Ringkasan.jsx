import { formatRupiah } from "../utils";

function Kartu({ label, nilai, warna }) {
  return (
    <div className="rounded-xl bg-white px-2 py-3 text-sm shadow dark:bg-slate-800 sm:p-4 sm:text-base">
      <p className="text-xs text-slate-500">{label}</p>
      <p className={"font-semibold " + warna}>{formatRupiah(nilai)}</p>
    </div>
  );
}

function Ringkasan({ pemasukan, pengeluaran }) {
  const saldo = pemasukan - pengeluaran;
  const warnaSaldo =
    saldo < 0
      ? "text-rose-600 dark:text-rose-400"
      : "text-slate-800 dark:text-slate-100";

  return (
    <section className="grid grid-cols-3 gap-2 text-center sm:gap-3">
      <Kartu
        label="Pemasukan"
        nilai={pemasukan}
        warna="text-emerald-600 dark:text-emerald-400"
      />
      <Kartu
        label="Pengeluaran"
        nilai={pengeluaran}
        warna="text-rose-600 dark:text-rose-400"
      />
      <Kartu label="Selisih" nilai={saldo} warna={warnaSaldo} />
    </section>
  );
}

export default Ringkasan;
