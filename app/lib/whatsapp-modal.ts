/**
 * Ponte entre os botões de WhatsApp (WhatsAppLink) e o modal do computador (WhatsAppModal).
 *
 * No computador (tela ≥ 1024px), o clique abre um modal com QR Code, WhatsApp Web e o
 * número, em vez de ir direto para o wa.me. No celular, o link segue normal.
 */

/** Largura a partir da qual o clique abre o modal. */
export const DESKTOP_QUERY = "(min-width: 1024px)";

type Listener = (message: string) => void;
let listener: Listener | null = null;

/** O WhatsAppModal se registra aqui ao montar; devolve a função de saída. */
export function registerWhatsAppModal(fn: Listener): () => void {
  listener = fn;
  return () => {
    if (listener === fn) listener = null;
  };
}

/**
 * Abre o modal com a mensagem pronta. Devolve false quando o modal não deve abrir
 * (celular ou modal não montado): aí o link segue para o wa.me normalmente.
 */
export function openWhatsAppModal(message: string): boolean {
  if (!listener || typeof window === "undefined") return false;
  if (!window.matchMedia(DESKTOP_QUERY).matches) return false;
  listener(message);
  return true;
}
