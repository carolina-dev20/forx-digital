/**
 * Medição de leads (cliques no WhatsApp e envios do formulário).
 *
 * Todo botão de WhatsApp do site usa o componente WhatsAppLink, que chama
 * trackLead(source) no clique. O formulário chama trackLead("form_contato")
 * depois de salvar o lead. Não chame trackLead em outros lugares para o mesmo
 * clique: ele seria contado duas vezes.
 *
 * IDs (variáveis de ambiente, veja .env.example). Sem o ID, o envio é ignorado.
 */

/**
 * GA4: usa NEXT_PUBLIC_GA4_ID quando existir; sem ela, cai no ID atual do site
 * (é público, aparece no HTML) para a medição não parar se a variável faltar.
 */
export const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID || "G-VZ6MLMPLTZ";
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "";
export const GADS_ID = process.env.NEXT_PUBLIC_GADS_ID ?? "";
export const GADS_LEAD_LABEL = process.env.NEXT_PUBLIC_GADS_LEAD_LABEL ?? "";
export const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID ?? "";

type Gtag = (command: "event" | "consent" | "config" | "js", ...args: unknown[]) => void;
type Fbq = (command: "init" | "track" | "trackCustom", ...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: Gtag;
    fbq?: Fbq;
    dataLayer?: unknown[];
  }
}

/**
 * Avisa o Google da escolha do visitante no aviso de cookies (Consent Mode v2).
 * Aceitou: GA4 e Google Ads podem gravar cookies. Recusou: só medição sem cookies.
 */
export function updateGoogleConsent(granted: boolean) {
  const value = granted ? "granted" : "denied";
  try {
    window.gtag?.("consent", "update", {
      analytics_storage: value,
      ad_storage: value,
      ad_user_data: value,
      ad_personalization: value,
    });
  } catch {
    // Sem gtag: nada a atualizar.
  }
}

/** Tempo máximo de espera pelo envio antes de seguir (quando há onDone). */
const MAX_WAIT_MS = 800;

/**
 * Registra um lead em todas as ferramentas carregadas:
 * - GA4: generate_lead { lead_source, cta, page_path, ...extra }
 * - GA4: ads_conversion_Contact_1 (conversão do Google Ads importada do GA4, já em uso)
 * - Google Ads: conversion { send_to: GADS_ID/GADS_LEAD_LABEL } (só com consentimento)
 * - Meta: Lead { content_name: source } (só com consentimento)
 *
 * onDone (opcional): chamado quando o GA4 confirma o envio, após ~0,8 s, ou na hora se
 * o gtag não estiver carregado. Use antes de sair da página na mesma aba.
 * Nunca lança erro: falha de medição não pode impedir o contato.
 */
export function trackLead(
  source: string,
  extra?: Record<string, string>,
  onDone?: () => void
) {
  let finished = false;
  const done = () => {
    if (finished) return;
    finished = true;
    onDone?.();
  };

  if (typeof window === "undefined") return done();

  let waiting = false;
  const page_path = window.location.pathname;

  try {
    if (typeof window.gtag === "function") {
      if (GA4_ID) {
        // Conversão já configurada no Google Ads (importada do GA4): mantida.
        window.gtag("event", "ads_conversion_Contact_1", {
          cta: source,
          page_path,
          transport_type: "beacon",
        });
        window.gtag("event", "generate_lead", {
          ...extra,
          lead_source: source,
          cta: source,
          page_path,
          transport_type: "beacon",
          event_callback: done,
          event_timeout: MAX_WAIT_MS,
        });
        waiting = Boolean(onDone);
      }
      if (GADS_ID && GADS_LEAD_LABEL) {
        window.gtag("event", "conversion", {
          send_to: `${GADS_ID}/${GADS_LEAD_LABEL}`,
          transport_type: "beacon",
        });
      }
    }
  } catch {
    // Falha no Google não pode impedir o clique.
  }

  try {
    window.fbq?.("track", "Lead", { content_name: source });
  } catch {
    // Falha no Pixel não pode impedir o clique.
  }

  if (!waiting) return done();
  // Garantia caso o event_callback nunca seja chamado (ex.: bloqueador de anúncios).
  window.setTimeout(done, MAX_WAIT_MS + 100);
}

/**
 * Clique em botão de WhatsApp: envia click_whatsapp ao GA4 e registra o lead (trackLead).
 * Usado pelo WhatsAppLink; formulários usam trackLead direto.
 */
export function trackWhatsAppClick(source: string) {
  try {
    if (typeof window !== "undefined" && typeof window.gtag === "function" && GA4_ID) {
      window.gtag("event", "click_whatsapp", {
        cta: source,
        page_path: window.location.pathname,
        transport_type: "beacon",
      });
    }
  } catch {
    // Falha de medição não pode impedir o clique.
  }
  trackLead(source);
}

/**
 * Clique em botão de ligar (tel:): envia click_call ao GA4.
 * Não conta como lead do WhatsApp (ads_conversion_Contact_1 fica só para o WhatsApp).
 */
export function trackCall(source: string) {
  try {
    if (typeof window !== "undefined" && typeof window.gtag === "function" && GA4_ID) {
      window.gtag("event", "click_call", {
        cta: source,
        page_path: window.location.pathname,
        transport_type: "beacon",
      });
    }
  } catch {
    // Falha de medição não pode impedir a ligação.
  }
}
