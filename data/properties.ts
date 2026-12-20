import type { Property } from "../types/property";

/**
 * Mock listings. Replace the body of `getProperties` in `lib/properties.ts`
 * with a real API call; this file is only the local data source.
 */
export const properties: Property[] = [
  {
    slug: "modern-warehouse-apapa",
    title: "Modern Warehouse, Apapa Industrial",
    location: "Apapa, Lagos",
    type: "Warehouse",
    listing: "For lease",
    price: 45_000_000,
    priceSuffix: "/ year",
    sizeSqm: 4200,
    description:
      "A clear-span warehouse with heavy-duty flooring, dock-level loading bays and a fenced truck turning yard. Ideal for distribution, cold-chain staging or bonded storage close to the port.",
    features: ["Loading bays", "24-hour security", "Backup power", "Truck turning yard"],
    featured: true,
    postedAt: "2026-11-02",
    gallery: [
      "linear-gradient(135deg, #8B6A44 0%, #D6CBB8 50%, #4D5A7A 100%)",
      "linear-gradient(180deg, #D6CBB8 0%, #9AA0AE 100%)",
      "linear-gradient(90deg, #4D5A7A 0%, #8B6A44 100%)",
    ],
  },
  {
    slug: "logistics-hub-ikeja",
    title: "Logistics Hub, Ikeja Cargo Village",
    location: "Ikeja, Lagos",
    type: "Warehouse",
    listing: "For lease",
    price: 28_500_000,
    priceSuffix: "/ year",
    sizeSqm: 2600,
    description:
      "Compact logistics facility with office mezzanine and direct access to the main cargo route. Suited to e-commerce fulfilment and last-mile operators.",
    features: ["Office mezzanine", "Drive-in access", "Fibre-ready", "Generator house"],
    featured: false,
    postedAt: "2026-10-18",
    gallery: [
      "linear-gradient(135deg, #B8A88C 0%, #E8DCC4 60%, #6B7A99 100%)",
      "linear-gradient(180deg, #E8DCC4 0%, #7A8299 100%)",
    ],
  },
  {
    slug: "office-floor-victoria-island",
    title: "Office Floor, Victoria Island",
    location: "Victoria Island, Lagos",
    type: "Commercial",
    listing: "For sale",
    price: 185_000_000,
    sizeSqm: 320,
    description:
      "Open-plan office floor in a well-maintained block with lift access, reserved parking and strong corporate tenancy in the area.",
    features: ["Lift access", "Reserved parking", "Air conditioning", "Reception area"],
    featured: true,
    postedAt: "2026-11-20",
    gallery: [
      "linear-gradient(135deg, #2B3490 0%, #8EA0D6 100%)",
      "linear-gradient(180deg, #D8DCF5 0%, #2B3490 100%)",
    ],
  },
  {
    slug: "terrace-house-lekki",
    title: "Four-Bedroom Terrace, Lekki Phase 1",
    location: "Lekki Phase 1, Lagos",
    type: "Residential",
    listing: "For sale",
    price: 240_000_000,
    bedrooms: 4,
    bathrooms: 5,
    sizeSqm: 380,
    description:
      "Fully detached-feel terrace with a private courtyard, boys' quarters and generous living spaces. Walking distance to shops and schools.",
    features: ["Private courtyard", "Boys' quarters", "Fitted kitchen", "Gated estate"],
    featured: true,
    postedAt: "2026-11-27",
    gallery: [
      "linear-gradient(180deg, #8EC1EE 0%, #EEF2F7 50%, #5E9B4B 100%)",
      "linear-gradient(135deg, #D8DCF5 0%, #9AA0AE 100%)",
    ],
  },
  {
    slug: "apartment-ajah",
    title: "Three-Bedroom Apartment, Ajah",
    location: "Ajah, Lagos",
    type: "Residential",
    listing: "For lease",
    price: 6_500_000,
    priceSuffix: "/ year",
    bedrooms: 3,
    bathrooms: 3,
    sizeSqm: 180,
    description:
      "Bright apartment on a secure estate with ensuite bedrooms, a balcony and 24-hour power supply.",
    features: ["Ensuite bedrooms", "Balcony", "24-hour power", "Estate security"],
    featured: false,
    postedAt: "2026-09-30",
    gallery: [
      "linear-gradient(180deg, #F6F7FA 0%, #9AA0AE 100%)",
      "linear-gradient(135deg, #EEF0F4 0%, #5B6070 100%)",
    ],
  },
  {
    slug: "industrial-land-epe",
    title: "Industrial Land, Epe Free Zone Corridor",
    location: "Epe, Lagos",
    type: "Land",
    listing: "For sale",
    price: 95_000_000,
    sizeSqm: 10_000,
    description:
      "Level, titled plot in a planned industrial corridor with road frontage and utilities nearby. Suitable for warehousing or manufacturing.",
    features: ["Titled plot", "Road frontage", "Utilities nearby", "Survey plan available"],
    featured: false,
    postedAt: "2026-08-14",
    gallery: [
      "linear-gradient(180deg, #8EC1EE 0%, #6FAE5A 70%, #5E9B4B 100%)",
    ],
  },
];
