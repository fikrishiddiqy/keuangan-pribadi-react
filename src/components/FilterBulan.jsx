import { ikonDompet } from "../utils";

const kelasInput =
  "min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-700";

function FilterBulan({ bulan, onUbah, dompet, dompetFilter, onUbahDompet }) {
  return (
    <section className="space-y-3 rounded-xl bg-white p-4 shadow dark:bg-slate-800">
      <div className="flex items-center gap-3">
        <label htmlFor="filter-bulan" className="w-16 text-sm text-slate-500">
          Bulan
        </label>
        <input
          id="filter-bulan"
          name="filter-bulan"
          type="month"
          value={bulan}
          onChange={(e) => onUbah(e.target.value)}
          className={kelasInput}
        />
        <button
          onClick={() => onUbah("")}
          className="cursor-pointer text-sm text-indigo-600 hover:underline dark:text-indigo-400"
        >
          Semua
        </button>
      </div>

      <div className="flex items-center gap-3">
        <label htmlFor="filter-dompet" className="w-16 text-sm text-slate-500">
          Dompet
        </label>
        <select
          id="filter-dompet"
          name="filter-dompet"
          value={dompetFilter}
          onChange={(e) => onUbahDompet(e.target.value)}
          className={kelasInput}
        >
          <option value="">Semua dompet</option>
          {dompet.map((d) => (
            <option key={d.id} value={d.id}>
              {ikonDompet(d.jenis)} {d.nama}
            </option>
          ))}
        </select>
      </div>
    </section>
  );
}

export default FilterBulan;
