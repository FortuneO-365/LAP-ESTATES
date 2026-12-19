import type { Metadata } from "next";
import { ContactCta } from "../components/sections/ContactCta";
import { Hero } from "../components/sections/Hero";
import { Services } from "../components/sections/Services";
import { WhoWeAre } from "../components/sections/WhoWeAre";
import { Team } from "../components/sections/Team";

export const metadata: Metadata = {
  title: "Surveyors, Valuers & Real Estate Agents in Lagos",
  description:
    "LAP Estates leases warehouses, provides independent property valuations and sells residential, commercial and land property across Lagos.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "LAP Estates | Property decisions built on trusted value",
    description:
      "Warehouse leasing, property valuation and sales from a team of certified estate surveyors and valuers.",
    url: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <WhoWeAre />
      <Team />
      <ContactCta />
    </>
  );
}
