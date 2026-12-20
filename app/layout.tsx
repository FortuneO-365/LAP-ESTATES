import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { siteConfig } from "../data/site";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import "./globals.css";

// Plus Jakarta Sans, self-hosted (variable weight 200-800) so builds do not
// depend on fonts.googleapis.com. Source: Fontsource, SIL Open Font License.
const jakarta = localFont({
  src: "../assets/fonts/PlusJakartaSans-Variable.woff2",
  variable: "--font-jakarta",
  display: "swap",
  weight: "200 800",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "LAP Estates | Surveyors, Valuers & Real Estate Agents",
    template: "%s | LAP Estates",
  },
  description:
    "Estate surveyors, valuers and real estate agents in Lagos. Warehouse leasing, property valuation and sales of residential, commercial and land property.",
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_NG",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  themeColor: "#2b3490",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NG" className={jakarta.variable}>
      <body className="flex min-h-dvh flex-col overflow-x-clip">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:rounded-lg focus:bg-yellow focus:px-4 focus:py-2 focus:font-bold focus:text-ink"
        >
          Skip to content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
          <WhatsAppButton />
        </main>
        <Footer />
      </body>
    </html>
  );
}
