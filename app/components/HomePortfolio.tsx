"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getCases } from "@/data/cases";
import { GOOGLE_RESUMO } from "@/data/depoimentos";
import type { Dict } from "@/app/i18n";
import PortfolioCard, { PORTFOLIO_TEXT } from "./cases/PortfolioCard";
import { BlockHead, d as fadeDelay } from "./scenes/blocks";
import s from "./scenes/scenes.module.css";
import c from "./HomePortfolio.module.css";
import { useLang } from "./LangProvider";

const TEXT: Dict<{
  carousel: string;
  prev: string;
  next: string;
  slide: (i: number, n: number) => string;
  goTo: (client: string) => string;
  /** Prova social acima do carrossel: textos dos números (os valores vêm de data/). */
  stats: { sites: string; google: string; rating: (n: number) => string };
}> = {
  pt: {
    carousel: "Projetos da FORX",
    prev: "Projeto anterior",
    next: "Próximo projeto",
    slide: (i, n) => `Projeto ${i} de ${n}`,
    goTo: (client) => `Ver o projeto ${client}`,
    stats: {
      sites: "negócios com site no ar feito pela FORX",
      google: "deles também aparecem no Google com a nossa ajuda",
      rating: (n) => `nota da FORX no Google, em ${n} avaliações de clientes`,
    },
  },
  en: {
    carousel: "FORX projects",
    prev: "Previous project",
    next: "Next project",
    slide: (i, n) => `Project ${i} of ${n}`,
    goTo: (client) => `Show the ${client} project`,
    stats: {
      sites: "businesses with a live website built by FORX",
      google: "of them also show up on Google with our help",
      rating: (n) => `FORX rating on Google, from ${n} customer reviews`,
    },
  },
  es: {
    carousel: "Proyectos de FORX",
    prev: "Proyecto anterior",
    next: "Siguiente proyecto",
    slide: (i, n) => `Proyecto ${i} de ${n}`,
    goTo: (client) => `Ver el proyecto ${client}`,
    stats: {
      sites: "negocios con sitio web en línea hecho por FORX",
      google: "de ellos también aparecen en Google con nuestra ayuda",
      rating: (n) => `nota de FORX en Google, en ${n} reseñas de clientes`,
    },
  },
};

/** Tempo de cada card no centro antes de passar para o próximo. */
const AUTOPLAY_MS = 4500;
const SWIPE_PX = 45;
const pad = (i: number) => String(i).padStart(2, "0");

/** Nota média no Google (porNota: de 5 para 1 estrela). */
const RATING = GOOGLE_RESUMO
  ? GOOGLE_RESUMO.porNota.reduce((sum, count, i) => sum + count * (5 - i), 0) / GOOGLE_RESUMO.total
  : null;

/**
 * Portfólio da home: carrossel 3D no modelo da seção de soluções (ServicesCoverflow),
 * com um card por projeto (veja PortfolioCard). Passa sozinho e para enquanto a pessoa
 * está com o mouse, o dedo ou o foco no carrossel; não passa com "reduzir movimento".
 */
