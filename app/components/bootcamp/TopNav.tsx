export function TopNav() {
  return (
    <nav className="fixed top-0 left-0 z-40 flex w-full items-center justify-between px-6 py-4 mix-blend-difference">
      <div className="flex items-center gap-2">
        <span className="material-symbols-outlined text-3xl text-white">movie_filter</span>
        <span className="text-xl font-bold tracking-tighter">BOOTCAMP_v2</span>
      </div>
      <button className="rounded-full border border-white/20 px-5 py-2 text-xs font-bold tracking-widest transition-colors duration-300 hover:bg-white hover:text-black">
        JOIN NOW
      </button>
    </nav>
  );
}
