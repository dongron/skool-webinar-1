export type DayCardVariant =
  | "default"
  | "storyboard"
  | "audio"
  | "glitch"
  | "scan"
  | "wave"
  | "progress"
  | "reverse";

export interface DayItem {
  day: string;
  label: string;
  title: string;
  description: string;
  icon: string;
  mediaLabel: string;
  imageSrc?: string;
  imageAlt?: string;
  variant: DayCardVariant;
  active?: boolean;
}

export interface BenefitItem {
  number: string;
  title: string;
  icon: string;
}
