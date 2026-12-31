"use client";

import { ChevronLeft, ChevronRight, Globe } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";

const SETA =
  "flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-linha-2 bg-cartao-2 text-white transition-colors hover:border-agua hover:text-agua";

/**
 * No celular mostra um cartão por vez, com contador, setas e deslize do dedo.
 * A partir de 768 px vira uma grade comum de 3 colunas, sem controles.
 */
export default function Carrossel({
  nomes,
  anterior,
  proximo,
  children,
}: {
  /** Nome de cada cartão, na ordem dos filhos. */
  nomes: string[];
  anterior: string;
  proximo: string;
  children: ReactNode;
}) {
  const trilho = useRef<HTMLDivElement>(null);
  const [atual, setAtual] = useState(0);
  const total = nomes.length;

  /** Distância entre o começo de um cartão e o do seguinte. */
  const passo = (el: HTMLDivElement) => el.scrollWidth / total;

  const ir = (indice: number) => {
    const el = trilho.current;
    if (el) el.scrollTo({ left: ((indice + total) % total) * passo(el) });
  };

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <p
        aria-live="polite"
        className="flex min-h-10 items-center gap-2 self-center rounded-full border border-linha-2 bg-cartao-1 px-4 text-[14px] md:hidden"
      >
        <Globe size={16} aria-hidden="true" className="shrink-0 text-agua" />
        <span className="font-semibold">{nomes[atual]}</span>
        <span className="text-discreto">
          · {atual + 1}/{total}
        </span>
      </p>

      <div
        ref={trilho}
        onScroll={(event) => {
          const el = event.currentTarget;
          setAtual(Math.min(total - 1, Math.max(0, Math.round(el.scrollLeft / passo(el)))));
        }}
        className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] motion-safe:scroll-smooth md:grid md:snap-none md:grid-cols-3 md:gap-5 md:overflow-visible lg:gap-6 [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>

      <div className="flex items-center justify-center gap-4 md:hidden">
        <button type="button" aria-label={anterior} onClick={() => ir(atual - 1)} className={SETA}>
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        <div aria-hidden="true" className="flex items-center gap-2">
          {nomes.map((nome, i) => (
            <span
              key={nome}
              className={`h-1.5 rounded-full transition-all motion-reduce:transition-none ${
                i === atual ? "w-8 bg-agua" : "w-2 bg-linha-3"
              }`}
            />
          ))}
        </div>
        <button type="button" aria-label={proximo} onClick={() => ir(atual + 1)} className={SETA}>
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
