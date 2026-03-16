interface FilmStripRailProps {
  holes?: number;
}

export function FilmStripRail({ holes = 7 }: FilmStripRailProps) {
  return (
    <div className="absolute top-0 bottom-0 left-[-7px] flex flex-col overflow-hidden py-2 opacity-30">
      {Array.from({ length: holes }).map((_, index) => (
        <div
          key={`${index + 1}-film-hole`}
          className="mb-4 h-[10px] w-[14px] border border-white/20 bg-black"
        />
      ))}
    </div>
  );
}
