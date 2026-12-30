import { Check, Globe, Megaphone, Users } from "lucide-react";

import WhatsAppLink from "@/app/components/WhatsAppLink";
import { htmlLang, type Locale } from "@/app/i18n";
import { avaliacoesGoogle } from "./google";
import { TEXTOS } from "./textos";

const ICONES = [Megaphone, Globe, Users, Check];

export default function Topo({ lang }: { lang: Locale }) {
  const { topo: t, agendar } = TEXTOS[lang];
  const google = avaliacoesGoogle();
  const nota = google.nota.toLocaleString(htmlLang[lang], { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  return (
    <section
      id="inicio"
      className="mx-auto grid w-full max-w-[1120px] gap-9 px-5 pt-9 pb-8 md:pt-12 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-6 lg:py-[72px]"
    >
      <div className="flex flex-col items-start gap-5 lg:gap-6">
        <h1 className="text-[clamp(30px,8.7vw,36px)] leading-[1.1] font-medium tracking-[-0.035em] text-balance md:text-[44px] xl:text-[50px]">
          {t.titulo}{" "}
          <span className="bg-[linear-gradient(90deg,var(--color-amarelo)_15%,var(--color-agua)_100%)] bg-clip-text text-transparent">
            {t.destaque}
          </span>
          <br />
          {t.titulo2}
        </h1>
        <p className="max-w-[460px] text-[16px] leading-normal text-apoio lg:text-[18px]">{t.apoio}</p>
        <div className="flex w-full gap-2.5 max-[359px]:flex-wrap sm:w-auto lg:gap-3">
          <WhatsAppLink
            source="home_topo_diagnostico"
            context="agendar"
            className="flex min-h-12 grow items-center justify-center rounded-full bg-amarelo px-3 text-[16px] font-semibold whitespace-nowrap text-fundo hover:bg-white sm:px-6"
          >
            {agendar}
          </WhatsAppLink>
          <a
            href="#projetos"
            className="flex min-h-12 items-center justify-center rounded-full border border-borda-botao px-[18px] text-[16px] font-medium whitespace-nowrap text-white hover:border-white max-[359px]:grow sm:px-6"
          >
            {t.projetos}
          </a>
        </div>
        <p className="text-[15px] text-apoio">
          <span className="font-semibold text-amarelo">{t.nota(nota)}</span>
          {t.avaliacoes(google.total)}
        </p>
      </div>

      {/* CAMINHO DO CLIENTE: quatro passos do mesmo tamanho, do anúncio à venda */}
      <figure className="flex flex-col gap-3">
        <ol className="flex flex-col gap-2 rounded-[20px] border border-linha-1 bg-fundo-alt p-2.5 lg:p-3">
          {t.passos.map((passo, i) => {
            const Icone = ICONES[i];
            const venda = i === t.passos.length - 1;
            return (
              <li
                key={passo.nome}
                className={`flex min-h-[68px] items-center gap-4 rounded-xl px-4 py-3 lg:min-h-[80px] ${
                  venda
                    ? "bg-[linear-gradient(90deg,var(--color-amarelo)_45%,var(--color-agua)_100%)] text-fundo"
                    : "bg-cartao-3"
                }`}
              >
                <span
                  className={`flex size-10 shrink-0 items-center justify-center rounded-full bg-fundo ${
                    venda ? "text-amarelo" : "text-agua"
                  }`}
                >
                  <Icone size={18} strokeWidth={venda ? 2.6 : 1.8} aria-hidden="true" />
                </span>
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="text-[16px] leading-tight font-semibold lg:text-[17px]">{passo.nome}</span>
                  <span className={`text-[14px] leading-snug lg:text-[15px] ${venda ? "" : "text-apoio"}`}>
                    {passo.texto}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
        <figcaption className="px-1 text-[13px] text-discreto">{t.legenda}</figcaption>
      </figure>
    </section>
  );
}
