"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  FileText,
  Globe,
  MapPin,
  MessageSquare,
  Search,
  Star,
  type LucideIcon,
} from "lucide-react";

import { getCases } from "@/data/cases";
import { ImagePlaceholder } from "./DeviceMockup";
import { BlockHead, d } from "./scenes/blocks";
import s from "./scenes/scenes.module.css";
import { useHref, useLang } from "./LangProvider";
import type { Dict } from "../i18n";

const TEXT: Dict<{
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
  },
  es: {
    title: ["Negocios que ahora son ", "vistos, encontrados y elegidos."],
    lead: "Transformamos la presencia digital en oportunidades reales de ganancia.",
    visit: "Ver sitio",
    visitSr: (client) => ` de ${client} (se abre en una nueva pestaña)`,
    maps: "Ver en Google",
    mapsSr: (client) => `: ${client} en Google Maps (se abre en una nueva pestaña)`,
    case: "Ver el caso",
    caseSr: (client) => ` de ${client}`,
    localValue: "Google",
    localLabel: "aparece en la búsqueda local",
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
 * Portfólio da home: um card largo por projeto. À esquerda, nome, números e botões;
 * à direita, o print do site com o Perfil da Empresa no Google por cima (quando houver).
 */
export default function HomePortfolio() {
  const lang = useLang();
  const href = useHref();
  const t = TEXT[lang];
  const cases = getCases(lang);

  return (
    <section id="portfolio" className={`${s.block} scroll-mt-20`} data-tone="light">
      <BlockHead
        title={[{ text: t.title[0] }, { text: t.title[1], hl: true }]}
        lead={t.lead}
      />

      {/* Centralizado na página: compensa o recuo da seção (linha vertical à esquerda) no computador. */}
      <div className="relative mx-auto mt-10 grid max-w-[960px]! gap-5 lg:-left-[3.1vw]">
        {cases.map((item, index) => {
          const stats = [
            ...(item.metricas ?? []).map((m, i) => ({
              icon: METRIC_ICONS[i] ?? Star,
              value: m.valor,
              label: m.legenda,
            })),
            ...(item.google ? [{ icon: Search, value: t.localValue, label: t.localLabel }] : []),
          ];

          return (
            <article
              key={item.slug}
              className={`${s.fade} grid overflow-hidden rounded-[20px] border border-[var(--panel-line)] bg-white lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]`}
              data-fade
              style={d(0.08 * index)}
            >
              {/* NOME, NÚMEROS E BOTÕES */}
              <div className="flex flex-col p-5 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--hl)]">
                  {item.segmento}
                  {item.cidade && <span className="text-[var(--fg-2)]"> · {item.cidade}</span>}
                </p>
                <h3 className="mt-3 text-[clamp(24px,2.4vw,34px)] font-semibold leading-[1.05] tracking-[-0.04em] text-[var(--fg)]">
                  {item.cliente}
                </h3>
                <p className="mt-1.5 text-[14px] text-[var(--fg-2)]">{item.subtitulo || item.tipoProjeto}</p>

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
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className={BUTTON}>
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
                      <MapPin size={15} className="hidden sm:block" aria-hidden="true" />
                      {t.maps}
                      <span className="sr-only">{t.mapsSr(item.cliente)}</span>
                    </a>
                  )}
                  <Link href={href(`/cases#${item.slug}`)} className={BUTTON}>
                    <FileText size={15} className="hidden sm:block" aria-hidden="true" />
                    {t.case}
                    <span className="sr-only">{t.caseSr(item.cliente)}</span>
                  </Link>
                </div>
              </div>

              {/* SITE + PERFIL NO GOOGLE */}
              <div className="relative flex items-center justify-center border-t border-[var(--panel-line)] bg-[#f7f5fb] px-5 py-6 sm:px-7 lg:border-t-0 lg:border-l">
                <div className={`relative w-full max-w-[300px] ${item.google ? "pb-20 sm:pb-16" : ""}`}>
                  {/* Print do site */}
                  <div className="overflow-hidden rounded-[14px] border border-[var(--panel-line)] bg-white shadow-[0_24px_50px_-28px_rgba(59,7,100,0.45)]">
                    {item.imagens.desktop.src ? (
                      <Image
                        src={item.imagens.desktop.src}
                        alt={item.imagens.desktop.alt}
                        width={item.imagens.desktop.width ?? 1600}
                        height={item.imagens.desktop.height ?? 1000}
                        sizes="(min-width: 1024px) 300px, 90vw"
                        className="h-auto w-full"
                      />
                    ) : (
                      <div className="aspect-[16/10]">
                        <ImagePlaceholder label={item.imagens.desktop.alt} />
                      </div>
                    )}
                  </div>

                  {/* Perfil da Empresa no Google, por cima do site */}
                  {item.google?.perfil.src && (
                    <figure className="absolute bottom-0 right-0 w-[70%] max-w-[190px] rounded-[14px] bg-white p-2 shadow-[0_24px_60px_-20px_rgba(20,4,40,0.45)] ring-1 ring-black/5 sm:w-[66%]">
                      <div className="relative aspect-[510/400] overflow-hidden rounded-[14px]">
                        <Image
                          src={item.google.perfil.src}
                          alt={item.google.perfil.alt}
                          fill
                          sizes="190px"
                          className="object-cover object-left-top"
                        />
                        <span className="absolute left-2 top-2 rounded-full bg-[#3b0764] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-white">
                          {item.segmento}
                        </span>
                      </div>
                    </figure>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
