"use client";

import Link from "next/link";
import { ArrowRight, Fingerprint, ShieldCheck, TrendingUp } from "lucide-react";

import { BlockHead, d } from "../scenes/blocks";
import s from "../scenes/scenes.module.css";
import { useLang } from "../LangProvider";
import type { Dict } from "../../i18n";
import { IDV_PAGE } from "./data";

const TEXT: Dict<{
  label: string;
  title: string;
  lead: string;
  cards: { title: string; text: string }[];
  button: string;
}> = {
  pt: {
    label: "IDENTIDADE VISUAL",
    title: "Sua marca é a primeira impressão. Ela está vendendo por você?",
    lead: "Uma identidade profissional passa confiança, faz seu negócio ser lembrado e ajuda a cobrar o preço que ele vale.",
    cards: [
      { title: "Mais confiança", text: "O cliente decide em segundos se o seu negócio parece sério. Uma marca bem feita passa essa segurança." },
      { title: "Mais lembrança", text: "Cores e estilo sempre iguais fazem as pessoas reconhecerem e indicarem você." },
      { title: "Mais faturamento", text: "Marca profissional justifica um preço melhor e faz seus anúncios converterem mais." },
    ],
    button: "Descubra como sua marca pode vender mais",
  },
  en: {
    label: "BRAND IDENTITY",
    title: "Your brand is the first impression. Is it selling for you?",
    lead: "A professional identity builds trust, makes your business memorable and helps you charge what it is worth.",
    cards: [
      { title: "More trust", text: "Customers decide in seconds whether your business looks serious. A well-made brand gives them that confidence." },
      { title: "More recall", text: "Consistent colors and style make people recognize you and recommend you." },
      { title: "More revenue", text: "A professional brand supports better prices and makes your ads convert more." },
    ],
    button: "See how your brand can sell more",
  },
  es: {
    label: "IDENTIDAD VISUAL",
    title: "Tu marca es la primera impresión. ¿Está vendiendo por ti?",
    lead: "Una identidad profesional transmite confianza, hace que tu negocio sea recordado y ayuda a cobrar lo que vale.",
    cards: [
      { title: "Más confianza", text: "El cliente decide en segundos si tu negocio parece serio. Una marca bien hecha transmite esa seguridad." },
      { title: "Más recordación", text: "Colores y estilo siempre iguales hacen que te reconozcan y te recomienden." },
      { title: "Más facturación", text: "Una marca profesional justifica un mejor precio y hace que tus anuncios conviertan más." },
    ],
    button: "Descubre cómo tu marca puede vender más",
  },
};

const ICONS = [ShieldCheck, Fingerprint, TrendingUp];

/**
 * Home: chamada para a página /identidade-visual (logo depois dos serviços).
 * Entrada suave pelo data-fade do site (já respeita "reduzir movimento");
 * o movimento do hover só acontece com motion-safe.
 */
export default function IdentidadeHome() {
  const lang = useLang();
  const t = TEXT[lang];

  return (
    <section id="identidade-visual" className={`${s.block} scroll-mt-20`} data-tone="light">
      <BlockHead label={t.label} title={[{ text: t.title }]} lead={t.lead} />

      <ul className="mt-10 grid gap-5 md:grid-cols-3">
        {t.cards.map((card, index) => {
          const Icon = ICONS[index];
          return (
            <li
              key={card.title}
              className={`${s.fade} group rounded-[20px] border border-[var(--panel-line)] bg-[var(--card)] p-6 transition-[border-color,box-shadow,translate] duration-300 hover:border-[#7942E8]/40 hover:shadow-[0_18px_40px_-18px_rgba(59,7,100,0.35)] motion-safe:hover:-translate-y-1`}
              data-fade
              style={d(0.08 * index)}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#3b0764] text-white transition-colors duration-300 group-hover:bg-[#7942E8]">
                <Icon size={20} aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-[20px] font-medium tracking-[-0.02em] text-[var(--fg)]">{card.title}</h3>
              <p className="mt-2 text-[15px] leading-6 text-[var(--fg-2)]">{card.text}</p>
            </li>
          );
        })}
      </ul>

      <p className={`${s.fade} mt-9`} data-fade>
        {/* A página existe só em português: mesmo endereço em todos os idiomas. */}
        <Link
          href={IDV_PAGE}
          className="inline-flex items-center gap-2 rounded-full bg-[#1a1238] px-6 py-3.5 text-sm font-semibold text-white! transition-colors hover:bg-[#3b0764] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7942E8]"
        >
          {t.button}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </p>
    </section>
  );
}
