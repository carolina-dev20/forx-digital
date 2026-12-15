import { NextResponse, type NextRequest } from "next/server";

import { defaultLocale, hasLocale } from "./app/i18n";

/**
 * Português é sempre o idioma padrão das rotas sem prefixo.
 * O idioma só muda em uma URL explicitamente prefixada (/en/... ou /es/...).
 * O seletor grava o cookie da escolha, mas o servidor não usa o cookie, país,
 * Accept-Language ou qualquer sinal do navegador para escolher uma rota.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1] ?? "";

  // /pt/... é alias legado das URLs em português sem prefixo.
  if (first === defaultLocale) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(defaultLocale.length + 1) || "/";
    return NextResponse.redirect(url, 308);
  }

  // Idiomas explícitos preservam suas páginas localizadas.
  if (hasLocale(first)) return NextResponse.next();

  // Resolve a rota para /pt internamente, sem redirecionar o endereço público.
  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Fora: arquivos internos do Next e arquivos com extensão (imagens, robots.txt, sitemap.xml...).
  matcher: ["/((?!_next/|api/|.*\\.[^/]+$).*)"],
};
