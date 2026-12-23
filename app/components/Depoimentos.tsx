"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight, Star } from "lucide-react";

import {
  GOOGLE_RESUMO,
  GOOGLE_REVIEWS_URL,
  GOOGLE_WRITE_REVIEW_URL,
  depoimentos as todos,
  type Depoimento,
} from "@/data/depoimentos";
import { BlockHead, d } from "./scenes/blocks";
import { DotButton } from "./scenes/Scenes";
import s from "./scenes/scenes.module.css";
import { useLang } from "./LangProvider";
import { htmlLang, type Dict } from "../i18n";

const TEXT: Dict<{
  label: string;
  title: string;
  lead: (total: number, nota: string) => string;
  widget: string;
  count: (n: number) => string;
  all: string;
  write: string;
  newTab: string;
  prev: string;
  next: string;
  stars: (n: number) => string;
  starsRow: (n: number) => string;
}> = {
  pt: {
    label: "AVALIAÇÕES NO GOOGLE",
    title: "Quem já trabalhou com a gente conta como foi.",
    lead: (total, nota) =>
      `${total} ${total === 1 ? "avaliação" : "avaliações"} no nosso Perfil da Empresa no Google, com nota ${nota}.`,
    widget: "Avaliações do Google",
    count: (n) => `${n} ${n === 1 ? "avaliação" : "avaliações"}`,
    all: "Ver todas as avaliações",
    write: "Deixar uma avaliação",
    newTab: "(abre em nova aba)",
    prev: "Avaliação anterior",
    next: "Próxima avaliação",
    stars: (n) => `${n} de 5 estrelas`,
    starsRow: (n) => `${n} estrelas`,
  },
  en: {
    label: "GOOGLE REVIEWS",
    title: "People who worked with us tell how it went.",
    lead: (total, nota) =>
      `${total} ${total === 1 ? "review" : "reviews"} on our Google Business Profile, rated ${nota}.`,
    widget: "Google reviews",
    count: (n) => `${n} ${n === 1 ? "review" : "reviews"}`,
    all: "See all reviews",
    write: "Leave a review",
    newTab: "(opens in a new tab)",
    prev: "Previous review",
    next: "Next review",
    stars: (n) => `${n} out of 5 stars`,
    starsRow: (n) => `${n} stars`,
  },
  es: {
    label: "RESEÑAS EN GOOGLE",
    title: "Quien ya trabajó con nosotros cuenta cómo fue.",
    lead: (total, nota) =>
      `${total} ${total === 1 ? "reseña" : "reseñas"} en nuestro Perfil de Empresa en Google, con nota ${nota}.`,
    widget: "Reseñas de Google",
    count: (n) => `${n} ${n === 1 ? "reseña" : "reseñas"}`,
    all: "Ver todas las reseñas",
    write: "Dejar una reseña",
    newTab: "(se abre en una nueva pestaña)",
    prev: "Reseña anterior",
    next: "Siguiente reseña",
    stars: (n) => `${n} de 5 estrellas`,
    starsRow: (n) => `${n} estrellas`,
  },
};

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffd400]";

/** "G" colorido do Google. */
function GoogleG({ size = 18 }: { size?: number }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" className="shrink-0">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

function Stars({ n, size = 18, label }: { n: number; size?: number; label: string }) {
  return (
    <span className="flex gap-1" role="img" aria-label={label}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={size}
          aria-hidden="true"
          className={i < n ? "fill-[#FBBC04] text-[#FBBC04]" : "fill-none text-[#3a3a3a]"}
        />
      ))}
    </span>
  );
}

function Avatar({ item }: { item: Depoimento }) {
  if (item.foto) {
    return (
      <Image
        src={item.foto}
        alt=""
        width={52}
        height={52}
        loading="lazy"
        className="h-[52px] w-[52px] shrink-0 rounded-full object-cover"
      />
    );
  }
  return (
    <span
      className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full text-[22px] font-medium text-white"
      style={{ background: item.cor ?? "linear-gradient(105deg, #f5c40a 0%, #dcae3f 40%, #6ac6a0 62%, #22c0cf 100%)" }}
      aria-hidden="true"
    >
      {item.nome.trim().charAt(0).toUpperCase()}
    </span>
  );
}

/**
 * Avaliações do Google (dados em data/depoimentos.ts): resumo com a nota e as barras
 * por estrela + carrossel de avaliações (rola com o dedo ou pelas setas).
 * Com a lista vazia, não renderiza nada.
 */
