import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PropertyImage } from "@/components/ui/PropertyImage";
import { cn } from "@/data/lib/utils";
import type { Service } from "@/types/site";

const accentClass: Record<Service["accent"], string> = {
  yellow: "bg-yellow",
  navy: "bg-navy",
  green: "bg-green",
};

interface ServiceDetailProps {
  service: Service;
  reverse?: boolean;
  /** Soft background for alternating sections. */
  tone?: "white" | "soft";
}

export function ServiceDetail({ service, reverse = false, tone = "white" }: ServiceDetailProps) {
  return (
    <section
      id={service.id}
      aria-labelledby={`${service.id}-heading`}
      className={cn("scroll-mt-20 py-16 sm:py-20 lg:py-24", tone === "soft" ? "bg-soft" : "bg-white")}
    >
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className={cn("relative h-[300px] overflow-hidden rounded-3xl sm:h-[380px]", reverse && "lg:order-2")}>
          <PropertyImage source={service.image} alt={`${service.title} illustration`} />
          <span
            aria-hidden="true"
            className={cn("absolute bottom-5 left-5 h-9 w-9 rounded-lg border-2 border-white", accentClass[service.accent])}
          />
        </div>

        <div className={cn("flex flex-col gap-5", reverse && "lg:order-1")}>
          <h2
            id={`${service.id}-heading`}
            className="text-[28px] font-extrabold leading-tight tracking-tight text-ink sm:text-[32px]"
          >
            {service.title}
          </h2>
          <p className="text-[15px] leading-relaxed text-body">{service.longDescription}</p>

          <ul className="flex flex-col gap-2.5">
            {service.items.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-[14px] text-ink">
                <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-green" />
                {item}
              </li>
            ))}
          </ul>

          <div className="pt-2">
            <Button href={`/contact?interest=${encodeURIComponent(service.title)}`} size="lg">
              Enquire about {service.title.toLowerCase()}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
