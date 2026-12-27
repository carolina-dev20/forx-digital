/**
 * Conteúdo da página /google-meu-negocio (só em português).
 *
 * Oferta: Google Meu Negócio incluso no Plano Básico (R$ 195/mês), com landing page
 * (1 página), CRM (1 usuário), link de agendamento, hospedagem, domínio e SSL, 1 alteração por mês e suporte pelo WhatsApp.
 * TODO_CONTEUDO: contratos de 3, 6 ou 12 meses — o dono confirma as condições antes de
 * isso aparecer no site.
 */

export const GMN_PRICE = "195";

export const GMN_INCLUDED = [
  "Criação ou recuperação do seu Perfil da Empresa no Google",
  "Categorias, serviços, horários e área de atendimento configurados",
  "Fotos organizadas e descrição otimizada",
  "Botão de WhatsApp e link de agendamento no perfil",
  "Orientação para conseguir mais avaliações",
  "Landing page (1 página) ligada ao perfil, com hospedagem, domínio e SSL",
  "Sistema FORX com CRM (1 usuário) e link de agendamento",
  "1 alteração por mês + suporte pelo WhatsApp",
];

export const GMN_STEPS = [
  { title: "Diagnóstico gratuito", text: "Analisamos seu perfil atual ou a falta dele." },
  { title: "Nós configuramos tudo", text: "Você só manda fotos e informações pelo WhatsApp." },
  { title: "Seu perfil no ar", text: "Pronto para receber clientes." },
];

/**
 * Perguntas frequentes. Resposta vazia ("") = a pergunta não aparece no site nem no
 * JSON-LD até ser preenchida.
 */
export const GMN_FAQS: { question: string; answer: string }[] = [
  {
    question: "Quanto custa?",
    answer: "R$ 195/mês no Plano Básico, com Google Meu Negócio, landing page, CRM, link de agendamento, hospedagem e domínio inclusos.",
  },
  {
    question: "Quanto tempo leva?",
    // TODO_CONTEUDO: dono define o prazo.
    answer: "",
  },
  {
    question: "Preciso fazer alguma coisa?",
    answer: "Só enviar fotos e informações do seu negócio pelo WhatsApp. O resto é com a gente.",
  },
  {
    question: "Já tenho perfil, vocês ajustam?",
    answer: "Sim. Recuperamos o acesso, se precisar, e otimizamos tudo.",
  },
  {
    question: "Posso fazer sozinho?",
    answer:
      "Pode, mas leva tempo e é fácil errar categorias e informações que fazem você aparecer menos. Nós fazemos por você e deixamos otimizado.",
  },
  {
    question: "Tem fidelidade?",
    // TODO_CONTEUDO: dono confirma (contratos de 3, 6 ou 12 meses).
    answer: "",
  },
];

export const gmnFaqsAnswered = () => GMN_FAQS.filter((faq) => faq.answer.trim() !== "");

