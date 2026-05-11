import type { Metadata } from "next";
import { Upload } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { ServiceDetail } from "@/components/service-detail";
import { serviceDetailPages } from "@/lib/service-details";

const page = serviceDetailPages["deger-kaybi-hesaplama"];

export const metadata: Metadata = {
  title: page.title,
  description: page.heroDescription
};

const fields = [
  "Ad Soyad",
  "Telefon",
  "E-posta",
  "Araç marka/model",
  "Araç yılı",
  "Kaza tarihi",
  "Hasar tutarı",
  "Karşı taraf kusur oranı"
];

export default function ValueLossPage() {
  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.heroDescription}
      />
      <section className="bg-ink py-20">
        <div className="container-premium grid gap-10 lg:grid-cols-[1.1fr_.9fr]">
          <form className="glass-panel grid gap-5 p-6 md:grid-cols-2 md:p-8">
            {fields.map((field) => (
              <label key={field} className="block">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-champagne/85">
                  {field}
                </span>
                <input
                  type={field.includes("tarihi") ? "date" : field === "E-posta" ? "email" : "text"}
                  placeholder={field}
                  className="h-12 w-full border border-champagne/18 bg-black/50 px-4 text-sm outline-none transition placeholder:text-white/32 focus:border-champagne"
                />
              </label>
            ))}
            <label className="block md:col-span-2">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-champagne/85">
                Açıklama
              </span>
              <textarea
                rows={5}
                placeholder="Kaza ve hasar sürecine ilişkin kısa açıklama"
                className="w-full border border-champagne/18 bg-black/50 px-4 py-3 text-sm outline-none transition placeholder:text-white/32 focus:border-champagne"
              />
            </label>
            <div className="md:col-span-2">
              <div className="flex min-h-32 flex-col items-center justify-center border border-dashed border-champagne/45 bg-white p-6 text-center">
                <Upload className="h-7 w-7 text-champagne" aria-hidden="true" />
                <p className="mt-3 text-sm font-medium text-ink">Dosya veya fotoğraf yükleme alanı</p>
                <p className="mt-1 text-xs text-ink/50">Ruhsat, kaza tutanağı, ekspertiz veya hasar fotoğrafı</p>
              </div>
            </div>
            <button
              type="button"
              className="min-h-12 bg-champagne px-6 text-sm font-semibold text-black transition hover:bg-white md:col-span-2"
            >
              Ön Değerlendirme Talebi Gönder
            </button>
          </form>

          <aside className="premium-card h-fit p-8">
            <h2 className="font-serif-display text-4xl font-semibold text-ink">Bilgilendirme</h2>
            <p className="mt-5 text-sm leading-8 text-ink/66">
              Bu hesaplama ön bilgilendirme amaçlıdır. Kesin değerlendirme dosya içeriği ve uzman incelemesi
              sonucunda yapılır.
            </p>
            <div className="mt-8 gold-rule" />
            <p className="mt-6 text-sm leading-7 text-ink/58">
              Araç değer kaybı incelemesinde araç yaşı, kilometre, hasarın niteliği, değişen veya onarılan parçalar,
              kusur oranı ve sigorta süreci birlikte değerlendirilir.
            </p>
          </aside>
        </div>
      </section>
      <ServiceDetail
        title={page.title}
        description={page.description}
        supportItems={page.supportItems}
        processSteps={page.processSteps}
        situations={page.situations}
        documents={page.documents}
        faqs={page.faqs}
        emphasis={page.emphasis}
      />
    </>
  );
}
