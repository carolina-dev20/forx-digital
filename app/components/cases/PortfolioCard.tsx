"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  FileText,
  Globe,
  MapPin,
  MessageCircle,
  MessageSquare,
  Search,
  Star,
  type LucideIcon,
} from "lucide-react";

import type { Case } from "@/data/cases";
import CaseVisual from "./CaseVisual";
import WhatsAppLink from "../WhatsAppLink";
import { d } from "../scenes/blocks";
import s from "../scenes/scenes.module.css";
import { useHref, useLang } from "../LangProvider";
import type { Dict } from "../../i18n";

export const PORTFOLIO_TEXT: Dict<{
  title: [string, string];
  lead: string;
  visit: string;
  visitSr: (client: string) => string;
  maps: string;
  mapsSr: (client: string) => string;
  case: string;
  caseSr: (client: string) => string;
  localValue: string;
  localLabel: string;
  quote: string;
  before: string;
  done: string;
  quoteMsg: (client: string) => string;
}> = {
  pt: {
    title: ["Negócios que agora são ", "vistos, encontrados e escolhidos."],
    lead: "Transformamos presença digital em oportunidades reais de lucro.",
    visit: "Ver site",
    visitSr: (client) => ` de ${client} (abre em nova aba)`,
    maps: "Ver no Google",
    mapsSr: (client) => `: ${client} no Google Maps (abre em nova aba)`,
    case: "Ver o case",
    caseSr: (client) => ` de ${client}`,
    localValue: "Google",
    localLabel: "aparece na busca local",
    quote: "Quero um projeto assim",
    before: "Antes:",
    done: "O que fizemos",
    quoteMsg: (client) =>
      `Olá! Vi o case da ${client} no site da FORX e quero um projeto parecido para o meu negócio.`,
  },
  en: {
    title: ["Businesses that are now ", "seen, found and chosen."],
    lead: "We turn online presence into real opportunities for profit.",
    visit: "Visit website",
    visitSr: (client) => ` of ${client} (opens in a new tab)`,
    maps: "See on Google",
    mapsSr: (client) => `: ${client} on Google Maps (opens in a new tab)`,
    case: "See the case study",
    caseSr: (client) => ` of ${client}`,
    localValue: "Google",
    localLabel: "shows up in local search",
    quote: "I want a project like this",
    before: "Before:",
    done: "What we did",
    quoteMsg: (client) =>
      `Hi! I saw the ${client} case study on the FORX website and I want a similar project for my business.`,
  },
  es: {
    title: ["Negocios que ahora son ", "vistos, encontrados y elegidos."],
    lead: "Transformamos la presencia digital en oportunidades reales de ganancia.",
    visit: "Ver sitio",
    visitSr: (client) => ` de ${client} (se abre en una nueva pestaña)`,
    maps: "Ver en Google",
    mapsSr: (client) =>
      `: ${client} en Google Maps (se abre en una nueva pestaña)`,
    case: "Ver el caso",
    caseSr: (client) => ` de ${client}`,
    localValue: "Google",
    localLabel: "aparece en la búsqueda local",
    quote: "Quiero un proyecto así",
    before: "Antes:",
    done: "Lo que hicimos",
    quoteMsg: (client) =>
      `¡Hola! Vi el caso de ${client} en el sitio de FORX y quiero un proyecto similar para mi negocio.`,
  },
};

/** Ícone de cada número, na ordem de `metricas` (nota, avaliações...). */
const METRIC_ICONS: LucideIcon[] = [Star, MessageSquare];

const BUTTON =
  "inline-flex min-h-9 items-center justify-center gap-1.5 rounded-full border border-[var(--panel-line)] bg-white px-3 flex-1 text-[13px] whitespace-nowrap sm:flex-none sm:px-3.5 font-medium text-[var(--fg)]! transition-colors duration-300 hover:border-[#3b0764] hover:bg-[#3b0764] hover:text-white! focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7942E8]";

