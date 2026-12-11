import type { Locale } from "../i18n";

/**
 * Origem do tráfego (UTMs e IDs de clique dos anúncios).
 *
 * Na primeira página da visita, captureUtm() guarda no sessionStorage os parâmetros
 * da URL e a página de entrada. Eles acompanham o lead (formulário) e a mensagem do
 * WhatsApp, mesmo que a pessoa navegue por outras páginas antes de entrar em contato.
 */

export type UtmData = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  gclid?: string;
  fbclid?: string;
  landing_page?: string;
};

const KEY = "forx-utm";
const PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "gclid", "fbclid"] as const;

/** Guarda a origem na primeira página da visita (as seguintes não sobrescrevem). */
export function captureUtm() {
  try {
    if (sessionStorage.getItem(KEY)) return;
    const url = new URL(window.location.href);
    const data: UtmData = { landing_page: url.pathname + url.search };
    for (const name of PARAMS) {
      const value = url.searchParams.get(name);
      if (value) data[name] = value.slice(0, 200);
    }
    sessionStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // sessionStorage bloqueado: segue sem origem.
  }
}

/** Origem guardada nesta visita (vazio se não houver). */
export function getUtm(): UtmData {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as UtmData) : {};
  } catch {
    return {};
  }
}

/** Nomes legíveis das origens mais comuns. */
const SOURCE_NAMES: Record<string, string> = {
  google: "Google",
  facebook: "Facebook",
  fb: "Facebook",
  meta: "Facebook",
  instagram: "Instagram",
  ig: "Instagram",
  youtube: "YouTube",
  tiktok: "TikTok",
  bing: "Bing",
};

const VIA: Record<Locale, (source: string) => string> = {
  pt: (source) => ` (vim pelo ${source})`,
  en: (source) => ` (I came via ${source})`,
  es: (source) => ` (vengo de ${source})`,
};

/**
 * Final da mensagem do WhatsApp com a origem, ex.: " (vim pelo Google)".
 * Só quando a visita veio com utm_source (vazio nos demais casos).
 */
export function utmSuffix(lang: Locale): string {
  const raw = getUtm().utm_source?.trim();
  if (!raw) return "";
  const name = SOURCE_NAMES[raw.toLowerCase()] ?? raw.replace(/[^\p{L}\p{N} ._-]/gu, "").slice(0, 40);
  return name ? VIA[lang](name) : "";
}
