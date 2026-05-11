import { BadgeCheck } from "lucide-react";

export function LawyerCard({
  name,
  title,
  description,
  areas
}: {
  name: string;
  title: string;
  description: string;
  areas: string[];
}) {
  return (
    <article className="premium-card p-7">
      <div className="flex items-start gap-5">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center border border-champagne/35 bg-black font-serif-display text-2xl font-semibold text-champagne">
          {name
            .replace("Av. Arb. ", "")
            .replace("Av. ", "")
            .split(" ")
            .map((part) => part[0])
            .join("")
            .slice(0, 2)}
        </div>
        <div>
          <h3 className="font-serif-display text-3xl font-semibold text-white">{name}</h3>
          <p className="mt-2 text-sm font-medium text-champagne">{title}</p>
        </div>
      </div>
      <p className="mt-6 text-sm leading-7 text-white/64">{description}</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {areas.map((area) => (
          <span key={area} className="flex items-center gap-2 text-sm text-white/72">
            <BadgeCheck className="h-4 w-4 text-champagne" aria-hidden="true" />
            {area}
          </span>
        ))}
      </div>
    </article>
  );
}
