"use client";

import Image from "next/image";

import { depoimentos as todos, type Depoimento } from "@/data/depoimentos";
import { BlockHead, d } from "./scenes/blocks";
import s from "./scenes/scenes.module.css";
import { useLang } from "./LangProvider";
import type { Dict } from "../i18n";

const TEXT: Dict<{ label: string; title: string; printOf: (nome: string) => string }> = {
  pt: {
    label: "DEPOIMENTOS",
    title: "O que dizem os nossos clientes",
    printOf: (nome) => `Print do depoimento de ${nome}`,
  },
  en: {
    label: "TESTIMONIALS",
    title: "What our customers say",
    printOf: (nome) => `Screenshot of ${nome}'s testimonial`,
  },
  es: {
    label: "TESTIMONIOS",
    title: "Lo que dicen nuestros clientes",
    printOf: (nome) => `Captura del testimonio de ${nome}`,
  },
};

/**
 * Depoimentos de clientes (dados em data/depoimentos.ts).
 * Com a lista vazia, não renderiza nada.
 */
export default function Depoimentos({ items = todos }: { items?: Depoimento[] }) {
  const lang = useLang();
  const t = TEXT[lang];

  if (items.length === 0) return null;

  return (
    <section id="depoimentos" className={`${s.block} scroll-mt-20`} data-tone="light">
      <BlockHead label={t.label} title={[{ text: t.title }]} />

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <figure
            key={`${item.nome}-${index}`}
            className={`${s.fade} flex flex-col rounded-[20px] border border-[var(--panel-line)] bg-[var(--card)] p-6`}
            data-fade
            style={d(0.08 * (index % 3))}
          >
            {item.imagemPrint && (
              <Image
                src={item.imagemPrint}
                alt={t.printOf(item.nome)}
                width={600}
                height={600}
                sizes="(min-width: 1024px) 360px, (min-width: 768px) 45vw, 90vw"
                className="mb-5 h-auto w-full rounded-xl border border-[var(--panel-line)]"
              />
            )}
            <blockquote className="flex-1 text-base leading-7 text-[var(--fg-2)]">
              “{item.texto}”
            </blockquote>
            <figcaption className="mt-5">
              <span className="block font-medium text-[var(--fg)]">{item.nome}</span>
              <span className="block text-sm text-[var(--fg-2)]">{item.negocio}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
