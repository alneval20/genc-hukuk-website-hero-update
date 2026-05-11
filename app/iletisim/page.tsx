import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { brand, contacts } from "@/lib/data";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "İletişim",
  description: "Genç Hukuk telefon, e-posta, adres ve iletişim formu bilgileri."
};

const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(brand.mapQuery)}`;

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="İletişim"
        title="Bizimle İletişime Geçin"
        description="Dosyanızla ilgili ön görüşme talebi için telefon, e-posta veya iletişim formu üzerinden bize ulaşabilirsiniz."
      />
      <section className="bg-ink py-20">
        <div className="container-premium grid gap-10 lg:grid-cols-[.95fr_1.05fr]">
          <div className="grid gap-5">
            {contacts.map((contact) => (
              <article key={contact.email} className="premium-card p-7">
                <h2 className="font-serif-display text-3xl font-semibold text-white">{contact.name}</h2>
                <div className="mt-5 space-y-4 text-sm text-white/66">
                  <a href={contact.phoneHref} className="flex gap-3 transition hover:text-champagne">
                    <Phone className="h-4 w-4 text-champagne" aria-hidden="true" />
                    {contact.phone}
                  </a>
                  <a href={contact.emailHref} className="flex gap-3 transition hover:text-champagne">
                    <Mail className="h-4 w-4 text-champagne" aria-hidden="true" />
                    {contact.email}
                  </a>
                </div>
              </article>
            ))}

            <article className="premium-card p-7">
              <h2 className="font-serif-display text-3xl font-semibold text-white">Adres</h2>
              <p className="mt-5 flex gap-3 text-sm leading-7 text-white/66">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-champagne" aria-hidden="true" />
                {brand.address}
              </p>
              <a href={mapHref} target="_blank" rel="noreferrer" className="mt-6 inline-flex text-sm font-semibold text-champagne">
                Haritada görüntüle
              </a>
            </article>
          </div>

          <form className="glass-panel grid gap-5 p-6 md:p-8">
            {["Ad Soyad", "Telefon", "E-posta", "Konu"].map((field) => (
              <label key={field} className="block">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-champagne/85">
                  {field}
                </span>
                <input
                  type={field === "E-posta" ? "email" : "text"}
                  placeholder={field}
                  className="h-12 w-full border border-champagne/18 bg-black/50 px-4 text-sm outline-none transition placeholder:text-white/32 focus:border-champagne"
                />
              </label>
            ))}
            <label className="block">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-champagne/85">
                Mesaj
              </span>
              <textarea
                rows={6}
                placeholder="Kısaca hukuki destek talebinizi yazabilirsiniz"
                className="w-full border border-champagne/18 bg-black/50 px-4 py-3 text-sm outline-none transition placeholder:text-white/32 focus:border-champagne"
              />
            </label>
            <button type="button" className="min-h-12 bg-champagne px-6 text-sm font-semibold text-black transition hover:bg-white">
              Gönder
            </button>
          </form>
        </div>

        <div className="container-premium mt-10">
          <div className="relative min-h-72 overflow-hidden border border-champagne/18 bg-charcoal">
            <div className="absolute inset-0 subtle-grid opacity-50" aria-hidden="true" />
            <div className="relative flex min-h-72 flex-col items-center justify-center p-8 text-center">
              <MapPin className="h-10 w-10 text-champagne" aria-hidden="true" />
              <h2 className="mt-4 font-serif-display text-4xl font-semibold text-white">Akros İstanbul</h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-white/62">{brand.address}</p>
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
