/**
 * Medição de cliques nos botões de WhatsApp.
 *
 * Todo botão de WhatsApp tem data-cta="<origem>" (ex.: "hero", "header", "plano-growth").
 * O CTATracker (no layout) escuta os cliques nesses botões e chama trackCTA.
 * Se o Google Analytics ou o Pixel da Meta não estiverem carregados (ex.: visitante
 * recusou os cookies), nada acontece e o link abre normalmente.
 */

type Gtag = (command: "event", name: string, params: Record<string, string>) => void;
type Fbq = (command: "trackCustom", name: string, params: Record<string, string>) => void;

declare global {
  interface Window {
    gtag?: Gtag;
    fbq?: Fbq;
  }
}

export function trackCTA(origem: string) {
  if (typeof window === "undefined") return;

  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", "click_whatsapp", { cta: origem });
    }
  } catch {
    // Falha no Analytics não pode impedir o clique.
  }

  try {
    if (typeof window.fbq === "function") {
      window.fbq("trackCustom", "ClickWhatsApp", { cta: origem });
    }
  } catch {
    // Falha no Pixel não pode impedir o clique.
  }
}
