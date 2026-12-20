import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PropertyImage } from "@/components/ui/PropertyImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "../../data/site";
import type { Service } from "../../types/site";
import { cn } from "@/data/lib/utils";

const accentClass: Record<Service["accent"], string> = {
  yellow: "bg-yellow",
  navy: "bg-navy",
  green: "bg-green",
};

export function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Our services"
          title={
            <span id="services-heading">
              Everything you need to lease, value <br className="hidden sm:block" />
              and sell property
            </span>
          }
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow hover:shadow-lg"
            >
              <div className="relative h-44 shrink-0">
                <PropertyImage source={service.image} alt={`${service.title} illustration`} />
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -bottom-3.5 left-6 h-7 w-7 rounded-md border-2 border-white",
                    accentClass[service.accent],
                  )}
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-[16px] font-bold text-ink">{service.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-body">{service.description}</p>

                <ul className="mt-4 flex flex-col gap-2">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[13px] text-ink">
                      <Check aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-green" />
                      {item}
                    </li>
                  ))}
                </ul>

                <Link
                  href={service.href}
                  className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[13px] font-bold text-navy hover:underline"
                >
                  Enquire
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                  <span className="sr-only"> about {service.title}</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
