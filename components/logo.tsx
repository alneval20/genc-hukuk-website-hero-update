import Link from "next/link";
import { Scale } from "lucide-react";
import clsx from "clsx";
import { brand } from "@/lib/data";

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Link href="/" className="group flex shrink-0 items-center gap-3" aria-label="Genç Hukuk ana sayfa">
      <span
        className={clsx(
          "flex h-10 w-10 items-center justify-center border border-champagne/45 text-champagne shadow-gold xl:h-9 xl:w-9 2xl:h-11 2xl:w-11",
          tone === "light" ? "bg-white" : "bg-black"
        )}
      >
        <Scale className="h-5 w-5 xl:h-4 xl:w-4 2xl:h-5 2xl:w-5" aria-hidden="true" />
      </span>
      <span className="leading-tight">
        <span
          className={clsx(
            "block whitespace-nowrap font-serif-display text-[1.55rem] font-semibold tracking-normal transition group-hover:text-champagne xl:text-[1.35rem] 2xl:text-2xl",
            tone === "light" ? "text-ink" : "text-white"
          )}
        >
          {brand.name}
        </span>
        <span className="block whitespace-nowrap text-[10px] uppercase tracking-[0.2em] text-champagne/85 xl:text-[9px] xl:tracking-[0.14em] 2xl:text-[11px] 2xl:tracking-[0.2em]">
          {brand.subtitle}
        </span>
      </span>
    </Link>
  );
}
