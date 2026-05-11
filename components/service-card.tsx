import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export function ServiceCard({
  title,
  description,
  href,
  icon: Icon
}: {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}) {
  return (
    <article className="premium-card group flex min-h-[245px] flex-col p-6 transition duration-300 hover:-translate-y-1 hover:border-champagne/48 hover:shadow-gold">
      <div className="flex h-12 w-12 items-center justify-center border border-champagne/35 bg-black text-champagne">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="mt-7 font-serif-display text-2xl font-semibold text-white">{title}</h3>
      <p className="mt-4 flex-1 text-sm leading-7 text-white/62">{description}</p>
      <Link href={href} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-champagne">
        Detaylı Bilgi Al
        <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </article>
  );
}
