"use client";

import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";

import { PHONE_DISPLAY, PHONE_TEL } from "@/app/i18n";
import { trackCall } from "@/app/lib/track";
import WhatsAppLink from "../WhatsAppLink";
import { GMN_MESSAGE } from "./data";

/**
 * Topo e rodapé mínimos da página /google-meu-negocio (destino dos anúncios):
 * sem menu nem links para outras páginas, para a visita terminar no WhatsApp.
 */

/** Logo sem link (não tira a pessoa da página). */
function Logo() {
  return (
    <span className="shrink-0 text-[24px] font-bold tracking-[-0.07em] text-white">
      FORX
      <span className="ml-1 text-[15px] font-medium tracking-normal text-white/60">Digital</span>
      <span className="text-[#7942E8]">.</span>
    </span>
  );
}

function WhatsButton({ source }: { source: string }) {
  return (
    <WhatsAppLink
      source={source}
      message={GMN_MESSAGE}
      className="inline-flex items-center gap-2 rounded-full bg-[#7942E8] px-5 py-3 text-sm font-semibold text-white! transition-colors hover:bg-[#6934D4]"
    >
      <MessageCircle size={17} aria-hidden="true" />
      Falar no WhatsApp
    </WhatsAppLink>
  );
}

export function GmnHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#080808]">
      <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between gap-4 px-4 md:h-[82px] md:px-10 2xl:px-16">
        <Logo />
        <WhatsButton source="gmn-topo" />
      </div>
    </header>
  );
}

export function GmnFooter() {
  return (
    <footer className="bg-[#080808] text-white">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-4 py-10 md:flex-row md:items-center md:justify-between md:px-10 2xl:px-16">
        <Logo />
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <a
            href={PHONE_TEL}
            data-cta="gmn-rodape_ligar"
            onClick={() => trackCall("gmn-rodape_ligar")}
            className="inline-flex items-center gap-2 text-[15px] font-semibold tabular-nums text-white/85! hover:text-white!"
          >
            <Phone size={16} className="text-[#B99AFF]" aria-hidden="true" />
            {PHONE_DISPLAY}
          </a>
          <WhatsButton source="gmn-rodape" />
        </div>
      </div>
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-5 text-xs text-white/45 md:px-10 2xl:px-16">
        <span>© 2026 FORX Digital</span>
        <Link href="/privacidade" className="text-white/60! underline underline-offset-4 hover:text-white!">
          Política de Privacidade
        </Link>
      </div>
    </footer>
  );
}
