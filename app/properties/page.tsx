import type { Metadata } from "next";
import { Suspense } from "react";
import { PropertyCard } from "@/components/properties/PropertyCard";
import { PropertyFilters } from "@/components/properties/PropertyFilters";
import { Container } from "@/components/ui/Container";
import { getProperties } from "@/data/lib/properties";
import {
  filterProperties,
  parseListing,
  parseSort,
  parseType,
  sortProperties,
} from "@/data/lib/properties";

export const metadata: Metadata = {
  title: "Properties for Sale & Lease in Lagos",
  description:
    "Browse warehouses, commercial offices, residential homes and land for sale or lease across Lagos. Filter by type, listing and price.",
  alternates: { canonical: "/properties" },
};

type SearchParams = Promise<{
  q?: string | string[];
  type?: string | string[];
  listing?: string | string[];
  sort?: string | string[];
}>;

export default function PropertiesPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <>
      <section className="border-b border-line bg-soft py-12 sm:py-14">
        <Container>
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-green">Properties</p>
          <h1 className="mt-3 text-[32px] font-extrabold leading-tight tracking-tight text-ink sm:text-[40px]">
            Find your next property
          </h1>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-body">
            Warehouses, offices, homes and land, each independently surveyed and valued by our team.
          </p>
        </Container>
      </section>

      <section aria-label="Property listings" className="py-10 sm:py-14">
        <Suspense
          fallback={
            <Container className="flex min-h-72 items-center justify-center">
              <p className="text-[14px] text-body" aria-busy="true">
                Loading property listings…
              </p>
            </Container>
          }
        >
          <PropertyResults searchParams={searchParams} />
        </Suspense>
      </section>
    </>
  );
}

function firstParam(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

async function PropertyResults({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;

  const filters = {
    query: firstParam(params.q)?.trim() ?? "",
    type: parseType(firstParam(params.type)),
    listing: parseListing(firstParam(params.listing)),
  };
  const sort = parseSort(firstParam(params.sort));

  const all = await getProperties();
  const results = sortProperties(filterProperties(all, filters), sort);

  return (
    <Container className="flex flex-col gap-8">
      <PropertyFilters initial={{ ...filters, sort }} resultCount={results.length} />

      {results.length > 0 ? (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((property) => (
            <li key={property.slug}>
              <PropertyCard property={property} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-2xl border border-dashed border-line bg-soft p-10 text-center">
          <h2 className="text-[18px] font-bold text-ink">No properties match your search</h2>
          <p className="mt-2 text-[14px] text-body">
            Try removing a filter, or{" "}
            <a href="/contact" className="font-bold text-navy hover:underline">
              tell us what you are looking for
            </a>
            .
          </p>
        </div>
      )}
    </Container>
  );
}
