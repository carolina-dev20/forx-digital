"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Copy, MonitorSmartphone, X } from "lucide-react";

import {
  PHONE_DISPLAY,
  PHONE_INTERNATIONAL,
  whatsappUrl,
  whatsappWebUrl,
} from "@/app/i18n";
import { qrMatrix } from "@/app/lib/qr";
import { registerWhatsAppModal } from "@/app/lib/whatsapp-modal";
import { useLang, useT } from "./LangProvider";

const TEXT = {
  pt: {
    title: "Fale com a gente no WhatsApp",
    lead: "Escaneie o código com a câmera do celular ou continue pelo computador.",
    qr: "Aponte a câmera do celular",
    web: "Abrir WhatsApp Web",
    app: "Abrir no aplicativo",
    number: "Número",
    copy: "Copiar",
    copied: "Copiado",
    close: "Fechar",
    qrLabel: "QR Code para abrir a conversa no WhatsApp",
  },
  en: {
    title: "Chat with us on WhatsApp",
    lead: "Scan the code with your phone camera or continue on your computer.",
    qr: "Point your phone camera",
    web: "Open WhatsApp Web",
    app: "Open in the app",
    number: "Number",
    copy: "Copy",
    copied: "Copied",
    close: "Close",
    qrLabel: "QR code to open the WhatsApp chat",
  },
  es: {
    title: "Escríbenos por WhatsApp",
    lead: "Escanea el código con la cámara del celular o sigue desde la computadora.",
    qr: "Apunta la cámara del celular",
    web: "Abrir WhatsApp Web",
    app: "Abrir en la aplicación",
    number: "Número",
    copy: "Copiar",
    copied: "Copiado",
    close: "Cerrar",
    qrLabel: "Código QR para abrir el chat de WhatsApp",
  },
};

/** QR Code em SVG (um único path; margem de 4 módulos, como pede a especificação). */
function QrCode({ value, label }: { value: string; label: string }) {
  const { path, size } = useMemo(() => {
    const matrix = qrMatrix(value);
    const quiet = 4;
    let d = "";
    matrix.forEach((row, y) =>
      row.forEach((dark, x) => {
        if (dark) d += `M${x + quiet} ${y + quiet}h1v1h-1z`;
      })
    );
    return { path: d, size: matrix.length + quiet * 2 };
  }, [value]);

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={label}
      shapeRendering="crispEdges"
      className="h-auto w-full"
    >
      <rect width={size} height={size} fill="#fff" />
      <path d={path} fill="#1a1238" />
    </svg>
  );
}

/**
 * Modal de WhatsApp do computador (≥ 1024px), aberto pelos botões WhatsAppLink.
 * A conversão já foi enviada no clique do botão; os botões daqui não medem de novo.
 * Montado uma vez no layout (e na página 404).
 */
export default function WhatsAppModal() {
  const t = useT(TEXT);
  const lang = useLang();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Número no formato local para o Brasil e com +55 para os outros idiomas.
  const phone = lang === "pt" ? PHONE_DISPLAY : PHONE_INTERNATIONAL;

  useEffect(
    () =>
      registerWhatsAppModal((next) => {
        setCopied(false);
        setMessage(next);
      }),
    []
  );

  // Abre o <dialog> nativo (foco preso dentro, Esc fecha) quando há mensagem.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (message !== null && !dialog.open) dialog.showModal();
    if (message === null && dialog.open) dialog.close();
  }, [message]);

  const close = () => setMessage(null);

  async function copyNumber() {
    try {
      await navigator.clipboard.writeText(phone);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Sem acesso à área de transferência: o número continua visível para copiar à mão.
    }
  }

  const text = message ?? "";

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="whatsapp-modal-title"
      onClose={close}
      onClick={(event) => {
        // Clique fora do cartão (no fundo escuro) fecha.
        if (event.target === event.currentTarget) close();
      }}
      className="m-auto w-[min(620px,calc(100vw-32px))] rounded-[24px] bg-[#111111] p-0 text-[#fafafa] shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop:bg-[#0b0614]/60 backdrop:backdrop-blur-[2px]"
    >
      {message !== null && (
        <div className="relative p-7 sm:p-8">
          <button
            type="button"
            onClick={close}
            aria-label={t.close}
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-[#9e9e9e] transition-colors hover:bg-white/[0.07] hover:text-[#fafafa]"
          >
            <X size={18} />
          </button>

          <h2 id="whatsapp-modal-title" className="pr-10 text-[26px] font-medium tracking-[-0.02em]">
            {t.title}
          </h2>
          <p className="mt-2 text-[15px] leading-6 text-[#9e9e9e]">{t.lead}</p>

          <div className="mt-6 grid items-center gap-6 sm:grid-cols-[200px_minmax(0,1fr)]">
            <figure className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
              <QrCode value={whatsappUrl(text)} label={t.qrLabel} />
              <figcaption className="mt-2 flex items-center justify-center gap-1.5 text-xs text-[#9e9e9e]">
                <MonitorSmartphone size={13} aria-hidden="true" />
                {t.qr}
              </figcaption>
            </figure>

            <div className="grid gap-3">
              <a
                href={whatsappWebUrl(text)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
                className="flex h-12 items-center justify-center rounded-full bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)] px-5 text-[15px] font-semibold text-[#0c0c0c] shadow-[0_10px_30px_rgba(255,212,0,0.3)] transition-colors hover:brightness-110"
              >
                {t.web}
              </a>
              <a
                href={whatsappUrl(text)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
                className="flex h-12 items-center justify-center rounded-full border border-white/10 px-5 text-[15px] font-semibold text-[#ffd400] transition-colors hover:bg-white/[0.07]"
              >
                {t.app}
              </a>

              <div className="mt-1 flex items-center justify-between gap-3 rounded-2xl bg-white/[0.04] px-4 py-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9e9e9e]">{t.number}</p>
                  <p className="mt-0.5 text-[17px] font-semibold tabular-nums">{phone}</p>
                </div>
                <button
                  type="button"
                  onClick={copyNumber}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#111111] px-3.5 py-2 text-sm font-semibold text-[#ffd400] transition-colors hover:bg-white/[0.07]"
                >
                  {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                  <span aria-live="polite">{copied ? t.copied : t.copy}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
