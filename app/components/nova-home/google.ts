import { GOOGLE_RESUMO, depoimentos } from "@/data/depoimentos";

/** Nota média e total de avaliações no Google, a partir de data/depoimentos.ts. */
export function avaliacoesGoogle(): { nota: number; total: number } {
  if (GOOGLE_RESUMO) {
    // porNota vai de 5 estrelas (posição 0) a 1 estrela (posição 4).
    const soma = GOOGLE_RESUMO.porNota.reduce((acc, qtd, i) => acc + qtd * (5 - i), 0);
    return { nota: soma / GOOGLE_RESUMO.total, total: GOOGLE_RESUMO.total };
  }
  const soma = depoimentos.reduce((acc, d) => acc + d.estrelas, 0);
  return { nota: soma / depoimentos.length, total: depoimentos.length };
}
