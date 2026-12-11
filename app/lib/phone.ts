/**
 * Telefone/WhatsApp brasileiro com DDD: máscara "(11) 99999-9999" e validação.
 * Usado no formulário (navegador) e na API de leads (servidor).
 */

/** Só os dígitos, sem o 55 do país quando vier junto. */
export function phoneDigits(value: string): string {
  let digits = value.replace(/\D/g, "");
  if (digits.length > 11 && digits.startsWith("55")) digits = digits.slice(2);
  return digits.slice(0, 11);
}

/** Máscara enquanto digita: "(11) 99999-9999" (ou "(11) 9999-9999" para fixo). */
export function formatPhone(value: string): string {
  const d = phoneDigits(value);
  if (d.length <= 2) return d ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

/** DDD válido (11 a 99) e 10 dígitos (fixo) ou 11 começando com 9 (celular). */
export function isValidPhone(value: string): boolean {
  const d = phoneDigits(value);
  const ddd = Number(d.slice(0, 2));
  if (ddd < 11 || ddd > 99) return false;
  if (d.length === 11) return d[2] === "9";
  return d.length === 10;
}
