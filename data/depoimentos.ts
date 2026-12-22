/**
 * Avaliações reais de clientes no Google (componente app/components/Depoimentos.tsx).
 * Lista vazia = a seção não aparece no site.
 *
 * Copie as avaliações exatamente como estão no Google (sem editar o texto).
 * Foto: recorte da foto de perfil do Google em /public/depoimentos/ (sem foto = inicial do nome).
 */
export type Depoimento = {
  nome: string;
  /** Texto da avaliação. Avaliação só com estrelas (sem texto) conta no resumo, mas não vira card. */
  texto?: string;
  /** Nota da avaliação (1 a 5). */
  estrelas: number;
  /** Data aproximada da avaliação (AAAA-MM-DD). No site aparece mês e ano, que não fica desatualizado. */
  data: string;
  /** Foto de perfil (ex.: "/depoimentos/camila.png"). */
  foto?: string;
  /** Cor do círculo com a inicial, quando não há foto (igual ao Google). */
  cor?: string;
};

/**
 * TODO_CONTEUDO: links do Perfil da Empresa no Google. Vazio = o botão não aparece.
 * - GOOGLE_REVIEWS_URL: Google Maps → perfil da FORX → Compartilhar → Copiar link.
 * - GOOGLE_WRITE_REVIEW_URL: Perfil da Empresa (área do dono) → "Pedir avaliações" → copiar o link.
 */
export const GOOGLE_REVIEWS_URL = "https://share.google/cgk7H29hOGDxiDECv";
export const GOOGLE_WRITE_REVIEW_URL = "";

/**
 * TODO_CONTEUDO: conferir com o total que aparece no Google. Se o perfil tiver mais avaliações
 * do que as listadas abaixo, informe aqui o total e a quantidade por nota.
 * Com null, o resumo é calculado só com as avaliações da lista.
 */
// Perfil da Empresa no Google em 22/12/2026: nota 5,0 com 10 avaliações (todas de 5 estrelas).
export const GOOGLE_RESUMO: { total: number; porNota: [number, number, number, number, number] } | null = {
  total: 10,
  porNota: [10, 0, 0, 0, 0],
};

export const depoimentos: Depoimento[] = [
  {
    nome: "Aline Lima",
    texto: "Excelente atendimento, sempre procurando o melhor para os clientes.",
    estrelas: 5,
    data: "2026-12-19",
    cor: "#c0441a",
  },
  {
    nome: "karine santos",
    texto:
      "Trabalho sério e muito rápido! Ela realmente cumpre o que promete. Minha agenda vive lotada",
    estrelas: 5,
    data: "2026-12-14",
    cor: "#1e88e5",
  },
  {
    nome: "Carolina Hissa",
    texto:
      "Excelente profissional e muito dedicada. os sites ficam incríveis e muito funcionais, indico de olhos fechados.",
    estrelas: 5,
    data: "2026-11-28",
    cor: "#e91e63",
  },
  {
    nome: "Gustavo Allan",
    texto: "Excelentes profissionais e atendimento de qualidade!",
    estrelas: 5,
    data: "2026-11-21",
    foto: "/depoimentos/gustavo.png",
  },
  {
    nome: "Juliana Jesus",
    estrelas: 5,
    data: "2026-11-21",
    foto: "/depoimentos/juliana.png",
  },
];
