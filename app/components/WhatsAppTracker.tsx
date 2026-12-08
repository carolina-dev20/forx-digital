"use client";

import { useEffect } from "react";

import { stripLocale } from "../i18n";
import { isWhatsAppHref, slugify, trackCTA } from "../tracking";

/**
 * Mede TODOS os cliques para o WhatsApp do site, em todas as páginas.
 *
 * Um único ouvinte no document (fase de captura): qualquer clique dentro de um link
 * para o WhatsApp dispara trackCTA(origem), inclusive em botões criados no futuro,
 * sem precisar mexer neles.
 *
 * origem = data-cta do link; sem data-cta: "<página>-<texto do botão>",
 * ex.: "precos-comecar-agora" (a home vira "home").
 *
 * - Link em nova aba (padrão dos botões de WhatsApp): o evento é enviado sem atrasar.
 * - Link na mesma aba: o clique espera o GA4 confirmar o envio (máx. ~0,8 s).
 */
export default function WhatsAppTracker() {
  useEffect(() => {
    function origemDe(link: HTMLAnchorElement) {
      const cta = link.getAttribute("data-cta")?.trim();
      if (cta) return cta;

      const page = slugify(stripLocale(window.location.pathname)) || "home";
      const label = slugify(
        link.textContent?.trim() || link.getAttribute("aria-label") || ""
      );
      return label ? `${page}-${label}` : `${page}-whatsapp`;
    }

    function handleClick(event: MouseEvent) {
      const target = event.target as Element | null;
      const link = target?.closest?.("a");
      if (!(link instanceof HTMLAnchorElement)) return;

      const href = link.getAttribute("href");
      if (!isWhatsAppHref(href)) return;

      const origem = origemDe(link);

      const sameTab =
        link.target !== "_blank" &&
        event.button === 0 &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.shiftKey &&
        !event.altKey;

      if (sameTab) {
        event.preventDefault();
        const url = link.href;
        trackCTA(origem, () => window.location.assign(url));
        return;
      }

      trackCTA(origem);
    }

    // Captura: o clique é registrado antes dos outros ouvintes e mesmo que algum
    // interrompa a propagação.
    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  return null;
}
