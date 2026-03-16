import Image from "next/image";

import { FilmStripRail } from "./FilmStripRail";
import type { DayItem } from "./types";

interface DayCardProps {
  item: DayItem;
  isLast?: boolean;
}

function CardEffect({ variant }: { variant: DayItem["variant"] }) {
  if (variant === "audio") {
    return (
      <>
        <div className="absolute -inset-2 rounded-full opacity-0 transition-opacity group-hover:opacity-100 animate-pulse-glow-red" />
        <div className="absolute -inset-2 rounded-full opacity-0 transition-opacity delay-100 group-hover:opacity-100 animate-pulse-glow-green" />
        <div className="absolute -inset-2 rounded-full opacity-0 transition-opacity delay-200 group-hover:opacity-100 animate-pulse-glow-blue" />
      </>
    );
  }

  if (variant === "glitch") {
    return (
      <div className="pointer-events-none absolute inset-0 bg-white opacity-0 mix-blend-overlay transition-opacity group-hover:opacity-10 animate-[pulse_0.1s_ease-in-out_infinite]" />
    );
  }

  if (variant === "scan") {
    return (
      <div className="pointer-events-none absolute top-0 left-0 z-20 h-[2px] w-full bg-primary/50 opacity-0 shadow-[0_0_15px_rgba(11,80,218,0.8)] group-hover:opacity-100 animate-scan-line" />
    );
  }

  if (variant === "progress") {
    return (
      <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/10">
        <div className="h-full w-0 rounded-full bg-primary group-hover:animate-beat-fill" />
      </div>
    );
  }

  if (variant === "wave") {
    return (
      <div className="flex items-end gap-[2px] opacity-50 transition-opacity group-hover/card:opacity-100">
        {["0.1s", "0.2s", "0.3s", "0.1s", "0.4s"].map((delay, index) => (
          <div
            key={`${index + 1}-wave`}
            className="h-8 w-1 rounded-full bg-primary animate-waveform"
            style={{ animationDelay: delay }}
          />
        ))}
      </div>
    );
  }

  return null;
}

function MediaPreview({ item }: { item: DayItem }) {
  if (item.imageSrc) {
    return (
      <Image
        alt={item.imageAlt ?? item.title}
        className="h-full w-full object-cover opacity-60"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        src={item.imageSrc}
      />
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center bg-neutral-800">
      <span className="material-symbols-outlined text-6xl text-white/20">
        {item.variant === "reverse" ? "image" : "movie_creation"}
      </span>
    </div>
  );
}

export function DayCard({ item, isLast = false }: DayCardProps) {
  const markerClasses = item.active ? "border-primary" : "border-white/20";
  const dayLabelColor = item.active ? "text-primary" : "text-gray-500";
  const cardVariant = item.variant === "glitch" ? "card-glitch" : "";

  return (
    <article
      className={`group relative border-l border-white/10 pl-8 transition-colors duration-500 hover:border-primary/50 lg:pl-12 ${
        isLast ? "pb-24" : ""
      }`}
    >
      <FilmStripRail holes={8} />
      <div
        className={`absolute -left-[9px] top-0 z-10 flex h-[19px] w-[19px] items-center justify-center rounded-full border bg-background-dark ${markerClasses}`}
      >
        {item.active && <div className="h-2 w-2 rounded-full bg-primary" />}
      </div>

      <span
        className={`mb-4 block font-mono text-sm tracking-widest ${dayLabelColor}`}
      >
        {`${item.day} // ${item.label}`}
      </span>

      <h3 className="mb-6 text-4xl font-black text-gray-300 uppercase transition-colors group-hover:text-white md:text-5xl">
        {item.title}
      </h3>

      <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2">
        <div
          className={`group/card relative overflow-hidden rounded-md border border-white/5 bg-surface-dark p-6 transition-all duration-500 group-hover:border-primary/20 ${cardVariant}`}
        >
          <div className="mb-4 flex items-start justify-between">
            <span className="material-symbols-outlined relative z-10 text-4xl text-primary">
              {item.icon}
            </span>
            {item.variant === "wave" && <CardEffect variant={item.variant} />}
          </div>

          {item.variant !== "wave" && <CardEffect variant={item.variant} />}

          <p className="relative z-10 text-sm leading-relaxed text-gray-400">
            {item.description}
          </p>
        </div>

        <div className="relative aspect-video overflow-hidden rounded-md bg-gray-900 grayscale transition-all duration-700 group-hover:grayscale-0">
          {item.variant === "storyboard" && (
            <div className="pointer-events-none absolute inset-0 z-20 flex gap-1 p-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <div className="h-20 w-1/3 translate-y-2 rotate-[-3deg] border border-white/20 bg-white/10 shadow-lg backdrop-blur-sm" />
              <div className="-translate-y-1 h-20 w-1/3 rotate-[2deg] border border-white/20 bg-white/10 shadow-lg backdrop-blur-sm" />
              <div className="h-20 w-1/3 translate-y-1 rotate-[-1deg] border border-white/20 bg-white/10 shadow-lg backdrop-blur-sm" />
            </div>
          )}

          <div className="absolute inset-0 z-10 flex items-end bg-gradient-to-t from-black/80 to-transparent p-4">
            <span className="font-mono text-xs">{item.mediaLabel}</span>
          </div>

          <MediaPreview item={item} />
        </div>
      </div>
    </article>
  );
}
