"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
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
import Image from "next/image";
import { ImagePlaceholder } from "../DeviceMockup";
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
  more: string;
  less: string;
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
    more: "Ver detalhes do projeto",
    less: "Ocultar detalhes",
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
    more: "See project details",
    less: "Hide details",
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
    more: "Ver detalles del proyecto",
    less: "Ocultar detalles",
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
  "inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-[#14111c] px-5 text-[14px] font-medium text-white! transition-colors duration-300 hover:bg-[#3b0764] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7942E8]";

const LINK =
  "inline-flex min-h-10 items-center gap-1.5 text-[13px] font-medium text-[var(--fg-2)]! underline-offset-4 transition-colors hover:text-[#3b0764]! hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7942E8]";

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
  const [open, setOpen] = useState(false);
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

  const site = item.imagens.desktop;
  const google = item.google?.perfil.src ? item.google.perfil : undefined;
  const tag = item.google ? "SITE + GOOGLE" : "SITE";
  const TagIcon = item.google ? MapPin : MonitorSmartphone;

  return (
    <article
      id={onCasesPage ? item.slug : undefined}
      className={`flex min-w-0 scroll-mt-24 flex-col rounded-[28px] border border-[var(--panel-line)] bg-white shadow-[0_30px_60px_-40px_rgba(59,7,100,0.35)] ${
        onCasesPage
          ? `${s.fade} w-full rounded-[22px] p-4 max-lg:translate-none! max-lg:opacity-100! sm:p-5 lg:flex-row lg:gap-7`
          : "h-full w-full p-4 sm:p-6"
      }`}
      // Home: o card fica dentro do carrossel 3D (HomePortfolio), que cuida da entrada.
      data-fade={onCasesPage || undefined}
      style={onCasesPage ? d(0.08 * index) : undefined}
    >
      {/* ESQUERDA (computador, só na página de cases): número, etiqueta e imagens */}
      <div className={onCasesPage ? "lg:sticky lg:top-24 lg:w-[30%] lg:shrink-0 lg:self-start" : undefined}>
      {/* NÚMERO E ETIQUETA */}
      <div className="flex items-center justify-between gap-3">
        <span className="text-[16px] font-semibold tracking-[0.14em] text-[#7942E8]">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span
          className={
            onCasesPage
              ? "inline-flex items-center gap-1.5 rounded-full border border-[var(--panel-line)] px-3.5 py-2 text-[12px] font-bold tracking-[0.04em] text-[var(--fg)]"
              : "inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.1em] text-[var(--fg-2)]"
          }
        >
          <TagIcon size={onCasesPage ? 14 : 13} aria-hidden="true" />
          {tag}
        </span>
      </div>

      {/* SITE + PERFIL NO GOOGLE: as duas fotos inteiras dentro do painel */}
      <div className="relative mt-4 aspect-[16/9] overflow-hidden rounded-[20px] border border-[var(--panel-line)] bg-gradient-to-br from-[#f7f5fb] to-[#ece4fb]">
        {/* Print do site: no alto, à esquerda (centralizado quando não há perfil no Google) */}
        <div
          className={`absolute top-[8%] aspect-[16/10] overflow-hidden rounded-[10px] bg-white shadow-[0_18px_36px_-18px_rgba(59,7,100,0.45)] ring-1 ring-black/5 ${
            google ? "left-[5%] w-[70%]" : "left-[10%] w-[80%]"
          }`}
        >
          {site.src ? (
            <Image
              src={site.src}
              alt={site.alt}
              fill
              sizes="(min-width: 1024px) 300px, 60vw"
              className="object-cover"
              style={{ objectPosition: site.foco ?? "top" }}
            />
          ) : (
            <ImagePlaceholder label={site.alt} />
          )}
        </div>

        {/* Perfil da Empresa no Google: embaixo, à direita, por cima do site */}
        {google && (
          <figure className="absolute right-[5%] bottom-[7%] w-[40%] rounded-[10px] bg-white p-1 shadow-[0_18px_40px_-14px_rgba(20,4,40,0.45)] ring-1 ring-black/5">
            <div className="relative aspect-[510/400] overflow-hidden rounded-[7px]">
              <Image
                src={google.src!}
                alt={google.alt}
                fill
                sizes="(min-width: 1024px) 170px, 35vw"
                className="object-cover object-left-top"
              />
            </div>
          </figure>
        )}
      </div>
      </div>


      {/* DIREITA (computador, só na página de cases): textos e ações */}
      <div className={`flex flex-1 flex-col ${onCasesPage ? "lg:justify-center lg:py-2" : ""}`}>
      {/* TEXTOS */}
      <p className={`mt-5 truncate text-[10.5px] ${onCasesPage ? "lg:mt-0" : ""} font-semibold uppercase tracking-[0.12em] text-[var(--fg-2)]`}>
        {item.segmento}
        {item.cidade && <> · {item.cidade}</>}
      </p>
      <h3 className="mt-1.5 text-[clamp(20px,1.7vw,23px)] font-semibold leading-[1.15] tracking-[-0.03em] text-[var(--fg)]">
        {item.cliente}
        {item.nomeComercial && (
          <span className="font-normal text-[var(--fg-2)]"> - {item.nomeComercial}</span>
        )}
      </h3>
      <p className="mt-1.5 text-[14px] leading-[1.5] text-[var(--fg-2)]">
        {item.subtitulo || item.tipoProjeto}
      </p>

      {onCasesPage && (
        /* PÁGINA DE CASES: card com mais detalhes (antes, o que fizemos, depois) */
        <div className="mt-3 grid gap-3">
          <p className="text-[13px] leading-[1.55] text-[var(--fg-2)]">
            <strong className="font-semibold text-[var(--fg)]">{t.before}</strong> {item.antes}
          </p>
          {/* Celular: "O que fizemos" e "Depois" ficam recolhidos; no computador, sempre abertos */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={`${item.slug}-detalhes`}
            className="inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-full border border-[var(--panel-line)] text-[13px] font-medium text-[#3b0764] lg:hidden"
          >
            {open ? t.less : t.more}
            <ChevronDown size={15} className={`transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
          </button>
          <div id={`${item.slug}-detalhes`} className={`${open ? "grid" : "hidden"} gap-3 lg:grid`}>
          <div>
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[var(--fg-2)]">
              {t.done}
            </p>
            <ul className="mt-2 grid gap-x-5 gap-y-1.5 lg:grid-cols-2">
              {item.oQueFizemos.map((step) => (
                <li key={step} className="flex items-start gap-2 text-[12.5px] leading-[1.45] text-[var(--fg)]">
                  <span className="mt-px flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#f3eefc] text-[#7942E8]">
                    <Check size={10} strokeWidth={3} aria-hidden="true" />
                  </span>
                  {step}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[12px] bg-[#f7f5fb] px-4 py-3">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#7942E8]">
              {t.after}
            </p>
            <p className="mt-1 text-[12.5px] leading-[1.55] text-[var(--fg)]">{item.depois}</p>
          </div>
          </div>
        </div>
      )}

      {/* HOME: resultados em números, só os confirmados (sem ícones) */}
      {!onCasesPage && item.metricas && item.metricas.length > 0 && (
        <dl className="mt-4 flex gap-8 border-t border-[var(--panel-line)] pt-4">
          {item.metricas.map((m) => (
            <div key={m.legenda} className="flex flex-col-reverse">
              <dt className="mt-1 text-[11px] leading-[1.3] text-[var(--fg-2)]">{m.legenda}</dt>
              <dd className="text-[26px] font-semibold leading-none tracking-[-0.04em] text-[var(--fg)]">
                {m.valor}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {/* PÁGINA DE CASES: números com ícones */}
      {onCasesPage && stats.length > 0 && (
        <ul className="mt-4 grid grid-cols-3 gap-x-3 border-t border-[var(--panel-line)] pt-3">
          {stats.map(({ icon: Icon, value, label }) => (
            <li key={label} className="flex flex-col">
              <Icon size={13} className="text-[#7942E8]" aria-hidden="true" />
              <p className="mt-1 text-[16px] font-semibold leading-none tracking-[-0.03em] text-[var(--fg)]">
                {value}
              </p>
              <p className="mt-0.5 text-[8.5px] font-medium uppercase leading-[1.3] tracking-[0.08em] text-[var(--fg-2)]">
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

      {/* AÇÕES: botão principal + links, numa linha */}
      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-5">
        {onCasesPage ? (
          <WhatsAppLink
            source={`case_${item.slug.replace(/-/g, "_")}`}
            message={t.quoteMsg(item.cliente)}
            className={PRIMARY}
          >
            <MessageCircle size={15} aria-hidden="true" />
            {t.quote}
          </WhatsAppLink>
        ) : (
          <Link href={href(`/cases#${item.slug}`)} className={PRIMARY}>
            {t.case}
            <ArrowUpRight size={15} aria-hidden="true" />
            <span className="sr-only">{t.caseSr(item.cliente)}</span>
          </Link>
        )}
        <a href={item.url} target="_blank" rel="noopener noreferrer" className={LINK}>
          <Globe size={14} aria-hidden="true" />
          {t.visit}
          <span className="sr-only">{t.visitSr(item.cliente)}</span>
        </a>
        {onCasesPage && item.google && (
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
      </div>
    </article>
  );
}