export default function Depoimentos({ items = todos }: { items?: Depoimento[] }) {
  const lang = useLang();
  const t = TEXT[lang];
  const trackRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    updateEdges();
    const ro = new ResizeObserver(updateEdges);
    ro.observe(el);
    el.addEventListener("scroll", updateEdges, { passive: true });
    return () => {
      ro.disconnect();
      el.removeEventListener("scroll", updateEdges);
    };
  }, [updateEdges]);

  if (items.length === 0) return null;

  // Resumo: valores informados do Google ou calculados com a lista.
  const porNota =
    GOOGLE_RESUMO?.porNota ??
    ([5, 4, 3, 2, 1].map((n) => items.filter((i) => Math.round(i.estrelas) === n).length) as number[]);
  const total = GOOGLE_RESUMO?.total ?? items.length;
  const soma = porNota.reduce((acc, qtd, i) => acc + qtd * (5 - i), 0);
  const media = total ? soma / Math.max(1, porNota.reduce((a, b) => a + b, 0)) : 0;
  const nota = media.toLocaleString(htmlLang[lang], { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  const dateFmt = new Intl.DateTimeFormat(htmlLang[lang], { month: "long", year: "numeric", timeZone: "UTC" });
  const comTexto = items.filter((i) => i.texto?.trim());

  function scroll(dir: 1 | -1) {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector("figure");
    const step = card ? card.getBoundingClientRect().width + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  }

  const hasArrows = !(edges.start && edges.end);

  return (
    <section id="depoimentos" className={`${s.block} scroll-mt-20`} data-tone="light">
      {/* TÍTULO à esquerda, resumo em texto à direita */}
      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-12">
        <BlockHead label={t.label} title={[{ text: t.title }]} />
        <p className={`${s.fade} text-[17px] leading-7 text-[var(--fg-2)] lg:pb-2`} data-fade style={d(0.1)}>
          {t.lead(total, nota)}
        </p>
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-[minmax(300px,0.8fr)_2fr]">
        {/* RESUMO */}
        <div
          className={`${s.fade} ${s.glowCard} flex flex-col rounded-[24px] p-6 sm:p-8`}
          data-fade
        >
          <p className="flex items-center gap-3 border-b border-[var(--panel-line)] pb-5 text-[17px] text-[var(--fg)]">
            <GoogleG size={26} />
            {t.widget}
          </p>

          <div className="mt-6 flex items-center gap-6">
            <div>
              <p className="text-[64px] font-medium leading-none tracking-[-0.04em] text-[var(--fg)]">{nota}</p>
              <div className="mt-3">
                <Stars n={Math.round(media)} size={20} label={t.stars(Math.round(media))} />
              </div>
              <p className="mt-3 text-sm text-[var(--fg-2)]">{t.count(total)}</p>
            </div>
            <ul className="grid flex-1 gap-2" aria-hidden="true">
              {porNota.map((qtd, i) => (
                <li key={i} className="flex items-center gap-3 text-xs text-[var(--fg-2)]">
                  <span className="w-2">{5 - i}</span>
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                    <span
                      className="block h-full rounded-full bg-[#FBBC04]"
                      style={{ width: `${total ? (qtd / total) * 100 : 0}%` }}
                    />
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {(GOOGLE_REVIEWS_URL || GOOGLE_WRITE_REVIEW_URL) && (
            <div className="mt-auto flex flex-col items-start gap-4 pt-8">
              {GOOGLE_REVIEWS_URL && (
                // Mesmo botão dos outros da home (pílula clara com o ponto em gradiente).
                <DotButton href={GOOGLE_REVIEWS_URL} external>
                  {t.all}
                  <span className="sr-only"> {t.newTab}</span>
                </DotButton>
              )}
              {GOOGLE_WRITE_REVIEW_URL && (
                <a
                  href={GOOGLE_WRITE_REVIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 text-[15px] font-medium text-[#fafafa]! underline-offset-4 hover:text-[#ffd400]! hover:underline ${FOCUS}`}
                >
                  {t.write}
                  <ArrowUpRight size={16} aria-hidden="true" />
                  <span className="sr-only"> {t.newTab}</span>
                </a>
              )}
            </div>
          )}
        </div>

        {/* CARROSSEL */}
        <div className="min-w-0">
          <div
            ref={trackRef}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {comTexto.map((item, index) => (
              <figure
                key={`${item.nome}-${index}`}
                className={`${s.fade} flex w-[85%] shrink-0 snap-start flex-col rounded-[24px] border border-[var(--panel-line)] bg-[#111111] p-6 sm:w-[420px] sm:p-8`}
                data-fade
                style={d(0.08 * (index % 3))}
              >
                <figcaption className="flex items-center gap-4">
                  <Avatar item={item} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[17px] font-medium text-[var(--fg)]">{item.nome}</span>
                    <span className="block whitespace-nowrap text-sm text-[var(--fg-2)]">
                      {dateFmt.format(new Date(`${item.data}T12:00:00Z`))}
                    </span>
                  </span>
                  <GoogleG size={24} />
                </figcaption>
                <div className="mt-5">
                  <Stars n={item.estrelas} label={t.stars(item.estrelas)} />
                </div>
                <blockquote className="mt-4 text-[17px] leading-7 text-[var(--fg)]">{item.texto}</blockquote>
              </figure>
            ))}
          </div>

          {hasArrows && (
            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => scroll(-1)}
                disabled={edges.start}
                aria-label={t.prev}
                className={`flex h-12 w-12 items-center justify-center rounded-full border border-[var(--panel-line)] bg-white/[0.03] text-[var(--fg)] transition-colors hover:bg-white/[0.08] disabled:opacity-35 ${FOCUS}`}
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scroll(1)}
                disabled={edges.end}
                aria-label={t.next}
                className={`flex h-12 w-12 items-center justify-center rounded-full border border-[var(--panel-line)] bg-white/[0.03] text-[var(--fg)] transition-colors hover:bg-white/[0.08] disabled:opacity-35 ${FOCUS}`}
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
