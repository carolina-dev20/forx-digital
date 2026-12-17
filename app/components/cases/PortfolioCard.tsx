"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Globe,
  MapPin,
  MessageCircle,
  MessageSquare,
  MonitorSmartphone,
  Search,
  Star,
  type LucideIcon,
} from "lucide-react";

import type { Case } from "@/data/cases";
import CaseVisual from "./CaseVisual";
import { planName } from "../PricingSection";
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
  after: string;
  similar: (plan: string) => string;
  from: string;
  perMonth: string;
  seePlans: string;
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
    after: "Depois",
    similar: (plan) => `Projeto parecido: plano ${plan}`,
    from: "a partir de",
    perMonth: "/mês",
    seePlans: "Ver planos",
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
    after: "After",
    similar: (plan) => `Similar project: the ${plan} plan`,
    from: "from",
    perMonth: "/month",
    seePlans: "See plans",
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
    after: "Después",
    similar: (plan) => `Proyecto similar: plan ${plan}`,
    from: "desde",
    perMonth: "/mes",
    seePlans: "Ver planes",
    quoteMsg: (client) =>
      `¡Hola! Vi el caso de ${client} en el sitio de FORX y quiero un proyecto similar para mi negocio.`,
  },
};

/** Ícone de cada número, na ordem de `metricas` (nota, avaliações...). */
const METRIC_ICONS: LucideIcon[] = [Star, MessageSquare];

const PRIMARY =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#14111c] px-5 text-[14px] font-medium text-white! transition-colors duration-300 hover:bg-[#3b0764] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7942E8]";

const LINK =
  "inline-flex min-h-11 items-center gap-1.5 text-[13.5px] font-medium text-[var(--fg-2)]! underline-offset-4 transition-colors hover:text-[#3b0764]! hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7942E8]";

