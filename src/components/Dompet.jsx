import { useState } from "react";
import FormDompet from "./FormDompet";
import { formatRupiah, hitungSaldoDompet, ikonDompet } from "../utils";

function Dompet({ dompet, transaksi, onSimpan, onHapus }) {
  const [formTerbuka, setFormTerbuka] = useState(false);
  const [idEdit, setIdEdit] = useState(null); // null = mode tambah

  const dompetDiedit = dompet.find((d) => d.id === idEdit) ?? null;

  // data turunan: saldo tiap dompet dihitung dari SEMUA transaksi
  const daftar = dompet.map((d) => ({
    ...d,
    saldo: hitungSaldoDompet(d, transaksi),
  }));
  const total = daftar.reduce((jumlah, d) => jumlah + d.saldo, 0);

  function bukaTambah() {
    setIdEdit(null);
    setFormTerbuka(true);
  }

  function bukaEdit(id) {
    setIdEdit(id);
    setFormTerbuka(true);
  }

  function tutupForm() {
    setFormTerbuka(false);
    setIdEdit(null);
  }

  function simpan(data) {
    onSimpan(data, idEdit);
    tutupForm();
  }

  return (
    <section className="space-y-3 rounded-xl bg-white p-4 shadow dark:bg-slate-800">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="font-semibold">Dompet</h2>
          <p className="text-xs text-slate-500">Total saldo</p>
        </div>
        <p
          className={
            "text-lg font-semibold " +
            (total < 0 ? "text-rose-600 dark:text-rose-400" : "")
          }
        >
          {formatRupiah(total)}
        </p>
      </div>

      <ul className="divide-y divide-slate-200 dark:divide-slate-700">
        {daftar.map((d) => (
          <li key={d.id} className="flex items-center justify-between py-2">
            <div>
              <p className="font-medium">
                {ikonDompet(d.jenis)} {d.nama}
              </p>
              <p className="text-xs text-slate-500">{d.jenis}</p>
            </div>

            <div className="flex items-center gap-3">
              <p
                className={
                  "font-semibold " +
                  (d.saldo < 0 ? "text-rose-600 dark:text-rose-400" : "")
                }
              >
                {formatRupiah(d.saldo)}
              </p>
              <button
                onClick={() => bukaEdit(d.id)}
                aria-label="Edit dompet"
                className="cursor-pointer text-slate-400 hover:text-indigo-600"
              >
                ✏️
              </button>
              <button
                onClick={() => onHapus(d.id)}
                aria-label="Hapus dompet"
                className="cursor-pointer text-slate-400 hover:text-rose-600"
              >
                🗑️
              </button>
            </div>
          </li>
        ))}
      </ul>

      {formTerbuka ? (
        <FormDompet
          key={idEdit ?? "baru"}
          awal={dompetDiedit}
          onSimpan={simpan}
          onBatal={tutupForm}
        />
      ) : (
        <button
          onClick={bukaTambah}
          className="w-full cursor-pointer rounded-lg border border-dashed border-slate-300 py-2 text-sm text-slate-500 hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-600"
        >
          + Tambah dompet
        </button>
      )}
    </section>
  );
}

export default Dompet;
