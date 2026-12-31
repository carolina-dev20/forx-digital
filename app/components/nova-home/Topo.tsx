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
      className="mx-auto flex w-full max-w-[1120px] flex-col items-center gap-9 px-5 pt-10 pb-8 text-center md:pt-14 lg:gap-11 lg:px-6 lg:pt-16 lg:pb-10"
    >
      <div className="flex w-full flex-col items-center gap-5">
        <h1 className="text-[clamp(30px,8.7vw,36px)] leading-[1.12] font-medium tracking-[-0.035em] md:text-[44px] lg:text-[52px]">
          {/* Cada frase quebra em linhas parecidas, sem palavra sozinha no fim. */}
          <span className="block text-balance">
            {t.titulo}{" "}
            <span className="bg-[linear-gradient(90deg,var(--color-amarelo)_15%,var(--color-agua)_100%)] bg-clip-text text-transparent">
              {t.destaque}
            </span>
          </span>{" "}
          <span className="block text-balance">{t.titulo2}</span>
        </h1>
        <p className="max-w-[540px] text-[16px] leading-normal text-balance text-apoio lg:text-[18px]">{t.apoio}</p>
        <div className="mt-1 flex w-full justify-center gap-2.5 max-[359px]:flex-wrap lg:gap-3">
          <WhatsAppLink
            source="home_topo_diagnostico"
            context="agendar"
            className="flex min-h-12 grow items-center justify-center rounded-full bg-amarelo px-3 text-[16px] font-semibold whitespace-nowrap text-fundo hover:bg-white sm:grow-0 sm:px-6"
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

      {/* CAMINHO DO CLIENTE: quatro cartões iguais, do anúncio à venda (2 x 2 no celular) */}
      <figure className="flex w-full flex-col gap-3">
        <ol className="grid auto-rows-fr grid-cols-2 gap-2.5 text-left lg:grid-cols-4 lg:gap-4">
          {t.passos.map((passo, i) => {
            const Icone = ICONES[i];
            const venda = i === t.passos.length - 1;
            return (
              <li
                key={passo.nome}
                className={`flex min-w-0 flex-col gap-2.5 rounded-2xl p-4 lg:p-5 ${
                  venda
                    ? "bg-[linear-gradient(20deg,var(--color-amarelo)_45%,var(--color-agua)_100%)] text-fundo"
                    : "bg-cartao-2"
                }`}
              >
                <span className="flex items-center gap-2.5 text-[16px] leading-tight font-semibold lg:text-[17px]">
                  <Icone
                    size={20}
                    strokeWidth={venda ? 2.6 : 1.8}
                    aria-hidden="true"
                    className={`shrink-0 ${venda ? "" : "text-agua"}`}
                  />
                  {passo.nome}
                </span>
                <span className={`text-[14px] leading-[1.4] lg:text-[15px] ${venda ? "" : "text-apoio"}`}>
                  {passo.texto}
                </span>
              </li>
            );
          })}
        </ol>
        <figcaption className="text-[13px] text-discreto">{t.legenda}</figcaption>
      </figure>
    </section>
  );
}
