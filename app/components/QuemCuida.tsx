"use client";

import Image from "next/image";
import { MessageCircle } from "lucide-react";

import { founder } from "@/data/founder";
import { d } from "./scenes/blocks";
import s from "./scenes/scenes.module.css";
import { useLang } from "./LangProvider";
import WhatsAppLink from "./WhatsAppLink";
import type { Dict } from "../i18n";

/**
 * TODO_CONTEUDO: preencher data/founder.ts (nome, cargo, 2 linhas e a foto
 * /public/fundador.jpg) e só então trocar para true.
 */
const SHOW_QUEM_CUIDA = false;

const TEXT: Dict<{
  label: string;
  photoOf: (name: string) => string;
  button: string;
  message: string;
}> = {
  pt: {
    label: "QUEM CUIDA DO SEU PROJETO",
    photoOf: (name) => `Foto de ${name}`,
    button: "Falar comigo no WhatsApp",
    message: "Oi! Vim pelo site e quero falar com você sobre o meu projeto.",
  },
  en: {
    label: "WHO TAKES CARE OF YOUR PROJECT",
    photoOf: (name) => `Photo of ${name}`,
    button: "Talk to me on WhatsApp",
    message: "Hi! I came from the website and I want to talk to you about my project.",
  },
  es: {
    label: "QUIÉN CUIDA TU PROYECTO",
    photoOf: (name) => `Foto de ${name}`,
    button: "Hablar conmigo por WhatsApp",
    message: "¡Hola! Vengo del sitio web y quiero hablar contigo sobre mi proyecto.",
  },
};

/** Faixa com foto, nome e 2 linhas de quem atende o cliente + botão de WhatsApp. */
export default function QuemCuida() {
  const lang = useLang();
  const t = TEXT[lang];
  const bio = founder.bio[lang].filter(Boolean);

  // Só aparece com a flag ligada e o conteúdo mínimo preenchido.
  if (!SHOW_QUEM_CUIDA || !founder.name || !founder.photo) return null;

  return (
    <section id="quem-cuida" className={`${s.block} scroll-mt-20`} data-tone="light">
      <div
        className={`${s.fade} flex flex-col gap-6 rounded-[20px] border border-[var(--panel-line)] bg-[var(--card)] p-6 sm:flex-row sm:items-center sm:p-8`}
        data-fade
        style={d(0)}
      >
        <Image
          src={founder.photo}
          alt={t.photoOf(founder.name)}
          width={120}
          height={120}
          className="h-[120px] w-[120px] shrink-0 rounded-full object-cover"
        />

        <div className="flex-1">
          <p className="text-xs font-semibold tracking-[0.18em] text-[var(--hl)]">{t.label}</p>
          <h2 className="mt-2 text-[26px] font-medium tracking-[-0.02em] text-[var(--fg)]">
            {founder.name}
          </h2>
          {founder.role && (
            <p className="mt-1 text-[15px] font-medium text-[var(--fg-2)]">{founder.role}</p>
          )}
          {bio.map((line) => (
            <p key={line} className="mt-2 max-w-3xl text-base leading-7 text-[var(--fg-2)]">
              {line}
            </p>
          ))}

          <WhatsAppLink
            source="sobre"
            message={t.message}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#1a1238] px-5 py-3 text-sm font-semibold text-white! transition-colors hover:bg-[#3b0764]"
          >
            <MessageCircle size={16} aria-hidden="true" />
            {t.button}
          </WhatsAppLink>
        </div>
      </div>
    </section>
  );
}
