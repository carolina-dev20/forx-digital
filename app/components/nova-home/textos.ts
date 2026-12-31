import type { Dict } from "@/app/i18n";
import type { TextosBusca, TextosFunil, TextosSite } from "./Demonstracoes";

/**
 * Textos da página inicial em português, inglês e espanhol.
 * As perguntas frequentes ficam em app/[lang]/home-faqs.ts (usadas também no JSON-LD).
 * As avaliações ficam em data/depoimentos.ts, no idioma em que foram escritas.
 */

type Projeto = { slug: string; nome: string; segmento: string; texto: string; alt: string };
/** href: página do serviço, em português e sem prefixo de idioma. */
type Item = { texto: string; href?: string };

/** Uma aba: curto é o rótulo em telas estreitas. */
export type Frente = { nome: string; curto: string; texto: string; itens: Item[] };

export type TextosCalculadora = {
  titulo: string;
  ticket: string;
  perdas: string;
  porMes: string;
  /** Use {valor} onde entra o total do ano. */
  porAno: string;
  aviso: string;
};

export type TextosTopo = {
  /** Primeira linha do título; o destaque recebe o degradê. */
  titulo: string;
  destaque?: string;
  titulo2?: string;
  apoio: string;
  /** Botão com contorno, que leva a uma parte da página. */
  secundario: string;
  nota: (nota: string) => string;
  avaliacoes: (total: number) => string;
  legenda: string;
  /** Caminho do cliente: anúncio, site, CRM e venda, nesta ordem. */
  passos: { nome: string; texto: string }[];
};

export type TextosFinal = { titulo: [string, string]; apoio?: string };

export type TextosHome = {
  agendar: string;
  topo: TextosTopo;
  projetos: { titulo: string; todos: string; verSite: string; anterior: string; proximo: string; lista: [Projeto, Projeto, Projeto] };
  servicos: { titulo: [string, string]; rotulo: string; frentes: Frente[] };
  /** Textos dos desenhos dentro das abas. */
  demos: { legenda: string; busca: TextosBusca; site: TextosSite; funil: TextosFunil };
  comparacao: {
    titulo: string;
    colunas: [string, string, string];
    /** Rótulos no celular: separado e com a FORX. */
    curtas: [string, string];
    linhas: { necessidade: string; separado: string; forx: string }[];
    nota: string;
  };
  processo: { titulo: string; etapas: { nome: string; texto: string }[] };
  calculadora: TextosCalculadora;
  avaliacoes: { titulo: string; origem: string; todas: (total: number) => string };
  equipe: {
    titulo: string;
    frase: string;
    assinatura: string;
    texto: string;
    pessoas: { nome: string; cargo: string; texto: string; alt: string; foto: string }[];
  };
  duvidas: { titulo: string };
  final: TextosFinal;
};

