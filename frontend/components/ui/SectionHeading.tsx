import { cn } from "@/data/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  headingId?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  headingId,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      {eyebrow && (
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-green">{eyebrow}</p>
      )}
      <h2
        id={headingId}
        className="mt-3 text-[28px] font-extrabold leading-[1.15] tracking-tight text-ink sm:text-[32px]"
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 max-w-xl text-[15px] leading-relaxed text-body",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
