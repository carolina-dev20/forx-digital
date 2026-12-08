"use client";

import { useEffect } from "react";

import { trackCTA } from "../tracking";

/**
 * Um único ouvinte de cliques para o site todo: qualquer elemento com
 * data-cta="<origem>" dispara trackCTA(origem) ao ser clicado.
 * Assim cada botão só precisa do atributo, sem onClick próprio.
 */
export default function CTATracker() {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const target = event.target as Element | null;
      const el = target?.closest?.("[data-cta]");
      const origem = el?.getAttribute("data-cta");
      if (origem) trackCTA(origem);
    }

    // Captura: registra o clique mesmo que algum componente interrompa a propagação.
    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  return null;
}
