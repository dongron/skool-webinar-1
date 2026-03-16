export function TimelineSidebar() {
  return (
    <aside className="fixed top-1/2 right-6 z-30 hidden -translate-y-1/2 flex-col items-center gap-4 xl:flex">
      <div className="h-20 w-px bg-gradient-to-b from-transparent to-white/20" />
      <div className="origin-center translate-y-2 rotate-90 font-mono text-[10px] text-white/40 whitespace-nowrap">
        TIMELINE
      </div>
      <div className="mt-4 flex flex-col gap-2">
        <div className="h-1.5 w-1.5 rounded-full bg-primary" />
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={`${index + 1}-dot`}
            className="h-1.5 w-1.5 rounded-full bg-white/20"
          />
        ))}
      </div>
      <div className="mt-4 h-20 w-px bg-gradient-to-t from-transparent to-white/20" />
    </aside>
  );
}
