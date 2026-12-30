import type { ReactNode } from "react";

import WhatsAppLink from "@/app/components/WhatsAppLink";
import { htmlLang, type Locale } from "@/app/i18n";
import { avaliacoesGoogle } from "./google";
import { TEXTOS } from "./textos";

/** Degrau do caminho do cliente. */
function Degrau({ className, children }: { className: string; children: ReactNode }) {
  return (
    <li
      className={`flex min-w-0 flex-col justify-between gap-2.5 rounded-[14px] px-1.5 pt-3 pb-2.5 min-[380px]:px-2 lg:gap-[18px] lg:rounded-[18px] lg:p-[22px] ${className}`}
    >
      {children}
    </li>
  );
}

const NOME = "text-[15px] font-medium lg:text-[20px]";

export default function Topo({ lang }: { lang: Locale }) {
  const { topo: t, agendar } = TEXTOS[lang];
  const google = avaliacoesGoogle();
  const nota = google.nota.toLocaleString(htmlLang[lang], { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  return (
    <section
      id="inicio"
      className="mx-auto flex w-full max-w-[1280px] flex-col gap-[18px] px-5 pt-[34px] pb-[22px] lg:min-h-[819px] lg:gap-9 lg:px-6 lg:pt-[72px] lg:pb-12"
    >
      <h1 className="text-[clamp(36px,11vw,43px)] leading-[1.07] font-medium tracking-[-0.035em] md:text-[clamp(43px,5.7vw,82px)] md:leading-[1.06]">
        {t.titulo}{" "}
        <span className="bg-[linear-gradient(90deg,var(--color-amarelo)_15%,var(--color-agua)_100%)] bg-clip-text text-transparent">
          {t.destaque}
        </span>
        <br />
        {t.titulo2}
      </h1>

      <div className="flex flex-col gap-[18px] lg:flex-row lg:items-end lg:justify-between lg:gap-8">
        <p className="max-w-[540px] text-[18px] leading-normal text-apoio lg:text-[21px]">{t.apoio}</p>
        <div className="flex flex-col gap-[18px] lg:gap-4">
          <div className="flex gap-2.5 max-[359px]:flex-wrap lg:gap-3">
            <WhatsAppLink
              source="home_topo_diagnostico"
              context="agendar"
              className="flex min-h-[54px] grow items-center justify-center rounded-full bg-amarelo px-3 text-[17px] font-semibold whitespace-nowrap text-fundo hover:bg-white sm:grow-0 sm:px-7 lg:min-h-14 lg:text-[18px]"
            >
              {agendar}
            </WhatsAppLink>
            <a
              href="#projetos"
              className="flex min-h-[54px] items-center justify-center rounded-full border border-borda-botao px-[18px] text-[17px] font-medium whitespace-nowrap text-white hover:border-white max-[359px]:grow sm:px-7 lg:min-h-14 lg:text-[18px]"
            >
              {t.projetos}
            </a>
          </div>
          <p className="text-[16px] text-apoio">
            <span className="font-semibold text-amarelo">{t.nota(nota)}</span>
            {t.avaliacoes(google.total)}
          </p>
        </div>
      </div>

      {/* CAMINHO DO CLIENTE: quatro degraus lado a lado em todas as telas (textos curtos abaixo de 1024 px) */}
      <figure className="mt-auto flex flex-col gap-[18px] lg:gap-4">
        <ol className="grid grid-cols-[1fr_1fr_1fr_1.4fr] items-end gap-1.5 md:gap-3 lg:grid-cols-4">
          <Degrau className="min-h-[116px] bg-cartao-1 lg:min-h-[176px]">
            <p className={NOME}>{t.anuncio.nome}</p>
            <div className="flex flex-col gap-[3px] text-[13px] leading-tight lg:hidden">
              <span className="text-discreto">Google</span>
              <span className="text-agua">{t.anuncio.curto}</span>
            </div>
            <div className="hidden flex-col gap-[5px] text-[15px] leading-[1.4] lg:flex">
              <span className="text-discreto">{t.anuncio.rotulo}</span>
              <span className="text-[17px] text-agua">{t.anuncio.titulo}</span>
              <span className="text-apoio">{t.anuncio.texto}</span>
            </div>
          </Degrau>

          <Degrau className="min-h-[158px] bg-cartao-2 lg:min-h-[220px]">
            <p className={NOME}>{t.site.nome}</p>
            <div className="flex flex-col gap-[9px] rounded-lg bg-fundo px-1.5 py-[9px] text-[13px] leading-tight lg:hidden">
              <span>{t.site.curto}</span>
              <span className="rounded-full bg-white py-[5px] text-center text-[12px] font-semibold text-fundo">
                {t.site.botaoCurto}
              </span>
            </div>
            <div className="hidden flex-col items-start gap-3 rounded-[10px] bg-fundo p-4 lg:flex">
              <span className="text-[14px] text-discreto">{t.site.endereco}</span>
              <span className="text-[18px] leading-tight">{t.site.titulo}</span>
              <span className="rounded-full bg-white px-3.5 py-[7px] text-[14px] font-semibold text-fundo">
                {t.site.botao}
              </span>
            </div>
          </Degrau>

          <Degrau className="min-h-[200px] bg-cartao-3 lg:min-h-[264px]">
            <p className={NOME}>{t.crm.nome}</p>
            <div className="flex flex-col gap-[5px] text-[12px] lg:gap-2 lg:text-[14px] xl:text-[16px]">
              {t.crm.linhas.map((linha) => (
                <div
                  key={linha.hora}
                  className="rounded-md bg-fundo px-0.5 py-[7px] text-center lg:flex lg:justify-between lg:gap-2 lg:rounded-[10px] lg:px-3 lg:py-[13px] lg:text-left xl:px-3.5"
                >
                  <span className="lg:hidden">{linha.curto}</span>
                  <span className="hidden lg:inline">{linha.texto}</span>
                  <span className="hidden text-discreto lg:inline">{linha.hora}</span>
                </div>
              ))}
            </div>
          </Degrau>

          <Degrau className="min-h-[242px] bg-[linear-gradient(20deg,var(--color-amarelo)_35%,var(--color-agua)_100%)] text-fundo lg:min-h-[308px]">
            <div className="flex items-center justify-between">
              <p className="text-[15px] font-semibold lg:text-[20px]">{t.venda.nome}</p>
              <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className="size-6 lg:size-9">
                <circle cx="18" cy="18" r="18" className="fill-fundo" />
                <path
                  d="M11 18.5l5 5 9.5-11"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="stroke-amarelo"
                />
              </svg>
            </div>
            <div className="flex flex-col gap-2.5">
              <span className="text-[19px] leading-[1.05] font-medium tracking-[-0.03em] min-[380px]:text-[20px] md:text-[28px] lg:text-[36px] lg:leading-none xl:text-[42px]">
                {t.venda.titulo}
              </span>
              <span className="hidden text-[16px] leading-[1.4] lg:block">{t.venda.texto}</span>
            </div>
          </Degrau>
        </ol>
        <figcaption className="text-[13px] text-discreto lg:text-[14px]">{t.legenda}</figcaption>
      </figure>
    </section>
  );
}