/** Busca do cliente no Google Maps (nome + cidade). */
const mapsUrl = (client: string, city?: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([client, city].filter(Boolean).join(" "))}`;

/**
 * Card largo de um projeto (modelo do portfólio da home): nome, números e botões à esquerda;
 * print do site com o Perfil da Empresa no Google à direita.
 * Na página de cases (onCasesPage), o card ganha a âncora do cliente e o botão de orçamento no WhatsApp.
 */
export default function PortfolioCard({
  item,
  index,
  onCasesPage = false,
}: {
  item: Case & { subtitulo?: string };
  index: number;
  onCasesPage?: boolean;
}) {
  const lang = useLang();
  const href = useHref();
  const t = PORTFOLIO_TEXT[lang];
  const stats = [
    ...(item.metricas ?? []).map((m, i) => ({
      icon: METRIC_ICONS[i] ?? Star,
      value: m.valor,
      label: m.legenda,
    })),
    ...(item.google
      ? [{ icon: Search, value: t.localValue, label: t.localLabel }]
      : []),
  ];

  return (
    <article
      className={`${s.fade} grid scroll-mt-24 overflow-hidden rounded-[20px] border border-[var(--panel-line)] bg-white lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]`}
      data-fade
      style={d(0.08 * index)}
    >
      {/* NOME, NÚMEROS E BOTÕES */}
      <div className="flex flex-col p-5 sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--hl)]">
          {item.segmento}
          {item.cidade && (
            <span className="text-[var(--fg-2)]"> · {item.cidade}</span>
          )}
        </p>
        <h3 className="mt-3 text-[clamp(24px,2.4vw,34px)] font-semibold leading-[1.05] tracking-[-0.04em] text-[var(--fg)]">
          {item.cliente}
        </h3>
        <p className="mt-1.5 text-[14px] text-[var(--fg-2)]">
          {item.subtitulo || item.tipoProjeto}
        </p>

        {/* MINI RESUMO DO CASE (só na página de cases) */}
        {onCasesPage && (
          <div className="mt-4 border-t border-[var(--panel-line)] pt-4">
            <p className="text-[13.5px] leading-6 text-[var(--fg-2)]">
              <strong className="font-semibold text-[var(--fg)]">{t.before}</strong> {item.antes}
            </p>
            <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={t.done}>
              {item.tags.map((tag) => (
                <li
                  key={tag}
                  className="inline-flex items-center gap-1 rounded-full bg-[#f3eefc] px-2.5 py-1 text-[12px] font-medium text-[#3b0764]"
                >
                  <Check size={12} strokeWidth={2.5} aria-hidden="true" />
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        )}

        {stats.length > 0 && (
          <ul className="mt-5 grid grid-cols-3 gap-x-3 gap-y-4 sm:gap-x-5">
            {stats.map(({ icon: Icon, value, label }) => (
              <li key={label} className="flex flex-col">
                <Icon size={16} className="text-[#7942E8]" aria-hidden="true" />
                <p className="mt-1.5 text-[clamp(20px,1.8vw,24px)] font-semibold leading-none tracking-[-0.03em] text-[var(--fg)]">
                  {value}
                </p>
                <p className="mt-1 text-[9.5px] font-medium uppercase tracking-[0.1em] sm:text-[10px] sm:tracking-[0.14em] text-[var(--fg-2)]">
                  {label}
                </p>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-5 flex flex-wrap gap-1.5 sm:gap-2">
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className={BUTTON}
          >
            <Globe size={15} className="hidden sm:block" aria-hidden="true" />
            {t.visit}
            <ArrowUpRight size={14} aria-hidden="true" />
            <span className="sr-only">{t.visitSr(item.cliente)}</span>
          </a>
          {item.google && (
            <a
              href={mapsUrl(item.cliente, item.cidade)}
              target="_blank"
              rel="noopener noreferrer"
              className={BUTTON}
            >
              <MapPin
                size={15}
                className="hidden sm:block"
                aria-hidden="true"
              />
              {t.maps}
              <span className="sr-only">{t.mapsSr(item.cliente)}</span>
            </a>
          )}
          {onCasesPage ? (
            <WhatsAppLink
              source={`case_${item.slug.replace(/-/g, "_")}`}
              message={t.quoteMsg(item.cliente)}
              className={BUTTON}
            >
              <MessageCircle
                size={15}
                className="hidden sm:block"
                aria-hidden="true"
              />
              {t.quote}
            </WhatsAppLink>
          ) : (
            <Link href={href(`/cases#${item.slug}`)} className={BUTTON}>
              <FileText
                size={15}
                className="hidden sm:block"
                aria-hidden="true"
              />
              {t.case}
              <span className="sr-only">{t.caseSr(item.cliente)}</span>
            </Link>
          )}
        </div>
      </div>

      {/* SITE + PERFIL NO GOOGLE */}
      <div className="relative flex items-center justify-center border-t border-[var(--panel-line)] bg-[#f7f5fb] px-5 py-6 sm:px-7 lg:border-t-0 lg:border-l">
        <CaseVisual item={item} />
      </div>
    </article>
  );
}
