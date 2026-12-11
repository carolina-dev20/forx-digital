import type { Dict } from "@/app/i18n";

/**
 * Perguntas frequentes da página /precos (acordeão + JSON-LD FAQPage).
 *
 * - A seção só aparece com SHOW_PRECOS_FAQ = true (app/[lang]/precos/page.tsx).
 * - Pergunta com resposta vazia ("") não aparece, nem no acordeão nem no JSON-LD.
 * - Respostas já preenchidas vêm de textos que o site já tinha (tabela de planos e
 *   FAQ da home). As demais estão marcadas com TODO_CONTEUDO.
 */
export const SHOW_PRECOS_FAQ = false;

type Faq = { question: string; answer: string };

export const precosFaqs: Dict<Faq[]> = {
  pt: [
    {
      question: "Qual é o prazo de contrato? Posso fechar por 3, 6 ou 12 meses?",
      // TODO_CONTEUDO: prazos disponíveis, se há fidelidade e como funciona o cancelamento.
      answer: "",
    },
    {
      question: "Existe taxa de implantação?",
      // TODO_CONTEUDO: se existe taxa de implantação, em quais planos e de quanto.
      answer: "",
    },
    {
      question: "Em quanto tempo o meu site fica no ar?",
      // TODO_CONTEUDO: prazo real de entrega (ex.: a partir do envio de textos e fotos).
      answer: "",
    },
    {
      question: "O valor dos anúncios está incluso no plano?",
      answer:
        "Não. A verba de anúncios não está inclusa em nenhum plano. O investimento é pago separadamente, direto à plataforma (Google ou Meta), conforme o orçamento definido para as campanhas.",
    },
    {
      question: "Posso mudar de plano depois?",
      // TODO_CONTEUDO: se dá para subir/descer de plano e a partir de quando vale.
      answer: "",
    },
    {
      question: "O domínio fica no meu nome?",
      answer:
        "Recomendamos que o domínio seja registrado em nome da sua empresa, para que você tenha controle sobre ele. Orientamos todo o processo de registro e configuração e deixamos claro, na proposta, como fica a titularidade de cada item do projeto.",
    },
  ],
  en: [
    {
      question: "What is the contract term? Can I sign up for 3, 6 or 12 months?",
      // TODO_CONTEUDO
      answer: "",
    },
    {
      question: "Is there a setup fee?",
      // TODO_CONTEUDO
      answer: "",
    },
    {
      question: "How soon will my website be live?",
      // TODO_CONTEUDO
      answer: "",
    },
    {
      question: "Is the ad budget included in the plan?",
      answer:
        "No. The ad budget is not included in any plan. It is paid separately, directly to the platform (Google or Meta), according to the budget set for the campaigns.",
    },
    {
      question: "Can I change plans later?",
      // TODO_CONTEUDO
      answer: "",
    },
    {
      question: "Is the domain registered in my name?",
      answer:
        "We recommend registering the domain in your company's name so that you stay in control of it. We guide you through registration and setup, and the proposal makes clear who owns each item of the project.",
    },
  ],
  es: [
    {
      question: "¿Cuál es el plazo del contrato? ¿Puedo contratar por 3, 6 o 12 meses?",
      // TODO_CONTEUDO
      answer: "",
    },
    {
      question: "¿Hay tarifa de implementación?",
      // TODO_CONTEUDO
      answer: "",
    },
    {
      question: "¿En cuánto tiempo mi sitio queda en línea?",
      // TODO_CONTEUDO
      answer: "",
    },
    {
      question: "¿El valor de los anuncios está incluido en el plan?",
      answer:
        "No. El presupuesto de anuncios no está incluido en ningún plan. La inversión se paga por separado, directamente a la plataforma (Google o Meta), según el presupuesto definido para las campañas.",
    },
    {
      question: "¿Puedo cambiar de plan después?",
      // TODO_CONTEUDO
      answer: "",
    },
    {
      question: "¿El dominio queda a mi nombre?",
      answer:
        "Recomendamos registrar el dominio a nombre de tu empresa, para que tengas el control. Te orientamos en todo el proceso de registro y configuración, y la propuesta deja claro de quién es la titularidad de cada parte del proyecto.",
    },
  ],
};

/** Só as perguntas já respondidas (as com TODO_CONTEUDO ficam de fora). */
export function answeredFaqs(faqs: Faq[]): Faq[] {
  return faqs.filter((faq) => faq.answer.trim() !== "");
}
