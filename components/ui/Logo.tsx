import Link from "next/link";
import Image from "next/image";
import { cn } from "@/data/lib/utils";
import logoIcon from "@/assets/images/Lucky_Aigbe_and_Partners_Icon_Only.png";
import logoText from "@/assets/images/Lucky_Aigbe_and_Partners_Wordmark_Text_Only.png";

interface LogoProps {
  tone?: "light" | "dark";
  className?: string;
}

export function Logo({ tone = "light", className }: LogoProps) {
  const imageTone = tone === "dark" ? "brightness-0 invert" : "";
  return (
    <Link href="/" className={cn("flex items-center gap-2.5", className)} aria-label="LAP Estates home">
      <span
        aria-hidden="true"
        className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-[10px]"
      >
        <Image
          src={logoIcon}
          alt=""
          width={logoIcon.width}
          height={logoIcon.height}
          className={cn("h-full w-full object-contain", imageTone)}
        />
      </span>
      <span className="flex h-7 leading-none">
        <Image
          src={logoText}
          alt=""
          width={logoText.width}
          height={logoText.height}
          className={cn("h-full w-auto", imageTone)}
        />
      </span>
    </Link>
  );
}
