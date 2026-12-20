import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

interface CtaBandProps {
  title: React.ReactNode;
  description: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

export function CtaBand({
  title,
  description,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: CtaBandProps) {
  return (
    <section aria-labelledby="cta-band-heading" className="bg-soft py-16 sm:py-20">
      <Container>
        <div className="flex flex-col items-start gap-6 rounded-3xl bg-navy p-8 text-white sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-12">
          <div className="max-w-xl">
            <h2 id="cta-band-heading" className="text-[26px] font-extrabold leading-tight tracking-tight sm:text-[30px]">
              {title}
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-on-navy">{description}</p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button href={primaryHref} size="lg" className="w-full sm:w-auto">
              {primaryLabel}
            </Button>
            {secondaryHref && secondaryLabel && (
              <Button href={secondaryHref} variant="outline-light" size="lg" className="w-full sm:w-auto">
                {secondaryLabel}
              </Button>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