/** Busca do cliente no Google Maps (nome + cidade). */
const mapsUrl = (client: string, city?: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([client, city].filter(Boolean).join(" "))}`;

/**
 * Card vertical de um projeto, no modelo dos cards de soluções (com fundo branco):
 * número e etiqueta, print do site com o Perfil da Empresa no Google, nome, números e ações.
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

  const tag = item.google ? "SITE + GOOGLE" : "SITE";
  const TagIcon = item.google ? MapPin : MonitorSmartphone;

  return (
    <article
      id={onCasesPage ? item.slug : undefined}
      className={`${s.fade} flex w-[80%] shrink-0 snap-center scroll-mt-24 flex-col rounded-[24px] border border-[var(--panel-line)] bg-white p-4 shadow-[0_30px_60px_-40px_rgba(59,7,100,0.35)] max-lg:translate-none! max-lg:opacity-100! sm:w-[55%] sm:p-5 lg:w-auto`}
      data-fade
      style={d(0.08 * index)}
    >
      {/* NÚMERO E ETIQUETA */}
      <div className="flex items-center justify-between gap-3">
        <span className="text-[15px] font-semibold tracking-[0.12em] text-[#7942E8]">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--panel-line)] px-3 py-1.5 text-[12px] font-bold tracking-[0.04em] text-[var(--fg)]">
          <TagIcon size={14} aria-hidden="true" />
          {tag}
        </span>
      </div>

      {/* SITE + PERFIL NO GOOGLE */}
      <div className="mt-3 flex min-h-[210px] items-center sm:min-h-[270px] justify-center overflow-hidden rounded-[16px] border border-[var(--panel-line)] bg-[#f7f5fb] p-4">
        <CaseVisual item={item} />
      </div>

      {/* TEXTOS */}
      <p className="mt-4 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[var(--fg-2)]">
        {item.segmento}
        {item.cidade && <> · {item.cidade}</>}
      </p>
      <h3 className="mt-2 text-[clamp(21px,1.8vw,25px)] font-semibold leading-[1.1] tracking-[-0.03em] text-[var(--fg)]">
        {item.cliente}
        {item.nomeComercial && <> - {item.nomeComercial}</>}
      </h3>
      <p className="mt-1.5 text-[14px] leading-[1.55] text-[var(--fg-2)]">
        {item.subtitulo || item.tipoProjeto}
      </p>

      {onCasesPage ? (
        /* PÁGINA DE CASES: card com mais detalhes (antes, o que fizemos, depois) */
        <div className="mt-4 grid gap-4">
          <p className="text-[13.5px] leading-6 text-[var(--fg-2)]">
            <strong className="font-semibold text-[var(--fg)]">{t.before}</strong> {item.antes}
          </p>
          <div>
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[var(--fg-2)]">
              {t.done}
            </p>
            <ul className="mt-2.5 grid gap-2">
              {item.oQueFizemos.map((step) => (
                <li key={step} className="flex items-start gap-2.5 text-[13.5px] leading-5 text-[var(--fg)]">
                  <span className="mt-px flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#f3eefc] text-[#7942E8]">
                    <Check size={11} strokeWidth={3} aria-hidden="true" />
                  </span>
                  {step}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[14px] bg-[#f7f5fb] p-4">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#7942E8]">
              {t.after}
            </p>
            <p className="mt-1.5 text-[13.5px] leading-6 text-[var(--fg)]">{item.depois}</p>
          </div>
        </div>
      ) : (
        /* HOME: só as etiquetas do que foi feito */
        item.tags.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={t.done}>
            {item.tags.map((tg) => (
              <li
                key={tg}
                className="inline-flex items-center gap-1 rounded-full bg-[#f3eefc] px-2.5 py-1 text-[12px] font-medium text-[#3b0764]"
              >
                <Check size={12} strokeWidth={2.5} aria-hidden="true" />
                {tg}
              </li>
            ))}
          </ul>
        )
      )}

      {stats.length > 0 && (
        <ul className="mt-5 grid grid-cols-3 gap-x-3 border-t border-[var(--panel-line)] pt-4">
          {stats.map(({ icon: Icon, value, label }) => (
            <li key={label} className="flex flex-col">
              <Icon size={15} className="text-[#7942E8]" aria-hidden="true" />
              <p className="mt-1.5 text-[20px] font-semibold leading-none tracking-[-0.03em] text-[var(--fg)]">
                {value}
              </p>
              <p className="mt-1 text-[9.5px] font-medium uppercase tracking-[0.1em] text-[var(--fg-2)]">
                {label}
              </p>
            </li>
          ))}
        </ul>
      )}

      {/* PREÇO (só na página de cases) */}
      {onCasesPage && item.planoRelacionado && (
        <p className="mt-5 text-[13.5px] leading-6 text-[var(--fg-2)]">
          {t.similar(planName(lang, item.planoRelacionado.nome))}, {t.from}{" "}
          <strong className="font-semibold text-[var(--fg)]">
            R$ {item.planoRelacionado.precoAPartirDe}
            {t.perMonth}
          </strong>
          .{" "}
          <Link
            href={href(item.planoRelacionado.link)}
            className="font-medium text-[#7942E8]! underline underline-offset-4 hover:text-[#3b0764]!"
          >
            {t.seePlans}
          </Link>
        </p>
      )}

      {/* AÇÕES: links + botão principal */}
      <div className="mt-auto pt-5">
        <div className="flex flex-wrap items-center gap-x-5">
          <a href={item.url} target="_blank" rel="noopener noreferrer" className={LINK}>
            <Globe size={14} aria-hidden="true" />
            {t.visit}
            <span className="sr-only">{t.visitSr(item.cliente)}</span>
          </a>
          {item.google && (
            <a
              href={mapsUrl(item.cliente, item.cidade)}
              target="_blank"
              rel="noopener noreferrer"
              className={LINK}
            >
              <MapPin size={14} aria-hidden="true" />
              {t.maps}
              <span className="sr-only">{t.mapsSr(item.cliente)}</span>
            </a>
          )}
        </div>
        <div className="mt-2">
          {onCasesPage ? (
            <WhatsAppLink
              source={`case_${item.slug.replace(/-/g, "_")}`}
              message={t.quoteMsg(item.cliente)}
              className={PRIMARY}
            >
              <MessageCircle size={16} aria-hidden="true" />
              {t.quote}
            </WhatsAppLink>
          ) : (
            <Link href={href(`/cases#${item.slug}`)} className={PRIMARY}>
              {t.case}
              <ArrowUpRight size={16} aria-hidden="true" />
              <span className="sr-only">{t.caseSr(item.cliente)}</span>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
