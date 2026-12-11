"use client";

import { useSyncExternalStore } from "react";

import { updateGoogleConsent } from "./track";

/**
 * Escolha do aviso de cookies (LGPD), compartilhada entre o aviso (CookieConsent)
 * e os scripts de medição (Analytics).
 *
 * - "accepted": libera Pixel da Meta, Google Ads e Clarity, e cookies do GA4.
 * - "rejected": nada disso carrega; o GA4 mede sem cookies (Consent Mode v2).
 * - null: ainda sem escolha (o aviso aparece).
 */
export type ConsentChoice = "accepted" | "rejected" | null;

/** Onde fica salva a escolha ("accepted" | "rejected"). */
export const CONSENT_KEY = "forx-cookie-consent";

// Escolha feita nesta visita, caso o navegador bloqueie o localStorage.
let sessionChoice: ConsentChoice = null;
const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

function read(): ConsentChoice {
  try {
    const saved = localStorage.getItem(CONSENT_KEY);
    if (saved === "accepted" || saved === "rejected") return saved;
  } catch {
    // Armazenamento bloqueado: vale a escolha desta visita.
  }
  return sessionChoice;
}

/**
 * Escolha atual. undefined = ainda no servidor / antes de o navegador carregar
 * (nada de medição opcional e nenhum aviso é exibido nesse momento).
 */
export function useConsent(): ConsentChoice | undefined {
  return useSyncExternalStore<ConsentChoice | undefined>(subscribe, read, () => undefined);
}

/** Salva a escolha, avisa o Google (Consent Mode) e os componentes que dependem dela. */
export function saveConsent(choice: "accepted" | "rejected") {
  sessionChoice = choice;
  try {
    localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    // Navegação privada ou armazenamento bloqueado: a escolha vale só para esta visita.
  }
  updateGoogleConsent(choice === "accepted");
  listeners.forEach((notify) => notify());
}

/** Prefixos dos cookies de medição: GA4, Google Ads, Pixel da Meta e Clarity. */
const TRACKING_COOKIES = ["_ga", "_gcl", "_fbp", "_fbc", "_clck", "_clsk"];

/**
 * Apaga a escolha e os cookies de medição deste site, e recarrega a página para o
 * aviso aparecer de novo (botão "Gerenciar cookies" da Política de Privacidade).
 */
export function resetConsent() {
  try {
    localStorage.removeItem(CONSENT_KEY);
  } catch {
    // Armazenamento bloqueado: não há escolha salva para apagar.
  }

  const host = window.location.hostname.replace(/^www\./, "");
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (TRACKING_COOKIES.some((prefix) => name.startsWith(prefix))) {
      for (const domain of ["", `; domain=.${host}`, `; domain=${window.location.hostname}`]) {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
      }
    }
  }

  window.location.reload();
}
