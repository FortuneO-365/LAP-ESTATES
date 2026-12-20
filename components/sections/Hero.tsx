import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PropertyImage } from "@/components/ui/PropertyImage";
import { heroImage, heroStats } from "../../data/site";

const trustPoints = ["Certified professionals", "Bank-accepted reports", "Prime locations"];

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="bg-navy text-white">
      <Container className="grid items-center gap-12 py-14 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <div>
          <span className="inline-flex rounded-full bg-white/12 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-on-navy">
            Registered estate surveyors &amp; valuers
          </span>

          <h1
            id="hero-heading"
            className="mt-6 text-[40px] font-extrabold leading-[1.05] tracking-tight sm:text-[48px] lg:text-[56px]"
          >
            Property decisions built on{" "}
            <span className="text-yellow">trusted value.</span>
          </h1>

          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-on-navy">
            We lease warehouses, value properties and sell real estate with the accuracy of
            surveyors and the insight of local market experts.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/#services" size="lg" className="w-full sm:w-auto">
              Explore Services
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Button>
            <Button href="/contact?interest=Property+Valuation" variant="outline-light" size="lg" className="w-full sm:w-auto">
              Book a Valuation
            </Button>
          </div>

          <ul className="mt-8 flex flex-col lg:flex-row flex-wrap gap-x-6 gap-y-2 text-[12px] text-on-navy">
            {trustPoints.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-yellow" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-115 lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-3 -translate-y-2.5 sm:translate-x-7 rounded-[28px] bg-yellow"
          />
          <div className="relative h-85 overflow-hidden rounded-[28px] sm:h-95">
            <PropertyImage source={heroImage} alt="Warehouse and skyline at dusk" />
          </div>

          <div className="absolute -bottom-5 -left-4 flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-ink shadow-xl sm:-left-8">
            <span aria-hidden="true" className="h-9 w-9 rounded-lg bg-green" />
            <div>
              <p className="text-[20px] font-extrabold leading-none">{heroStats.value}</p>
              <p className="mt-1 text-[11px] text-body">{heroStats.label}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

