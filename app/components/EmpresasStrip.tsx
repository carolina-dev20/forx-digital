"use client";

import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";

import s from "./scenes/scenes.module.css";
import { useHref, useLang } from "./LangProvider";
import { type Dict } from "../i18n";

const TEXT: Dict<{ question: string; link: string }> = {
  pt: { question: "Sua empresa precisa de um projeto sob medida?", link: "Conheça a FORX para empresas" },
  en: { question: "Does your company need a tailor-made project?", link: "See FORX for companies" },
  es: { question: "¿Tu empresa necesita un proyecto a medida?", link: "Conoce FORX para empresas" },
};

/** Home: faixa discreta que leva para /empresas (projetos maiores). */
export default function EmpresasStrip() {
  const lang = useLang();
  const href = useHref();
  const t = TEXT[lang];

  return (
    <section className={s.block} data-tone="light" style={{ paddingTop: 36, paddingBottom: 36 }}>
      <div
        className={`${s.fade} flex flex-col gap-3 rounded-2xl border border-[var(--panel-line)] bg-[#111111] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6`}
        data-fade
      >
        <p className="flex items-center gap-3 text-[15px] font-medium text-[var(--fg)]">
          <Building2 size={18} className="shrink-0 text-[#ffd400]" aria-hidden="true" />
          {t.question}
        </p>
        <Link
          href={href("/empresas")}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#fafafa]! hover:text-[#ffd400]!"
          style={{ textDecoration: "underline", textUnderlineOffset: "4px" }}
        >
          {t.link}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
