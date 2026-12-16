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

      {/* Centralizado na página: compensa o recuo da seção (linha vertical à esquerda) no computador. */}
      <div className="relative mx-auto mt-10 grid max-w-[960px]! gap-5 lg:-left-[3.1vw]">
        {cases.map((item, index) => (
          <PortfolioCard key={item.slug} item={item} index={index} />
        ))}
      </div>
    </section>
  );
}
