import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/CtaBand";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ServiceDetail } from "@/components/sections/ServiceDetail";
import { PageHero } from "@/components/ui/PageHero";
import { processSteps, services } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Warehouse leasing, independent property valuation and sales of residential, commercial and land property from LAP Estates in Lagos.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Our Services | LAP Estates",
    description:
      "Warehouse leasing, property valuation and sales from certified estate surveyors and valuers.",
    url: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title={
          <>
            Everything you need to lease, value and <span className="text-yellow">sell property.</span>
          </>
        }
        description="Three specialist services, delivered by surveyors and market experts who know Lagos property."
      >
        <a
          href="#warehouse-leasing"
          className="inline-flex h-12 items-center justify-center rounded-lg border border-white/40 px-6 text-[15px] font-bold text-white hover:bg-white/10"
        >
          Jump to services
        </a>
      </PageHero>

      {services.map((service, index) => (
        <ServiceDetail
          key={service.id}
          service={service}
          reverse={index % 2 === 1}
          tone={index % 2 === 1 ? "soft" : "white"}
        />
      ))}

      <ProcessSteps
        steps={processSteps}
        eyebrow="How we work"
        title="A clear process from first call to handover"
        description="The same disciplined approach applies to every engagement, whether it is a single valuation or a portfolio of warehouses."
      />

      <CtaBand
        title="Not sure which service you need?"
        description="Tell us what you are trying to achieve and we will point you to the right specialist."
        primaryHref="/contact"
        primaryLabel="Start an enquiry"
        secondaryHref="/about"
        secondaryLabel="About our team"
      />
    </>
  );
}
