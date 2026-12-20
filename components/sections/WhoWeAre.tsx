import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig, stats, values } from "../../data/site";
import type { Stat } from "../../types/site";
import { cn } from "@/data/lib/utils";

const toneClass: Record<Stat["tone"], string> = {
  navy: "bg-navy text-white",
  yellow: "bg-yellow text-ink",
  green: "bg-green text-white",
  charcoal: "bg-charcoal text-white",
};

export function WhoWeAre() {
  return (
    <section aria-labelledby="who-we-are-heading" className="bg-soft py-16 sm:py-20 lg:py-24">
      <Container className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Who we are"
            title={<span id="who-we-are-heading">Surveyors first. Partners always.</span>}
            description={siteConfig.description}
          />

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {values.map((value) => (
              <li key={value.title} className="rounded-xl border border-line bg-white p-4">
                <h3 className="text-[14px] font-bold text-ink">{value.title}</h3>
                <p className="mt-1 text-[12px] text-body">{value.description}</p>
              </li>
            ))}
          </ul>
        </div>

        <dl className="grid gap-4 grid-cols-2">
          {stats.map((stat) => (
            <div key={stat.label} className={cn("flex flex-col-reverse rounded-2xl p-6 sm:p-7", toneClass[stat.tone])}>
              <dt className="mt-2 text-[13px] font-medium opacity-90">{stat.label}</dt>
              <dd className="text-[30px] font-extrabold leading-none tracking-tight">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
