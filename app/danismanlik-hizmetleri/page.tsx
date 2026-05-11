import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { ServiceCard } from "@/components/service-card";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Danışmanlık Hizmetleri",
  description: "Genç Hukuk tarafından sunulan sigorta, icra, ceza, aile, iş, miras, gayrimenkul ve ticaret hukuku danışmanlık hizmetleri."
};

export default function ConsultancyPage() {
  return (
    <>
      <PageHero
        eyebrow="Danışmanlık Hizmetleri"
        title="Hukuki ihtiyaçlara göre yapılandırılmış kapsamlı destek"
        description="Her hizmet alanında amaç; olayın hukuki niteliğini doğru belirlemek, belge ve süreleri dikkatle yönetmek ve müvekkile dosyasına uygun bir yol haritası sunmaktır."
      />
      <section className="bg-ink py-20">
        <div className="container-premium grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
