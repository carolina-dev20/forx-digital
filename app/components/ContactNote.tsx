"use client";

import type { Dict } from "@/app/i18n";
import { useLang } from "./LangProvider";

const NOTE: Dict<string> = {
  pt: "Respondo em até 1h · Diagnóstico grátis, sem compromisso",
  en: "I reply within 1 hour · Free assessment, no commitment",
  es: "Respondo en hasta 1 h · Diagnóstico gratis, sin compromiso",
};

/** Microtexto logo abaixo dos botões de WhatsApp (topo e chamada final de cada página). */
export default function ContactNote({ className = "" }: { className?: string }) {
  const lang = useLang();
  return <p className={`text-center text-[13px] leading-5 text-[#8a8494] ${className}`}>{NOTE[lang]}</p>;
}
