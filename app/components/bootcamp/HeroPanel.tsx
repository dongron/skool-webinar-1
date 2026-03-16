export function HeroPanel() {
  return (
    <section className="group relative flex flex-col justify-center overflow-hidden border-b border-white/10 bg-surface-dark p-8 lg:sticky lg:top-0 lg:h-screen lg:w-[45%] lg:border-r lg:border-b-0 lg:p-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_#0b50da_0%,_transparent_50%)] opacity-20 blur-[100px]" />

      <div className="relative z-10 flex flex-col gap-8">
        <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-primary/80 uppercase">
          <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
          Live Signal
        </div>

        <h1
          className="glitch-text text-5xl leading-[0.9] font-black tracking-tighter uppercase lg:text-7xl"
          data-text="TO NIE JEST KURS MONTAZU."
        >
          TO NIE JEST <br />
          <span className="bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent">
            KURS MONTAZU.
          </span>
        </h1>

        <h2 className="text-3xl leading-[0.9] font-black tracking-tighter text-primary lg:text-5xl">
          TO KURS MYSLENIA.
        </h2>

        <p className="max-w-md text-lg leading-relaxed font-light text-gray-400">
          A 7-day intense creative reset for filmmakers who want to break the
          rules. Rewrite your neural pathways. Stop editing pixels, start
          editing emotions.
        </p>

        <div className="pt-8">
          <a
            className="inline-flex items-center gap-3 border-b border-primary pb-1 text-sm font-bold tracking-widest transition-colors hover:text-primary"
            href="#challenge-start"
          >
            SCROLL TO BEGIN
            <span className="material-symbols-outlined text-base">arrow_downward</span>
          </a>
        </div>
      </div>

      <div className="absolute right-16 bottom-8 left-16 flex justify-between font-mono text-[10px] tracking-widest text-gray-600 uppercase">
        <span>Coordinates: 52.2297 N</span>
        <span>Seq: 001-007</span>
      </div>
    </section>
  );
}
