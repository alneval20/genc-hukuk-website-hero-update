"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";
import { navItems, serviceDropdown } from "@/lib/data";
import { Logo } from "@/components/logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);

  const closeMenu = () => {
    setOpen(false);
    setServicesOpen(false);
    setDesktopServicesOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-champagne/25 bg-white/95 shadow-[0_18px_55px_rgba(20,16,8,0.08)] backdrop-blur-xl">
      <div className="container-premium flex min-h-[72px] items-center justify-between gap-3 2xl:min-h-[76px]">
        <Logo tone="light" />

        <nav className="hidden items-center justify-end gap-0 xl:flex" aria-label="Ana menü">
          {navItems.map((item) =>
            item.hasDropdown ? (
              <div
                key={item.href}
                className="group relative flex items-center"
                onMouseEnter={() => setDesktopServicesOpen(true)}
                onMouseLeave={() => setDesktopServicesOpen(false)}
              >
                <Link
                  href={item.href}
                  className={clsx(
                    "flex items-center gap-1 whitespace-nowrap py-5 pl-1.5 pr-1 text-[11px] font-semibold leading-none transition 2xl:px-3 2xl:py-6 2xl:text-[13px]",
                    pathname.startsWith(item.href) ? "text-gold" : "text-ink/80 hover:text-gold"
                  )}
                >
                  {item.label}
                </Link>
                <button
                  type="button"
                  data-testid="desktop-services-toggle"
                  className="mr-0.5 flex h-7 w-6 items-center justify-center border border-champagne/25 text-ink/60 transition hover:border-gold/50 hover:text-gold 2xl:mr-2 2xl:h-8 2xl:w-7"
                  aria-label="Danışmanlık hizmetleri alt menüsünü aç"
                  aria-expanded={desktopServicesOpen}
                  onClick={() => setDesktopServicesOpen((value) => !value)}
                >
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </button>
                <div
                  data-testid="desktop-services-dropdown"
                  className={clsx(
                    "absolute left-1/2 top-[calc(100%+1px)] z-50 w-[min(920px,calc(100vw-32px))] -translate-x-1/2 border border-champagne/30 bg-white p-5 shadow-[0_28px_80px_rgba(20,16,8,0.16)] transition duration-200",
                    desktopServicesOpen
                      ? "visible translate-y-0 opacity-100"
                      : "invisible translate-y-2 opacity-0 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100"
                  )}
                >
                  <div className="mb-4 border-b border-champagne/25 pb-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.26em] text-gold">Danışmanlık Alanları</p>
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-ink/60">
                      Dosya analizi, başvuru hazırlığı, dava takibi ve tazminat süreçleri için kapsamlı hukuki destek.
                    </p>
                  </div>
                  <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
                    {serviceDropdown.map((service) => {
                      const Icon = service.icon;
                      return (
                        <Link
                          key={service.href}
                          href={service.href}
                          onClick={closeMenu}
                          className="group flex gap-3 border border-transparent p-3 transition hover:border-champagne/35 hover:bg-champagne/10"
                        >
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-champagne/35 text-gold">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-ink transition group-hover:text-gold">
                              {service.title}
                            </span>
                            <span className="mt-1 block text-xs leading-5 text-ink/58">{service.description}</span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  "whitespace-nowrap px-1.5 py-5 text-[11px] font-semibold leading-none transition 2xl:px-3 2xl:py-6 2xl:text-[13px]",
                  pathname === item.href ? "text-gold" : "text-ink/80 hover:text-gold"
                )}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <button
          type="button"
          className="flex h-11 w-11 shrink-0 items-center justify-center border border-champagne/35 text-ink transition hover:border-gold hover:text-gold xl:hidden"
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={open}
          data-testid="mobile-menu-toggle"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-champagne/25 bg-white xl:hidden">
          <nav
            data-testid="mobile-nav"
            className="container-premium max-h-[calc(100vh-80px)] overflow-y-auto py-4"
            aria-label="Mobil menü"
          >
            {navItems.map((item) =>
              item.hasDropdown ? (
                <div key={item.href} className="border-b border-ink/10">
                  <button
                    type="button"
                    data-testid="mobile-services-toggle"
                    onClick={() => setServicesOpen((value) => !value)}
                    className="flex w-full items-center justify-between py-4 text-left text-sm font-semibold text-ink"
                    aria-expanded={servicesOpen}
                  >
                    {item.label}
                    <ChevronDown
                      className={clsx("h-4 w-4 transition", servicesOpen && "rotate-180")}
                      aria-hidden="true"
                    />
                  </button>
                  {servicesOpen ? (
                    <div className="pb-3">
                      <Link
                        href={item.href}
                        onClick={closeMenu}
                        className="block px-4 py-3 text-sm text-gold"
                      >
                        Tüm Hizmetler
                      </Link>
                      {serviceDropdown.map((service) => {
                        const Icon = service.icon;
                        return (
                          <Link
                            key={service.href}
                            href={service.href}
                            onClick={closeMenu}
                            className="flex gap-3 px-4 py-3 text-sm text-ink/76"
                          >
                            <Icon className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                            <span>
                              <span className="block font-semibold">{service.title}</span>
                              <span className="mt-1 block text-xs leading-5 text-ink/52">{service.description}</span>
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="block border-b border-ink/10 py-4 text-sm font-semibold text-ink/80"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
