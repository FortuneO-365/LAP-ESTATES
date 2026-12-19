import Link from "next/link";
import { BedDouble, Bath, MapPin, Ruler } from "lucide-react";
import { PropertyImage } from "@/components/ui/PropertyImage";
import type { Property } from "../../types/property";
import { formatNaira, formatSize } from "@/data/lib/utils";

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow hover:shadow-lg">
      <Link
        href={`/properties/${property.slug}`}
        className="relative block h-52 overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-navy"
        aria-label={`View details: ${property.title}`}
      >
        <PropertyImage
          source={property.gallery[0]}
          alt={`${property.title}, ${property.location}`}
          className="transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4 flex gap-2">
          <span className="rounded-md bg-white px-2.5 py-1 text-[11px] font-bold text-ink">
            {property.listing}
          </span>
          {property.featured && (
            <span className="rounded-md bg-yellow px-2.5 py-1 text-[11px] font-bold text-ink">
              Featured
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-green">{property.type}</p>

        <h3 className="mt-2 text-[16px] font-bold leading-snug text-ink">
          <Link href={`/properties/${property.slug}`} className="hover:underline">
            {property.title}
          </Link>
        </h3>

        <p className="mt-2 flex items-center gap-1.5 text-[12px] text-body">
          <MapPin aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
          {property.location}
        </p>

        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[12px] text-body">
          {property.bedrooms !== undefined && (
            <li className="flex items-center gap-1.5">
              <BedDouble aria-hidden="true" className="h-3.5 w-3.5" />
              <span>{property.bedrooms} bed</span>
            </li>
          )}
          {property.bathrooms !== undefined && (
            <li className="flex items-center gap-1.5">
              <Bath aria-hidden="true" className="h-3.5 w-3.5" />
              <span>{property.bathrooms} bath</span>
            </li>
          )}
          <li className="flex items-center gap-1.5">
            <Ruler aria-hidden="true" className="h-3.5 w-3.5" />
            <span>{formatSize(property.sizeSqm)}</span>
          </li>
        </ul>

        <div className="mt-auto flex items-baseline justify-between gap-3 border-t border-line pt-4">
          <p className="text-[18px] font-extrabold text-ink">
            {formatNaira(property.price)}
            {property.priceSuffix && (
              <span className="ml-1 text-[12px] font-medium text-body">{property.priceSuffix}</span>
            )}
          </p>
          <Link href={`/properties/${property.slug}`} className="text-[13px] font-bold text-navy hover:underline">
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}
