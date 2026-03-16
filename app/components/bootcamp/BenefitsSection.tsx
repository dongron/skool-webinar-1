import { benefitItems } from "./data";

export function BenefitsSection() {
  return (
    <section className="border-t border-white/10 pt-20">
      <div className="mb-20 flex flex-col justify-between md:flex-row md:items-end">
        <div>
          <h3 className="mb-4 text-sm font-mono tracking-[0.2em] text-primary uppercase">
            What You Gain
          </h3>
          <h2 className="text-4xl font-serif font-medium tracking-tight text-white md:text-6xl">
            THE <span className="text-gray-500 italic">CREATIVE</span>
            <br /> ADVANTAGE
          </h2>
        </div>
        <div className="mb-4 hidden h-px w-32 bg-white/20 md:block" />
      </div>

      <div className="grid grid-cols-1 gap-px border border-white/10 bg-white/10">
        {benefitItems.map((benefit) => (
          <div
            key={benefit.number}
            className="group relative bg-background-dark p-8 transition-all duration-500 hover:bg-surface-dark md:p-12"
          >
            <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center md:gap-12">
              <div className="flex items-center gap-6 md:gap-12">
                <span className="font-serif text-5xl text-white/20 transition-colors duration-500 group-hover:text-primary md:text-6xl">
                  {benefit.number}
                </span>
                <h4 className="text-xl font-bold tracking-tight text-white uppercase transition-colors duration-300 group-hover:text-primary md:text-3xl">
                  {benefit.title}
                </h4>
              </div>

              <div className="flex w-full items-center justify-between gap-8 md:w-auto">
                <span className="material-symbols-outlined text-4xl font-light text-gray-500 transition-colors duration-300 group-hover:text-white">
                  {benefit.icon}
                </span>
                <span className="material-symbols-outlined -translate-x-4 text-2xl text-primary opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">
                  arrow_forward
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
