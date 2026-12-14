import { NextResponse, type NextRequest } from "next/server";

import { LANG_COOKIE, defaultLocale, hasLocale, type Locale } from "./app/i18n";

/** Países por idioma (código ISO de 2 letras). */
const SPANISH = new Set([
  "AR", "BO", "CL", "CO", "CR", "CU", "DO", "EC", "ES", "GQ", "GT", "HN",
  "MX", "NI", "PA", "PE", "PR", "PY", "SV", "UY", "VE",
]);
const ENGLISH = new Set([
  "US", "GB", "CA", "AU", "NZ", "IE", "JM", "BS", "BB", "TT", "BZ", "GY",
  "ZA", "NG", "GH", "KE", "SG", "PH", "MT",
]);
const PORTUGUESE = new Set(["BR", "PT", "AO", "MZ", "CV", "GW", "ST", "TL"]);

/** Páginas só em português (anúncios): nunca trocam de idioma. */
const PT_ONLY = ["/google-meu-negocio", "/identidade-visual", "/lp"];

/** Robôs (Google, prévias de WhatsApp/redes) sempre veem o endereço pedido. */
const BOT = /bot|crawl|spider|slurp|facebookexternalhit|whatsapp|telegram|preview|lighthouse|headless/i;

/**
 * Idioma pela localização do visitante. O país vem do cabeçalho da hospedagem
 * (Vercel ou Cloudflare); sem país conhecido, usa o idioma do navegador.
 */
function localeFromVisitor(request: NextRequest): Locale {
  const country = (
    request.headers.get("x-vercel-ip-country") ??
    request.headers.get("cf-ipcountry") ??
    ""
  ).toUpperCase();

  if (SPANISH.has(country)) return "es";
  if (ENGLISH.has(country)) return "en";
  if (PORTUGUESE.has(country)) return "pt";

  // Outros países ou sem país: primeiro idioma do navegador que o site tem.
  const accepted = (request.headers.get("accept-language") ?? "")
    .split(",")
    .map((part) => part.split(";")[0].trim().slice(0, 2).toLowerCase());
  for (const lang of accepted) {
    if (hasLocale(lang)) return lang;
  }
  return defaultLocale;
}

/** Só troca o idioma de quem chega pela primeira vez num endereço em português. */
function shouldSwitch(request: NextRequest, pathname: string): boolean {
  if (request.method !== "GET") return false;
  if (request.cookies.has(LANG_COOKIE)) return false; // escolheu no seletor
  if (BOT.test(request.headers.get("user-agent") ?? "")) return false;
  if (PT_ONLY.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return false;
  // Navegação vinda do próprio site (links internos): mantém o idioma atual.
  const referer = request.headers.get("referer");
  if (referer) {
    try {
      if (new URL(referer).host === request.nextUrl.host) return false;
    } catch {}
  }
  return true;
}

/**
 * Endereços por idioma:
 * - /en/... e /es/... seguem direto para as páginas em inglês e espanhol;
 * - /pt/... redireciona para o endereço sem prefixo (evita página duplicada);
 * - o resto (/, /precos...) é a versão em português. Quem chega de um país que
 *   fala inglês ou espanhol é levado para /en/... ou /es/... (a não ser que já
 *   tenha escolhido o idioma no seletor).
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1] ?? "";

  // As imagens de compartilhamento em português são geradas em /pt/.../opengraph-image:
  // servidas direto, sem redirecionar (WhatsApp e redes sociais leem esse endereço).
  if (first === defaultLocale && pathname.includes("/opengraph-image")) {
    return NextResponse.next();
  }

  if (first === defaultLocale) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(defaultLocale.length + 1) || "/";
    return NextResponse.redirect(url, 308);
  }

  if (hasLocale(first)) return NextResponse.next();

  if (shouldSwitch(request, pathname)) {
    const lang = localeFromVisitor(request);
    if (lang !== defaultLocale) {
      const url = request.nextUrl.clone();
      url.pathname = `/${lang}${pathname === "/" ? "" : pathname}`;
      // 307: temporário, para o Google continuar indexando a versão em português.
      const response = NextResponse.redirect(url, 307);
      response.headers.set("Vary", "Accept-Language");
      response.headers.set("Cache-Control", "private, no-store");
      return response;
    }
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Fora: arquivos internos do Next e arquivos com extensão (imagens, robots.txt, sitemap.xml...).
  matcher: ["/((?!_next/|api/|.*\\.[^/]+$).*)"],
};
