import { CheckCircle2 } from "lucide-react";

export function ContentSections({ items }: { items: readonly string[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map((item) => (
        <div key={item} className="flex gap-4 border border-champagne/16 bg-white/[0.035] p-5">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-champagne" aria-hidden="true" />
          <span className="text-sm font-medium leading-7 text-white/78">{item}</span>
        </div>
      ))}
    </div>
  );
}
