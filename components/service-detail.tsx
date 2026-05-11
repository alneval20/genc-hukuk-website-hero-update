import { AlertCircle, CheckCircle2, FileText, ListChecks, Scale } from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { Faq } from "@/components/faq";
import { SectionHeading } from "@/components/section-heading";

export type DetailCard = {
  title: string;
  description: string;
};

export type ServiceFaq = {
  q: string;
  a: string;
};

const defaultProcess = [
  "Ön görüşme ile uyuşmazlığın konusu, taraflar, belgeler ve süreler belirlenir.",
  "Dosya içeriği hukuki ve usuli yönden incelenerek eksik belgeler tespit edilir.",
  "Başvuru, arabuluculuk, dava veya takip yolları dosyaya göre değerlendirilir.",
  "Seçilen yol doğrultusunda başvuru evrakları hazırlanır ve süreç takip edilir.",
  "Müvekkil, dosyanın aşamaları ve ihtiyaç duyulan belgeler hakkında düzenli bilgilendirilir."
];

const defaultSituations = [
  "Uyuşmazlık doğmadan önce hukuki risklerin görülmesi gerektiğinde",
  "Başvuru, dava, takip veya arabuluculuk sürecine hazırlanırken",
  "Karşı taraf bildirimi, ihtarname, ödeme emri veya dava dilekçesi alındığında",
  "Mevcut belgelerin hukuki sonuçları konusunda değerlendirme gerektiğinde"
];

const defaultDocuments = [
  "Kimlik ve iletişim bilgileri",
  "Uyuşmazlığa konu sözleşme, tutanak, rapor, fatura veya yazışmalar",
  "Karşı taraftan gelen ihtar, cevap, ödeme emri veya dava evrakı",
  "Varsa daha önce yapılan başvurular, ödemeler ve resmi kurum kayıtları"
];

function toCard(item: string | DetailCard): DetailCard {
  if (typeof item === "string") {
    return {
      title: item,
      description: "Bu başlık, dosyanın niteliği ve mevcut belgeler dikkate alınarak hukuki değerlendirmeye dahil edilir."
    };
  }

  return item;
}

function CardGrid({
  items,
  icon: Icon = CheckCircle2
}: {
  items: readonly (string | DetailCard)[];
  icon?: typeof CheckCircle2;
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map((item) => {
        const card = toCard(item);

        return (
          <article key={card.title} className="premium-card p-5 transition hover:-translate-y-0.5">
            <div className="flex gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-champagne/24 bg-champagne/10 text-champagne">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-ink">{card.title}</h3>
                <p className="mt-2 text-sm leading-7 text-ink/64">{card.description}</p>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function ServiceDetail({
  title,
  description,
  supportItems,
  processSteps = defaultProcess,
  situations = defaultSituations,
  documents = defaultDocuments,
  faqs,
  emphasis
}: {
  title: string;
  description: string;
  supportItems: readonly (string | DetailCard)[];
  processSteps?: readonly string[];
  situations?: readonly (string | DetailCard)[];
  documents?: readonly (string | DetailCard)[];
  faqs?: readonly ServiceFaq[];
  emphasis?: readonly string[];
}) {
  return (
    <>
      <section className="bg-ink py-16 md:py-20">
        <div className="container-premium grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <SectionHeading
            eyebrow="Genel Bakış"
            title={`${title} kapsamında dosya odaklı hukuki değerlendirme`}
            description={description}
          />
          <div className="premium-card p-6 md:p-8">
            <p className="text-base leading-8 text-ink/68">
              Hukuki süreçlerde doğru adımın belirlenebilmesi için olay örgüsü, belge içeriği, süreler ve tarafların
              pozisyonu birlikte değerlendirilir. Genç Hukuk, her dosyada ön inceleme, risk analizi ve uygulanabilir
              başvuru yollarını resmi ve ölçülü bir yaklaşımla ele alır.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {(emphasis ?? ["Dosya analizi", "Hukuki yol haritası", "Süreç takibi"]).map((item) => (
                <div key={item} className="border border-champagne/18 bg-champagne/10 px-4 py-3 text-sm font-semibold text-ink">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-16 md:py-20">
        <div className="container-premium grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Destek Kapsamı"
            title="Bu alanda nasıl destek sağlıyoruz?"
            description="Süreç yalnızca tek bir dilekçe veya başvuru ile sınırlı görülmez; belge hazırlığı, usuli süreler, müzakere, arabuluculuk ve dava ihtimalleri birlikte planlanır."
          />
          <CardGrid items={supportItems} icon={Scale} />
        </div>
      </section>

      <section className="bg-ink py-16 md:py-20">
        <div className="container-premium grid gap-12 lg:grid-cols-[.78fr_1.22fr]">
          <SectionHeading
            eyebrow="Süreç Yönetimi"
            title={`${title} sürecinde izlenen temel adımlar`}
            description="Aşağıdaki akış genel bilgilendirme niteliğindedir. Her dosya kendi belgeleri, süreleri, taraf ilişkileri ve hukuki niteliği içinde ayrıca değerlendirilir."
          />
          <div className="grid gap-4">
            {processSteps.map((step, index) => (
              <div key={step} className="premium-card flex gap-5 p-5 transition hover:-translate-y-0.5">
                <span className="font-serif-display text-3xl font-semibold text-gold">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="pt-1 text-sm leading-7 text-ink/70">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-16 md:py-20">
        <div className="container-premium grid gap-12 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <SectionHeading
              eyebrow="Başvuru Durumları"
              title="Hangi durumlarda başvurabilirsiniz?"
              description="Başvuru için uyuşmazlığın tamamen büyümesini beklemek çoğu zaman doğru değildir. Erken hukuki değerlendirme, belge kaybı ve süre riski gibi sorunların önüne geçmeye yardımcı olur."
            />
            <div className="mt-8">
              <CardGrid items={situations} icon={AlertCircle} />
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="Belgeler ve Dikkat Edilecekler"
              title="Hazırlık aşamasında önem taşıyan başlıklar"
              description="Dosya incelemesinin sağlıklı yapılabilmesi için eldeki evrakların eksiksiz paylaşılması ve olay tarihleriyle birlikte açıklanması gerekir."
            />
            <div className="mt-8">
              <CardGrid items={documents} icon={FileText} />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink py-16 md:py-20">
        <div className="container-premium grid gap-12 lg:grid-cols-[.78fr_1.22fr]">
          <div>
            <SectionHeading
              eyebrow="Sık Sorulan Sorular"
              title="Başvuru öncesi bilinmesi gerekenler"
              description="Yanıtlar genel bilgilendirme niteliğindedir; kesin değerlendirme dosya içeriği incelendikten sonra yapılır."
            />
            <div className="mt-8 flex items-center gap-3 text-sm text-ink/64">
              <ListChecks className="h-5 w-5 text-gold" aria-hidden="true" />
              Süreç, belgeler ve başvuru yolu dosyaya göre planlanır.
            </div>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
