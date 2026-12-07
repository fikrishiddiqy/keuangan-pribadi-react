function FilterBulan({ bulan, onUbah }) {
  return (
    <section className="flex items-center gap-3 rounded-xl bg-white p-4 shadow dark:bg-slate-800">
      <label htmlFor="filter-bulan" className="text-sm text-slate-500">
        Bulan
      </label>
      <input
        id="filter-bulan"
        type="month"
        value={bulan}
        onChange={(e) => onUbah(e.target.value)}
        className="flex-1 rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-700"
      />
      <button
        onClick={() => onUbah("")}
        className="cursor-pointer text-sm text-indigo-600 hover:underline dark:text-indigo-400"
      >
        Semua
      </button>
    </section>
  );
}

export default FilterBulan;
