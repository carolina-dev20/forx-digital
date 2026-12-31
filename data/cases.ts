/**
 * Cases da FORX exibidos em /cases (e no portfólio da home).
 *
 * Regra: resultados (métricas, depoimento, prazo) só entram aqui depois que a
 * cliente confirmar. Campo vazio = bloco não aparece na página.
 *
 * Textos em três idiomas: cada case tem uma parte fixa (imagens, link, plano)
 * e os textos em `texto.pt`, `texto.en` e `texto.es`. Ao mudar um texto em
 * português, atualize também as versões em inglês e espanhol.
 */

import type { Dict, Locale } from "@/app/i18n";

export type CaseStatus = "concluído" | "em andamento";

export type CaseImage = {
  /** Caminho em /public (ex.: "/projetos/cliente-desktop.png"). Sem src, aparece um placeholder. */
  src?: string;
  alt: string;
  /** Tamanho do print em pixels: a moldura usa essa proporção para não cortar a imagem. */
  width?: number;
  height?: number;
  /** Parte do print que fica visível quando a moldura corta a imagem (CSS object-position). Padrão: topo. */
  foco?: string;
};

export type CaseMetric = {
  /** Número exatamente como a cliente confirmou (ex.: "12"). */
  valor: string;
  /** Ex.: "contatos pelo site no 1º mês". */
  legenda: string;
  /** De onde veio o número (ex.: "Perfil da Empresa no Google"). */
  fonte: string;
};

export type CaseTestimonial = {
  texto: string;
  nome: string;
  cargo: string;
  fotoUrl?: string;
  /**
   * Vídeo hospedado no próprio site (em /public). A política de segurança
   * (CSP em next.config.ts) só permite mídia do mesmo domínio.
   */
  videoUrl?: string;
};

export type CasePlan = {
  nome: string;
  /** Valor mensal em reais, como na página de planos (ex.: "500"). */
  precoAPartirDe: string;
  link: string;
};

export type Case = {
  slug: string;
  cliente: string;
  nomeComercial?: string;
  segmento: string;
  cidade?: string;
  tipoProjeto: string;
  tags: string[];
  /** Qual era o problema antes do projeto. */
  antes: string;
  oQueFizemos: string[];
  /** Ex.: "12 dias". */
  prazoEntrega?: string;
  /** O que mudou, em texto qualitativo e honesto (sem números não confirmados). */
  depois: string;
  metricas?: CaseMetric[];
  depoimento?: CaseTestimonial;
  imagens: { desktop: CaseImage; mobile: CaseImage };
  /** Prints do Google (Perfil da Empresa e busca local), quando a FORX também cuidou do Google Meu Negócio. */
  google?: CaseGoogle;
  url: string;
  planoRelacionado?: CasePlan;
  status: CaseStatus;
};

export type CaseGoogle = {
  perfil: CaseImage & { legenda: string };
  /** Print do negócio na busca local (opcional). */
  busca?: CaseImage & { legenda: string };
};

/** Textos dos prints do Google em cada idioma. */
type CaseGoogleText = { perfil: string; perfilAlt: string; busca?: string; buscaAlt?: string };

export type CaseResumo = { antes: string; feito: string; agora: string };

/** Partes do case que mudam com o idioma. */
type CaseText = Pick<
  Case,
  "segmento" | "tipoProjeto" | "tags" | "antes" | "oQueFizemos" | "depois" | "prazoEntrega" | "metricas" | "depoimento"
> & {
  /** Frase curta do projeto no portfólio da home. */
  subtitulo: string;
  /** Linha do tempo da página de cases: uma frase por etapa, só com o que está em antes, oQueFizemos e depois. */
  resumo: CaseResumo;
  altDesktop: string;
  altMobile: string;
  google?: CaseGoogleText;
};

type CaseSource = Omit<Case, keyof CaseText | "imagens" | "google"> & {
  imagens: { desktop: Omit<CaseImage, "alt">; mobile: Omit<CaseImage, "alt"> };
  google?: { perfil: Omit<CaseImage, "alt">; busca?: Omit<CaseImage, "alt"> };
  texto: Dict<CaseText>;
};

