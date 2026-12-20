"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { listingTypes, propertyTypes, sortOptions } from "@/data/lib/properties";
import type { ListingType, PropertyType, SortKey } from "../../types/property";

interface PropertyFiltersProps {
  initial: {
    query: string;
    type: PropertyType | "All";
    listing: ListingType | "All";
    sort: SortKey;
  };
  resultCount: number;
}

const selectClass =
  "h-11 w-full cursor-pointer rounded-lg border border-line bg-white px-3 text-[13px] text-ink focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/20";

/**
 * Filters push their state to the URL, so results are shareable and the
 * server component re-renders the filtered list.
 */
export function PropertyFilters({ initial, resultCount }: PropertyFiltersProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initial.query);
  const [type, setType] = useState(initial.type);
  const [listing, setListing] = useState(initial.listing);
  const [sort, setSort] = useState(initial.sort);

  function applyFilters(next: {
    query: string;
    type: string;
    listing: string;
    sort: string;
  }) {
    const params = new URLSearchParams();
    if (next.query.trim()) params.set("q", next.query.trim());
    if (next.type !== "All") params.set("type", next.type);
    if (next.listing !== "All") params.set("listing", next.listing);
    if (next.sort !== "featured") params.set("sort", next.sort);

    const qs = params.toString();
    router.push(qs ? `/properties?${qs}` : "/properties", { scroll: false });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    applyFilters({ query, type, listing, sort });
  }

  function handleReset() {
    setQuery("");
    setType("All");
    setListing("All");
    setSort("featured");
    router.push("/properties", { scroll: false });
  }

  return (
    <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
      <form onSubmit={handleSubmit} role="search" aria-label="Search properties">
        <div className="grid gap-3 md:grid-cols-[1.4fr_1fr_1fr] lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto]">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="filter-query" className="text-[12px] font-bold text-ink">
              Search
            </label>
            <input
              id="filter-query"
              type="search"
              placeholder="Location, title or type"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-11 rounded-lg border border-line bg-white px-3 text-[13px] text-ink placeholder:text-muted focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/20"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="filter-type" className="text-[12px] font-bold text-ink">
              Property type
            </label>
            <select
              id="filter-type"
              className={selectClass}
              value={type}
              onChange={(e) => setType(e.target.value as PropertyType | "All")}
            >
              <option value="All">All types</option>
              {propertyTypes.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="filter-listing" className="text-[12px] font-bold text-ink">
              Listing
            </label>
            <select
              id="filter-listing"
              className={selectClass}
              value={listing}
              onChange={(e) => setListing(e.target.value as ListingType | "All")}
            >
              <option value="All">Sale or lease</option>
              {listingTypes.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="filter-sort" className="text-[12px] font-bold text-ink">
              Sort by
            </label>
            <select
              id="filter-sort"
              className={selectClass}
              value={sort}
              onChange={(e) => {
                const nextSort = e.target.value as SortKey;
                setSort(nextSort);
                applyFilters({ query, type, listing, sort: nextSort });
              }}
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end gap-2">
            <Button type="submit" className="h-11 flex-1 lg:flex-none">
              Apply
            </Button>
            <Button variant="outline" className="h-11" onClick={handleReset}>
              Reset
            </Button>
          </div>
        </div>
      </form>

      <p className="mt-4 text-[12px] text-body" aria-live="polite">
        Showing <span className="font-bold text-ink">{resultCount}</span>{" "}
        {resultCount === 1 ? "property" : "properties"}
      </p>
    </div>
  );
}