export const TEXTOS: Dict<TextosHome> = {
  pt: {
    agendar: "Agendar diagnóstico",
    topo: {
      titulo: "Sua empresa pronta para",
      destaque: "crescer.",
      titulo2: "Do anúncio à venda fechada.",
      apoio: "Site, Google, tráfego pago e CRM em uma estratégia sob medida, conduzida por uma só equipe.",
      secundario: "Ver projetos",
      nota: (nota) => `${nota} no Google`,
      avaliacoes: (total) => `, com ${total} avaliações`,
      legenda: "Exemplo ilustrativo do caminho do cliente.",
      passos: [
        { nome: "Anúncio", texto: "Aparece para quem já procura." },
        { nome: "Site", texto: "O visitante entende e confia." },
        { nome: "CRM", texto: "O contato fica registrado." },
        { nome: "Venda", texto: "Proposta aprovada." },
      ],
    },
    projetos: {
      titulo: "Projetos que já estão no ar.",
      todos: "Ver todos os projetos",
      verSite: "Ver o site",
      anterior: "Projeto anterior",
      proximo: "Próximo projeto",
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
      rotulo: "Frentes de trabalho",
      frentes: [
        {
          nome: "Ser encontrado",
          curto: "Encontrar",
          texto: "Sua empresa aparece quando alguém procura o que você vende, no Google, no mapa, nos anúncios e nas pesquisas feitas em IA.",
          itens: [
            { texto: "Google Ads e Meta Ads", href: "/trafego-pago" },
            { texto: "Google Meu Negócio", href: "/google-meu-negocio" },
            { texto: "SEO local" },
            { texto: "Pesquisas em IA: ChatGPT, Claude, Gemini e Perplexity" },
          ],
        },
        {
          nome: "Ser escolhido",
          curto: "Escolher",
          texto: "Um site que explica o seu valor em segundos e leva o visitante a falar com a sua equipe.",
          itens: [
            { texto: "Sites institucionais", href: "/criacao-de-sites" },
            { texto: "Landing pages para campanhas" },
            { texto: "Integração com o WhatsApp", href: "/sistema-forx/whatsapp" },
          ],
        },
        {
          nome: "Vender e acompanhar",
          curto: "Vender",
          texto: "Cada contato registrado, respondido e acompanhado até fechar, sem depender da memória de ninguém.",
          itens: [
            { texto: "CRM e funil de vendas", href: "/sistema-forx/crm" },
            { texto: "Agenda online e lembretes", href: "/sistema-forx/agenda" },
            { texto: "Financeiro e relatórios", href: "/sistema-forx/financeiro" },
          ],
        },
      ],
    },
    demos: {
      legenda: "Exemplo ilustrativo",
      busca: {
        descricao: "Busca por clínica perto de mim, com a sua empresa em destaque nos resultados e citada na resposta de uma IA",
        busca: "clínica perto de mim",
        destaque: "Sua empresa",
        outros: "Outra empresa",
        ia: { rotulo: "Resposta da IA", resposta: "Uma opção perto de você é:" },
      },
      site: {
        descricao: "Janela de um site com título, texto e botão para falar com a equipe",
        nome: "Sua empresa",
        titulo: "O que você faz, claro logo na primeira tela.",
        texto: "Serviços, diferenciais e contato, sem precisar procurar.",
        botao: "Falar com a equipe",
      },
      funil: {
        descricao: "Funil de vendas com três colunas, Novo, Proposta e Cliente, e um contato em cada uma",
        colunas: [
          { nome: "Novo", contato: "Contato do site" },
          { nome: "Proposta", contato: "Contato do Google" },
          { nome: "Cliente", contato: "Contato do WhatsApp" },
        ],
      },
    },
    comparacao: {
      titulo: "Cinco fornecedores ou uma só equipe?",
      colunas: ["O que sua empresa precisa", "Contratando separado", "Com a FORX"],
      curtas: ["Separado", "Com a FORX"],
      linhas: [
        { necessidade: "Site", separado: "Uma agência ou um freelancer", forx: "No mesmo projeto" },
        { necessidade: "Google Meu Negócio e SEO local", separado: "Um especialista em SEO", forx: "No mesmo projeto" },
        { necessidade: "Anúncios no Google e na Meta", separado: "Um gestor de tráfego", forx: "No mesmo projeto" },
        { necessidade: "CRM, agenda e financeiro", separado: "Um ou mais sistemas", forx: "No mesmo projeto" },
        { necessidade: "Quem responde quando algo falha", separado: "Cada fornecedor pela sua parte", forx: "Uma equipe" },
      ],
      nota:
        "Cada projeto tem o escopo que a sua empresa precisa. A verba dos anúncios é paga à parte, direto ao Google ou à Meta.",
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
      frase: "Você não precisa de cinco fornecedores. Precisa de uma equipe que cuide do caminho inteiro.",
      assinatura: "Carolina e Camila, FORX",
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
    final: {
      titulo: ["Sua empresa já vende.", "Agora é hora de crescer."],
      apoio: "No diagnóstico, você recebe um resumo do que encontramos e as três prioridades para vender mais.",
    },
  },
  en: {
    agendar: "Book an assessment",
    topo: {
      titulo: "Your business ready to",
      destaque: "grow.",
      titulo2: "From the ad to the closed sale.",
      apoio: "Website, Google, paid ads and CRM in a tailored strategy, run by a single team.",
      secundario: "See projects",
      nota: (nota) => `${nota} on Google`,
      avaliacoes: (total) => `, from ${total} reviews`,
      legenda: "Illustrative example of the customer journey.",
      passos: [
        { nome: "Ad", texto: "Shown to people already searching." },
        { nome: "Website", texto: "Visitors understand and trust." },
        { nome: "CRM", texto: "Every contact is recorded." },
        { nome: "Sale", texto: "Proposal approved." },
      ],
    },
    projetos: {
      titulo: "Projects already live.",
      todos: "See all projects",
      verSite: "Visit the website",
      anterior: "Previous project",
      proximo: "Next project",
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
      rotulo: "Work fronts",
      frentes: [
        {
          nome: "Be found",
          curto: "Found",
          texto: "Your business shows up when someone looks for what you sell, on Google, on the map, in ads and in AI searches.",
          itens: [
            { texto: "Google Ads and Meta Ads", href: "/trafego-pago" },
            { texto: "Google Business Profile" },
            { texto: "Local SEO" },
            { texto: "AI searches: ChatGPT, Claude, Gemini and Perplexity" },
          ],
        },
        {
          nome: "Be chosen",
          curto: "Chosen",
          texto: "A website that explains your value in seconds and leads visitors to talk to your team.",
          itens: [
            { texto: "Business websites", href: "/criacao-de-sites" },
            { texto: "Landing pages for campaigns" },
            { texto: "WhatsApp integration", href: "/sistema-forx/whatsapp" },
          ],
        },
        {
          nome: "Sell and follow up",
          curto: "Sell",
          texto: "Every contact recorded, answered and followed up until the sale, without relying on anyone's memory.",
          itens: [
            { texto: "CRM and sales pipeline", href: "/sistema-forx/crm" },
            { texto: "Online booking and reminders", href: "/sistema-forx/agenda" },
            { texto: "Finances and reports", href: "/sistema-forx/financeiro" },
          ],
        },
      ],
    },
    demos: {
      legenda: "Illustrative example",
      busca: {
        descricao: "Search for clinic near me, with your business highlighted in the results and mentioned in an AI answer",
        busca: "clinic near me",
        destaque: "Your business",
        outros: "Another business",
        ia: { rotulo: "AI answer", resposta: "One option near you is:" },
      },
      site: {
        descricao: "Website window with a title, text and a button to talk to the team",
        nome: "Your business",
        titulo: "What you do, clear on the first screen.",
        texto: "Services, strengths and contact, with no searching around.",
        botao: "Talk to the team",
      },
      funil: {
        descricao: "Sales pipeline with three columns, New, Proposal and Customer, and one contact in each",
        colunas: [
          { nome: "New", contato: "Website contact" },
          { nome: "Proposal", contato: "Google contact" },
          { nome: "Customer", contato: "WhatsApp contact" },
        ],
      },
    },
    comparacao: {
      titulo: "Five suppliers or a single team?",
      colunas: ["What your business needs", "Hiring separately", "With FORX"],
      curtas: ["Separately", "With FORX"],
      linhas: [
        { necessidade: "Website", separado: "An agency or a freelancer", forx: "In the same project" },
        { necessidade: "Google Business Profile and local SEO", separado: "An SEO specialist", forx: "In the same project" },
        { necessidade: "Google and Meta ads", separado: "An ads manager", forx: "In the same project" },
        { necessidade: "CRM, scheduling and finances", separado: "One or more systems", forx: "In the same project" },
        { necessidade: "Who answers when something fails", separado: "Each supplier for their own part", forx: "One team" },
      ],
      nota:
        "Each project has the scope your business needs. The ad budget is paid separately, directly to Google or Meta.",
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
      frase: "You don't need five suppliers. You need one team that takes care of the whole journey.",
      assinatura: "Carolina and Camila, FORX",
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
    final: {
      titulo: ["Your business already sells.", "Now it's time to grow."],
      apoio: "In the assessment, you receive a summary of what we found and the three priorities to sell more.",
    },
  },
  es: {
    agendar: "Agendar diagnóstico",
    topo: {
      titulo: "Tu empresa lista para",
      destaque: "crecer.",
      titulo2: "Del anuncio a la venta cerrada.",
      apoio: "Sitio web, Google, publicidad pagada y CRM en una estrategia a medida, a cargo de un solo equipo.",
      secundario: "Ver proyectos",
      nota: (nota) => `${nota} en Google`,
      avaliacoes: (total) => `, con ${total} reseñas`,
      legenda: "Ejemplo ilustrativo del camino del cliente.",
      passos: [
        { nome: "Anuncio", texto: "Aparece para quien ya lo busca." },
        { nome: "Sitio web", texto: "El visitante entiende y confía." },
        { nome: "CRM", texto: "El contacto queda registrado." },
        { nome: "Venta", texto: "Propuesta aprobada." },
      ],
    },
    projetos: {
      titulo: "Proyectos que ya están en línea.",
      todos: "Ver todos los proyectos",
      verSite: "Ver el sitio",
      anterior: "Proyecto anterior",
      proximo: "Proyecto siguiente",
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
      rotulo: "Frentes de trabajo",
      frentes: [
        {
          nome: "Ser encontrado",
          curto: "Encontrar",
          texto: "Tu empresa aparece cuando alguien busca lo que vendes, en Google, en el mapa, en los anuncios y en las búsquedas con IA.",
          itens: [
            { texto: "Google Ads y Meta Ads", href: "/trafego-pago" },
            { texto: "Perfil de Empresa en Google" },
            { texto: "SEO local" },
            { texto: "Búsquedas con IA: ChatGPT, Claude, Gemini y Perplexity" },
          ],
        },
        {
          nome: "Ser elegido",
          curto: "Elegir",
          texto: "Un sitio que explica tu valor en segundos y lleva al visitante a hablar con tu equipo.",
          itens: [
            { texto: "Sitios institucionales", href: "/criacao-de-sites" },
            { texto: "Landing pages para campañas" },
            { texto: "Integración con WhatsApp", href: "/sistema-forx/whatsapp" },
          ],
        },
        {
          nome: "Vender y dar seguimiento",
          curto: "Vender",
          texto: "Cada contacto registrado, respondido y acompañado hasta cerrar, sin depender de la memoria de nadie.",
          itens: [
            { texto: "CRM y embudo de ventas", href: "/sistema-forx/crm" },
            { texto: "Agenda online y recordatorios", href: "/sistema-forx/agenda" },
            { texto: "Finanzas e informes", href: "/sistema-forx/financeiro" },
          ],
        },
      ],
    },
    demos: {
      legenda: "Ejemplo ilustrativo",
      busca: {
        descricao: "Búsqueda de clínica cerca de mí, con tu empresa destacada en los resultados y mencionada en la respuesta de una IA",
        busca: "clínica cerca de mí",
        destaque: "Tu empresa",
        outros: "Otra empresa",
        ia: { rotulo: "Respuesta de la IA", resposta: "Una opción cerca de ti es:" },
      },
      site: {
        descricao: "Ventana de un sitio con título, texto y botón para hablar con el equipo",
        nome: "Tu empresa",
        titulo: "Lo que haces, claro desde la primera pantalla.",
        texto: "Servicios, diferenciales y contacto, sin tener que buscar.",
        botao: "Hablar con el equipo",
      },
      funil: {
        descricao: "Embudo de ventas con tres columnas, Nuevo, Propuesta y Cliente, y un contacto en cada una",
        colunas: [
          { nome: "Nuevo", contato: "Contacto del sitio" },
          { nome: "Propuesta", contato: "Contacto de Google" },
          { nome: "Cliente", contato: "Contacto de WhatsApp" },
        ],
      },
    },
    comparacao: {
      titulo: "¿Cinco proveedores o un solo equipo?",
      colunas: ["Lo que tu empresa necesita", "Contratando por separado", "Con FORX"],
      curtas: ["Separado", "Con FORX"],
      linhas: [
        { necessidade: "Sitio web", separado: "Una agencia o un freelancer", forx: "En el mismo proyecto" },
        { necessidade: "Perfil de Empresa en Google y SEO local", separado: "Un especialista en SEO", forx: "En el mismo proyecto" },
        { necessidade: "Anuncios en Google y Meta", separado: "Un gestor de publicidad", forx: "En el mismo proyecto" },
        { necessidade: "CRM, agenda y finanzas", separado: "Uno o más sistemas", forx: "En el mismo proyecto" },
        { necessidade: "Quién responde cuando algo falla", separado: "Cada proveedor por su parte", forx: "Un equipo" },
      ],
      nota:
        "Cada proyecto tiene el alcance que tu empresa necesita. El presupuesto de los anuncios se paga aparte, directamente a Google o a Meta.",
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
      frase: "No necesitas cinco proveedores. Necesitas un equipo que cuide todo el camino.",
      assinatura: "Carolina y Camila, FORX",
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
    final: {
      titulo: ["Tu empresa ya vende.", "Ahora es momento de crecer."],
      apoio: "En el diagnóstico, recibes un resumen de lo que encontramos y las tres prioridades para vender más.",
    },
  },
};
