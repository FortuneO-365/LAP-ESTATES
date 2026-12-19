import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/CtaBand";
import { Team } from "@/components/sections/Team";
import { WhoWeAre } from "@/components/sections/WhoWeAre";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet LAP Estates, a firm of certified estate surveyors, valuers and real estate agents in Lagos, and the leadership team behind every engagement.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About LAP Estates",
    description: "Certified estate surveyors, valuers and real estate agents in Lagos.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About LAP Estates"
        title={
          <>
            Accurate advice, built on <span className="text-yellow">local knowledge.</span>
          </>
        }
        description="A firm of certified surveyors, valuers and agents helping owners, investors and businesses make confident property decisions."
      />

      <section aria-labelledby="story-heading" className="bg-white py-16 sm:py-20 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            eyebrow="Our story"
            title={<span id="story-heading">Built on evidence, not guesswork</span>}
          />
          <div className="flex flex-col gap-5 text-[15px] leading-relaxed text-body">
            <p>
              LAP Estates was founded to bring the rigour of professional surveying to everyday
              property decisions. Every valuation, lease recommendation and sale we handle is backed
              by the market evidence our team gathers on the ground.
            </p>
            <p>
              Our clients include banks, insurers, logistics operators, private owners and investors.
              What they share is a need for advice they can rely on, and that is the standard we hold
              ourselves to.
            </p>
          </div>
        </Container>
      </section>

      <WhoWeAre />
      <Team />

      <CtaBand
        title="Work with a team you can trust."
        description="Tell us about your property or project and a surveyor will respond within one business day."
        primaryHref="/enquiry"
        primaryLabel="Start an enquiry"
        secondaryHref="/services"
        secondaryLabel="View our services"
      />
    </>
  );
}
