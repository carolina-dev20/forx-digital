/**
 * Landing pages por nicho: /lp/{slug} (só em português).
 * Página: app/[lang]/lp/[nicho]/page.tsx · conteúdo: app/[lang]/lp/[nicho]/LpContent.tsx
 *
 * Regras:
 * - Sem números, prazos, depoimentos ou garantias inventados.
 * - Preço e itens do plano copiados da tabela de /precos (app/components/PricingSection.tsx).
 *   Se a tabela mudar, atualize aqui também.
 * - Case só entra se existir em data/cases.ts (campo caseSlug).
 */
import {
  BellRing,
  CalendarCheck,
  LayoutTemplate,
  MapPin,
  MessageCircle,
  UserRoundCheck,
  type LucideIcon,
} from "lucide-react";

export type Nicho = {
  slug: string;
  /** Título da aba e do Google (a página fica com noindex). */
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  /** Título do topo: o 2º trecho vai em destaque. */
  heroTitle: [string, string];
  heroDescription: string;
  /** Mensagem pronta dos botões de WhatsApp desta página. */
  whatsappMessage: string;
  beneficios: { icon: LucideIcon; titulo: string; texto: string }[];
  /** Slug de um case real em data/cases.ts (sem case: o bloco não aparece). */
  caseSlug?: string;
  plano: { nome: string; preco: string; inclui: string[]; observacao?: string };
  faqs: { question: string; answer: string }[];
};

// Respostas que o site já usa (FAQ da home e página do Sistema FORX).
const FAQ_GOOGLE = {
  question: "Meu site vai aparecer no Google?",
  answer:
    "Preparamos o site com a estrutura técnica e as boas práticas de SEO para que ele possa ser encontrado nas pesquisas. A posição nos resultados depende de fatores como concorrência e conteúdo, por isso nenhuma empresa séria pode garantir o primeiro lugar.",
};
const FAQ_DOMINIO = {
  question: "O domínio fica no meu nome?",
  answer:
    "Recomendamos que o domínio seja registrado em nome da sua empresa, para que você tenha controle sobre ele. Orientamos todo o processo de registro e configuração e deixamos claro, na proposta, como fica a titularidade de cada item do projeto.",
};
const FAQ_TECNOLOGIA = {
  question: "Preciso entender de tecnologia?",
  answer:
    "Não. Explicamos cada etapa em linguagem simples, cuidamos da parte técnica e pedimos sua opinião apenas no que importa para o seu negócio: conteúdo, visual e funcionamento.",
};
const FAQ_AGENDA = {
  question: "Como funciona a agenda online?",
  answer:
    "Com o Sistema FORX, o cliente agenda pelo link do seu negócio, você aprova o horário e ele recebe o lembrete automático no WhatsApp. A agenda com lembretes está incluída a partir do plano Essencial.",
};

export const nichos: Nicho[] = [
  {
    slug: "saloes",
    metaTitle: "Site + Google para salões de beleza",
    metaDescription:
      "Site profissional para salões de beleza, preparado para o Google e com contato direto pelo WhatsApp. Planos a partir de R$ 195/mês.",
    eyebrow: "PARA SALÕES DE BELEZA",
    heroTitle: ["Site + Google", "para salões de beleza."],
    heroDescription:
      "Seu salão encontrado por quem procura beleza na sua região, com os serviços bem apresentados e o contato pelo WhatsApp a um toque.",
    whatsappMessage: "Oi! Vim pela página de salões e quero minha análise gratuita.",
    beneficios: [
      {
        icon: MapPin,
        titulo: "Encontrado por quem está perto",
        texto: "Site com SEO local, preparado para quem pesquisa salão de beleza na sua região.",
      },
      {
        icon: LayoutTemplate,
        titulo: "Serviços apresentados com clareza",
        texto: "Uma página profissional com os serviços e as informações do salão, que passa confiança antes do primeiro contato.",
      },
      {
        icon: MessageCircle,
        titulo: "WhatsApp a um toque",
        texto: "Botões diretos para o WhatsApp do salão, para quem quer marcar horário chegar até você sem complicação.",
      },
    ],
    caseSlug: "cleide-beauty-salao",
    plano: {
      nome: "Básico",
      preco: "195",
      inclui: [
        "Google Meu Negócio configurado",
        "Landing page (1 página)",
        "Hospedagem, domínio e SSL",
        "1 alteração no site por mês",
        "Suporte pelo WhatsApp em horário comercial",
      ],
      observacao: "Quer agenda online com lembretes no WhatsApp? Está incluída a partir do plano Essencial (R$ 397/mês).",
    },
    faqs: [FAQ_GOOGLE, FAQ_AGENDA, FAQ_DOMINIO, FAQ_TECNOLOGIA],
  },
  {
    slug: "psicologos",
    metaTitle: "Site profissional para psicólogos com agenda online",
    metaDescription:
      "Site profissional para psicólogos com agenda online pelo link e lembretes automáticos no WhatsApp. Planos com agenda a partir de R$ 397/mês.",
    eyebrow: "PARA PSICÓLOGOS",
    heroTitle: ["Site profissional", "com agenda online."],
    heroDescription:
      "Um site profissional para o seu consultório, com agenda pelo link e lembretes automáticos no WhatsApp para os seus pacientes.",
    whatsappMessage: "Oi! Vim pela página para psicólogos e quero saber mais sobre o site com agenda online.",
    beneficios: [
      {
        icon: UserRoundCheck,
        titulo: "Presença profissional",
        texto: "Um site com a sua apresentação, abordagem e formas de atendimento, preparado para ser encontrado no Google.",
      },
      {
        icon: CalendarCheck,
        titulo: "Agenda online pelo link",
        texto: "O paciente escolhe o horário pelo link e você aprova antes de confirmar.",
      },
      {
        icon: BellRing,
        titulo: "Lembretes no WhatsApp",
        texto: "O paciente recebe o lembrete da sessão automaticamente, sem você precisar mandar mensagem por mensagem.",
      },
    ],
    // TODO_CONTEUDO: sem case de psicólogo em data/cases.ts; o bloco de case fica oculto até existir um.
    plano: {
      nome: "Essencial",
      preco: "397",
      inclui: [
        "Site até 5 páginas",
        "Hospedagem, domínio e SSL",
        "Sistema FORX com até 3 usuários",
        "Link de agendamento + lembretes no WhatsApp",
        "2 alterações no site por mês",
        "Suporte pelo WhatsApp em horário comercial",
      ],
    },
    faqs: [FAQ_AGENDA, FAQ_GOOGLE, FAQ_DOMINIO, FAQ_TECNOLOGIA],
  },
];

export function getNicho(slug: string): Nicho | undefined {
  return nichos.find((n) => n.slug === slug);
}
