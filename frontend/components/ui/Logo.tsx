import Link from "next/link";
import { siteConfig } from "../../data/site";
import { cn } from "@/data/lib/utils";
import logoIcon from "@/assets/images/Lucky_Aigbe_and_Partners_Icon_Only.png";
import logoText from "@/assets/images/Lucky_Aigbe_and_Partners_Wordmark_Text_Only.png";
import fullLogo from "@/assets/images/Lucky_Aigbe_and_Partners_Logo_transparent (1).png";

interface LogoProps {
  tone?: "light" | "dark";
  className?: string;
}

export function Logo({ className }: LogoProps) {

  return (
    <Link href="/" className={cn("flex items-center gap-2.5", className)} aria-label="LAP Estates home">
      <span
        aria-hidden="true"
        className={cn(
          "flex h-9 w-9 items-center justify-center overflow-hidden rounded-[10px]"
        )}
      >
        <img src={logoIcon.src} />
      </span>
      <span className="flex leading-none h-7">
        <img src={logoText.src} alt="" />
      </span>

      {/* <span
        aria-hidden="true"
        className={cn(
          "flex h-9 items-center justify-start"
        )}
      >
        <img src={fullLogo.src} className=" h-full"/>
      </span> */}
    </Link>
  );
}
