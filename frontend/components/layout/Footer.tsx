import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";
import { navItems, siteConfig } from "../../data/site";

async function getYear() {
  'use cache'
  return new Date().getFullYear()
}

export async function Footer() {
  const year = await getYear();
  

  return (
    <footer className="bg-charcoal text-footer-text">
      <Container className="flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
        <Logo tone="dark" />

        <p className="text-center text-[12px] text-footer-text">
          © {year} LAP Estates Surveyors &amp; Valuers. All rights reserved.
        </p>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[12px] font-medium text-footer-text transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-[12px] font-medium text-footer-text transition-colors hover:text-white"
          >
            {siteConfig.email}
          </a>
        </nav>
      </Container>
    </footer>
  );
}
