import { StaticImageData } from "next/image";

export interface NavItem {
  label: string;
  href: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  items: string[];
  href: string;
  /** Accent colour token used for the small badge on the card. */
  accent: "yellow" | "navy" | "green";
  /** CSS background-image value for the card's image area. */
  image: string;
}

export interface Value {
  title: string;
  description: string;
}

export interface Stat {
  value: string;
  label: string;
  tone: "navy" | "yellow" | "green" | "charcoal";
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  initials: string;
  image?: StaticImageData 
}

export interface ProcessStep {
  title: string;
  description: string;
}
