export function CtaPanel() {
  return (
    <section className="group relative mt-24 overflow-hidden rounded-lg border border-white/10 bg-surface-dark p-10 text-center md:p-16">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-noise.png')] opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

      <div className="relative z-10 flex flex-col items-center gap-6">
        <p className="text-sm font-mono tracking-widest text-primary uppercase">
          Next Intake: October 2023
        </p>

        <h2 className="mb-4 text-5xl leading-none font-black tracking-tighter uppercase md:text-7xl">
          Zacznij <br /> Wyzwanie
        </h2>

        <button className="group/btn relative overflow-hidden rounded-md bg-primary px-10 py-4 text-lg font-bold tracking-widest text-white uppercase transition-all duration-300 hover:bg-accent-blue">
          <span className="relative z-10 group-hover/btn:animate-pulse">
            Join The Bootcamp
          </span>
          <div className="absolute inset-0 translate-y-full bg-white/20 transition-transform duration-300 group-hover/btn:translate-y-0" />
        </button>

        <p className="mt-4 text-sm text-gray-500">
          Price: 499 PLN // Limited spots available.
        </p>
      </div>
    </section>
  );
}
