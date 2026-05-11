import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ServiceDetail } from "@/components/service-detail";
import { serviceDetailPages } from "@/lib/service-details";

const page = serviceDetailPages["hukuksal-destek"];

export const metadata: Metadata = {
  title: page.title,
  description: page.heroDescription
};

export default function LegalSupportPage() {
  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.heroDescription}
      />
      <ServiceDetail
        title="Hukuksal Destek"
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
