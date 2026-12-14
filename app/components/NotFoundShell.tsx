"use client";

import { useEffect, useSyncExternalStore } from "react";

import CookieConsent from "./CookieConsent";
import LangProvider from "./LangProvider";
import NotFoundContent from "./NotFoundContent";
import StickyWhatsApp from "./StickyWhatsApp";
import WhatsAppModal from "./WhatsAppModal";
import Analytics from "./analytics/Analytics";
import { defaultLocale, hasLocale, htmlLang, type Locale } from "../i18n";

/** O endereço não muda enquanto a 404 está aberta: nada a observar. */
const noSubscribe = () => () => {};

function langFromAddress(): Locale {
  const first = window.location.pathname.split("/")[1] ?? "";
  return hasLocale(first) ? first : defaultLocale;
}

/**
 * Página 404: idioma pelo endereço (/en/..., /es/...; o resto é português)
 * e as mesmas peças do layout (medição, aviso de cookies e barra do celular),
 * para o clique no WhatsApp contar como lead também aqui.
 *
 * A 404 é gerada uma vez só (em português); o idioma do endereço é aplicado
 * no navegador, depois de carregar, para não haver diferença na hidratação.
 */
export default function NotFoundShell() {
  const lang = useSyncExternalStore(noSubscribe, langFromAddress, () => defaultLocale);

  useEffect(() => {
    document.documentElement.lang = htmlLang[lang];
  }, [lang]);

  return (
    <LangProvider lang={lang}>
      <NotFoundContent />
      <Analytics />
      <StickyWhatsApp />
      <WhatsAppModal />
      <CookieConsent />
    </LangProvider>
  );
}
