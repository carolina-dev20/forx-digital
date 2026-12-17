"use client";

import { getCases } from "@/data/cases";
import PortfolioCard, { PORTFOLIO_TEXT } from "./cases/PortfolioCard";
import { BlockHead } from "./scenes/blocks";
import s from "./scenes/scenes.module.css";
import { useLang } from "./LangProvider";

/** Portfólio da home: um card largo por projeto (veja PortfolioCard). */
export default function HomePortfolio() {
  const lang = useLang();
  const t = PORTFOLIO_TEXT[lang];
  const cases = getCases(lang);

  return (
    <section id="portfolio" className={`${s.block} scroll-mt-20`} data-tone="light">
      <BlockHead
        title={[{ text: t.title[0] }, { text: t.title[1], hl: true }]}
        lead={t.lead}
      />

      {/* Celular e tablet: carrossel lateral. Computador: cards lado a lado, centralizados (compensa o recuo da seção). */}
      <div className="relative mx-auto mt-10 flex max-w-[800px]! snap-x snap-mandatory items-stretch gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:-left-[3.1vw] lg:grid lg:grid-cols-2 lg:gap-6 lg:overflow-visible lg:pb-0">
        {cases.map((item, index) => (
          <PortfolioCard key={item.slug} item={item} index={index} />
        ))}
      </div>
    </section>
  );
}
