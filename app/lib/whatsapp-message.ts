/**
 * Mensagens prontas do WhatsApp: curtas e informais, para a pessoa só tocar em "enviar".
 * Todo botão de WhatsApp (WhatsAppLink) usa estas funções; não escreva mensagens soltas
 * nas páginas. Nada além da frase (sem nome, lista ou perguntas).
 *
 * - Página /google-meu-negocio: GMN.
 * - Botões de plano: PLAN (com o preço do plano).
 * - Home e demais páginas: DEFAULT.
 */

import type { Dict, Locale } from "@/app/i18n";

const DEFAULT: Dict<string> = {
  pt: "Oi! Vi o site da FORX e quero saber mais.",
  en: "Hi! I saw the FORX website and want to know more.",
  es: "¡Hola! Vi el sitio de FORX y quiero saber más.",
};

const GMN: Dict<string> = {
  pt: "Oi! Quero aparecer no Google Maps 🙂",
  en: "Hi! I want to show up on Google Maps 🙂",
  es: "¡Hola! Quiero aparecer en Google Maps 🙂",
};

const PLAN: Dict<(price: string) => string> = {
  pt: (price) => `Oi! Quero saber do plano de R$ ${price}.`,
  en: (price) => `Hi! I want to know about the R$ ${price} plan.`,
  es: (price) => `¡Hola! Quiero saber del plan de R$ ${price}.`,
};

/** Mensagem da página (pathname com ou sem prefixo de idioma, ex.: "/en/google-meu-negocio"). */
export function pageWhatsAppMessage(lang: Locale, pathname: string | null): string {
  const segments = (pathname ?? "").split("/");
  return segments.includes("google-meu-negocio") ? GMN[lang] : DEFAULT[lang];
}

/** Mensagem dos botões de plano (preço como aparece na tabela, ex.: "195" ou "1.197"). */
export function planWhatsAppMessage(lang: Locale, price: string): string {
  return PLAN[lang](price);
}
