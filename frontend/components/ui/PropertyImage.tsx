import { cn } from "@/data/lib/utils";

interface PropertyImageProps {
  /** CSS background-image value (gradient placeholder) or an image URL. */
  source: string;
  alt: string;
  className?: string;
}

/**
 * Renders a placeholder until real photography is supplied. When `source`
 * is an image URL, switch this to next/image with fill and sizes.
 */
export function PropertyImage({ source, alt, className }: PropertyImageProps) {
  const isUrl = source.startsWith("http") || source.startsWith("/");

  return (
    <div
      role="img"
      aria-label={alt}
      className={cn("relative h-full w-full bg-cover bg-center", className)}
      style={isUrl ? { backgroundImage: `url(${source})` } : { backgroundImage: source }}
    />
  );
}
