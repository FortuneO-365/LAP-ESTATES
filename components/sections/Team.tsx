import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { team } from "../../data/site";

export function Team() {
  return (
    <section
      id="management"
      aria-labelledby="team-heading"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <SectionHeading
          eyebrow="Management"
          align="center"
          title={<span id="team-heading">The people behind LAP</span>}
          description="Experienced, certified and accountable leaders guiding every engagement."
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <li
              key={member.name}
              className="flex flex-row lg:flex-col items-center rounded-2xl border border-line bg-white p-6 gap-6"
            >
              <span
                aria-hidden="true"
                className="flex h-20 w-20 items-center justify-center rounded-full border-[3px] border-yellow bg-linear-to-br from-[#8B6A44] to-[#D6CBB8] text-[18px] font-bold text-white overflow-hidden"
              >
                {
                  member.image != null ? (
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={80}
                      height={80}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    member.initials
                  )
                }
              </span>
              <span className="flex flex-col gap-1 lg:text-center">
                <h3 className="lg:mt-4 text-[15px] font-bold text-ink">{member.name}</h3>
                <p className="lg:mt-1 text-[12px] font-bold text-green">{member.role}</p>
                <p className="lg:mt-2 text-[12px] leading-relaxed text-body">{member.bio}</p>

              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
