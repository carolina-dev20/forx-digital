"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Globe,
  MapPin,
  MessageSquare,
  MonitorSmartphone,
  Star,
  type LucideIcon,
} from "lucide-react";

import type { Case } from "@/data/cases";
import Image from "next/image";
import { ImagePlaceholder } from "../DeviceMockup";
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
  quote: string;
}> = {
  pt: {
    title: ["Seu cliente está procurando agora. ", "Quem ele vai encontrar?"],
    lead: "Estes negócios já resolveram isso com a FORX. Veja como ficou e imagine o seu aqui.",
    visit: "Ver site",
    visitSr: (client) => ` de ${client} (abre em nova aba)`,
    maps: "Ver no Google",
    mapsSr: (client) => `: ${client} no Google Maps (abre em nova aba)`,
    case: "Ver o case",
    caseSr: (client) => ` de ${client}`,
    quote: "Quero um projeto assim",
  },
  en: {
    title: ["Your customer is searching right now. ", "Who will they find?"],
    lead: "These businesses already solved this with FORX. See the results and picture yours here.",
    visit: "Visit website",
    visitSr: (client) => ` of ${client} (opens in a new tab)`,
    maps: "See on Google",
    mapsSr: (client) => `: ${client} on Google Maps (opens in a new tab)`,
    case: "See the case study",
    caseSr: (client) => ` of ${client}`,
    quote: "I want a project like this",
  },
  es: {
    title: ["Tu cliente está buscando ahora. ", "¿A quién va a encontrar?"],
    lead: "Estos negocios ya lo resolvieron con FORX. Mira cómo quedó e imagina el tuyo aquí.",
    visit: "Ver sitio",
    visitSr: (client) => ` de ${client} (se abre en una nueva pestaña)`,
    maps: "Ver en Google",
    mapsSr: (client) =>
      `: ${client} en Google Maps (se abre en una nueva pestaña)`,
    case: "Ver el caso",
    caseSr: (client) => ` de ${client}`,
    quote: "Quiero un proyecto así",
  },
};

/** Quantidade de avaliações só aparece a partir deste total; abaixo dele, o card mostra só a nota. */
export const MIN_REVIEWS = 20;

/** Ícone de cada número, na ordem de `metricas` (nota, avaliações...). */
export const METRIC_ICONS: LucideIcon[] = [Star, MessageSquare];

export const PRIMARY =
  "inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-[var(--btn-bg,#14111c)] px-5 text-[14px] font-medium text-[var(--btn-fg,#fff)]! transition-colors duration-300 hover:bg-[var(--btn-hover,#3b0764)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand,#7942E8)]";

export const LINK =
  "inline-flex min-h-10 items-center gap-1.5 text-[13px] font-medium text-[var(--fg-2)]! underline-offset-4 transition-colors hover:text-[var(--link-hover,#3b0764)]! hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand,#7942E8)]";

/** Busca do cliente no Google Maps (nome + cidade). */
export const mapsUrl = (client: string, city?: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([client, city].filter(Boolean).join(" "))}`;

/** Print do site com o Perfil da Empresa no Google por cima. */
export function CaseTelas({ item, className = "mt-4" }: { item: Case; className?: string }) {
  const site = item.imagens.desktop;
  const google = item.google?.perfil.src ? item.google.perfil : undefined;

  return (
    <div className={`relative ${className} aspect-[16/9] overflow-hidden rounded-[20px] border border-[var(--panel-line)] bg-gradient-to-br from-[var(--tint,#f7f5fb)] to-[var(--tint-2,#ece4fb)]`}>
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
            sizes="(min-width: 1024px) 340px, 60vw"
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
  );
}

/**
 * Card vertical de um projeto, no modelo dos cards de soluções (com fundo branco):
 * número e etiqueta, print do site com o Perfil da Empresa no Google, nome, números e ações.
 * Usado no portfólio (HomePortfolio); a página de cases usa CaseHistoria.
 */
export default function PortfolioCard({
  item,
  index,
}: {
  item: Case & { subtitulo?: string };
  index: number;
}) {
  const lang = useLang();
  const href = useHref();
  const t = PORTFOLIO_TEXT[lang];
  // metricas: a 1ª é a nota, a 2ª é a quantidade de avaliações (data/cases.ts).
  const metricas = (item.metricas ?? []).filter((m, i) => i !== 1 || Number(m.valor) >= MIN_REVIEWS);
  const tag = item.google ? "SITE + GOOGLE" : "SITE";
  const TagIcon = item.google ? MapPin : MonitorSmartphone;

  return (
    // O card fica dentro do carrossel 3D (HomePortfolio), que cuida da entrada.
    <article className="flex h-full w-full min-w-0 flex-col rounded-[28px] border border-[var(--panel-line)] bg-[var(--surface,#fff)] p-4 shadow-[var(--shadow,0_30px_60px_-40px_rgba(59,7,100,0.35))] sm:p-6">
      {/* NÚMERO E ETIQUETA */}
      <div className="flex items-center justify-between gap-3">
        <span className="text-[16px] font-semibold tracking-[0.14em] text-[var(--brand,#7942E8)]">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.1em] text-[var(--fg-2)]">
          <TagIcon size={13} aria-hidden="true" />
          {tag}
        </span>
      </div>

      <CaseTelas item={item} />

      {/* TEXTOS */}
      <p className="mt-5 truncate text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[var(--fg-2)]">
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

      {/* HOME: resultados em números, só os confirmados (sem ícones) */}
      {metricas.length > 0 && (
        <dl className="mt-4 flex gap-8 border-t border-[var(--panel-line)] pt-4">
          {metricas.map((m) => (
            <div key={m.legenda} className="flex flex-col-reverse">
              <dt className="mt-1 text-[11px] leading-[1.3] text-[var(--fg-2)]">{m.legenda}</dt>
              <dd className="text-[26px] font-semibold leading-none tracking-[-0.04em] text-[var(--fg)]">
                {m.valor}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {/* AÇÕES: botão principal + links, numa linha */}
      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-5">
        <Link href={href(`/cases#${item.slug}`)} className={PRIMARY}>
          {t.case}
          <ArrowUpRight size={15} aria-hidden="true" />
          <span className="sr-only">{t.caseSr(item.cliente)}</span>
        </Link>
        <a href={item.url} target="_blank" rel="noopener noreferrer" className={LINK}>
          <Globe size={14} aria-hidden="true" />
          {t.visit}
          <span className="sr-only">{t.visitSr(item.cliente)}</span>
        </a>
      </div>
    </article>
  );
}
