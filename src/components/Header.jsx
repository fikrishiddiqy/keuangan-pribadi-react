function Header({ gelap, onGanti }) {
  return (
    <header className="flex items-center justify-between">
      <h1 className="text-2xl font-bold">💰 Keuangan Pribadi</h1>
      <button
        onClick={onGanti}
        aria-label="Ganti tema"
        className="cursor-pointer rounded-lg bg-white px-3 py-2 shadow dark:bg-slate-800"
      >
        {gelap ? "☀️" : "🌙"}
      </button>
    </header>
  );
}

export default Header;
