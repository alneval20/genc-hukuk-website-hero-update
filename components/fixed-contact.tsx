"use client";

import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { brand, contacts } from "@/lib/data";

const whatsappHref = "https://wa.me/905465474949";
const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(brand.mapQuery)}`;

export function FixedContact() {
  const actions = [
    { label: "WhatsApp ile iletişime geç", href: whatsappHref, icon: MessageCircle },
    { label: "Telefonla ara", href: contacts[0].phoneHref, icon: Phone },
    { label: "E-posta gönder", href: contacts[0].emailHref, icon: Mail },
    { label: "Adresi görüntüle", href: mapHref, icon: MapPin }
  ];

  return (
    <aside
      className="fixed bottom-4 left-4 right-4 z-40 grid grid-cols-4 overflow-hidden border border-champagne/25 bg-black/90 shadow-premium backdrop-blur md:bottom-auto md:left-auto md:right-4 md:top-1/2 md:w-14 md:-translate-y-1/2 md:grid-cols-1"
      aria-label="Sabit iletişim seçenekleri"
    >
      {actions.map((action) => {
        const Icon = action.icon;
        return (
          <a
            key={action.label}
            href={action.href}
            target={action.href.startsWith("http") ? "_blank" : undefined}
            rel={action.href.startsWith("http") ? "noreferrer" : undefined}
            className="group relative flex h-14 items-center justify-center border-r border-champagne/15 text-champagne transition hover:bg-champagne hover:text-black md:border-b md:border-r-0"
            aria-label={action.label}
            title={action.label}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
            <span className="pointer-events-none absolute right-16 hidden whitespace-nowrap border border-champagne/25 bg-black px-3 py-2 text-xs font-medium text-white opacity-0 shadow-premium transition group-hover:opacity-100 md:block">
              {action.label}
            </span>
          </a>
        );
      })}
    </aside>
  );
}
