"use client";

import { useEffect } from "react";

import { trackCTA } from "../tracking";

/**
 * Um único ouvinte de cliques para o site todo: qualquer elemento com
 * data-cta="<origem>" dispara trackCTA(origem) ao ser clicado, antes de o link abrir.
 *
 * - Link em nova aba (target="_blank", padrão dos botões de WhatsApp): a página atual
 *   continua aberta, então o evento é enviado sem atrasar o clique.
 * - Link na mesma aba: o clique é segurado até o GA4 confirmar o envio (máx. ~0,8 s)
 *   e só então o WhatsApp é aberto.
 */
export default function CTATracker() {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const target = event.target as Element | null;
      const el = target?.closest?.("[data-cta]");
      const origem = el?.getAttribute("data-cta");
      if (!el || !origem) return;

      const link = el instanceof HTMLAnchorElement ? el : null;
      const sameTab =
        link &&
        link.href &&
        link.target !== "_blank" &&
        !event.defaultPrevented &&
        event.button === 0 &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.shiftKey &&
        !event.altKey;

      if (sameTab) {
        event.preventDefault();
        const href = link.href;
        trackCTA(origem, () => window.location.assign(href));
        return;
      }

      trackCTA(origem);
    }

    // Captura: registra o clique antes dos outros ouvintes e mesmo que algum interrompa a propagação.
    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  return null;
}
