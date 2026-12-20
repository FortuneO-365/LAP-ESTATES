import type { NavItem, Service, Stat, TeamMember, Value, ProcessStep } from "../types/site";
import LuckyAigbe from "@/assets/images/Mr Lucky Aigbe.jpg";

export const siteConfig = {
  name: "LAP Estates",
  tagline: "Surveyors & Valuers",
  description:
    "LAP Estates is a firm of estate surveyors, valuers and real estate agents. We combine technical rigour with market knowledge so owners, investors and businesses can lease, value and trade property with confidence.",
  phone: "+234 800 000 0000",
  email: "info@lapestates.com",
  address: "12 Marina Road, Lagos",
} as const;

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Management", href: "/about#management" },
  { label: "Contact", href: "/contact" },
];

export const serviceNavItems: NavItem[] = [
  { label: "Warehouse Leasing", href: "/properties?type=Warehouse" },
  { label: "Property Valuation", href: "/contact?interest=Property+Valuation" },
  { label: "Sales of Properties", href: "/properties?listing=For+sale" },
];

// /* Gradient stand-ins for photography. Replace with real images when supplied. */
const gradients = {
  warehouse: "linear-gradient(135deg, #8B6A44 0%, #D6CBB8 50%, #4D5A7A 100%)",
  valuation: "linear-gradient(135deg, #B8A88C 0%, #E8DCC4 50%, #2B3490 100%)",
  sales: "linear-gradient(180deg, #8EC1EE 0%, #EEF2F7 45%, #6FAE5A 75%, #5E9B4B 100%)",
  hero: "linear-gradient(180deg, #5AA0E0 0%, #F0B070 50%, #9AA3B8 100%)",
};

export const heroImage = gradients.hero;

export const services: Service[] = [
  {
    id: "warehouse-leasing",
    title: "Warehouse Leasing",
    description:
      "Secure, well-located storage and logistics spaces with flexible terms, from small bays to large distribution facilities.",
    longDescription:
      "We find and negotiate warehouse and logistics space that fits how you operate. Our surveyors check access, loading capacity and power before we recommend a site, and we handle lease terms so the agreement protects your business.",
    items: ["Site inspection & matching", "Lease negotiation", "Tenant management"],
    href: "/properties?type=Warehouse",
    accent: "yellow",
    image: gradients.warehouse,
  },
  {
    id: "property-valuation",
    title: "Property Valuation",
    description:
      "Independent, defensible valuations for mortgage, taxation, probate and investment purposes.",
    longDescription:
      "Our valuations are prepared by certified surveyors and written to stand up to scrutiny from banks, tax authorities, courts and investors. Every report is grounded in local comparable evidence and clearly explains the assumptions behind the figure.",
    items: ["Market & rental valuation", "Insurance & mortgage reports", "Land & building surveys"],
    href: "/contact?interest=Property+Valuation",
    accent: "navy",
    image: gradients.valuation,
  },
  {
    id: "sales-of-properties",
    title: "Sales of Properties",
    description:
      "Residential, commercial and land listings, marketed professionally and closed with full legal and survey support.",
    longDescription:
      "Whether you are buying, selling or listing a property, we price it realistically, market it to qualified buyers and manage the process through to completion, with surveys and documentation handled alongside the sale.",
    items: ["Verified listings", "Buyer & seller advisory", "Transaction support"],
    href: "/properties?listing=For+sale",
    accent: "green",
    image: gradients.sales,
  },
];

export const processSteps: ProcessStep[] = [
  {
    title: "Brief",
    description: "We learn your objectives, timelines and the property or market involved.",
  },
  {
    title: "Inspect",
    description: "Our surveyors visit the site and gather local market evidence.",
  },
  {
    title: "Report",
    description: "You receive a clear, defensible report or recommendation you can act on.",
  },
  {
    title: "Support",
    description: "We stay with you through negotiation, completion and handover.",
  },
];

export const values: Value[] = [
  { title: "Integrity", description: "Independent, transparent advice" },
  { title: "Accuracy", description: "Evidence-based valuations" },
  { title: "Partnership", description: "Long-term client relationships" },
  { title: "Local Insight", description: "Deep knowledge of our markets" },
];

export const heroStats: { value: string; label: string } = {
  value: "1,200+",
  label: "Properties valued",
};

export const stats: Stat[] = [
  { value: "15+", label: "Years of experience", tone: "navy" },
  { value: "1,200+", label: "Valuations completed", tone: "yellow" },
  { value: "300+", label: "Warehouses leased", tone: "green" },
  { value: "98%", label: "Client satisfaction", tone: "charcoal" },
];

export const team: TeamMember[] = [
  {
    name: "Lucky Aigbe",
    role: "Managing Partner, FNIVS",
    bio: "Leads strategy and valuation practice",
    initials: "LA",
    image: LuckyAigbe,
  },
  {
    name: "Ngozi Bello",
    role: "Head of Valuation",
    bio: "Oversees reports for banks and insurers",
    initials: "NB",
  },
  {
    name: "Tunde Adeyemi",
    role: "Director, Leasing",
    bio: "Manages warehouse and commercial portfolio",
    initials: "TA",
  },
  {
    name: "Amaka Eze",
    role: "Head of Sales",
    bio: "Guides buyers and sellers to closing",
    initials: "AE",
  },
];
