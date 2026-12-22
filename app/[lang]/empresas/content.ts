import type { Dict } from "@/app/i18n";

/**
 * Textos da página /empresas (projetos maiores, sob medida).
 *
 * Regras: sem números, clientes, depoimentos, prazos ou garantias que não tenham sido informados.
 * Blocos que dependem de dados ainda não informados ficam desligados:
 * - SCOPE (o que pode entrar no projeto): lista vazia = seção não aparece.
 * - CASES com resultado real: lista vazia = seção não aparece.
 * - Experiência de cada pessoa em LEADS: texto vazio = não aparece.
 * - Perguntas com resposta vazia não aparecem (nem no JSON-LD).
 */

type Item = { title: string; text: string };
type Step = { title: string; text: string; receive: string };
type Lead = { key: "carolina" | "camila"; name: string; role: string; area: string; experience: string; src: string; position: string };
type Faq = { question: string; answer: string };

export type EmpresasText = {
  meta: { title: string; description: string; crumb: string };
  hero: { eyebrow: string; title: [string, string]; lead: string; primary: string; call: string; online: string };
  problems: { title: string; lead: string; items: Item[] };
  scope: { title: string; lead: string; items: Item[] };
  steps: { title: string; lead: string; receiveLabel: string; items: Step[] };
  leads: { title: string; lead: string; items: Lead[] };
  faq: { title: string; items: Faq[] };
  final: { title: string; lead: string; primary: string; call: string };
};

const PHOTOS = {
  carolina: { src: "/equipe/carolina.jpg", position: "object-[center_30%]" },
  camila: { src: "/equipe/camila.jpg", position: "object-[center_25%]" },
};

