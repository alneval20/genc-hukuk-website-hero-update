"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";
import { faqs } from "@/lib/data";

type FaqItem = {
  q: string;
  a: string;
};

export function Faq({ items = faqs }: { items?: readonly FaqItem[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="space-y-3">
      {items.map((faq, index) => (
        <div key={faq.q} className="premium-card overflow-hidden">
          <button
            type="button"
            onClick={() => setActive(active === index ? -1 : index)}
            className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left"
            aria-expanded={active === index}
          >
            <span className="font-medium text-ink">{faq.q}</span>
            <ChevronDown
              className={clsx("h-5 w-5 shrink-0 text-champagne transition", active === index && "rotate-180")}
              aria-hidden="true"
            />
          </button>
          {active === index ? <p className="px-5 pb-5 text-sm leading-7 text-ink/64">{faq.a}</p> : null}
        </div>
      ))}
    </div>
  );
}
