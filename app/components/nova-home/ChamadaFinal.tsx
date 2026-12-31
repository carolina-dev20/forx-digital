import WhatsAppLink from "@/app/components/WhatsAppLink";
import type { Locale } from "@/app/i18n";
import type { WhatsAppContext } from "@/app/lib/whatsapp-message";
import { TEXTOS, type TextosFinal } from "./textos";

export default function ChamadaFinal({
  lang,
  textos: t = TEXTOS[lang].final,
  origem = "home_final_diagnostico",
  contexto = "agendar",
}: {
  lang: Locale;
  textos?: TextosFinal;
  /** Origem do botão de WhatsApp na medição. */
  origem?: string;
  contexto?: WhatsAppContext;
}) {
  return (
    <section id="contato" className="mx-auto w-full max-w-[1680px] px-5 md:px-8 lg:px-14 py-11 lg:py-[72px]">
      <div className="revela flex flex-col gap-5 rounded-[18px] bg-[linear-gradient(20deg,var(--color-amarelo)_45%,var(--color-agua)_100%)] px-5 py-7 text-fundo [--foco:var(--color-fundo)] lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-10 lg:py-11">
        <div className="flex flex-col gap-3">
          <h2 className="text-[25px] leading-[1.15] font-medium tracking-[-0.03em] lg:text-[32px]">
            {t.titulo[0]}
            <br />
            {t.titulo[1]}
          </h2>
          {t.apoio && <p className="max-w-[620px] text-[16px] leading-normal lg:text-[18px]">{t.apoio}</p>}
        </div>
        <WhatsAppLink
          source={origem}
          context={contexto}
          className="vivo flex min-h-12 shrink-0 items-center justify-center rounded-full bg-fundo px-6 text-[16px] font-semibold text-white hover:bg-cartao-3"
        >
          {TEXTOS[lang].agendar}
        </WhatsAppLink>
      </div>
    </section>
  );
}
