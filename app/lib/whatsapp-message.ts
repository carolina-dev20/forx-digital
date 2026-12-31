/**
 * Mensagens prontas do WhatsApp: uma por contexto, curtas, para a pessoa só tocar em "enviar".
 * Todo botão de WhatsApp (WhatsAppLink) usa whatsAppMessage(); não escreva mensagens soltas nas páginas.
 *
 * Como o contexto é escolhido (o primeiro que valer):
 * 1. Botão de plano (prop `plan`): mensagem do plano, com o preço.
 * 2. Contexto explícito do botão (prop `context`), ex.: cards do FORX Pro e do FORX Clínica.
 * 3. Contexto da página, pelo endereço (CONTEXT_BY_PATH).
 * 4. Mensagem padrão.
 */

import type { Dict, Locale } from "@/app/i18n";

export type WhatsAppContext = "default" | "site" | "gmn" | "trafego" | "sistema" | "pro" | "clinica" | "menu" | "empresas" | "diagnostico" | "agendar" | "clinicas";

const MESSAGES: Record<WhatsAppContext, Dict<string>> = {
  default: {
    pt: "Oi! Vi o site da FORX e quero saber mais.",
    en: "Hi! I saw the FORX website and want to know more.",
    es: "¡Hola! Vi el sitio de FORX y quiero saber más.",
  },
  site: {
    pt: "Oi! Quero um site para o meu negócio.",
    en: "Hi! I want a website for my business.",
    es: "¡Hola! Quiero un sitio web para mi negocio.",
  },
  gmn: {
    pt: "Oi! Quero aparecer no Google Maps 🙂",
    en: "Hi! I want to show up on Google Maps 🙂",
    es: "¡Hola! Quiero aparecer en Google Maps 🙂",
  },
  trafego: {
    pt: "Oi! Quero anunciar no Google e no Instagram.",
    en: "Hi! I want to advertise on Google and Instagram.",
    es: "¡Hola! Quiero anunciar en Google e Instagram.",
  },
  sistema: {
    pt: "Oi! Quero conhecer o Sistema FORX.",
    en: "Hi! I want to learn about the FORX System.",
    es: "¡Hola! Quiero conocer el Sistema FORX.",
  },
  pro: {
    pt: "Oi! Quero conhecer o FORX Pro.",
    en: "Hi! I want to learn about FORX Pro.",
    es: "¡Hola! Quiero conocer FORX Pro.",
  },
  clinica: {
    pt: "Oi! Quero conhecer o FORX Clínica.",
    en: "Hi! I want to learn about FORX Clinic.",
    es: "¡Hola! Quiero conocer FORX Clínica.",
  },
  menu: {
    pt: "Oi! Quero conhecer o FORX Menu.",
    en: "Hi! I want to learn about FORX Menu.",
    es: "¡Hola! Quiero conocer FORX Menu.",
  },
  // Botão "Diagnóstico gratuito" do topo da home.
  diagnostico: {
    pt: "Oi! Quero um diagnóstico gratuito do meu negócio.",
    en: "Hi! I want a free assessment of my business.",
    es: "¡Hola! Quiero un diagnóstico gratis de mi negocio.",
  },
  // Botões "Agendar diagnóstico" da home.
  agendar: {
    pt: "Oi! Quero agendar um diagnóstico para a minha empresa.",
    en: "Hi! I want to book an assessment for my company.",
    es: "¡Hola! Quiero agendar un diagnóstico para mi empresa.",
  },
  // Página /clinicas (só em português).
  clinicas: {
    pt: "Oi! Quero agendar um diagnóstico para a minha clínica.",
    en: "Hi! I want to book an assessment for my clinic.",
    es: "¡Hola! Quiero agendar un diagnóstico para mi clínica.",
  },
  // Página /empresas: roteiro para a empresa já se apresentar (uma informação por linha).
  empresas: {
    pt: "Olá! Quero agendar um diagnóstico para minha empresa.\nEmpresa:\nSegmento:\nPrincipal objetivo:",
    en: "Hello! I want to schedule an assessment for my company.\nCompany:\nIndustry:\nMain goal:",
    es: "¡Hola! Quiero agendar un diagnóstico para mi empresa.\nEmpresa:\nSector:\nObjetivo principal:",
  },
};

const PLAN: Dict<(price: string) => string> = {
  pt: (price) => `Oi! Quero saber do plano de R$ ${price}.`,
  en: (price) => `Hi! I want to know about the R$ ${price} plan.`,
  es: (price) => `¡Hola! Quiero saber del plan de R$ ${price}.`,
};

/** Primeiro segmento do endereço (sem idioma) → contexto da página. */
const CONTEXT_BY_PATH: Record<string, WhatsAppContext> = {
  "google-meu-negocio": "gmn",
  "criacao-de-sites": "site",
  "trafego-pago": "trafego",
  "sistema-forx": "sistema",
  empresas: "empresas",
  clinicas: "clinicas",
};

/** Contexto da página (pathname com ou sem prefixo de idioma, ex.: "/en/trafego-pago"). */
export function pageContext(pathname: string | null): WhatsAppContext {
  for (const segment of (pathname ?? "").split("/")) {
    const context = CONTEXT_BY_PATH[segment];
    if (context) return context;
  }
  return "default";
}

/** Função central: a mensagem de um botão de WhatsApp. */
export function whatsAppMessage({
  lang,
  pathname,
  context,
  plan,
}: {
  lang: Locale;
  pathname: string | null;
  /** Contexto explícito do botão (vale mais que o da página). */
  context?: WhatsAppContext;
  /** Preço do plano como aparece na tabela (ex.: "195" ou "1.197"). */
  plan?: string;
}): string {
  if (plan) return PLAN[lang](plan);
  return MESSAGES[context ?? pageContext(pathname)][lang];
}

/**
 * Acrescenta um complemento (ex.: a origem " (vim pelo Google)") ao fim da primeira linha,
 * para não cair depois de um campo do roteiro, como "Principal objetivo:".
 */
export function appendToFirstLine(message: string, suffix: string): string {
  if (!suffix) return message;
  const [first, ...rest] = message.split("\n");
  return [first + suffix, ...rest].join("\n");
}
