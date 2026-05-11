import { ButtonLink } from "@/components/button-link";

export function CtaBand() {
  return (
    <section className="bg-charcoal py-16">
      <div className="container-premium glass-panel p-8 md:p-12">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-champagne">Hukuki Değerlendirme</p>
            <h2 className="mt-4 font-serif-display text-4xl font-semibold text-white md:text-5xl">
              Dosyanız için profesyonel bir yol haritası oluşturun.
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/64">
              İlk görüşmede olayın hukuki çerçevesi, mevcut belgeler ve izlenebilecek başvuru yolları dosya
              özelinde değerlendirilir.
            </p>
          </div>
          <ButtonLink href="/iletisim">İletişime Geç</ButtonLink>
        </div>
      </div>
    </section>
  );
}
