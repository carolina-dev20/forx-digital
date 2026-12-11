/**
 * Depoimentos reais de clientes (componente app/components/Depoimentos.tsx).
 * Lista vazia = a seção não aparece no site.
 *
 * Só coloque depoimentos verdadeiros, com autorização do cliente.
 * "imagemPrint" é opcional: print da conversa ou da avaliação no Google,
 * salvo em /public/depoimentos/ (ex.: "/depoimentos/cleide.webp").
 */
export type Depoimento = {
  nome: string;
  negocio: string;
  texto: string;
  imagemPrint?: string;
};

// TODO_CONTEUDO: adicionar depoimentos reais de clientes.
export const depoimentos: Depoimento[] = [
  // Exemplo (descomente e troque pelos dados reais):
  // {
  //   nome: "Nome do cliente",
  //   negocio: "Nome do negócio · cidade",
  //   texto: "O que o cliente disse, com as palavras dele.",
  //   imagemPrint: "/depoimentos/cliente.webp",
  // },
];
