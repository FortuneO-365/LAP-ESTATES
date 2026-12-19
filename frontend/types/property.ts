export type PropertyType = "Warehouse" | "Commercial" | "Residential" | "Land";

export type ListingType = "For sale" | "For lease";

export interface Property {
  slug: string;
  title: string;
  location: string;
  type: PropertyType;
  listing: ListingType;
  /** Price in NGN. */
  price: number;
  /** Shown after the price, e.g. "/ year" for leases. */
  priceSuffix?: string;
  bedrooms?: number;
  bathrooms?: number;
  sizeSqm: number;
  description: string;
  features: string[];
  featured: boolean;
  /** ISO date string the listing was posted. */
  postedAt: string;
  /**
   * CSS background-image values, one per gallery image. Replace with real
   * image URLs (served via next/image) once photography is available.
   */
  gallery: string[];
}

export type SortKey = "featured" | "newest" | "price-asc" | "price-desc" | "size-desc";

export interface PropertyFilters {
  query: string;
  type: PropertyType | "All";
  listing: ListingType | "All";
}
