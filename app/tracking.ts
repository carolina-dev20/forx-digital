/**
 * Medição de cliques para o WhatsApp.
 *
 * - Links: o WhatsAppTracker (no layout raiz) detecta QUALQUER clique em link para o
 *   WhatsApp (wa.me, api.whatsapp.com, web.whatsapp.com, whatsapp://), em qualquer
 *   página, inclusive botões criados no futuro, e chama trackCTA uma única vez.
 *   A origem vem do atributo data-cta do link; sem ele, é gerada pelo endereço da
 *   página + texto do botão (ex.: "precos-comecar-agora").
 * - WhatsApp aberto por JavaScript (window.open, ex.: formulário de contato): chame
 *   trackCTA(origem) manualmente antes de abrir.
 * Não chame trackCTA no onClick de links: o clique seria contado duas vezes.
 *
 * GA4 (propriedade "Forx Digital"): instalado no layout raiz (app/[lang]/layout.tsx)
 * em todas as páginas, com o Modo de Consentimento do Google. Se o gtag não estiver
 * carregado (ex.: bloqueador de anúncios), nada é enviado e o link abre normalmente.
 */

/** ID da propriedade GA4 "Forx Digital". */
export const GA_ID = "G-VZ6MLMPLTZ";

/** Onde fica salva a escolha do aviso de cookies ("accepted" | "rejected"). */
export const CONSENT_KEY = "forx-cookie-consent";

type Gtag = (command: "event" | "consent", name: string, params: Record<string, unknown>) => void;
type Fbq = (command: "trackCustom", name: string, params: Record<string, string>) => void;

declare global {
  interface Window {
    gtag?: Gtag;
    fbq?: Fbq;
  }
}

/**
 * Avisa o Google da escolha do visitante no aviso de cookies (Modo de Consentimento v2).
 * Aceitou: o GA4 e o Google Ads podem gravar cookies. Recusou: só medições sem cookies.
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

/** Endereços que abrem o WhatsApp. */
const WHATSAPP_HREF = /^(whatsapp:|https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)(\/|$|\?))/i;

export function isWhatsAppHref(href: string | null | undefined): boolean {
  return Boolean(href && WHATSAPP_HREF.test(href.trim()));
}

/** "Começar agora!" → "comecar-agora" (no máximo 5 palavras). */
export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean)
    .slice(0, 5)
    .join("-");
}

/** Tempo máximo de espera pelo envio antes de seguir com o link na mesma aba. */
const MAX_WAIT_MS = 800;

/**
 * Registra o clique no WhatsApp.
 *
 * onDone (opcional): chamado depois que o GA4 confirma o envio, ou após MAX_WAIT_MS,
 * ou na hora se o gtag não estiver carregado. Usado quando o link abre na mesma aba,
 * para o evento não se perder ao sair da página. Links em nova aba não precisam.
 */
export function trackCTA(origem: string, onDone?: () => void) {
  let finished = false;
  const done = () => {
    if (finished) return;
    finished = true;
    onDone?.();
  };

  if (typeof window === "undefined") return done();

  let waiting = false;

  try {
    if (typeof window.gtag === "function") {
      // Conversão do Google Ads (importada do GA4) e evento próprio de clique.
      // "beacon": o navegador entrega o envio mesmo que a página seja deixada.
      const page_path = window.location.pathname;
      window.gtag("event", "ads_conversion_Contact_1", {
        cta: origem,
        page_path,
        transport_type: "beacon",
      });
      window.gtag("event", "click_whatsapp", {
        cta: origem,
        page_path,
        transport_type: "beacon",
        event_callback: done,
        event_timeout: MAX_WAIT_MS,
      });
      waiting = Boolean(onDone);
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

  if (!waiting) return done();
  // Garantia extra caso o event_callback nunca seja chamado (ex.: bloqueador de anúncios).
  window.setTimeout(done, MAX_WAIT_MS + 100);
}
