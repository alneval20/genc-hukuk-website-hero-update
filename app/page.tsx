import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { CtaBand } from "@/components/cta-band";
import { Faq } from "@/components/faq";
import { LawyerCard } from "@/components/lawyer-card";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { compensationSteps, lawyers, services, valueProps } from "@/lib/data";

export const metadata: Metadata = {
  title: "Ana Sayfa",
  description:
    "Genç Hukuk; danışmanlık, dava takibi, arabuluculuk ve tazminat süreçlerinde profesyonel hukuki destek sunar."
};

export default function HomePage() {
  return (
    <>
      <section className="hero-bg relative overflow-hidden pb-20 pt-32 md:pb-24 md:pt-40">
        <div className="hero-scale-layer" aria-hidden="true" />
        <div
          className="absolute inset-0 z-[3] bg-[linear-gradient(90deg,rgba(0,0,0,0.44)_0%,rgba(0,0,0,0.2)_43%,transparent_78%)]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 z-[4] h-32 bg-gradient-to-t from-[#fcfcfb] via-[rgba(252,252,251,0.34)] to-transparent"
          aria-hidden="true"
        />
        <div className="container-premium relative z-10 flex items-center">
          <div className="max-w-3xl animate-fade-up">
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-champagne drop-shadow-[0_2px_18px_rgba(0,0,0,0.9)]">
              Genç Hukuk | İstanbul
            </p>
            <h1 className="mt-6 max-w-full font-serif-display text-3xl font-semibold leading-[1.08] tracking-normal text-white text-balance drop-shadow-[0_5px_24px_rgba(0,0,0,0.92)] sm:text-5xl md:text-6xl lg:text-7xl">
              Güvenilir, Profesyonel ve Sonuç Odaklı Hukuki Destek
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-white/90 drop-shadow-[0_3px_18px_rgba(0,0,0,0.9)] md:text-lg md:leading-9">
              Genç Hukuk olarak bireysel ve kurumsal müvekkillerimize danışmanlık, dava takibi,
              arabuluculuk ve tazminat süreçlerinde profesyonel hukuki destek sunuyoruz.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href="/danismanlik-hizmetleri">Hukuki Danışmanlık Al</ButtonLink>
              <ButtonLink href="/iletisim" variant="secondaryDark">
                İletişime Geç
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink py-24">
        <div className="container-premium">
          <SectionHeading
            eyebrow="Danışmanlık Hizmetleri"
            title="Hukuki sürecin her aşaması için disiplinli destek"
            description="Genç Hukuk, uyuşmazlıkların niteliğine göre belge inceleme, başvuru hazırlığı, dava takibi ve arabuluculuk süreçlerinde dosya odaklı hizmet sunar."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {services.slice(0, 8).map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-24">
        <div className="container-premium grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <SectionHeading
            eyebrow="Neden Genç Hukuk?"
            title="Ciddi, şeffaf ve dosyanın gerçeğine bağlı yaklaşım"
            description="Hukuki süreçlerde güven, yalnızca güçlü temsil ile değil; düzenli bilgilendirme, gerçekçi değerlendirme ve titiz belge yönetimi ile sağlanır."
          />
          <div className="grid gap-5">
            {valueProps.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="premium-card p-6">
                  <div className="flex gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-champagne/30 text-champagne">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-white/62">{item.description}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-ink py-24">
        <div className="container-premium grid gap-12 lg:grid-cols-[1fr_.9fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Tazminat Süreçleri"
              title="Bedeni hasar, maddi hasar ve araç değer kaybında planlı takip"
              description="Tazminat dosyaları; olay, kusur, sağlık, hasar, sigorta ve süreler bakımından birlikte değerlendirilmelidir."
            />
            <div className="mt-9 flex flex-wrap gap-4">
              <ButtonLink href="/bedeni-hasar-tazminati" variant="secondary">
                Bedeni Hasar
              </ButtonLink>
              <ButtonLink href="/maddi-hasar-tazminati" variant="secondary">
                Maddi Hasar
              </ButtonLink>
              <ButtonLink href="/deger-kaybi-hesaplama">Değer Kaybı Hesapla</ButtonLink>
            </div>
          </div>
          <div className="glass-panel p-7">
            {compensationSteps.map((step, index) => (
              <div key={step} className="flex gap-5 border-b border-white/8 py-5 last:border-b-0">
                <span className="font-serif-display text-3xl text-champagne">{String(index + 1).padStart(2, "0")}</span>
                <p className="pt-1 text-sm leading-7 text-white/72">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-24">
        <div className="container-premium">
          <SectionHeading
            eyebrow="Avukatlar"
            title="Dosyanız için doğrudan iletişim ve özenli süreç yönetimi"
            align="center"
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {lawyers.map((lawyer) => (
              <LawyerCard key={lawyer.name} {...lawyer} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-24">
        <div className="container-premium grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <SectionHeading
              eyebrow="Sık Sorulan Sorular"
              title="İlk adımı atmadan önce bilinmesi gerekenler"
              description="Yanıtlar genel bilgilendirme niteliğindedir; kesin değerlendirme dosya içeriğine göre yapılır."
            />
            <div className="mt-8 flex items-center gap-3 text-sm text-white/64">
              <CheckCircle2 className="h-5 w-5 text-champagne" aria-hidden="true" />
              Her dosya kendi şartları içinde incelenir.
            </div>
          </div>
          <Faq />
        </div>
      </section>

      <section className="bg-[#fcfcfb] py-16">
        <div className="container-premium flex flex-col gap-6 border-y border-champagne/25 py-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl font-serif-display text-3xl font-semibold text-ink">
            Ön görüşme için iletişim formunu doldurabilir veya doğrudan arayabilirsiniz.
          </p>
          <a href="/iletisim" className="inline-flex items-center gap-2 text-sm font-semibold text-champagne">
            İletişim bilgilerini görüntüle
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