export const EMPRESAS: Dict<EmpresasText> = {
  pt: {
    meta: {
      title: "Projetos para empresas: site, CRM, automações e tráfego pago",
      description:
        "Estruturamos a operação comercial da sua empresa, do anúncio à venda fechada: site, CRM, automações e tráfego pago implantados como um só projeto, com escopo, etapas e responsáveis definidos.",
      crumb: "Para empresas",
    },
    hero: {
      eyebrow: "FORX para empresas",
      title: ["Estruturamos a operação comercial da sua empresa,", " do anúncio à venda fechada."],
      lead: "Site, CRM, automações e tráfego pago implantados como um só projeto, com escopo, etapas e responsáveis definidos.",
      primary: "Agendar diagnóstico",
      call: "Ligar agora",
      online: "Atendimento 100% online",
    },
    problems: {
      title: "Problemas que resolvemos",
      lead: "Quando o comercial cresce sem estrutura, as oportunidades se perdem no caminho.",
      items: [
        { title: "Leads sem acompanhamento", text: "Contatos chegam pelo site, pelo WhatsApp e pelos anúncios, mas ninguém sabe quem respondeu, quem está em negociação e quem ficou para trás." },
        { title: "Ferramentas desconectadas", text: "Site, planilhas, WhatsApp e sistemas que não conversam entre si, com a mesma informação digitada várias vezes." },
        { title: "Sem visão do retorno dos anúncios", text: "O investimento em Google e Meta acontece, mas fica difícil saber quais campanhas trazem vendas de verdade." },
        { title: "Processos manuais", text: "Follow-ups, lembretes e avisos que dependem de alguém lembrar de fazer, todos os dias." },
      ],
    },
    // TODO_CONTEUDO: escopo do projeto para empresas (DADOS). Vazio = seção oculta.
    scope: { title: "O que pode entrar no projeto", lead: "", items: [] },
    steps: {
      title: "Como funciona",
      lead: "Cada etapa tem um entregável claro, para você saber o que acontece e o que recebe.",
      receiveLabel: "Você recebe",
      items: [
        { title: "Diagnóstico", text: "Entendemos como os contatos chegam hoje, onde se perdem e quais ferramentas a equipe usa.", receive: "Um resumo do que encontramos e das prioridades para o seu comercial." },
        { title: "Escopo e proposta", text: "Definimos o que será feito, em que ordem e por quem.", receive: "Uma proposta com escopo, etapas, cronograma, responsáveis e valor definidos." },
        { title: "Implantação", text: "Construímos e configuramos o que foi aprovado, etapa por etapa.", receive: "O acompanhamento de cada etapa, com a sua aprovação antes de seguir para a próxima." },
        { title: "Treinamento", text: "Mostramos para a sua equipe como usar o que foi implantado no dia a dia.", receive: "Treinamento da equipe que vai usar o site, o CRM e as automações." },
        { title: "Acompanhamento", text: "Acompanhamos o uso e os números depois da entrega.", receive: "Ajustes com base nos dados e suporte conforme o combinado na proposta." },
      ],
    },
    leads: {
      title: "Quem conduz o seu projeto",
      lead: "Você fala direto com quem decide e com quem executa.",
      items: [
        { key: "carolina", name: "Carolina", role: "CEO", area: "Estratégia", experience: "", ...PHOTOS.carolina },
        { key: "camila", name: "Camila", role: "COO", area: "Operação", experience: "", ...PHOTOS.camila },
      ],
    },
    faq: {
      title: "Dúvidas",
      items: [
        {
          question: "Quanto tempo leva o projeto?",
          answer:
            "O prazo varia conforme o tamanho do projeto e a agilidade no envio de informações, como textos, fotos e aprovações. O cronograma é apresentado junto com a proposta, e você acompanha cada etapa até a entrega.",
        },
        // TODO_CONTEUDO: prazo de contrato, fidelidade e cancelamento.
        { question: "Como funciona o contrato?", answer: "" },
        {
          question: "O domínio e o site ficam no nome da minha empresa?",
          answer:
            "Recomendamos que o domínio seja registrado em nome da sua empresa, para que você tenha controle sobre ele. Orientamos todo o processo de registro e configuração e deixamos claro, na proposta, como fica a titularidade de cada item do projeto.",
        },
        // TODO_CONTEUDO: quais integrações são feitas (ERP, planilhas, pagamentos etc.).
        { question: "Vocês fazem integrações com os sistemas que já usamos?", answer: "" },
        {
          question: "Como funciona o suporte depois da entrega?",
          answer:
            "Manutenção, atualizações e suporte podem ser contratados conforme a sua necessidade. Tudo é explicado na proposta para você saber exatamente o que é pago uma vez e o que é contínuo.",
        },
        {
          question: "A verba dos anúncios está inclusa?",
          answer:
            "Não. A verba de anúncios é paga à parte, direto à plataforma (Google ou Meta), conforme o orçamento definido para as campanhas.",
        },
      ],
    },
    final: {
      title: "Vamos olhar para a sua operação comercial?",
      lead: "Conte como a sua empresa vende hoje. A partir disso, mostramos o que dá para estruturar.",
      primary: "Agendar diagnóstico",
      call: "Ligar agora",
    },
  },
  en: {
    meta: {
      title: "Projects for companies: website, CRM, automation and paid ads",
      description:
        "We structure your company's sales operation, from the ad to the closed deal: website, CRM, automation and paid ads delivered as one project, with defined scope, stages and owners.",
      crumb: "For companies",
    },
    hero: {
      eyebrow: "FORX for companies",
      title: ["We structure your company’s sales operation,", " from the ad to the closed deal."],
      lead: "Website, CRM, automation and paid ads delivered as one project, with defined scope, stages and owners.",
      primary: "Schedule an assessment",
      call: "Call now",
      online: "100% online service",
    },
    problems: {
      title: "Problems we solve",
      lead: "When sales grow without structure, opportunities get lost along the way.",
      items: [
        { title: "Leads without follow-up", text: "Contacts come in through the website, WhatsApp and ads, but no one knows who replied, who is negotiating and who was left behind." },
        { title: "Disconnected tools", text: "Website, spreadsheets, WhatsApp and systems that don’t talk to each other, with the same data typed over and over." },
        { title: "No view of ad returns", text: "You invest in Google and Meta, but it’s hard to know which campaigns actually bring sales." },
        { title: "Manual processes", text: "Follow-ups, reminders and notices that depend on someone remembering to do them, every day." },
      ],
    },
    scope: { title: "What the project can include", lead: "", items: [] },
    steps: {
      title: "How it works",
      lead: "Each stage has a clear deliverable, so you know what happens and what you get.",
      receiveLabel: "You get",
      items: [
        { title: "Assessment", text: "We understand how contacts come in today, where they get lost and which tools the team uses.", receive: "A summary of what we found and the priorities for your sales team." },
        { title: "Scope and proposal", text: "We define what will be done, in what order and by whom.", receive: "A proposal with defined scope, stages, timeline, owners and price." },
        { title: "Implementation", text: "We build and configure what was approved, stage by stage.", receive: "Follow-up on each stage, with your approval before moving on to the next." },
        { title: "Training", text: "We show your team how to use what was implemented day to day.", receive: "Training for the team that will use the website, the CRM and the automations." },
        { title: "Ongoing support", text: "We follow usage and numbers after delivery.", receive: "Data-driven adjustments and support as agreed in the proposal." },
      ],
    },
    leads: {
      title: "Who leads your project",
      lead: "You talk directly to the people who decide and the people who execute.",
      items: [
        { key: "carolina", name: "Carolina", role: "CEO", area: "Strategy", experience: "", ...PHOTOS.carolina },
        { key: "camila", name: "Camila", role: "COO", area: "Operations", experience: "", ...PHOTOS.camila },
      ],
    },
    faq: {
      title: "Questions",
      items: [
        {
          question: "How long does the project take?",
          answer:
            "The timeline depends on the size of the project and how quickly information such as texts, photos and approvals is sent. The schedule comes with the proposal, and you follow every stage until delivery.",
        },
        { question: "How does the contract work?", answer: "" },
        {
          question: "Are the domain and the website registered to my company?",
          answer:
            "We recommend registering the domain in your company's name so that you stay in control of it. We guide you through registration and setup, and the proposal makes clear who owns each item of the project.",
        },
        { question: "Do you integrate with the systems we already use?", answer: "" },
        {
          question: "How does support work after delivery?",
          answer:
            "Maintenance, updates and support can be hired as you need them. Everything is explained in the proposal so you know exactly what is paid once and what is ongoing.",
        },
        {
          question: "Is the ad budget included?",
          answer:
            "No. The ad budget is paid separately, directly to the platform (Google or Meta), according to the budget set for the campaigns.",
        },
      ],
    },
    final: {
      title: "Shall we look at your sales operation?",
      lead: "Tell us how your company sells today. From there, we show you what can be structured.",
      primary: "Schedule an assessment",
      call: "Call now",
    },
  },
  es: {
    meta: {
      title: "Proyectos para empresas: sitio web, CRM, automatizaciones y publicidad",
      description:
        "Estructuramos la operación comercial de tu empresa, del anuncio a la venta cerrada: sitio web, CRM, automatizaciones y publicidad pagada implantados como un solo proyecto, con alcance, etapas y responsables definidos.",
      crumb: "Para empresas",
    },
    hero: {
      eyebrow: "FORX para empresas",
      title: ["Estructuramos la operación comercial de tu empresa,", " del anuncio a la venta cerrada."],
      lead: "Sitio web, CRM, automatizaciones y publicidad pagada implantados como un solo proyecto, con alcance, etapas y responsables definidos.",
      primary: "Agendar diagnóstico",
      call: "Llamar ahora",
      online: "Atención 100% online",
    },
    problems: {
      title: "Problemas que resolvemos",
      lead: "Cuando el área comercial crece sin estructura, las oportunidades se pierden en el camino.",
      items: [
        { title: "Leads sin seguimiento", text: "Los contactos llegan por el sitio, por WhatsApp y por los anuncios, pero nadie sabe quién respondió, quién está negociando y quién quedó atrás." },
        { title: "Herramientas desconectadas", text: "Sitio, planillas, WhatsApp y sistemas que no se comunican, con la misma información escrita varias veces." },
        { title: "Sin visión del retorno de los anuncios", text: "Se invierte en Google y Meta, pero es difícil saber qué campañas traen ventas de verdad." },
        { title: "Procesos manuales", text: "Seguimientos, recordatorios y avisos que dependen de que alguien se acuerde de hacerlos, todos los días." },
      ],
    },
    scope: { title: "Qué puede incluir el proyecto", lead: "", items: [] },
    steps: {
      title: "Cómo funciona",
      lead: "Cada etapa tiene un entregable claro, para que sepas qué pasa y qué recibes.",
      receiveLabel: "Recibes",
      items: [
        { title: "Diagnóstico", text: "Entendemos cómo llegan hoy los contactos, dónde se pierden y qué herramientas usa el equipo.", receive: "Un resumen de lo que encontramos y de las prioridades para tu área comercial." },
        { title: "Alcance y propuesta", text: "Definimos qué se hará, en qué orden y quién lo hará.", receive: "Una propuesta con alcance, etapas, cronograma, responsables y precio definidos." },
        { title: "Implantación", text: "Construimos y configuramos lo aprobado, etapa por etapa.", receive: "El seguimiento de cada etapa, con tu aprobación antes de pasar a la siguiente." },
        { title: "Capacitación", text: "Mostramos a tu equipo cómo usar en el día a día lo que se implantó.", receive: "Capacitación del equipo que usará el sitio, el CRM y las automatizaciones." },
        { title: "Seguimiento", text: "Seguimos el uso y los números después de la entrega.", receive: "Ajustes según los datos y soporte según lo acordado en la propuesta." },
      ],
    },
    leads: {
      title: "Quién conduce tu proyecto",
      lead: "Hablas directo con quien decide y con quien ejecuta.",
      items: [
        { key: "carolina", name: "Carolina", role: "CEO", area: "Estrategia", experience: "", ...PHOTOS.carolina },
        { key: "camila", name: "Camila", role: "COO", area: "Operación", experience: "", ...PHOTOS.camila },
      ],
    },
    faq: {
      title: "Dudas",
      items: [
        {
          question: "¿Cuánto tarda el proyecto?",
          answer:
            "El plazo varía según el tamaño del proyecto y la agilidad en el envío de información, como textos, fotos y aprobaciones. El cronograma se presenta junto con la propuesta, y acompañas cada etapa hasta la entrega.",
        },
        { question: "¿Cómo funciona el contrato?", answer: "" },
        {
          question: "¿El dominio y el sitio quedan a nombre de mi empresa?",
          answer:
            "Recomendamos que el dominio se registre a nombre de tu empresa, para que tengas control sobre él. Te orientamos en todo el proceso de registro y configuración y dejamos claro, en la propuesta, de quién es cada elemento del proyecto.",
        },
        { question: "¿Hacen integraciones con los sistemas que ya usamos?", answer: "" },
        {
          question: "¿Cómo funciona el soporte después de la entrega?",
          answer:
            "El mantenimiento, las actualizaciones y el soporte se pueden contratar según tu necesidad. Todo se explica en la propuesta para que sepas exactamente qué se paga una vez y qué es continuo.",
        },
        {
          question: "¿El presupuesto de los anuncios está incluido?",
          answer:
            "No. El presupuesto de anuncios se paga aparte, directo a la plataforma (Google o Meta), según el presupuesto definido para las campañas.",
        },
      ],
    },
    final: {
      title: "¿Revisamos tu operación comercial?",
      lead: "Cuéntanos cómo vende hoy tu empresa. A partir de eso, te mostramos qué se puede estructurar.",
      primary: "Agendar diagnóstico",
      call: "Llamar ahora",
    },
  },
};
