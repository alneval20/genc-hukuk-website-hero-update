import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { LawyerCard } from "@/components/lawyer-card";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { lawyers } from "@/lib/data";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description: "Genç Hukuk'un kuruluşu, çalışma yaklaşımı, avukatları ve danışmanlık hizmetleri hakkında bilgi."
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Kurumsal Profil"
        title="Genç Hukuk Hakkında"
        description="Genç Hukuk, 2023 yılında İstanbul merkezli olarak danışmanlık, arabuluculuk ve dava süreçlerinde hizmet vermek üzere kurulmuştur."
      />
      <section className="bg-ink py-20">
        <div className="container-premium grid gap-12 lg:grid-cols-[.95fr_1.05fr]">
          <SectionHeading
            title="Güven veren, ölçülü ve dosya odaklı hukuk hizmeti"
            description="Genç Hukuk; bireysel ve kurumsal müvekkillerine hukukun farklı alanlarında danışmanlık ve dava takibi hizmeti verir. Sigorta hukuku ve icra hukuku alanlarıyla özellikle Av. Doğukan Genç ilgilenmektedir. Diğer hukuk alanlarında Av. Arb. Bulut Genç ve gerektiğinde alanında uzman avukat çalışma arkadaşları destek sağlamaktadır."
          />
          <div className="premium-card p-8 lg:mr-14 xl:mr-16">
            <p className="text-sm leading-8 text-white/66">
              Ofisin çalışma yaklaşımı; gerçekçi hukuki değerlendirme, düzenli iletişim, belge ve süre yönetimi,
              müvekkilin süreç boyunca bilgilendirilmesi ve her dosyanın kendi şartları içinde ele alınması üzerine
              kuruludur.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {["2023", "İstanbul", "Danışmanlık & Arabuluculuk"].map((item) => (
                <div
                  key={item}
                  className="flex min-h-24 items-center justify-center border border-champagne/25 px-4 py-5 text-center sm:last:col-span-2"
                >
                  <span className="max-w-[20rem] text-balance font-serif-display text-2xl font-semibold leading-tight text-champagne md:text-3xl">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="bg-charcoal py-20">
        <div className="container-premium">
          <SectionHeading eyebrow="Avukatlar" title="Süreçleri yöneten ekip" align="center" />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {lawyers.map((lawyer) => (
              <LawyerCard key={lawyer.name} {...lawyer} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
