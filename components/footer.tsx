import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { brand, contacts, navItems, serviceDropdown } from "@/lib/data";
import { Logo } from "@/components/logo";

export function Footer() {
  return (
    <footer className="border-t border-champagne/24 bg-[linear-gradient(180deg,#17120b_0%,#070706_24%,#050505_100%)] pb-28 pt-20 md:pb-16 md:pt-24">
      <div className="container-premium">
        <div className="grid items-start gap-12 md:grid-cols-2 lg:grid-cols-[1.22fr_.72fr_.92fr_1.22fr] lg:gap-14">
          <div>
            <Logo tone="dark" />
            <p className="mt-7 max-w-sm text-sm leading-7 text-zinc-300">
              İstanbul merkezli Genç Hukuk; danışmanlık, arabuluculuk, dava takibi ve tazminat süreçlerinde
              dosya odaklı profesyonel hukuki destek sunar.
            </p>
          </div>

          <FooterColumn title="Hızlı Menü">
            {navItems.slice(0, 7).map((item) => (
              <Link key={item.href} href={item.href} className="text-zinc-300 transition hover:text-champagne">
                {item.label}
              </Link>
            ))}
          </FooterColumn>

          <FooterColumn title="Hizmetler">
            {serviceDropdown.slice(0, 6).map((item) => (
              <Link key={item.href} href={item.href} className="text-zinc-300 transition hover:text-champagne">
                {item.title}
              </Link>
            ))}
          </FooterColumn>

          <div className="max-w-[320px] lg:pr-20">
            <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-champagne">İletişim</h3>
            <div className="mt-6 space-y-4 text-sm text-zinc-200">
              <a href={contacts[0].phoneHref} className="flex gap-3 leading-6 transition hover:text-champagne">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-champagne" aria-hidden="true" />
                {contacts[0].phone}
              </a>
              <a
                href={contacts[0].emailHref}
                className="flex gap-3 break-all leading-6 transition hover:text-champagne"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-champagne" aria-hidden="true" />
                {contacts[0].email}
              </a>
              <p className="flex gap-3 leading-7 text-zinc-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne" aria-hidden="true" />
                {brand.address}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 gold-rule" />
        <div className="mt-7 flex flex-col gap-4 text-xs leading-6 text-zinc-300 md:flex-row md:items-end md:justify-between">
          <p className="max-w-4xl">
            Yasal uyarı: Bu web sitesinde yer alan bilgiler hukuki danışmanlık niteliği taşımaz. Detaylı
            değerlendirme için avukatla birebir görüşme yapılması gerekmektedir.
          </p>
          <p className="shrink-0 text-zinc-200">© 2026 Genç Hukuk. Tüm hakları saklıdır.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-champagne">{title}</h3>
      <div className="mt-6 flex flex-col gap-3.5 text-sm leading-6">{children}</div>
    </div>
  );
}
