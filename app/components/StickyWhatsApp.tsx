"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";

import { PHONE_TEL } from "@/app/i18n";
import { trackCall } from "@/app/lib/track";

import {
  getPageWhatsAppMessage,
  subscribePageWhatsAppMessage,
} from "@/app/lib/page-whatsapp";

import { GMN_MESSAGE } from "./gmn/data";
import { useT } from "./LangProvider";
import WhatsAppLink from "./WhatsAppLink";

const TEXT = {
  pt: {
    label: "💬 Falar no WhatsApp",
    call: "Ligar",
    message: "Oi! Vim pelo site e quero falar com a FORX pelo WhatsApp.",
  },
  en: {
    label: "💬 Chat on WhatsApp",
    call: "Call",
    message: "Hi! I came from the website and I want to talk to FORX on WhatsApp.",
  },
  es: {
    label: "💬 Hablar por WhatsApp",
    call: "Llamar",
    message: "¡Hola! Vengo del sitio web y quiero hablar con FORX por WhatsApp.",
  },
};

/** Páginas de anúncio com mensagem e origem próprias na barra. */
const PAGE_OVERRIDES: Record<string, { source: string; message: string }> = {
  "/google-meu-negocio": {
    source: "gmn-sticky",
    message: GMN_MESSAGE,
  },
  "/identidade-visual": {
    source: "idv-sticky",
    message: "Olá! Vi a página de identidade visual e quero saber mais.",
  },
};

/** Rolagem a partir da qual a barra aparece. */
const SHOW_AFTER_PX = 300;

/**
 * Barra fixa de WhatsApp no rodapé da tela, só no celular (abaixo de md),
 * com um botão menor "Ligar" ao lado (tel:, mede click_call).
 * - Aparece depois de rolar 300px.
 * - Some enquanto um formulário de contato ([data-lead-form]) está visível.
 * - Respeita a área segura do iPhone; o body tem espaço reservado embaixo
 *   (globals.css) para a barra não cobrir o rodapé.
 */
export default function StickyWhatsApp() {
  const t = useT(TEXT);
  const [scrolled, setScrolled] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SHOW_AFTER_PX);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setFormVisible(visible.size > 0);
    });

    // Refeito a cada página (pathname), para observar os formulários dela.
    document.querySelectorAll("[data-lead-form]").forEach((form) => observer.observe(form));
    return () => {
      observer.disconnect();
      setFormVisible(false);
    };
  }, [pathname]);

  // Mensagem da página atual (registrada pelo WhatsAppFloat da página).
  const pageMessage = useSyncExternalStore(
    subscribePageWhatsAppMessage,
    getPageWhatsAppMessage,
    () => null
  );

  const show = scrolled && !formVisible;
  const override = PAGE_OVERRIDES[pathname];

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-[90] px-4 pt-2 transition-transform duration-300 md:hidden ${
        show ? "translate-y-0" : "pointer-events-none translate-y-[120%]"
      }`}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      aria-hidden={!show}
    >
      <div className="flex gap-2">
        <WhatsAppLink
          source={override?.source ?? "sticky_mobile"}
          message={override?.message ?? pageMessage ?? t.message}
          tabIndex={show ? undefined : -1}
          className="flex h-14 min-w-0 flex-1 items-center justify-center rounded-full bg-[#7942E8] text-base font-semibold text-white shadow-[0_10px_30px_rgba(26,18,56,0.3)] transition-colors hover:bg-[#6934D4]"
        >
          {t.label}
        </WhatsAppLink>
        {/* Para quem prefere ligar */}
        <a
          href={PHONE_TEL}
          data-cta={`${override?.source ?? "sticky_mobile"}_ligar`}
          onClick={() => trackCall(`${override?.source ?? "sticky_mobile"}_ligar`)}
          tabIndex={show ? undefined : -1}
          className="flex h-14 shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#7942E8]/30 bg-white px-5 text-sm font-semibold text-[#3b0764] shadow-[0_10px_30px_rgba(26,18,56,0.18)] transition-colors hover:bg-[#f3eefe]"
        >
          <Phone size={16} aria-hidden="true" />
          {t.call}
        </a>
      </div>
    </div>
  );
}
