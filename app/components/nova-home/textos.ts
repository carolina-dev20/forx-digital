import type { Dict } from "@/app/i18n";

/**
 * Textos da página inicial em português, inglês e espanhol.
 * As perguntas frequentes ficam em app/[lang]/home-faqs.ts (usadas também no JSON-LD).
 * As avaliações ficam em data/depoimentos.ts, no idioma em que foram escritas.
 */

type Projeto = { slug: string; nome: string; segmento: string; texto: string; alt: string };
/** href: página do serviço, em português e sem prefixo de idioma. */
type Item = { texto: string; href?: string };

export type TextosCalculadora = {
  titulo: string;
  ticket: string;
  perdas: string;
  porMes: string;
  /** Use {valor} onde entra o total do ano. */
  porAno: string;
  aviso: string;
};

export type TextosHome = {
  agendar: string;
  topo: {
    /** Primeira linha do título; o destaque recebe o degradê. */
    titulo: string;
    destaque: string;
    titulo2: string;
    apoio: string;
    projetos: string;
    nota: (nota: string) => string;
    avaliacoes: (total: number) => string;
    legenda: string;
    anuncio: { nome: string; rotulo: string; titulo: string; texto: string; curto: string };
    site: { nome: string; endereco: string; titulo: string; botao: string; curto: string; botaoCurto: string };
    crm: { nome: string; linhas: { texto: string; hora: string; curto: string }[] };
    venda: { nome: string; titulo: string; texto: string };
  };
  projetos: { titulo: string; todos: string; verSite: string; lista: [Projeto, Projeto, Projeto] };
  servicos: { titulo: [string, string]; frentes: { nome: string; texto: string; itens: Item[] }[] };
  processo: { titulo: string; etapas: { nome: string; texto: string }[] };
  calculadora: TextosCalculadora;
  avaliacoes: { titulo: string; origem: string; todas: (total: number) => string };
  equipe: {
    titulo: string;
    texto: string;
    pessoas: { nome: string; cargo: string; texto: string; alt: string; foto: string }[];
  };
  duvidas: { titulo: string };
  final: { titulo: [string, string] };
};

