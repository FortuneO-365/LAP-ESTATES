import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BedDouble, Bath, Check, ChevronRight, MapPin, Ruler, type LucideIcon } from "lucide-react";
import { PropertyGallery } from "@/components/properties/PropertyGallery";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getProperties, getPropertyBySlug } from "@/data/lib/properties";
import { formatNaira, formatSize } from "@/data/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const properties = await getProperties();
  return properties.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  if (!property) {
    return { title: "Property not found" };
  }

  return {
    title: property.title,
    description: property.description,
    alternates: { canonical: `/properties/${property.slug}` },
    openGraph: {
      title: property.title,
      description: property.description,
      url: `/properties/${property.slug}`,
      type: "article",
    },
  };
}

export default async function PropertyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  return (
    <article className="py-10 sm:py-14">
      <Container className="flex flex-col gap-10">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-[12px] text-body">
            <li>
              <Link href="/" className="hover:text-navy hover:underline">
                Home
              </Link>
            </li>
            <ChevronRight aria-hidden="true" className="h-3 w-3" />
            <li>
              <Link href="/properties" className="hover:text-navy hover:underline">
                Properties
              </Link>
            </li>
            <ChevronRight aria-hidden="true" className="h-3 w-3" />
            <li aria-current="page" className="font-bold text-ink">
              {property.title}
            </li>
          </ol>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[1fr_360px] lg:gap-12">
          <div className="flex flex-col gap-8 min-w-0">
            <PropertyGallery title={property.title} images={property.gallery} />

            <header className="flex flex-col gap-4">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-md bg-navy/10 px-2.5 py-1 text-[11px] font-bold text-navy">
                  {property.type}
                </span>
                <span className="rounded-md bg-soft px-2.5 py-1 text-[11px] font-bold text-ink">
                  {property.listing}
                </span>
                {property.featured && (
                  <span className="rounded-md bg-yellow px-2.5 py-1 text-[11px] font-bold text-ink">
                    Featured
                  </span>
                )}
              </div>
              <h1 className="text-[28px] font-extrabold leading-tight tracking-tight text-ink sm:text-[36px]">
                {property.title}
              </h1>
              <p className="flex items-center gap-1.5 text-[14px] text-body">
                <MapPin aria-hidden="true" className="h-4 w-4" />
                {property.location}
              </p>
            </header>

            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {property.bedrooms !== undefined && (
                <SpecTile icon={BedDouble} label="Bedrooms" value={String(property.bedrooms)} />
              )}
              {property.bathrooms !== undefined && (
                <SpecTile icon={Bath} label="Bathrooms" value={String(property.bathrooms)} />
              )}
              <SpecTile icon={Ruler} label="Size" value={formatSize(property.sizeSqm)} />
              <SpecTile icon={MapPin} label="Type" value={property.type} />
            </ul>

            <section aria-labelledby="description-heading" className="flex flex-col gap-3">
              <h2 id="description-heading" className="text-[20px] font-bold text-ink">
                About this property
              </h2>
              <p className="text-[15px] leading-relaxed text-body">{property.description}</p>
            </section>

            <section aria-labelledby="features-heading" className="flex flex-col gap-3">
              <h2 id="features-heading" className="text-[20px] font-bold text-ink">
                Key features
              </h2>
              <ul className="grid gap-2 sm:grid-cols-2">
                {property.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-[14px] text-ink">
                    <Check aria-hidden="true" className="h-4 w-4 text-green" />
                    {feature}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside aria-label="Price and enquiry" className="lg:sticky lg:top-24 lg:self-start">
            <div className="flex flex-col gap-5 rounded-2xl border border-line bg-white p-6">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-muted">Price</p>
                <p className="mt-1 text-[30px] font-extrabold leading-tight text-ink">
                  {formatNaira(property.price)}
                  {property.priceSuffix && (
                    <span className="ml-1 text-[14px] font-medium text-body">{property.priceSuffix}</span>
                  )}
                </p>
              </div>

              <Button
                href={`/contact?interest=${encodeURIComponent(
                  property.type === "Warehouse" ? "Warehouse Leasing" : "Sales of Properties",
                )}&message=${encodeURIComponent(`I am interested in ${property.title} (${property.location}).`)}`}
                size="lg"
                className="w-full"
              >
                Enquire about this property
              </Button>
              <Button href="/properties" variant="outline" size="lg" className="w-full">
                Back to all properties
              </Button>
            </div>
          </aside>
        </div>
      </Container>
    </article>
  );
}

interface SpecTileProps {
  icon: LucideIcon;
  label: string;
  value: string;
}

function SpecTile({ icon: Icon, label, value }: SpecTileProps) {
  return (
    <li className="flex flex-col gap-2 rounded-xl border border-line bg-soft p-4">
      <Icon aria-hidden="true" className="h-4 w-4 text-navy" />
      <span className="text-[12px] text-body">{label}</span>
      <span className="text-[15px] font-bold text-ink">{value}</span>
    </li>
  );
}
