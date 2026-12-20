import type { Metadata } from "next";
import { Suspense } from "react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { siteConfig } from "@/data/site";
import { Mail, MapPin, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Enquire",
  description:
    "Send an enquiry to LAP Estates about warehouse leasing, property valuation or sales. A surveyor will respond within one business day.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Enquire | LAP Estates",
    description: "Request a valuation, lease or property sale enquiry from LAP Estates.",
    url: "/contact",
  },
};

interface PageProps {
  searchParams: Promise<{
    interest?: string | string[];
    message?: string | string[];
  }>;
}

const nextSteps = [
  "We review your enquiry and confirm the service that fits best.",
  "A surveyor contacts you within one business day to discuss details.",
  "We agree scope and fees in writing before any work begins.",
];

export default function ContactPage({ searchParams }: PageProps) {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Tell us about your <span className="text-yellow">property.</span>
          </>
        }
        description="Share a few details and a surveyor will respond within one business day."
        tone="soft"
      />

      <section aria-labelledby="enquiry-form-heading" className="bg-white py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
          <aside aria-label="What happens next" className="flex flex-col gap-8">
            <div>
              <h2 id="enquiry-form-heading" className="text-[24px] font-extrabold leading-tight text-ink sm:text-[28px]">
                What happens next
              </h2>
              <ol className="mt-6 flex flex-col gap-5">
                {nextSteps.map((step, index) => (
                  <li key={step} className="flex items-start gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-yellow text-[13px] font-extrabold text-ink">
                      {index + 1}
                    </span>
                    <p className="pt-1 text-[14px] leading-relaxed text-body">{step}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-col gap-3 rounded-2xl border border-line bg-soft p-6">
              <p className="text-[12px] font-bold uppercase tracking-widest text-muted">Prefer to call?</p>
              <ul className="flex flex-col gap-3 text-[14px] text-ink">
                <li className="flex items-center gap-3">
                  <Phone aria-hidden="true" className="h-4 w-4 text-navy" />
                  <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="hover:underline">
                    {siteConfig.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail aria-hidden="true" className="h-4 w-4 text-navy" />
                  <a href={`mailto:${siteConfig.email}`} className="hover:underline">
                    {siteConfig.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin aria-hidden="true" className="h-4 w-4 text-navy" />
                  <span>{siteConfig.address}</span>
                </li>
              </ul>
            </div>
          </aside>

          <Suspense
            fallback={
              <div
                className="flex min-h-80 items-center justify-center rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-10"
                aria-busy="true"
              >
                <p className="text-[14px] text-body">Loading enquiry form…</p>
              </div>
            }
          >
            <EnquiryFormFromSearchParams searchParams={searchParams} />
          </Suspense>
        </Container>
      </section>
    </>
  );
}

function firstParam(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

async function EnquiryFormFromSearchParams({ searchParams }: PageProps) {
  const params = await searchParams;

  return (
    <div className="rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-10">
      <EnquiryForm
        defaultInterest={firstParam(params.interest)}
        defaultMessage={firstParam(params.message)}
      />
    </div>
  );
}