export const TEXTOS: Dict<TextosHome> = {
  pt: {
    agendar: "Agendar diagnóstico",
    topo: {
      titulo: "Sua empresa pronta para",
      destaque: "crescer.",
      titulo2: "Do anúncio à venda fechada.",
      apoio: "Site, Google, tráfego pago e CRM em uma estratégia sob medida, conduzida por uma só equipe.",
      projetos: "Ver projetos",
      nota: (nota) => `${nota} no Google`,
      avaliacoes: (total) => `, com ${total} avaliações`,
      legenda: "Exemplo ilustrativo do caminho do cliente.",
      anuncio: {
        nome: "Anúncio",
        rotulo: "Patrocinado",
        titulo: "O serviço que o cliente busca",
        texto: "Aparece para quem já procura.",
        curto: "Seu serviço",
      },
      site: {
        nome: "Site",
        endereco: "suaempresa.com.br",
        titulo: "O visitante entende e confia.",
        botao: "Falar com a equipe",
        curto: "Sua marca",
        botaoCurto: "Falar",
      },
      crm: {
        nome: "CRM",
        linhas: [
          { texto: "Novo contato", hora: "09:12", curto: "Contato" },
          { texto: "Respondido", hora: "09:20", curto: "Resposta" },
          { texto: "Proposta enviada", hora: "11:45", curto: "Proposta" },
        ],
      },
      venda: { nome: "Venda", titulo: "Proposta aprovada", texto: "Do primeiro clique ao fechamento." },
    },
    projetos: {
      titulo: "Projetos que já estão no ar.",
      todos: "Ver todos os projetos",
      verSite: "Ver o site",
      lista: [
        {
          slug: "el-shadday",
          nome: "EL SHADDAY",
          segmento: "Refrigeração para empresas, São José dos Campos",
          texto:
            "Landing page que ajuda o cliente a identificar a falha do equipamento e a pedir orçamento conforme a urgência. Perfil no Google configurado.",
          alt: "Site da EL SHADDAY, manutenção de câmaras frigoríficas e ar-condicionado",
        },
        {
          slug: "julio-jorge-personal",
          nome: "Julio Jorge Personal",
          segmento: "Personal trainer, São Paulo",
          texto: "Landing page com CRM de alunos, agendamentos e pagamento online.",
          alt: "Site do Julio Jorge Personal, treinos e consultorias",
        },
        {
          slug: "borracharia-correa",
          nome: "Borracharia Corrêa",
          segmento: "Borracharia, Santa Maria (RS)",
          texto: "Landing page com serviços e preços, perfil no Google e contato direto pelo WhatsApp.",
          alt: "Site da Borracharia Corrêa, em Santa Maria",
        },
      ],
    },
    servicos: {
      titulo: ["Três frentes.", "Um só plano de crescimento."],
      frentes: [
        {
          nome: "Ser encontrado",
          texto: "Sua empresa aparece quando alguém procura o que você vende, na busca, no mapa e nos anúncios.",
          itens: [
            { texto: "Google Ads e Meta Ads", href: "/trafego-pago" },
            { texto: "Google Meu Negócio", href: "/google-meu-negocio" },
            { texto: "SEO local" },
          ],
        },
        {
          nome: "Ser escolhido",
          texto: "Um site que explica o seu valor em segundos e leva o visitante a falar com a sua equipe.",
          itens: [
            { texto: "Sites institucionais", href: "/criacao-de-sites" },
            { texto: "Landing pages para campanhas" },
            { texto: "Integração com o WhatsApp", href: "/sistema-forx/whatsapp" },
          ],
        },
        {
          nome: "Vender e acompanhar",
          texto: "Cada contato registrado, respondido e acompanhado até fechar, sem depender da memória de ninguém.",
          itens: [
            { texto: "CRM e funil de vendas", href: "/sistema-forx/crm" },
            { texto: "Agenda online e lembretes", href: "/sistema-forx/agenda" },
            { texto: "Financeiro e relatórios", href: "/sistema-forx/financeiro" },
          ],
        },
      ],
    },
    processo: {
      titulo: "Você aprova cada etapa antes da próxima.",
      etapas: [
        { nome: "Diagnóstico", texto: "Entendemos de onde vêm os seus contatos e onde eles se perdem." },
        { nome: "Proposta", texto: "Você recebe escopo, cronograma, responsáveis e valor." },
        { nome: "Implantação", texto: "Construímos por etapas, e você aprova cada uma." },
        { nome: "Treinamento", texto: "Sua equipe aprende a usar o site, o CRM e as automações." },
        { nome: "Acompanhamento", texto: "Ajustamos com base nos números, conforme a proposta." },
      ],
    },
    calculadora: {
      titulo: "Quanto custa deixar um cliente sem resposta?",
      ticket: "Valor médio de uma venda",
      perdas: "Vendas perdidas por semana",
      porMes: "Você deixa de vender por mês",
      porAno: "Em um ano, são {valor}.",
      aviso:
        "Simulação com os números que você escolheu, considerando 4 semanas por mês. Não é promessa de resultado.",
    },
    avaliacoes: {
      titulo: "Quem já trabalhou com a gente.",
      origem: "avaliação no Google",
      todas: (total) => `Ver as ${total} avaliações no Google`,
    },
    equipe: {
      titulo: "Você fala com quem faz.",
      texto:
        "Sem central e sem robô. Do diagnóstico ao suporte, são as mesmas pessoas cuidando do seu projeto.",
      pessoas: [
        {
          nome: "Carolina",
          cargo: "CEO",
          texto: "Define a estratégia e as prioridades de cada projeto.",
          alt: "Carolina, CEO da FORX",
          foto: "/equipe/carolina.jpg",
        },
        {
          nome: "Camila",
          cargo: "COO",
          texto: "Cuida dos prazos, das entregas e do suporte.",
          alt: "Camila, COO da FORX",
          foto: "/equipe/camila.jpg",
        },
      ],
    },
    duvidas: { titulo: "Antes de conversar." },
    final: { titulo: ["Sua empresa já vende.", "Agora é hora de crescer."] },
  },
  en: {
    agendar: "Book an assessment",
    topo: {
      titulo: "Your business ready to",
      destaque: "grow.",
      titulo2: "From the ad to the closed sale.",
      apoio: "Website, Google, paid ads and CRM in a tailored strategy, run by a single team.",
      projetos: "See projects",
      nota: (nota) => `${nota} on Google`,
      avaliacoes: (total) => `, from ${total} reviews`,
      legenda: "Illustrative example of the customer journey.",
      anuncio: {
        nome: "Ad",
        rotulo: "Sponsored",
        titulo: "The service your customer needs",
        texto: "Shown to people already searching.",
        curto: "Your service",
      },
      site: {
        nome: "Website",
        endereco: "yourcompany.com",
        titulo: "Visitors understand and trust.",
        botao: "Talk to the team",
        curto: "Your brand",
        botaoCurto: "Talk",
      },
      crm: {
        nome: "CRM",
        linhas: [
          { texto: "New contact", hora: "09:12", curto: "Contact" },
          { texto: "Answered", hora: "09:20", curto: "Reply" },
          { texto: "Proposal sent", hora: "11:45", curto: "Proposal" },
        ],
      },
      venda: { nome: "Sale", titulo: "Proposal approved", texto: "From the first click to the close." },
    },
    projetos: {
      titulo: "Projects already live.",
      todos: "See all projects",
      verSite: "Visit the website",
      lista: [
        {
          slug: "el-shadday",
          nome: "EL SHADDAY",
          segmento: "Refrigeration for businesses, São José dos Campos",
          texto:
            "Landing page that helps customers identify the equipment fault and request a quote based on urgency. Google profile set up.",
          alt: "EL SHADDAY website, cold room and air conditioning maintenance",
        },
        {
          slug: "julio-jorge-personal",
          nome: "Julio Jorge Personal",
          segmento: "Personal trainer, São Paulo",
          texto: "Landing page with a client CRM, booking and online payment.",
          alt: "Julio Jorge Personal website, training and coaching",
        },
        {
          slug: "borracharia-correa",
          nome: "Borracharia Corrêa",
          segmento: "Tire shop, Santa Maria (RS)",
          texto: "Landing page with services and prices, a Google profile and direct WhatsApp contact.",
          alt: "Borracharia Corrêa website, a tire shop in Santa Maria",
        },
      ],
    },
    servicos: {
      titulo: ["Three fronts.", "One growth plan."],
      frentes: [
        {
          nome: "Be found",
          texto: "Your business shows up when someone looks for what you sell, in search, on the map and in ads.",
          itens: [
            { texto: "Google Ads and Meta Ads", href: "/trafego-pago" },
            { texto: "Google Business Profile" },
            { texto: "Local SEO" },
          ],
        },
        {
          nome: "Be chosen",
          texto: "A website that explains your value in seconds and leads visitors to talk to your team.",
          itens: [
            { texto: "Business websites", href: "/criacao-de-sites" },
            { texto: "Landing pages for campaigns" },
            { texto: "WhatsApp integration", href: "/sistema-forx/whatsapp" },
          ],
        },
        {
          nome: "Sell and follow up",
          texto: "Every contact recorded, answered and followed up until the sale, without relying on anyone's memory.",
          itens: [
            { texto: "CRM and sales pipeline", href: "/sistema-forx/crm" },
            { texto: "Online booking and reminders", href: "/sistema-forx/agenda" },
            { texto: "Finances and reports", href: "/sistema-forx/financeiro" },
          ],
        },
      ],
    },
    processo: {
      titulo: "You approve each stage before the next.",
      etapas: [
        { nome: "Assessment", texto: "We find out where your contacts come from and where they get lost." },
        { nome: "Proposal", texto: "You receive the scope, schedule, people in charge and price." },
        { nome: "Setup", texto: "We build in stages, and you approve each one." },
        { nome: "Training", texto: "Your team learns to use the website, the CRM and the automations." },
        { nome: "Follow-up", texto: "We adjust based on the numbers, as set out in the proposal." },
      ],
    },
    calculadora: {
      titulo: "How much does an unanswered customer cost?",
      ticket: "Average value of a sale",
      perdas: "Sales lost per week",
      porMes: "What you miss out on each month",
      porAno: "Over a year, that is {valor}.",
      aviso: "Simulation with the numbers you chose, based on 4 weeks per month. Not a promise of results.",
    },
    avaliacoes: {
      titulo: "People who have worked with us.",
      origem: "Google review",
      todas: (total) => `See all ${total} reviews on Google`,
    },
    equipe: {
      titulo: "You talk to the people who do the work.",
      texto:
        "No call center and no bots. From assessment to support, the same people take care of your project.",
      pessoas: [
        {
          nome: "Carolina",
          cargo: "CEO",
          texto: "Sets the strategy and priorities for each project.",
          alt: "Carolina, CEO of FORX",
          foto: "/equipe/carolina.jpg",
        },
        {
          nome: "Camila",
          cargo: "COO",
          texto: "Takes care of deadlines, deliveries and support.",
          alt: "Camila, COO of FORX",
          foto: "/equipe/camila.jpg",
        },
      ],
    },
    duvidas: { titulo: "Before we talk." },
    final: { titulo: ["Your business already sells.", "Now it's time to grow."] },
  },
  es: {
    agendar: "Agendar diagnóstico",
    topo: {
      titulo: "Tu empresa lista para",
      destaque: "crecer.",
      titulo2: "Del anuncio a la venta cerrada.",
      apoio: "Sitio web, Google, publicidad pagada y CRM en una estrategia a medida, a cargo de un solo equipo.",
      projetos: "Ver proyectos",
      nota: (nota) => `${nota} en Google`,
      avaliacoes: (total) => `, con ${total} reseñas`,
      legenda: "Ejemplo ilustrativo del camino del cliente.",
      anuncio: {
        nome: "Anuncio",
        rotulo: "Patrocinado",
        titulo: "El servicio que el cliente busca",
        texto: "Aparece para quien ya lo busca.",
        curto: "Tu servicio",
      },
      site: {
        nome: "Sitio",
        endereco: "tuempresa.com",
        titulo: "El visitante entiende y confía.",
        botao: "Hablar con el equipo",
        curto: "Tu marca",
        botaoCurto: "Hablar",
      },
      crm: {
        nome: "CRM",
        linhas: [
          { texto: "Nuevo contacto", hora: "09:12", curto: "Contacto" },
          { texto: "Respondido", hora: "09:20", curto: "Atención" },
          { texto: "Propuesta enviada", hora: "11:45", curto: "Oferta" },
        ],
      },
      venda: { nome: "Venta", titulo: "Propuesta aprobada", texto: "Del primer clic al cierre." },
    },
    projetos: {
      titulo: "Proyectos que ya están en línea.",
      todos: "Ver todos los proyectos",
      verSite: "Ver el sitio",
      lista: [
        {
          slug: "el-shadday",
          nome: "EL SHADDAY",
          segmento: "Refrigeración para empresas, São José dos Campos",
          texto:
            "Landing page que ayuda al cliente a identificar la falla del equipo y a pedir presupuesto según la urgencia. Perfil en Google configurado.",
          alt: "Sitio de EL SHADDAY, mantenimiento de cámaras frigoríficas y aire acondicionado",
        },
        {
          slug: "julio-jorge-personal",
          nome: "Julio Jorge Personal",
          segmento: "Entrenador personal, São Paulo",
          texto: "Landing page con CRM de alumnos, agenda y pago online.",
          alt: "Sitio de Julio Jorge Personal, entrenamientos y asesorías",
        },
        {
          slug: "borracharia-correa",
          nome: "Borracharia Corrêa",
          segmento: "Gomería, Santa Maria (RS)",
          texto: "Landing page con servicios y precios, perfil en Google y contacto directo por WhatsApp.",
          alt: "Sitio de Borracharia Corrêa, gomería en Santa Maria",
        },
      ],
    },
    servicos: {
      titulo: ["Tres frentes.", "Un solo plan de crecimiento."],
      frentes: [
        {
          nome: "Ser encontrado",
          texto: "Tu empresa aparece cuando alguien busca lo que vendes, en el buscador, en el mapa y en los anuncios.",
          itens: [
            { texto: "Google Ads y Meta Ads", href: "/trafego-pago" },
            { texto: "Perfil de Empresa en Google" },
            { texto: "SEO local" },
          ],
        },
        {
          nome: "Ser elegido",
          texto: "Un sitio que explica tu valor en segundos y lleva al visitante a hablar con tu equipo.",
          itens: [
            { texto: "Sitios institucionales", href: "/criacao-de-sites" },
            { texto: "Landing pages para campañas" },
            { texto: "Integración con WhatsApp", href: "/sistema-forx/whatsapp" },
          ],
        },
        {
          nome: "Vender y dar seguimiento",
          texto: "Cada contacto registrado, respondido y acompañado hasta cerrar, sin depender de la memoria de nadie.",
          itens: [
            { texto: "CRM y embudo de ventas", href: "/sistema-forx/crm" },
            { texto: "Agenda online y recordatorios", href: "/sistema-forx/agenda" },
            { texto: "Finanzas e informes", href: "/sistema-forx/financeiro" },
          ],
        },
      ],
    },
    processo: {
      titulo: "Apruebas cada etapa antes de la siguiente.",
      etapas: [
        { nome: "Diagnóstico", texto: "Entendemos de dónde vienen tus contactos y dónde se pierden." },
        { nome: "Propuesta", texto: "Recibes alcance, cronograma, responsables y precio." },
        { nome: "Implantación", texto: "Construimos por etapas, y tú apruebas cada una." },
        { nome: "Capacitación", texto: "Tu equipo aprende a usar el sitio, el CRM y las automatizaciones." },
        { nome: "Seguimiento", texto: "Ajustamos con base en los números, según la propuesta." },
      ],
    },
    calculadora: {
      titulo: "¿Cuánto cuesta dejar a un cliente sin respuesta?",
      ticket: "Valor promedio de una venta",
      perdas: "Ventas perdidas por semana",
      porMes: "Dejas de vender por mes",
      porAno: "En un año, son {valor}.",
      aviso:
        "Simulación con los números que elegiste, considerando 4 semanas por mes. No es una promesa de resultados.",
    },
    avaliacoes: {
      titulo: "Quienes ya trabajaron con nosotros.",
      origem: "reseña en Google",
      todas: (total) => `Ver las ${total} reseñas en Google`,
    },
    equipe: {
      titulo: "Hablas con quien lo hace.",
      texto:
        "Sin centralita y sin robots. Del diagnóstico al soporte, son las mismas personas cuidando tu proyecto.",
      pessoas: [
        {
          nome: "Carolina",
          cargo: "CEO",
          texto: "Define la estrategia y las prioridades de cada proyecto.",
          alt: "Carolina, CEO de FORX",
          foto: "/equipe/carolina.jpg",
        },
        {
          nome: "Camila",
          cargo: "COO",
          texto: "Se encarga de los plazos, las entregas y el soporte.",
          alt: "Camila, COO de FORX",
          foto: "/equipe/camila.jpg",
        },
      ],
    },
    duvidas: { titulo: "Antes de conversar." },
    final: { titulo: ["Tu empresa ya vende.", "Ahora es momento de crecer."] },
  },
};
