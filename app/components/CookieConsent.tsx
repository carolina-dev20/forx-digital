"use client";

import { useState } from "react";

import { useHref, useT } from "./LangProvider";
import { saveConsent, useConsent } from "../lib/consent";

const TEXT = {
  pt: {
    region: "Preferências de cookies",
    title: "Sua privacidade importa.",
    short: "Usamos cookies para medir e melhorar o site.",
    body: "Utilizamos cookies necessários para o funcionamento do site e, com sua permissão, cookies de análise e de publicidade para entender como você navega, medir nossos anúncios e melhorar nossos serviços.",
    policy: "Política de Privacidade",
    hide: "Ocultar preferências",
    customize: "Personalizar cookies",
    acceptAll: "Aceitar",
    reject: "Recusar",
    choose: "Escolha quais cookies opcionais você permite.",
    necessary: "Cookies necessários",
    necessaryText: "Essenciais para o funcionamento do site.",
    always: "Sempre ativos",
    analytics: "Cookies de análise e publicidade",
    save: "Salvar preferências",
  },
  en: {
    region: "Cookie preferences",
    title: "Your privacy matters.",
    short: "We use cookies to measure and improve the site.",
    body: "We use cookies that are necessary for the website to work and, with your permission, analytics and advertising cookies to understand how you browse, measure our ads and improve our services.",
    policy: "Privacy Policy",
    hide: "Hide preferences",
    customize: "Customize cookies",
    acceptAll: "Accept",
    reject: "Reject",
    choose: "Choose which optional cookies you allow.",
    necessary: "Necessary cookies",
    necessaryText: "Essential for the website to work.",
    always: "Always on",
    analytics: "Analytics and advertising cookies",
    save: "Save preferences",
  },
  es: {
    region: "Preferencias de cookies",
    title: "Tu privacidad importa.",
    short: "Usamos cookies para medir y mejorar el sitio.",
    body: "Utilizamos cookies necesarias para el funcionamiento del sitio y, con tu permiso, cookies de análisis y de publicidad para entender cómo navegas, medir nuestros anuncios y mejorar nuestros servicios.",
    policy: "Política de Privacidad",
    hide: "Ocultar preferencias",
    customize: "Personalizar cookies",
    acceptAll: "Aceptar",
    reject: "Rechazar",
    choose: "Elige qué cookies opcionales permites.",
    necessary: "Cookies necesarias",
    necessaryText: "Esenciales para el funcionamiento del sitio.",
    always: "Siempre activas",
    analytics: "Cookies de análisis y publicidad",
    save: "Guardar preferencias",
  },
};

/** Aviso de cookies (LGPD). A escolha é guardada e compartilhada por app/lib/consent.ts. */
export default function CookieConsent() {
  // undefined: ainda no servidor; nada é exibido até o navegador carregar.
  const consent = useConsent();
  const [showPreferences, setShowPreferences] = useState(false);
  const t = useT(TEXT);
  const href = useHref();
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);

  function choose(choice: "accepted" | "rejected") {
    saveConsent(choice);
    setAnalyticsEnabled(choice === "accepted");
    setShowPreferences(false);
  }

  if (consent === undefined) return null;

  return (
    <>

      {consent === null && (
        // Canto inferior esquerdo, compacto. No celular, deixa livre a faixa do botão flutuante do WhatsApp (direita).
        <section
          aria-label={t.region}
          aria-describedby="cookie-description"
          className="fixed bottom-3 left-3 right-[84px] z-[9999] max-h-[70vh] overflow-y-auto rounded-xl border border-white/15 bg-[#111111]/95 p-3 text-white shadow-2xl backdrop-blur sm:right-auto sm:bottom-6 sm:left-6 sm:w-[340px] sm:p-4"
        >
          <p className="hidden text-sm font-semibold tracking-tight sm:mb-1 sm:block">{t.title}</p>

          <p id="cookie-description" className="text-xs leading-5 text-white/70">
            <span className="sm:hidden">{t.short}</span>
            <span className="hidden sm:inline">{t.body}</span>{" "}
            <a
              href={href("/privacidade")}
              className="text-white underline decoration-white/40 underline-offset-2 transition hover:decoration-white"
            >
              {t.policy}
            </a>
            {" · "}
            <button
              type="button"
              onClick={() => setShowPreferences(!showPreferences)}
              aria-expanded={showPreferences}
              className="text-white/80 underline decoration-white/30 underline-offset-2 transition hover:text-white"
            >
              {showPreferences ? t.hide : t.customize}
            </button>
          </p>

          {/* Aceitar e Recusar com o mesmo destaque. */}
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => choose("rejected")}
              className="min-h-9 rounded-lg border border-white/25 bg-white/10 px-3 text-xs font-semibold text-white transition hover:bg-white/20 sm:min-h-10"
            >
              {t.reject}
            </button>
            <button
              type="button"
              onClick={() => choose("accepted")}
              className="min-h-9 rounded-lg border border-white/25 bg-white/10 px-3 text-xs font-semibold text-white transition hover:bg-white/20 sm:min-h-10"
            >
              {t.acceptAll}
            </button>
          </div>

          {showPreferences && (
            <div className="mt-3 border-t border-white/15 pt-3">
              <p className="mb-3 text-xs text-white/80">
                {t.choose}
              </p>

              <div className="flex flex-col gap-3">
                <div>
                  <p className="text-sm font-medium">{t.necessary}</p>
                  <p className="text-xs leading-5 text-white/50">
                    {t.necessaryText}
                  </p>
                  <span className="mt-1 inline-block text-xs text-white/50">
                    {t.always}
                  </span>
                </div>

                <label className="flex cursor-pointer items-center gap-3">
                  <input
                    type="checkbox"
                    checked={analyticsEnabled}
                    onChange={(event) =>
                      setAnalyticsEnabled(event.target.checked)
                    }
                    className="h-4 w-4 accent-white"
                  />
                  <span className="text-sm">{t.analytics}</span>
                </label>
              </div>

              <button
                type="button"
                onClick={() =>
                  choose(analyticsEnabled ? "accepted" : "rejected")
                }
                className="mt-3 w-full rounded-lg border border-white/25 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/10"
              >
                {t.save}
              </button>
            </div>
          )}
        </section>
      )}
    </>
  );
}