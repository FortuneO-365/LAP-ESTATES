import { Mail, MapPin, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "../../data/site";

interface ContactCtaProps {
  defaultInterest?: string;
  defaultMessage?: string;
}

export function ContactCta({ defaultInterest, defaultMessage }: ContactCtaProps) {
  const contactItems = [
    { icon: Phone, label: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/\s/g, "")}` },
    { icon: Mail, label: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { icon: MapPin, label: siteConfig.address, href: undefined },
  ];

  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-soft py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid overflow-hidden rounded-3xl bg-white lg:grid-cols-2">
          <div className="flex flex-col bg-navy p-8 text-white sm:p-10 lg:p-12">
            <h2 id="contact-heading" className="text-[28px] font-extrabold leading-tight tracking-tight">
              Let&apos;s talk about your <span className="text-yellow">property.</span>
            </h2>
            <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-on-navy">
              Tell us what you need and a surveyor will respond within one business day.
            </p>

            <ul className="mt-8 flex flex-col gap-4">
              {contactItems.map(({ icon: Icon, label, href }) => (
                <li key={label} className="flex items-center gap-3 text-[13px]">
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/12"
                  >
                    <Icon className="h-4 w-4 text-yellow" />
                  </span>
                  {href ? (
                    <a href={href} className="hover:underline focus-visible:outline-2 focus-visible:outline-yellow">
                      {label}
                    </a>
                  ) : (
                    <span>{label}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-8 sm:p-10 lg:p-12">
            <EnquiryForm defaultInterest={defaultInterest} defaultMessage={defaultMessage} />
          </div>
        </div>
      </Container>
    </section>
  );
}
