"use client";

import { useState } from "react";
import { Check, ChevronDown, Globe, MapPin, MessageCircle, Search, Star } from "lucide-react";

import type { getCases } from "@/data/cases";
import type { Dict } from "../../i18n";
import { useLang } from "../LangProvider";
import WhatsAppLink from "../WhatsAppLink";
import { d } from "../scenes/blocks";
import s from "../scenes/scenes.module.css";
import { CaseTelas, LINK, METRIC_ICONS, MIN_REVIEWS, PORTFOLIO_TEXT, PRIMARY, mapsUrl } from "./PortfolioCard";

const TEXT: Dict<{ etapas: [string, string, string]; busca: string; mais: string; menos: string }> = {
  pt: { etapas: ["Antes", "O que fizemos", "Agora"], busca: "Aparece na busca local do Google", mais: "Ver tudo o que fizemos", menos: "Fechar a lista" },
  en: { etapas: ["Before", "What we did", "Now"], busca: "Shows up in Google local search", mais: "See everything we did", menos: "Close the list" },
  es: { etapas: ["Antes", "Lo que hicimos", "Ahora"], busca: "Aparece en la búsqueda local de Google", mais: "Ver todo lo que hicimos", menos: "Cerrar la lista" },
};

/** Ponto de cada etapa: vazio, verde-água e amarelo. */
const PONTOS = [
  "border-2 border-[#6b6f6d] bg-[var(--surface,#161616)]",
  "bg-agua",
  "bg-amarelo",
];
const ROTULOS = ["text-[var(--fg-2)]", "text-agua", "text-amarelo"];

/**
 * Case da página /cases: imagens, nome e números em cima; embaixo, uma linha do tempo
 * com Antes, O que fizemos e Agora (deitada no computador, em pé no celular).
 */
export default function CaseHistoria({
  item,
  index,
}: {
  item: ReturnType<typeof getCases>[number];
  index: number;
}) {
  const lang = useLang();
  const t = PORTFOLIO_TEXT[lang];
  const { etapas, busca, mais, menos } = TEXT[lang];
  const [aberto, setAberto] = useState(false);
  const listaId = `${item.slug}-lista`;

  // metricas: a 1ª é a nota, a 2ª é a quantidade de avaliações (data/cases.ts).
  const numeros = [
    ...(item.metricas ?? [])
      .map((m, i) => ({ icone: METRIC_ICONS[i] ?? Star, valor: m.valor, legenda: m.legenda }))
      .filter((m, i) => i !== 1 || Number(m.valor) >= MIN_REVIEWS),
    ...(item.google ? [{ icone: Search, valor: "", legenda: busca }] : []),
  ];

  return (
    <article
      id={item.slug}
      aria-labelledby={`${item.slug}-titulo`}
      className={`${s.fade} min-w-0 scroll-mt-24 rounded-[22px] border border-[var(--panel-line)] bg-[var(--surface,#161616)] p-4 max-lg:translate-none! max-lg:opacity-100! sm:p-6 lg:p-8`}
      data-fade
      style={d(0.08 * index)}
    >
      <div className="grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center lg:gap-10">
        <CaseTelas item={item} className="" />

        <div className="flex min-w-0 flex-col">
          <p className="text-[14px] leading-[1.4] text-[var(--fg-2)]">
            {[item.segmento, item.cidade].filter(Boolean).join(", ")}
          </p>
          <h3
            id={`${item.slug}-titulo`}
            className="mt-1 text-[24px] leading-[1.15] font-medium tracking-[-0.03em] text-[var(--fg)] lg:text-[30px]"
          >
            {item.cliente}
            {item.nomeComercial && (
              <span className="block text-[17px] font-normal text-[var(--fg-2)] lg:text-[19px]">{item.nomeComercial}</span>
            )}
          </h3>
          <p className="mt-2 text-[16px] leading-[1.5] text-[var(--fg-2)]">{item.tipoProjeto}</p>

          {numeros.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {numeros.map(({ icone: Icone, valor, legenda }) => (
                <li key={legenda} className="flex items-center gap-2 text-[14px] leading-[1.35] text-[var(--fg-2)]">
                  <Icone size={16} className="shrink-0 text-amarelo" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-[var(--fg)]">{valor}</strong>{valor && " "}
                    {legenda}
                  </span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1">
            <WhatsAppLink source={`case_${item.slug.replace(/-/g, "_")}`} className={`${PRIMARY} min-h-11!`}>
              <MessageCircle size={15} aria-hidden="true" />
              {t.quote}
            </WhatsAppLink>
            <a href={item.url} target="_blank" rel="noopener noreferrer" className={`${LINK} min-h-11! text-[14px]!`}>
              <Globe size={15} aria-hidden="true" />
              {t.visit}
              <span className="sr-only">{t.visitSr(item.cliente)}</span>
            </a>
            {item.google && (
              <a
                href={mapsUrl(item.cliente, item.cidade)}
                target="_blank"
                rel="noopener noreferrer"
                className={`${LINK} min-h-11! text-[14px]!`}
              >
                <MapPin size={15} aria-hidden="true" />
                {t.maps}
                <span className="sr-only">{t.mapsSr(item.cliente)}</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* LINHA DO TEMPO */}
      <ol data-partes className="mt-7 grid lg:mt-9 lg:grid-cols-3">
        {[item.resumo.antes, item.resumo.feito, item.resumo.agora].map((texto, i) => (
          <li key={etapas[i]} className="relative min-w-0 pb-6 pl-8 last:pb-0 lg:pt-8 lg:pr-8 lg:pb-0 lg:pl-0 lg:last:pr-0">
            {/* Traço até a próxima etapa */}
            {i < 2 && (
              <span
                aria-hidden="true"
                className="absolute top-3 bottom-[-12px] left-[7px] w-px bg-linha-3 lg:top-[7px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto"
              />
            )}
            <span aria-hidden="true" className={`absolute top-1 left-0 size-[15px] rounded-full lg:top-0 ${PONTOS[i]}`} />
            <h4 className={`text-[15px] leading-[1.4] font-semibold ${ROTULOS[i]}`}>{etapas[i]}</h4>
            <p className={`mt-1.5 text-[16px] leading-[1.5] ${i === 2 ? "text-[var(--fg)]" : "text-[var(--fg-2)]"}`}>{texto}</p>
          </li>
        ))}
      </ol>

      {/* LISTA COMPLETA */}
      <button
        type="button"
        onClick={() => setAberto((v) => !v)}
        aria-expanded={aberto}
        aria-controls={listaId}
        className="mt-4 inline-flex min-h-11 cursor-pointer items-center gap-1.5 text-[14px] font-medium text-[var(--fg-2)] hover:text-[var(--fg)]"
      >
        {aberto ? menos : mais}
        <ChevronDown size={16} className={`transition-transform ${aberto ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      <ul id={listaId} hidden={!aberto} className="mt-1 gap-x-8 gap-y-2.5 not-[[hidden]]:grid lg:grid-cols-2">
        {item.oQueFizemos.map((passo) => (
          <li key={passo} className="flex items-start gap-2.5 text-[15px] leading-[1.45] text-[var(--fg)]">
            <Check size={16} strokeWidth={2.5} aria-hidden="true" className="mt-[3px] shrink-0 text-agua" />
            {passo}
          </li>
        ))}
      </ul>
    </article>
  );
}
