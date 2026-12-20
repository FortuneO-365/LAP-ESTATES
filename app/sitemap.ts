import type { MetadataRoute } from "next";
import { getProperties } from "@/data/lib/properties";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const properties = await getProperties();

  const staticRoutes = ["", "/properties", "/about", "/services", "/contact"].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));

  const propertyRoutes = properties.map((property) => ({
    url: `${base}/properties/${property.slug}`,
    lastModified: new Date(property.postedAt),
  }));

  return [...staticRoutes, ...propertyRoutes];
}
