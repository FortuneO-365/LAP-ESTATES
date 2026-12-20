"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { PropertyImage } from "@/components/ui/PropertyImage";
import { cn } from "@/data/lib/utils";

interface PropertyGalleryProps {
  title: string;
  images: string[];
}

export function PropertyGallery({ title, images }: PropertyGalleryProps) {
  const [index, setIndex] = useState(0);
  const total = images.length;

  const go = (next: number) => setIndex((next + total) % total);

  return (
    <section aria-label="Property images" className="flex flex-col gap-3">
      <div
        className="relative h-[280px] overflow-hidden rounded-2xl sm:h-[380px] lg:h-[440px]"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") go(index - 1);
          if (e.key === "ArrowRight") go(index + 1);
        }}
        aria-roledescription="carousel"
      >
        <PropertyImage source={images[index]} alt={`${title}, image ${index + 1} of ${total}`} />

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow hover:bg-white"
            >
              <ChevronLeft aria-hidden="true" className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow hover:bg-white"
            >
              <ChevronRight aria-hidden="true" className="h-5 w-5" />
            </button>
            <p className="absolute bottom-3 right-3 rounded-md bg-ink/80 px-2.5 py-1 text-[11px] font-bold text-white">
              {index + 1} / {total}
            </p>
          </>
        )}
      </div>

      {total > 1 && (
        <ul className="grid grid-cols-4 gap-2 sm:grid-cols-5">
          {images.map((image, i) => (
            <li key={i}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show image ${i + 1}`}
                aria-pressed={i === index}
                className={cn(
                  "relative block h-16 w-full overflow-hidden rounded-lg border-2 sm:h-20",
                  i === index ? "border-navy" : "border-transparent opacity-70 hover:opacity-100",
                )}
              >
                <PropertyImage source={image} alt="" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
