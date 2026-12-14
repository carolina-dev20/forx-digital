"use client";

import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";

import { whatsappUrl } from "@/app/i18n";
import { trackWhatsAppClick } from "@/app/lib/track";
import { utmSuffix } from "@/app/lib/utm";
import { openWhatsAppModal } from "@/app/lib/whatsapp-modal";
import { useLang } from "./LangProvider";

export type WhatsAppTarget = {
  /** Origem única do botão para a medição, ex.: "hero_mais_clientes", "precos_growth". */
  source: string;
  /** Mensagem pronta do WhatsApp ("" = abre a conversa sem texto). */
  message: string;
};

type WhatsAppLinkProps = WhatsAppTarget &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "target" | "rel"> & {
    children: ReactNode;
  };

/**
 * ÚNICO jeito de linkar para o WhatsApp no site (não use wa.me direto).
 *
 * - Abre em nova aba (a página do site continua aberta e a medição é enviada).
 * - No computador (≥ 1024px), abre o WhatsAppModal (QR Code, WhatsApp Web, número) em vez do wa.me.
 * - No clique: envia click_whatsapp e registra o lead (trackWhatsAppClick) e, se a visita veio de um anúncio ou
 *   campanha com UTM, acrescenta a origem à mensagem, ex.: " (vim pelo Google)".
 */
export default function WhatsAppLink({
  source,
  message,
  children,
  onClick,
  onAuxClick,
  ...rest
}: WhatsAppLinkProps) {
  const lang = useLang();

  /** Monta o endereço final e mede o clique; devolve a mensagem final. */
  function prepare(event: MouseEvent<HTMLAnchorElement>): string {
    // A origem só é conhecida no navegador: o endereço final é montado no clique.
    const finalMessage = message ? message + utmSuffix(lang) : "";
    if (finalMessage) event.currentTarget.href = whatsappUrl(finalMessage);
    // A conversão é enviada no clique, antes de abrir o modal ou o WhatsApp.
    trackWhatsAppClick(source);
    return finalMessage;
  }

  return (
    <a
      {...rest}
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      data-cta={source}
      onClick={(event) => {
        onClick?.(event);
        const finalMessage = prepare(event);
        // Computador: modal com QR Code e WhatsApp Web (Ctrl/Cmd+clique abre o link direto).
        const modifier = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
        if (!modifier && event.button === 0 && openWhatsAppModal(finalMessage)) {
          event.preventDefault();
        }
      }}
      onAuxClick={(event) => {
        onAuxClick?.(event);
        // Clique com o botão do meio (abre em nova aba) também conta.
        if (event.button === 1) prepare(event);
      }}
    >
      {children}
    </a>
  );
}
