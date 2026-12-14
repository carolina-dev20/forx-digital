/**
 * Mensagem de WhatsApp da página atual, compartilhada entre o botão flutuante
 * (WhatsAppFloat, computador) e a barra fixa do celular (StickyWhatsApp).
 *
 * Cada página já passa a sua mensagem para o WhatsAppFloat; ele a registra aqui
 * e a barra do celular usa a mesma, para o contato chegar com o contexto da página.
 */
type Listener = () => void;

let current: string | null = null;
const listeners = new Set<Listener>();

export function setPageWhatsAppMessage(message: string | null) {
  if (current === message) return;
  current = message;
  listeners.forEach((listener) => listener());
}

export function getPageWhatsAppMessage() {
  return current;
}

export function subscribePageWhatsAppMessage(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