const sources: CaseSource[] = [
  {
    slug: "cleide-beauty-salao",
    cliente: "Cleide Beauty Salão",
    cidade: "Guarulhos/SP",
    imagens: {
      desktop: { src: "/projetos/cleide-site-v4.png", width: 864, height: 540 },
      mobile: { src: "/projetos/cleide-site-mobile.png", width: 390, height: 832 },
    },
    // Prints de dez/2026: Perfil da Empresa no Google e o salão na busca local (sem os concorrentes).
    google: {
      perfil: { src: "/projetos/cleide-google-perfil.png", width: 510, height: 642 },
      busca: { src: "/projetos/cleide-busca-google.png", width: 362, height: 250 },
    },
    url: "https://cleidebeautysalao.com.br/",
    // TODO: confirmar com a cliente — plano mais próximo do escopo (landing page + SEO local) na tabela de /precos
    planoRelacionado: { nome: "Básico", precoAPartirDe: "195", link: "/precos" },
    status: "concluído",
    // prazoEntrega, metricas, depoimento: TODO confirmar com a cliente (print do Perfil da Empresa no Google / Search Console, depoimento com foto)
    texto: {
      pt: {
        segmento: "Salão de beleza",
        tipoProjeto: "Rebranding, landing page e Google Meu Negócio",
        subtitulo: "Rebranding, landing page e Google Meu Negócio para salão de beleza",
        resumo: {
          antes: "Presença restrita ao Instagram, sem aparecer no Google para quem buscava um salão em Guarulhos.",
          feito: "Rebranding completo da marca, landing page de alta conversão e estruturação do Google Meu Negócio.",
          agora: "Marca renovada, presença própria no Google e crescimento na procura e no faturamento.",
        },
        tags: ["Rebranding", "Landing page", "Google Meu Negócio", "SEO local", "WhatsApp"],
        // TODO: confirmar com a cliente
        antes:
          "Só tinha presença no Instagram e não aparecia quando alguém buscava salão em Guarulhos no Google.",
        oQueFizemos: [
          "Rebranding da marca do salão",
          "Landing page de alta conversão, com os serviços e informações do salão",
          "Perfil no Google Meu Negócio com endereço, telefone, horário e link para o site",
          "SEO local para buscas de beleza em Guarulhos",
          "Acesso direto ao agendamento",
          "Contato pelo WhatsApp em um toque",
        ],
        depois:
          "O salão teve aumento de procura e de faturamento. Passou a ter uma presença digital própria, com os serviços apresentados com clareza, estrutura para ser encontrado por quem busca beleza em Guarulhos e um caminho simples entre conhecer o salão e chamar no WhatsApp.",
        altDesktop: "Site do Cleide Beauty Salão na versão para computador",
        altMobile: "Site do Cleide Beauty Salão na versão para celular",
        // Números públicos do Perfil da Empresa no Google (print de dez/2026).
        metricas: [
          { valor: "5,0", legenda: "nota no Google", fonte: "Perfil da Empresa no Google, dez/2026" },
          { valor: "5", legenda: "avaliações no Google", fonte: "Perfil da Empresa no Google, dez/2026" },
        ],
        google: {
          perfil: "Perfil no Google Meu Negócio, com nota 5,0, endereço, horário e link para o site.",
          perfilAlt: "Perfil do Cleide Beauty Salão no Google, com nota 5,0, endereço, telefone e horário",
          busca: "Aparece na busca do Google por “salão de beleza no Jardim São João”.",
          buscaAlt: "Cleide Beauty Salão no resultado da busca por salão de beleza no Jardim São João",
        },
      },
      en: {
        segmento: "Beauty salon",
        tipoProjeto: "Rebranding, landing page and Google Business Profile",
        subtitulo: "Rebranding, landing page and Google Business Profile for a beauty salon",
        resumo: {
          antes: "Presence limited to Instagram, with no visibility on Google for people looking for a salon in Guarulhos.",
          feito: "Full rebranding, a high-converting landing page and a structured Google Business Profile.",
          agora: "A renewed brand, its own presence on Google, and growth in demand and revenue.",
        },
        tags: ["Rebranding", "Landing page", "Google Business Profile", "Local SEO", "WhatsApp"],
        antes:
          "The salon was only on Instagram and did not show up when people searched Google for a salon in Guarulhos.",
        oQueFizemos: [
          "Rebranding of the salon",
          "High-converting landing page with the salon's services and information",
          "Google Business Profile with address, phone, opening hours and a link to the website",
          "Local SEO for beauty searches in Guarulhos",
          "Direct access to booking",
          "One-tap WhatsApp contact",
        ],
        depois:
          "The salon saw demand and revenue grow. It now has its own online presence, with services presented clearly, a structure to be found by people looking for beauty services in Guarulhos and a simple path from discovering the salon to messaging on WhatsApp.",
        altDesktop: "Cleide Beauty Salão website on desktop",
        altMobile: "Cleide Beauty Salão website on mobile",
        // Números públicos do Perfil da Empresa no Google (print de dez/2026).
        metricas: [
          { valor: "5.0", legenda: "rating on Google", fonte: "Google Business Profile, Dec 2026" },
          { valor: "5", legenda: "Google reviews", fonte: "Google Business Profile, Dec 2026" },
        ],
        google: {
          perfil: "Google Business Profile with a 5.0 rating, address, opening hours and a link to the website.",
          perfilAlt: "Cleide Beauty Salão profile on Google, with a 5.0 rating, address, phone and opening hours",
          busca: "Shows up on Google for “beauty salon in Jardim São João”.",
          buscaAlt: "Cleide Beauty Salão in the Google results for a beauty salon in Jardim São João",
        },
      },
      es: {
        segmento: "Salón de belleza",
        tipoProjeto: "Rebranding, landing page y Perfil de Empresa en Google",
        subtitulo: "Rebranding, landing page y Perfil de Empresa en Google para salón de belleza",
        resumo: {
          antes: "Presencia limitada a Instagram, sin aparecer en Google para quien buscaba un salón en Guarulhos.",
          feito: "Rebranding completo de la marca, landing page de alta conversión y estructuración del Perfil de Empresa en Google.",
          agora: "Marca renovada, presencia propia en Google y crecimiento en la demanda y en la facturación.",
        },
        tags: ["Rebranding", "Landing page", "Perfil de Empresa en Google", "SEO local", "WhatsApp"],
        antes:
          "Solo tenía presencia en Instagram y no aparecía cuando alguien buscaba un salón en Guarulhos en Google.",
        oQueFizemos: [
          "Rebranding de la marca del salón",
          "Landing page de alta conversión, con los servicios e información del salón",
          "Perfil de Empresa en Google con dirección, teléfono, horario y enlace al sitio web",
          "SEO local para búsquedas de belleza en Guarulhos",
          "Acceso directo a la agenda",
          "Contacto por WhatsApp con un toque",
        ],
        depois:
          "El salón tuvo un aumento de demanda y de facturación. Pasó a tener una presencia digital propia, con los servicios presentados con claridad, una estructura para ser encontrado por quien busca belleza en Guarulhos y un camino simple entre conocer el salón y escribir por WhatsApp.",
        altDesktop: "Sitio web de Cleide Beauty Salão en la versión para computadora",
        altMobile: "Sitio web de Cleide Beauty Salão en la versión para celular",
        // Números públicos do Perfil da Empresa no Google (print de dez/2026).
        metricas: [
          { valor: "5,0", legenda: "nota en Google", fonte: "Perfil de Empresa en Google, dic/2026" },
          { valor: "5", legenda: "reseñas en Google", fonte: "Perfil de Empresa en Google, dic/2026" },
        ],
        google: {
          perfil: "Perfil de Empresa en Google con nota 5,0, dirección, horario y enlace al sitio web.",
          perfilAlt: "Perfil de Cleide Beauty Salão en Google, con nota 5,0, dirección, teléfono y horario",
          busca: "Aparece en Google al buscar “salón de belleza en Jardim São João”.",
          buscaAlt: "Cleide Beauty Salão en los resultados de búsqueda de salón de belleza en Jardim São João",
        },
      },
    },
  },
  {
    slug: "larissa-barbosa",
    cliente: "Larissa Barbosa",
    nomeComercial: "Make Up Lalab",
    cidade: "Guarulhos/SP",
    imagens: {
      desktop: { src: "/projetos/larissa-desktop.png", width: 1513, height: 646 },
      mobile: { src: "/projetos/larissa-mobile.png", width: 290, height: 626 },
    },
    // Print de dez/2026 do Perfil da Empresa no Google.
    google: {
      perfil: { src: "/projetos/larissa-google-perfil.png", width: 507, height: 431 },
    },
    url: "https://www.makeuplalab.com.br/",
    // TODO: confirmar com a cliente — plano mais próximo do escopo (site + SEO + tráfego pago) na tabela de /precos
    planoRelacionado: { nome: "Growth", precoAPartirDe: "797", link: "/precos" },
    status: "concluído",
    // prazoEntrega, metricas, depoimento: TODO confirmar com a cliente (print do Perfil da Empresa no Google / Search Console, depoimento com foto)
    texto: {
      pt: {
        segmento: "Maquiagem e design de sobrancelhas",
        tipoProjeto: "Site institucional com SEO e tráfego pago",
        subtitulo: "Presença digital para profissional da beleza",
        resumo: {
          antes: "Sem site próprio, dependia exclusivamente das redes sociais para ser encontrada.",
          feito: "Site institucional, SEO, perfil no Google, campanhas de tráfego pago e agendamento online.",
          agora: "Vitrine profissional, agenda online e um caminho direto da busca no Google até o contato.",
        },
        tags: ["Site institucional", "SEO", "Google", "Tráfego pago", "Agendamento", "Cartão digital"],
        // TODO: confirmar com a cliente
        antes: "Não tinha site próprio e dependia só das redes sociais para ser encontrada.",
        oQueFizemos: [
          "Site institucional com os serviços de maquiagem",
          "SEO técnico e SEO local",
          "Perfil da Empresa no Google",
          "Campanhas de tráfego pago",
          "Contato direto pelo WhatsApp",
          "Agendamento online",
          "Cartão digital",
        ],
        depois:
          "Os serviços ganharam uma vitrine profissional, e a otimização para buscas e o Perfil da Empresa no Google criaram um caminho direto da pesquisa no Google até o contato pelo site ou WhatsApp. O tráfego pago complementou a estratégia com novas oportunidades de alcançar o público.",
        altDesktop: "Site da Larissa Barbosa na versão para computador",
        altMobile: "Site da Larissa Barbosa na versão para celular",
        metricas: [
          { valor: "5,0", legenda: "nota no Google", fonte: "Perfil da Empresa no Google, dez/2026" },
          { valor: "4", legenda: "avaliações no Google", fonte: "Perfil da Empresa no Google, dez/2026" },
        ],
        google: {
          perfil: "Perfil no Google como maquiadora em Guarulhos, com nota 5,0 e link para o site.",
          perfilAlt: "Perfil da Larissa Barbosa no Google, maquiadora com nota 5,0 e 4 avaliações",
        },
      },
      en: {
        segmento: "Makeup and eyebrow design",
        tipoProjeto: "Business website with SEO and paid ads",
        subtitulo: "Online presence for a beauty professional",
        resumo: {
          antes: "With no website of her own, she relied exclusively on social media to be found.",
          feito: "Business website, SEO, Google profile, paid ad campaigns and online booking.",
          agora: "A professional showcase, online booking and a direct path from Google search to contact.",
        },
        tags: ["Business website", "SEO", "Google", "Paid ads", "Online booking", "Digital business card"],
        antes: "She had no website of her own and relied only on social media to be found.",
        oQueFizemos: [
          "Business website with her makeup services",
          "Technical SEO and local SEO",
          "Google Business Profile",
          "Paid ad campaigns",
          "Direct WhatsApp contact",
          "Online booking",
          "Digital business card",
        ],
        depois:
          "Her services gained a professional showcase, and search optimization plus the Google Business Profile created a direct path from a Google search to a contact through the website or WhatsApp. Paid ads complemented the strategy with new ways to reach her audience.",
        altDesktop: "Larissa Barbosa website on desktop",
        altMobile: "Larissa Barbosa website on mobile",
        metricas: [
          { valor: "5.0", legenda: "rating on Google", fonte: "Google Business Profile, Dec 2026" },
          { valor: "4", legenda: "Google reviews", fonte: "Google Business Profile, Dec 2026" },
        ],
        google: {
          perfil: "Google profile as a make-up artist in Guarulhos, with a 5.0 rating and a link to the website.",
          perfilAlt: "Larissa Barbosa profile on Google, make-up artist with a 5.0 rating and 4 reviews",
        },
      },
      es: {
        segmento: "Maquillaje y diseño de cejas",
        tipoProjeto: "Sitio institucional con SEO y publicidad pagada",
        subtitulo: "Presencia digital para profesional de la belleza",
        resumo: {
          antes: "Sin sitio propio, dependía exclusivamente de las redes sociales para ser encontrada.",
          feito: "Sitio institucional, SEO, perfil en Google, campañas de publicidad pagada y agenda online.",
          agora: "Vitrina profesional, agenda online y un camino directo desde la búsqueda en Google hasta el contacto.",
        },
        tags: ["Sitio institucional", "SEO", "Google", "Publicidad pagada", "Agenda online", "Tarjeta digital"],
        antes: "No tenía sitio web propio y dependía solo de las redes sociales para ser encontrada.",
        oQueFizemos: [
          "Sitio institucional con los servicios de maquillaje",
          "SEO técnico y SEO local",
          "Perfil de Empresa en Google",
          "Campañas de publicidad pagada",
          "Contacto directo por WhatsApp",
          "Agenda online",
          "Tarjeta digital",
        ],
        depois:
          "Los servicios ganaron una vitrina profesional, y la optimización para búsquedas y el Perfil de Empresa en Google crearon un camino directo desde la búsqueda en Google hasta el contacto por el sitio o WhatsApp. La publicidad pagada complementó la estrategia con nuevas oportunidades de llegar al público.",
        altDesktop: "Sitio web de Larissa Barbosa en la versión para computadora",
        altMobile: "Sitio web de Larissa Barbosa en la versión para celular",
        metricas: [
          { valor: "5,0", legenda: "nota en Google", fonte: "Perfil de Empresa en Google, dic/2026" },
          { valor: "4", legenda: "reseñas en Google", fonte: "Perfil de Empresa en Google, dic/2026" },
        ],
        google: {
          perfil: "Perfil en Google como maquilladora en Guarulhos, con nota 5,0 y enlace al sitio web.",
          perfilAlt: "Perfil de Larissa Barbosa en Google, maquilladora con nota 5,0 y 4 reseñas",
        },
      },
    },
  },
  {
    slug: "el-shadday",
    cliente: "EL SHADDAY",
    cidade: "São José dos Campos/SP",
    // Prints de dez/2026 (computador 1440×900 e celular 390×844).
    imagens: {
      desktop: { src: "/projetos/elshaddai-desktop.png", width: 1440, height: 900 },
      mobile: { src: "/projetos/elshaddai-mobile.png", width: 390, height: 844 },
    },
    google: {
      perfil: { src: "/projetos/elshaddai-google-perfil.png", width: 492, height: 427 },
    },
    url: "https://elshaddaif.com.br/",
    // TODO: confirmar com a cliente — plano mais próximo do escopo (landing page + Google Meu Negócio) na tabela de /precos
    planoRelacionado: { nome: "Básico", precoAPartirDe: "195", link: "/precos" },
    status: "concluído",
    // prazoEntrega, depoimento: TODO confirmar com a cliente
    texto: {
      pt: {
        segmento: "Refrigeração e climatização",
        tipoProjeto: "Landing page e Google Meu Negócio",
        subtitulo: "Landing page e Google Meu Negócio para empresa de refrigeração e ar-condicionado",
        resumo: {
          antes: "Sem site próprio para apresentar os serviços e receber pedidos de orçamento de empresas da região.",
          feito: "Landing page com diagnóstico interativo de falhas, orçamento por urgência, SEO local e perfil no Google.",
          agora: "Pedidos de orçamento chegam pelo site com o tipo de serviço e a urgência já informados.",
        },
        tags: ["Landing page", "Google Meu Negócio", "Orçamento online", "WhatsApp", "SEO local"],
        // TODO: confirmar com a cliente
        antes:
          "Não tinha um site próprio para apresentar os serviços e receber pedidos de orçamento de comércios e empresas da região.",
        oQueFizemos: [
          "Landing page com os serviços de câmaras frigoríficas, ar-condicionado e manutenção",
          "Diagnóstico interativo de falhas no sistema de refrigeração",
          "Formulário de orçamento com tipo de serviço e urgência do atendimento",
          "Contato pelo WhatsApp com a central, o técnico e a vendedora",
          "SEO local para São José dos Campos e o Vale do Paraíba",
          "Perfil no Google Meu Negócio com serviços, contato e link para o site",
        ],
        depois:
          "A empresa passou a ter uma vitrine profissional, que mostra serviços, resultados em campo e depoimentos de clientes, e um caminho direto para o cliente pedir orçamento ou chamar no WhatsApp, inclusive em casos urgentes.",
        altDesktop: "Landing page da EL SHADDAY na versão para computador",
        altMobile: "Landing page da EL SHADDAY na versão para celular",
        metricas: [
          { valor: "5,0", legenda: "nota no Google", fonte: "Perfil da Empresa no Google, dez/2026" },
          { valor: "4", legenda: "avaliações no Google", fonte: "Perfil da Empresa no Google, dez/2026" },
        ],
        google: {
          perfil: "Perfil no Google como empresa de câmaras frigoríficas e ar-condicionado em São José dos Campos, com nota 5,0.",
          perfilAlt: "Perfil da EL SHADDAY no Google, câmaras frigoríficas e ar-condicionado, com nota 5,0 e 4 avaliações",
        },
      },
      en: {
        segmento: "Refrigeration and HVAC",
        tipoProjeto: "Landing page and Google Business Profile",
        subtitulo: "Landing page and Google Business Profile for a refrigeration and air conditioning company",
        resumo: {
          antes: "No website of its own to present its services and receive quote requests from local businesses.",
          feito: "Landing page with interactive fault diagnosis, quotes by urgency, local SEO and a Google profile.",
          agora: "Quote requests come in through the website with the type of service and urgency already stated.",
        },
        tags: ["Landing page", "Google Business Profile", "Online quotes", "WhatsApp", "Local SEO"],
        antes:
          "The company had no website of its own to present its services and receive quote requests from local businesses.",
        oQueFizemos: [
          "Landing page with cold room, air conditioning and maintenance services",
          "Interactive troubleshooting tool for refrigeration faults",
          "Quote form with service type and urgency",
          "WhatsApp contact with the main line, the technician and the sales rep",
          "Local SEO for São José dos Campos and the Paraíba Valley",
          "Google Business Profile with services, contact details and a link to the website",
        ],
        depois:
          "The company now has a professional showcase, with its services, field results and client testimonials, and a direct path for customers to request a quote or message on WhatsApp, including for urgent cases.",
        altDesktop: "EL SHADDAY landing page on desktop",
        altMobile: "EL SHADDAY landing page on mobile",
        metricas: [
          { valor: "5.0", legenda: "rating on Google", fonte: "Google Business Profile, Dec 2026" },
          { valor: "4", legenda: "Google reviews", fonte: "Google Business Profile, Dec 2026" },
        ],
        google: {
          perfil: "Google profile as a cold room and air conditioning company in São José dos Campos, with a 5.0 rating.",
          perfilAlt: "EL SHADDAY profile on Google, cold rooms and air conditioning, with a 5.0 rating and 4 reviews",
        },
      },
      es: {
        segmento: "Refrigeración y climatización",
        tipoProjeto: "Landing page y Perfil de Empresa en Google",
        subtitulo: "Landing page y Perfil de Empresa en Google para empresa de refrigeración y aire acondicionado",
        resumo: {
          antes: "Sin sitio propio para presentar los servicios y recibir pedidos de presupuesto de empresas de la región.",
          feito: "Landing page con diagnóstico interactivo de fallas, presupuesto por urgencia, SEO local y perfil en Google.",
          agora: "Los pedidos de presupuesto llegan por el sitio con el tipo de servicio y la urgencia ya informados.",
        },
        tags: ["Landing page", "Perfil de Empresa en Google", "Presupuesto online", "WhatsApp", "SEO local"],
        antes:
          "No tenía un sitio web propio para presentar sus servicios y recibir pedidos de presupuesto de comercios y empresas de la región.",
        oQueFizemos: [
          "Landing page con los servicios de cámaras frigoríficas, aire acondicionado y mantenimiento",
          "Diagnóstico interactivo de fallas en el sistema de refrigeración",
          "Formulario de presupuesto con tipo de servicio y urgencia de la atención",
          "Contacto por WhatsApp con la central, el técnico y la vendedora",
          "SEO local para São José dos Campos y el Valle del Paraíba",
          "Perfil de Empresa en Google con servicios, contacto y enlace al sitio web",
        ],
        depois:
          "La empresa pasó a tener una vitrina profesional, que muestra servicios, resultados en campo y testimonios de clientes, y un camino directo para que el cliente pida presupuesto o escriba por WhatsApp, incluso en casos urgentes.",
        altDesktop: "Landing page de EL SHADDAY en la versión para computadora",
        altMobile: "Landing page de EL SHADDAY en la versión para celular",
        metricas: [
          { valor: "5,0", legenda: "nota en Google", fonte: "Perfil de Empresa en Google, dic/2026" },
          { valor: "4", legenda: "reseñas en Google", fonte: "Perfil de Empresa en Google, dic/2026" },
        ],
        google: {
          perfil: "Perfil en Google como empresa de cámaras frigoríficas y aire acondicionado en São José dos Campos, con nota 5,0.",
          perfilAlt: "Perfil de EL SHADDAY en Google, cámaras frigoríficas y aire acondicionado, con nota 5,0 y 4 reseñas",
        },
      },
    },
  },
  {
    slug: "julio-jorge-personal",
    cliente: "Julio Jorge Personal",
    cidade: "São Paulo/SP",
    // Prints de dez/2026 (computador 1440×900 e celular 390×844).
    imagens: {
      desktop: { src: "/projetos/juliojorge-desktop.png", width: 1440, height: 900 },
      mobile: { src: "/projetos/juliojorge-mobile.png", width: 390, height: 844 },
    },
    url: "https://www.juliojpersonal.com.br/",
    // TODO: confirmar com o cliente — plano mais próximo do escopo (landing page + CRM de agendamentos com pagamentos) na tabela de /precos
    planoRelacionado: { nome: "Essencial", precoAPartirDe: "397", link: "/precos" },
    status: "concluído",
    // prazoEntrega, metricas, depoimento: TODO confirmar com o cliente
    texto: {
      pt: {
        segmento: "Personal trainer",
        tipoProjeto: "Landing page e CRM de agendamentos com pagamentos",
        subtitulo: "Landing page e CRM de agendamentos com pagamentos para personal trainer",
        resumo: {
          antes: "Sem site próprio para apresentar os planos e organizar orçamentos, horários e pagamentos.",
          feito: "Landing page com os planos de treino, CRM de alunos, agenda online e pagamento integrado.",
          agora: "Alunos, agenda e pagamentos geridos no CRM. O aluno escolhe o plano, agenda e paga online.",
        },
        tags: ["Landing page", "CRM", "Agendamentos", "Pagamentos", "WhatsApp"],
        // TODO: confirmar com o cliente
        antes:
          "Não tinha um site próprio para apresentar os planos de treino e organizar pedidos de orçamento, horários e pagamentos.",
        oQueFizemos: [
          "Landing page com objetivos de treino, planos e resultados de alunos",
          "CRM para gerenciar alunos e agendamentos de treinos",
          "Pagamentos online integrados aos agendamentos",
          "Orçamento sob medida por objetivo e por plano",
          "Contato direto pelo WhatsApp e link para o Instagram",
          "SEO para buscas de personal trainer em São Paulo",
        ],
        depois:
          "O personal ganhou uma vitrine profissional, com os planos e as transformações dos alunos apresentados com clareza, e um caminho direto para o aluno pedir orçamento, agendar e pagar o treino ou chamar no WhatsApp.",
        altDesktop: "Landing page do Julio Jorge Personal na versão para computador",
        altMobile: "Landing page do Julio Jorge Personal na versão para celular",
      },
      en: {
        segmento: "Personal trainer",
        tipoProjeto: "Landing page and booking CRM with payments",
        subtitulo: "Landing page and booking CRM with payments for a personal trainer",
        resumo: {
          antes: "No website of his own to present his plans and organize quotes, session times and payments.",
          feito: "Landing page with the training plans, a client CRM, online booking and integrated payments.",
          agora: "Clients, schedule and payments managed in the CRM. Clients choose a plan, book and pay online.",
        },
        tags: ["Landing page", "CRM", "Online booking", "Payments", "WhatsApp"],
        antes:
          "He had no website of his own to present his training plans and organize quote requests, session times and payments.",
        oQueFizemos: [
          "Landing page with training goals, plans and client results",
          "CRM to manage clients and session bookings",
          "Online payments built into the bookings",
          "Custom quotes by goal and by plan",
          "Direct WhatsApp contact and a link to Instagram",
          "SEO for personal trainer searches in São Paulo",
        ],
        depois:
          "The trainer gained a professional showcase, with his plans and his clients' transformations presented clearly, and a direct path for clients to request a quote, book and pay for a session or message on WhatsApp.",
        altDesktop: "Julio Jorge Personal landing page on desktop",
        altMobile: "Julio Jorge Personal landing page on mobile",
      },
      es: {
        segmento: "Entrenador personal",
        tipoProjeto: "Landing page y CRM de agenda con pagos",
        subtitulo: "Landing page y CRM de agenda con pagos para entrenador personal",
        resumo: {
          antes: "Sin sitio propio para presentar los planes y organizar presupuestos, horarios y pagos.",
          feito: "Landing page con los planes de entrenamiento, CRM de alumnos, agenda online y pago integrado.",
          agora: "Alumnos, agenda y pagos gestionados en el CRM. El alumno elige el plan, agenda y paga online.",
        },
        tags: ["Landing page", "CRM", "Agenda online", "Pagos", "WhatsApp"],
        antes:
          "No tenía un sitio web propio para presentar sus planes de entrenamiento y organizar pedidos de presupuesto, horarios y pagos.",
        oQueFizemos: [
          "Landing page con objetivos de entrenamiento, planes y resultados de alumnos",
          "CRM para gestionar alumnos y la agenda de entrenamientos",
          "Pagos online integrados a la agenda",
          "Presupuesto a medida por objetivo y por plan",
          "Contacto directo por WhatsApp y enlace a Instagram",
          "SEO para búsquedas de entrenador personal en São Paulo",
        ],
        depois:
          "El entrenador ganó una vitrina profesional, con sus planes y las transformaciones de sus alumnos presentados con claridad, y un camino directo para que el alumno pida presupuesto, agende y pague el entrenamiento o escriba por WhatsApp.",
        altDesktop: "Landing page de Julio Jorge Personal en la versión para computadora",
        altMobile: "Landing page de Julio Jorge Personal en la versión para celular",
      },
    },
  },
  {
    slug: "borracharia-correa",
    cliente: "Borracharia Corrêa",
    cidade: "Santa Maria/RS",
    // Prints de dez/2026 (computador 1440×900 e celular 390×844).
    imagens: {
      desktop: { src: "/projetos/borracharia-correa-desktop.png", width: 1440, height: 900 },
      mobile: { src: "/projetos/borracharia-correa-mobile.png", width: 390, height: 844 },
    },
    // Print de dez/2026 do Perfil da Empresa no Google.
    google: {
      perfil: { src: "/projetos/borracharia-correa-google-perfil.png", width: 490, height: 387 },
    },
    url: "https://www.borrachariacorrea.com.br/",
    // TODO: confirmar com o cliente — plano mais próximo do escopo (landing page + Google Meu Negócio) na tabela de /precos
    planoRelacionado: { nome: "Básico", precoAPartirDe: "195", link: "/precos" },
    status: "concluído",
    // prazoEntrega, depoimento: TODO confirmar com o cliente
    texto: {
      pt: {
        segmento: "Borracharia",
        tipoProjeto: "Landing page e Google Meu Negócio",
        subtitulo: "Landing page e Google Meu Negócio para borracharia",
        resumo: {
          antes: "Sem site próprio, com serviços, preços e horário difíceis de encontrar no Google.",
          feito: "Landing page com serviços e preços, perfil no Google, SEO local e rota no mapa em um toque.",
          agora: "Serviços, preços e avaliações em um só lugar, com contato imediato para emergências na rua.",
        },
        tags: ["Landing page", "Google Meu Negócio", "SEO local", "WhatsApp"],
        // TODO: confirmar com o cliente
        antes:
          "Não tinha um site próprio, e quem procurava borracharia em Santa Maria no Google não encontrava os serviços, os preços e o horário em um só lugar.",
        oQueFizemos: [
          "Landing page com os serviços, preços a partir de e tempo médio de cada um",
          "Perfil no Google Meu Negócio com endereço, telefone, horário e link para o site",
          "Avaliações do Google em destaque no site",
          "SEO local para buscas de borracharia em Santa Maria",
          "Contato pelo WhatsApp e rota no Google Maps em um toque",
        ],
        depois:
          "A borracharia passou a ter uma presença digital própria, com serviços, preços e horário estendido apresentados com clareza, as avaliações dos clientes em destaque e um caminho rápido para quem tem um imprevisto na rua chamar no WhatsApp ou traçar a rota.",
        altDesktop: "Landing page da Borracharia Corrêa na versão para computador",
        altMobile: "Landing page da Borracharia Corrêa na versão para celular",
        // Números públicos do Perfil da Empresa no Google (dez/2026).
        metricas: [
          { valor: "4,6", legenda: "nota no Google", fonte: "Perfil da Empresa no Google, dez/2026" },
          { valor: "177", legenda: "avaliações no Google", fonte: "Perfil da Empresa no Google, dez/2026" },
        ],
        google: {
          perfil: "Perfil no Google como borracharia em Santa Maria, com nota 4,6 e 177 avaliações.",
          perfilAlt: "Perfil da Borracharia Corrêa no Google, com nota 4,6 e 177 avaliações",
        },
      },
      en: {
        segmento: "Tire repair shop",
        tipoProjeto: "Landing page and Google Business Profile",
        subtitulo: "Landing page and Google Business Profile for a tire repair shop",
        resumo: {
          antes: "No website of its own, with services, prices and opening hours hard to find on Google.",
          feito: "Landing page with services and prices, Google profile, local SEO and one-tap directions.",
          agora: "Services, prices and reviews in one place, with immediate contact for roadside emergencies.",
        },
        tags: ["Landing page", "Google Business Profile", "Local SEO", "WhatsApp"],
        antes:
          "The shop had no website of its own, and people searching Google for a tire repair shop in Santa Maria could not find its services, prices and opening hours in one place.",
        oQueFizemos: [
          "Landing page with the services, starting prices and average time for each",
          "Google Business Profile with address, phone, opening hours and a link to the website",
          "Google reviews featured on the website",
          "Local SEO for tire repair searches in Santa Maria",
          "One-tap WhatsApp contact and Google Maps directions",
        ],
        depois:
          "The shop now has its own online presence, with services, prices and extended hours presented clearly, customer reviews featured and a quick path for anyone with a flat tire to message on WhatsApp or get directions.",
        altDesktop: "Borracharia Corrêa landing page on desktop",
        altMobile: "Borracharia Corrêa landing page on mobile",
        metricas: [
          { valor: "4.6", legenda: "rating on Google", fonte: "Google Business Profile, Dec 2026" },
          { valor: "177", legenda: "Google reviews", fonte: "Google Business Profile, Dec 2026" },
        ],
        google: {
          perfil: "Google profile as a tire repair shop in Santa Maria, with a 4.6 rating and 177 reviews.",
          perfilAlt: "Borracharia Corrêa profile on Google, with a 4.6 rating and 177 reviews",
        },
      },
      es: {
        segmento: "Gomería",
        tipoProjeto: "Landing page y Perfil de Empresa en Google",
        subtitulo: "Landing page y Perfil de Empresa en Google para gomería",
        resumo: {
          antes: "Sin sitio propio, con servicios, precios y horario difíciles de encontrar en Google.",
          feito: "Landing page con servicios y precios, perfil en Google, SEO local y ruta en el mapa con un toque.",
          agora: "Servicios, precios y reseñas en un solo lugar, con contacto inmediato para emergencias en la calle.",
        },
        tags: ["Landing page", "Perfil de Empresa en Google", "SEO local", "WhatsApp"],
        antes:
          "No tenía un sitio web propio, y quien buscaba una gomería en Santa Maria en Google no encontraba los servicios, los precios y el horario en un solo lugar.",
        oQueFizemos: [
          "Landing page con los servicios, precios desde y tiempo promedio de cada uno",
          "Perfil de Empresa en Google con dirección, teléfono, horario y enlace al sitio web",
          "Reseñas de Google destacadas en el sitio",
          "SEO local para búsquedas de gomería en Santa Maria",
          "Contacto por WhatsApp y ruta en Google Maps con un toque",
        ],
        depois:
          "La gomería pasó a tener una presencia digital propia, con servicios, precios y horario extendido presentados con claridad, las reseñas de los clientes destacadas y un camino rápido para que quien tiene un imprevisto en la calle escriba por WhatsApp o trace la ruta.",
        altDesktop: "Landing page de Borracharia Corrêa en la versión para computadora",
        altMobile: "Landing page de Borracharia Corrêa en la versión para celular",
        metricas: [
          { valor: "4,6", legenda: "nota en Google", fonte: "Perfil de Empresa en Google, dic/2026" },
          { valor: "177", legenda: "reseñas en Google", fonte: "Perfil de Empresa en Google, dic/2026" },
        ],
        google: {
          perfil: "Perfil en Google como gomería en Santa Maria, con nota 4,6 y 177 reseñas.",
          perfilAlt: "Perfil de Borracharia Corrêa en Google, con nota 4,6 y 177 reseñas",
        },
      },
    },
  },
];

/** Cases no idioma pedido, já com os textos no lugar. */
export function getCases(lang: Locale): (Case & Pick<CaseText, "subtitulo" | "resumo">)[] {
  return sources.map(({ texto, imagens, google, ...base }) => {
    const { altDesktop, altMobile, google: googleText, ...text } = texto[lang];
    return {
      ...base,
      ...text,
      imagens: {
        desktop: { ...imagens.desktop, alt: altDesktop },
        mobile: { ...imagens.mobile, alt: altMobile },
      },
      google:
        google && googleText
          ? {
              perfil: { ...google.perfil, alt: googleText.perfilAlt, legenda: googleText.perfil },
              busca: google.busca
                ? { ...google.busca, alt: googleText.buscaAlt ?? "", legenda: googleText.busca ?? "" }
                : undefined,
            }
          : undefined,
    };
  });
}
