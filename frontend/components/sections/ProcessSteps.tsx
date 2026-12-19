import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ProcessStep } from "@/types/site";

interface ProcessStepsProps {
  steps: ProcessStep[];
  eyebrow?: string;
  title?: string;
  description?: string;
  headingId?: string;
  className?: string;
}

export function ProcessSteps({
  steps,
  eyebrow = "How we work",
  title = "A clear process from first call to handover",
  description,
  headingId = "process-heading",
  className,
}: ProcessStepsProps) {
  return (
    <section aria-labelledby={headingId} className={className ?? "bg-soft py-16 sm:py-20 lg:py-24"}>
      <Container>
        <SectionHeading eyebrow={eyebrow} title={<span id={headingId}>{title}</span>} description={description} />

        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="flex flex-col rounded-2xl border border-line bg-white p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy text-[14px] font-extrabold text-white">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 text-[16px] font-bold text-ink">{step.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-body">{step.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
