import WhatsAppLink from "@/app/components/WhatsAppLink";
import type { Locale } from "@/app/i18n";
import { TEXTOS } from "./textos";

export default function ChamadaFinal({ lang }: { lang: Locale }) {
  const { final: t, agendar } = TEXTOS[lang];

  return (
    <section id="contato" className="mx-auto w-full max-w-[1280px] px-3 pb-12 lg:px-6 lg:pb-24">
      <div className="flex flex-col gap-7 rounded-[20px] bg-[linear-gradient(20deg,var(--color-amarelo)_45%,var(--color-agua)_100%)] px-[22px] py-9 text-fundo [--foco:var(--color-fundo)] lg:flex-row lg:items-end lg:justify-between lg:gap-10 lg:rounded-[28px] lg:px-14 lg:py-[72px]">
        <h2 className="text-[clamp(36px,10.7vw,42px)] leading-[1.03] font-medium tracking-[-0.04em] lg:text-[clamp(48px,5vw,72px)]">
          {t.titulo[0]}
          <br />
          {t.titulo[1]}
        </h2>
        <WhatsAppLink
          source="home_final_diagnostico"
          context="agendar"
          className="flex min-h-[58px] shrink-0 items-center justify-center rounded-full bg-fundo px-[30px] text-[18px] font-semibold text-white hover:bg-cartao-3"
        >
          {agendar}
        </WhatsAppLink>
      </div>
    </section>
  );
}
