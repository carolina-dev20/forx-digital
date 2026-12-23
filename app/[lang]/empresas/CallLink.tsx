"use client";

import type { ReactNode } from "react";

import { PHONE_TEL } from "@/app/i18n";
import { trackCall } from "@/app/lib/track";

/** Botão de ligar (tel:), com o evento click_call no GA4. Não conta como lead do WhatsApp. */
export default function CallLink({
  source,
  className,
  children,
  ariaLabel,
}: {
  source: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}) {
  return (
    <a href={PHONE_TEL} data-cta={source} onClick={() => trackCall(source)} className={className} aria-label={ariaLabel}>
      {children}
    </a>
  );
}
