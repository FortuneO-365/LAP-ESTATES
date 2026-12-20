import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { navItems, serviceNavItems } from "../../data/site";

interface MobileMenuProps {
  onNavigate: () => void;
}

export function MobileMenu({ onNavigate }: MobileMenuProps) {
  return (
    <nav
      id="mobile-menu"
      aria-label="Mobile"
      className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-white lg:hidden"
    >
      <Container className="py-4">
        <ul className="flex flex-col">
          <li>
            <Link
              href="/"
              onClick={onNavigate}
              className="block rounded-lg px-3 py-3 text-[15px] font-medium text-ink hover:bg-soft"
            >
              Home
            </Link>
          </li>

          <li className="pt-2">
            <p className="px-3 pb-1 pt-2 text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
              Services
            </p>
            <ul className="flex flex-col">
              {serviceNavItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    className="block rounded-lg px-3 py-3 text-[15px] font-medium text-ink hover:bg-soft"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </li>

          {navItems
            .filter((item) => item.label !== "Home")
            .map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className="block rounded-lg px-3 py-3 text-[15px] font-medium text-ink hover:bg-soft"
                >
                  {item.label}
                </Link>
              </li>
            ))}
        </ul>

        <Button href="/contact" className="mt-4 w-full" size="lg" onClick={onNavigate}>
          Request a Quote
        </Button>
      </Container>
    </nav>
  );
}
