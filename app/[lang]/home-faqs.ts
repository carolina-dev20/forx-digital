import type { Dict } from "@/app/i18n";

type Faq = { question: string; answer: string };

/** Perguntas frequentes da página inicial (exibidas na página e no schema FAQPage). */
export const homeFaqs: Dict<Faq[]> = {
  pt: [
    {
      question: "Quanto tempo leva o projeto?",
      answer:
        "Depende do tamanho do projeto e da agilidade no envio de textos, fotos e aprovações. O cronograma vem junto com a proposta.",
    },
    {
      question: "Como funciona o investimento?",
      answer:
        "Cada projeto recebe uma proposta com escopo e valor. Ela separa o que é pago uma vez do que é contínuo.",
    },
    {
      question: "A verba dos anúncios está inclusa?",
      answer:
        "Não. Ela é paga à parte, direto ao Google ou à Meta, conforme o orçamento das campanhas.",
    },
    {
      question: "O domínio e o site ficam no nome da minha empresa?",
      answer:
        "Recomendamos registrar o domínio no nome da sua empresa e orientamos todo o processo. A proposta define a titularidade de cada item.",
    },
  ],
  en: [
    {
      question: "How long does the project take?",
      answer:
        "It depends on the size of the project and how quickly texts, photos and approvals are sent. The schedule comes with the proposal.",
    },
    {
      question: "How does the investment work?",
      answer:
        "Each project receives a proposal with scope and price. It separates one-time costs from ongoing ones.",
    },
    {
      question: "Is the ad budget included?",
      answer:
        "No. It is paid separately, directly to Google or Meta, according to the campaign budget.",
    },
    {
      question: "Are the domain and the website registered in my company's name?",
      answer:
        "We recommend registering the domain in your company's name and guide you through the whole process. The proposal defines who owns each item.",
    },
  ],
  es: [
    {
      question: "¿Cuánto tiempo lleva el proyecto?",
      answer:
        "Depende del tamaño del proyecto y de la agilidad en el envío de textos, fotos y aprobaciones. El cronograma viene junto con la propuesta.",
    },
    {
      question: "¿Cómo funciona la inversión?",
      answer:
        "Cada proyecto recibe una propuesta con alcance y precio. Separa lo que se paga una vez de lo que es continuo.",
    },
    {
      question: "¿El presupuesto de los anuncios está incluido?",
      answer:
        "No. Se paga aparte, directamente a Google o a Meta, según el presupuesto de las campañas.",
    },
    {
      question: "¿El dominio y el sitio quedan a nombre de mi empresa?",
      answer:
        "Recomendamos registrar el dominio a nombre de tu empresa y te orientamos en todo el proceso. La propuesta define la titularidad de cada elemento.",
    },
  ],
};
