import type { BenefitItem, DayItem } from "./types";

export const dayItems: DayItem[] = [
  {
    day: "DAY 01",
    label: "NARRATIVE TWIST",
    title: "Ogorki & Storyboard",
    description:
      "Previz 7 frames with a twist. Use random objects as actors (no AI). Goal: Structure & narrative twist construction.",
    icon: "movie_edit",
    mediaLabel: "OBJECT_NARRATIVE.MP4",
    imageSrc: "/bootcamp/day-01.png",
    imageAlt: "Close up of an eye looking intensely, black and white photography",
    variant: "storyboard",
    active: true,
  },
  {
    day: "DAY 02",
    label: "AUDIO IMPACT",
    title: "Drzewo & Emocja",
    description:
      "One tree, 3 moods: lonely, love-life, scary. Max 12s, phone only. Change the music only. Goal: Sound's impact on image.",
    icon: "graphic_eq",
    mediaLabel: "MOOD_SHIFT.MP4",
    imageSrc: "/bootcamp/day-02.png",
    imageAlt: "Brutalist architecture facade with perfect symmetry",
    variant: "audio",
  },
  {
    day: "DAY 03",
    label: "INTEGRATION",
    title: "10 Sekund Prowokacji",
    description:
      "Provocative ad with instant noodles, 10s max. Absurd or total native. Goal: Finding the key to integration.",
    icon: "bolt",
    mediaLabel: "PROVOCATION.MP4",
    imageSrc: "/bootcamp/day-03.png",
    imageAlt: "Abstract blurred neon lights representing speed and impact",
    variant: "glitch",
  },
  {
    day: "DAY 04",
    label: "SYMMETRY",
    title: "Wes Anderson w Bloku",
    description:
      "5 photos in Wes Anderson style, real places only, no AI. Goal: Symmetry, color, and frame control.",
    icon: "grid_view",
    mediaLabel: "FRAME_CONTROL.MP4",
    imageSrc: "/bootcamp/day-04.png",
    imageAlt: "Silhouette of a person standing in mist, moody atmosphere",
    variant: "scan",
  },
  {
    day: "DAY 05",
    label: "REDEFINITION",
    title: "Ten Sam Kadr, Inny Swiat",
    description:
      "10s shot with 3 audio versions (chill/danger/sad). Goal: Redefining meaning through audio contrast.",
    icon: "volume_up",
    mediaLabel: "AUDIO_CONTRAST.MP4",
    imageSrc: "/bootcamp/day-05.png",
    imageAlt: "Close up of a vinyl record playing, representing sound",
    variant: "wave",
  },
  {
    day: "DAY 06",
    label: "DRAMATURGY",
    title: "Storyboard Sceny Filmowej",
    description:
      "Max 12 frames, one scene. Focus on tension and rhythm over drawing skill. Goal: Dramaturgy construction.",
    icon: "draw",
    mediaLabel: "TENSION_BUILD.MP4",
    variant: "progress",
  },
  {
    day: "DAY 07",
    label: "WORLD BUILDING",
    title: "Plakat > Tytul > Historia",
    description:
      "Reverse creation: Photo (poster) first, then title, then story. Goal: Building worlds from images.",
    icon: "architecture",
    mediaLabel: "REVERSE_ENGINEER.MP4",
    variant: "reverse",
  },
];

export const benefitItems: BenefitItem[] = [
  {
    number: "01",
    title: "Szybsze Generowanie Pomyslow",
    icon: "psychology_alt",
  },
  {
    number: "02",
    title: "Umiejetnosc Lamania Schematow",
    icon: "do_not_disturb_on",
  },
  {
    number: "03",
    title: "Swiadome Uzycie Dzwieku",
    icon: "tune",
  },
  {
    number: "04",
    title: "Wieksza Odwaga Tworcza",
    icon: "north_east",
  },
  {
    number: "05",
    title: "Lepsze Pytania Zadawane Projektowi",
    icon: "quiz",
  },
];
