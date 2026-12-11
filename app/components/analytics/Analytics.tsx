"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

import { CONSENT_KEY, useConsent } from "@/app/lib/consent";
import { CLARITY_ID, GA4_ID, GADS_ID, META_PIXEL_ID } from "@/app/lib/track";
import { captureUtm } from "@/app/lib/utm";

/**
 * Scripts de medição, carregados no layout raiz (todas as páginas).
 * Cada um só carrega se a variável de ambiente dele existir (veja .env.example).
 *
 * - GA4: sempre, com o Modo de Consentimento v2 (padrão "denied": sem cookies até o
 *   visitante aceitar; quem já aceitou começa liberado).
 * - Google Ads, Pixel da Meta e Microsoft Clarity: só depois de "Aceitar" no aviso.
 *
 * Também guarda a origem da visita (UTMs) para os leads.
 */

// IDs entram nos scripts como texto JSON (evita quebrar o script com caracteres especiais).
const js = (value: string) => JSON.stringify(value);

export default function Analytics() {
  const consent = useConsent();
  const accepted = consent === "accepted";
  const pathname = usePathname();

  // Origem da visita: guardada na primeira página.
  useEffect(() => {
    captureUtm();
  }, []);

  // Google Ads: configurado assim que o visitante aceita (sem precisar recarregar).
  useEffect(() => {
    if (!accepted || !GADS_ID) return;
    const w = window as Window & { __forxAds?: boolean };
    if (w.__forxAds || typeof w.gtag !== "function") return;
    w.__forxAds = true;
    w.gtag("config", GADS_ID);
  }, [accepted]);

  // Pixel da Meta: PageView a cada troca de página (a primeira vem do próprio script).
  const lastPath = useRef<string | null>(null);
  useEffect(() => {
    if (!accepted || !META_PIXEL_ID) return;
    if (lastPath.current !== null && lastPath.current !== pathname) {
      window.fbq?.("track", "PageView");
    }
    lastPath.current = pathname;
  }, [accepted, pathname]);

  // gtag.js: com o GA4; sem GA4, só para o Google Ads depois do aceite.
  const gtagId = GA4_ID || (accepted ? GADS_ID : "");

  return (
    <>
      {gtagId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gtagId)}`}
            strategy="afterInteractive"
          />
          <Script id="gtag-init" strategy="afterInteractive">{`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            var consent = 'denied';
            try { if (localStorage.getItem(${js(CONSENT_KEY)}) === 'accepted') consent = 'granted'; } catch (e) {}
            gtag('consent', 'default', {
              analytics_storage: consent,
              ad_storage: consent,
              ad_user_data: consent,
              ad_personalization: consent
            });
            gtag('js', new Date());
            ${GA4_ID ? `gtag('config', ${js(GA4_ID)});` : ""}
            ${GADS_ID ? `if (consent === 'granted' && !window.__forxAds) { window.__forxAds = true; gtag('config', ${js(GADS_ID)}); }` : ""}
          `}</Script>
        </>
      )}

      {accepted && META_PIXEL_ID && (
        <Script id="meta-pixel" strategy="afterInteractive">{`
          !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
          n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
          document,'script','https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', ${js(META_PIXEL_ID)});
          fbq('track', 'PageView');
        `}</Script>
      )}

      {accepted && CLARITY_ID && (
        <Script id="ms-clarity" strategy="afterInteractive">{`
          (function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
          t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
          y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", ${js(CLARITY_ID)});
        `}</Script>
      )}
    </>
  );
}
