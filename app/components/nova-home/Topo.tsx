import { Check, Globe, Megaphone, Users, type LucideIcon } from "lucide-react";

import WhatsAppLink from "@/app/components/WhatsAppLink";
import { htmlLang, type Locale } from "@/app/i18n";
import type { WhatsAppContext } from "@/app/lib/whatsapp-message";
import { avaliacoesGoogle } from "./google";
import { TEXTOS, type TextosTopo } from "./textos";

const ICONES = [Megaphone, Globe, Users, Check];

/** Topo da home; /clinicas usa o mesmo, com outros textos, ícones e origem. */
export default function Topo({
  lang,
  textos: t = TEXTOS[lang].topo,
  icones = ICONES,
  ancora = "#projetos",
  origem = "home_topo_diagnostico",
  contexto = "agendar",
}: {
  lang: Locale;
  textos?: TextosTopo;
  /** Um ícone por passo. */
  icones?: LucideIcon[];
  /** Destino do botão com contorno. */
  ancora?: string;
  /** Origem do botão de WhatsApp na medição. */
  origem?: string;
  contexto?: WhatsAppContext;
}) {
  const google = avaliacoesGoogle();
  const nota = google.nota.toLocaleString(htmlLang[lang], { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  return (
    <section
      id="inicio"
      className="mx-auto grid w-full max-w-[1680px] gap-8 px-5 md:px-8 lg:px-14 pt-8 pb-6 md:pt-12 lg:min-h-[min(calc(100svh-72px),760px)] lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-12 lg:py-10 xl:gap-16"
    >
      <div className="flex flex-col items-start gap-[18px] xl:gap-6">
        <h1 className="text-[clamp(27px,7.8vw,31px)] leading-[1.15] font-medium tracking-[-0.03em] md:text-[36px] lg:text-[clamp(32px,3.3vw,60px)]">
          {/* Cada frase quebra em linhas parecidas, sem palavra sozinha no fim. */}
          <span className="block text-balance">
            {t.titulo}
            {t.destaque && (
              <>
                {" "}
                <span className="bg-[linear-gradient(90deg,var(--color-amarelo)_15%,var(--color-agua)_100%)] bg-clip-text text-transparent">
                  {t.destaque}
                </span>
              </>
            )}
          </span>
          {t.titulo2 && <> <span className="block text-balance">{t.titulo2}</span></>}
        </h1>
        <p className="max-w-[540px] text-[16px] leading-normal text-apoio xl:text-[20px]">{t.apoio}</p>
        <div className="mt-1 flex w-full gap-2.5 max-[359px]:flex-wrap sm:w-auto">
          <WhatsAppLink
            source={origem}
            context={contexto}
            className="flex min-h-[46px] xl:min-h-[52px] grow items-center justify-center rounded-full bg-amarelo px-3 text-[15px] font-semibold xl:text-[17px] whitespace-nowrap text-fundo hover:bg-white sm:px-6"
          >
            {TEXTOS[lang].agendar}
          </WhatsAppLink>
          <a
            href={ancora}
            className="flex min-h-[46px] xl:min-h-[52px] items-center justify-center rounded-full border border-borda-botao px-[18px] text-[15px] font-medium xl:text-[17px] whitespace-nowrap text-white hover:border-agua hover:text-agua max-[359px]:grow sm:px-6"
          >
            {t.secundario}
          </a>
        </div>
        <p className="text-[14px] text-apoio xl:text-[16px]">
          <span className="font-semibold text-amarelo">{t.nota(nota)}</span>
          {t.avaliacoes(google.total)}
        </p>
      </div>

      {/* CAMINHO DO CLIENTE: quatro linhas baixas e iguais, do anúncio à venda */}
      <figure className="flex flex-col gap-2.5">
        <ol className="caminho flex flex-col gap-1.5 xl:gap-2.5">
          {t.passos.map((passo, i) => {
            const Icone = icones[i];
            const venda = i === t.passos.length - 1;
            return (
              <li
                key={passo.nome}
                className={`flex min-h-[52px] items-center gap-2.5 rounded-xl px-3 sm:gap-3 sm:px-4 xl:min-h-[72px] xl:gap-4 xl:rounded-2xl xl:px-6 py-2 ${
                  venda
                    ? "bg-[linear-gradient(90deg,var(--color-amarelo)_45%,var(--color-agua)_100%)] text-fundo"
                    : "bg-cartao-2"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`flex size-7 shrink-0 items-center justify-center rounded-lg sm:size-8 xl:size-11 xl:rounded-xl ${
                    venda ? "bg-fundo text-amarelo" : "bg-agua text-fundo"
                  }`}
                >
                  <Icone strokeWidth={venda ? 2.6 : 2} className="size-[17px] xl:size-[22px]" />
                </span>
                <span className="flex min-w-0 grow flex-wrap items-baseline justify-between gap-x-3">
                  <span className="text-[15px] font-semibold xl:text-[19px]">{passo.nome}</span>
                  <span className={`text-[13px] sm:text-[14px] xl:text-[17px] ${venda ? "" : "text-apoio"}`}>{passo.texto}</span>
                </span>
              </li>
            );
          })}
        </ol>
        <figcaption className="text-[12px] text-discreto xl:text-[13px]">{t.legenda}</figcaption>
      </figure>
    </section>
  );
}