export default function HomePortfolio() {
  const lang = useLang();
  const t = PORTFOLIO_TEXT[lang];
  const tc = TEXT[lang];
  const cases = getCases(lang);
  const n = cases.length;

  const stageRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [on, setOn] = useState(false);
  const paused = useRef(false);
  const drag = useRef<{ x: number; y: number; id: number } | null>(null);
  const swiped = useRef(false);

  const go = useCallback((i: number) => setActive(((i % n) + n) % n), [n]);
  const next = useCallback(() => setActive((a) => (a + 1) % n), [n]);
  const prev = useCallback(() => setActive((a) => (a - 1 + n) % n), [n]);

  // Entrada dos cards quando o carrossel aparece.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Passa sozinho (depois da entrada, com a aba visível e sem interação).
  useEffect(() => {
    if (!on || n < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!paused.current && !document.hidden) next();
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [on, n, next, active]);

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  }

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    drag.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
    swiped.current = false;
    if (e.pointerType !== "mouse") paused.current = true;
  }

  function onPointerUp(e: PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    drag.current = null;
    if (e.pointerType !== "mouse") paused.current = false;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy)) {
      swiped.current = true;
      if (dx < 0) next();
      else prev();
    }
  }

  // Depois de um swipe, o "click" que o navegador dispara não abre link nem troca de card.
  function onClickCapture(e: MouseEvent<HTMLDivElement>) {
    if (swiped.current) {
      e.preventDefault();
      e.stopPropagation();
      swiped.current = false;
    }
  }

  if (n === 0) return null;

  // Só números que dá para conferir: projetos publicados e avaliações do Google.
  const stats = [
    { value: String(n), label: tc.stats.sites },
    { value: String(cases.filter((item) => item.google).length), label: tc.stats.google },
    ...(GOOGLE_RESUMO && RATING
      ? [{
          value: RATING.toLocaleString(lang === "en" ? "en-US" : "pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
          label: tc.stats.rating(GOOGLE_RESUMO.total),
        }]
      : []),
  ];

  return (
    <section id="portfolio" className={`${s.block} scroll-mt-20`} data-tone="light">
      <BlockHead
        title={[{ text: t.title[0] }, { text: t.title[1], hl: true }]}
        lead={t.lead}
      />

      {/* PROVA SOCIAL */}
      <ul className={`${s.fade} mt-9 grid gap-6 sm:grid-cols-3 sm:gap-8`} data-fade style={fadeDelay(0.15)}>
        {stats.map((stat) => (
          <li key={stat.label} className="flex items-center gap-4 border-l-2 border-[#ffd400] pl-4 sm:block sm:pl-5">
            <span className="block min-w-[1.6em] text-[40px] leading-none font-medium tabular-nums tracking-[-0.03em] text-[var(--fg)] sm:text-[52px]">
              {stat.value}
            </span>
            <span className="block text-[15px] leading-6 text-[var(--fg-2)] sm:mt-2">{stat.label}</span>
          </li>
        ))}
      </ul>

      {/* overflow-x: os cards laterais não criam rolagem lateral na página (compensa o recuo da seção no computador) */}
      <div
        className={`${c.wrap} relative mt-10 overflow-x-clip py-4 lg:-left-[3.1vw]`}
        onMouseEnter={() => (paused.current = true)}
        onMouseLeave={() => (paused.current = false)}
        onFocus={() => (paused.current = true)}
        onBlur={() => (paused.current = false)}
      >
        <div
          ref={stageRef}
          role="region"
          aria-roledescription="carousel"
          aria-label={tc.carousel}
          tabIndex={0}
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => {
            drag.current = null;
            paused.current = false;
          }}
          onClickCapture={onClickCapture}
          className={c.stage}
          data-on={on || undefined}
          data-few={n < 5 || undefined}
        >
          {cases.map((item, i) => {
            let off = (((i - active) % n) + n) % n;
            if (off > n / 2) off -= n;
            const abs = Math.abs(off);
            const isActive = off === 0;

            return (
              <div
                key={item.slug}
                role="group"
                aria-roledescription="slide"
                aria-label={`${tc.slide(i + 1, n)}: ${item.cliente}`}
                aria-hidden={!isActive || undefined}
                className={c.slide}
                data-abs={abs}
                data-active={isActive || undefined}
                style={{ "--o": off, "--abs": abs, zIndex: 20 - abs } as CSSProperties}
                onClick={isActive ? undefined : () => go(i)}
              >
                {/* inert: nos cards laterais, links e botões não recebem clique nem foco (o clique troca de card) */}
                <div className={c.enter} style={{ "--d": `${0.15 + abs * 0.09}s` } as CSSProperties} inert={!isActive}>
                  <PortfolioCard item={item} index={i} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Anúncio para leitores de tela */}
        <p className="sr-only" aria-live="polite">
          {tc.slide(active + 1, n)}: {cases[active].cliente}
        </p>

        {/* CONTROLES */}
        <div className="mt-8 flex items-center justify-center gap-4 sm:mt-10 sm:gap-6">
          <button type="button" onClick={prev} aria-label={tc.prev} className={c.arrow}>
            <ChevronLeft size={20} aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2" role="group" aria-label={tc.carousel}>
            {cases.map((item, i) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => go(i)}
                aria-label={tc.goTo(item.cliente)}
                aria-current={i === active || undefined}
                className={c.dot}
              />
            ))}
          </div>

          <button type="button" onClick={next} aria-label={tc.next} className={c.arrow}>
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
        <p className="mt-3 text-center text-xs font-medium tabular-nums tracking-[0.14em] text-[var(--fg-3)]" aria-hidden="true">
          {pad(active + 1)} / {pad(n)}
        </p>
      </div>
    </section>
  );
}
