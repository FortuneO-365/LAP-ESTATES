"use client";

import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { navItems, serviceNavItems } from "../../data/site";
import { MobileMenu } from "@/components/layout/MobileMenu";

const linkClass =
  "text-[13px] font-medium text-ink transition-colors hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy rounded";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);

  // Close the services dropdown on outside click and Escape.
  useEffect(() => {
    function handlePointer(event: MouseEvent) {
      if (servicesRef.current && !servicesRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    }
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handlePointer);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur supports-backdrop-filter:bg-white/80">
      <Container className="flex h-16 items-center justify-between gap-4 lg:h-18">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          <Link href="/" className={linkClass}>
            Home
          </Link>

          <div ref={servicesRef} className="relative">
            <button
              type="button"
              className={`${linkClass} inline-flex items-center gap-1`}
              // aria-expanded={servicesOpen}
              // aria-controls="services-menu"
              onClick={() => setServicesOpen(!servicesOpen)}
            >
              Services
              <ChevronDown
                aria-hidden="true"
                className={`h-3.5 w-3.5 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
              />
            </button>
            {servicesOpen && (
              <ul
                id="services-menu"
                className="absolute left-1/2 top-full mt-3 w-60 -translate-x-1/2 rounded-xl border border-line bg-white p-2 shadow-lg"
              >
                {serviceNavItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setServicesOpen(false)}
                      className="block rounded-lg px-3 py-2.5 text-[13px] font-medium text-ink hover:bg-soft"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {navItems
            .filter((item) => item.label !== "Home")
            .map((item) => (
              <Link key={item.href} href={item.href} className={linkClass}>
                {item.label}
              </Link>
            ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <Button href="/contact?interest=Property Valuation" size="sm">
              Request a Quote
            </Button>
          </div>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink hover:bg-soft lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {menuOpen && <MobileMenu onNavigate={() => setMenuOpen(false)} />}
    </header>
  );
}
