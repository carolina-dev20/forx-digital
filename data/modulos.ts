/**
 * Módulos do Sistema FORX (os mesmos itens do menu lateral do CRM), em cada idioma.
 * Usados no MegaMenu e nas páginas /sistema-forx/<módulo>.
 *
 * Os textos seguem o que o site já descreve sobre a plataforma (SistemaFaturamento,
 * SistemaProdutos e a tabela de preços). Se um recurso mudar no CRM, atualize aqui.
 */
import {
  BellRing,
  Bike,
  Building2,
  CalendarClock,
  CalendarDays,
  ChartColumn,
  Clock,
  Coins,
  Gift,
  Hourglass,
  Link2,
  ListPlus,
  MessageCircle,
  MessageSquare,
  QrCode,
  RotateCcw,
  Settings,
  ShieldCheck,
  Smartphone,
  Star,
  Target,
  TicketPercent,
  UserPlus,
  Users,
  UtensilsCrossed,
  Wallet,
  WalletCards,
  Zap,
  type LucideIcon,
} from "lucide-react";

import type { Dict, Locale } from "@/app/i18n";

export const MODULE_SLUGS = [
  "crm",
  "recuperacao",
  "oportunidades",
  "whatsapp",
  "reputacao",
  "agenda",
  "lista-de-espera",
  "automacoes",
  "unidades",
  "financeiro",
  "relatorios",
  "configuracoes",
  "forx-menu",
  "forx-wallet",
] as const;

export type ModuleSlug = (typeof MODULE_SLUGS)[number];
export type ModuleGroup = "relacionamento" | "operacao" | "gestao";

const BASE: Record<ModuleSlug, { icon: LucideIcon; group: ModuleGroup; featureIcons?: LucideIcon[] }> = {
  crm: { icon: Users, group: "relacionamento" },
  recuperacao: { icon: RotateCcw, group: "relacionamento" },
  oportunidades: { icon: Target, group: "relacionamento" },
  whatsapp: { icon: MessageSquare, group: "relacionamento" },
  reputacao: { icon: Star, group: "relacionamento" },
  agenda: { icon: CalendarDays, group: "operacao" },
  "lista-de-espera": { icon: Hourglass, group: "operacao" },
  automacoes: { icon: Zap, group: "operacao" },
  unidades: { icon: Building2, group: "gestao" },
  financeiro: { icon: Wallet, group: "gestao" },
  relatorios: { icon: ChartColumn, group: "gestao" },
  configuracoes: { icon: Settings, group: "gestao" },
  // FORX Menu: um ícone por destaque, na ordem de features.
  "forx-menu": {
    icon: UtensilsCrossed,
    group: "operacao",
    featureIcons: [Link2, QrCode, Bike, ListPlus, BellRing, MessageCircle, TicketPercent, Clock, Wallet],
  },
  // FORX Wallet: um ícone por destaque, na ordem de features.
  "forx-wallet": {
    icon: WalletCards,
    group: "relacionamento",
    featureIcons: [QrCode, Gift, Coins, TicketPercent, UserPlus, CalendarClock, ShieldCheck, MessageCircle, ChartColumn, Smartphone],
  },
};

export const MODULE_GROUPS: Dict<Record<ModuleGroup, string>> = {
  pt: { relacionamento: "RELACIONAMENTO", operacao: "OPERAÇÃO", gestao: "GESTÃO" },
  en: { relacionamento: "RELATIONSHIPS", operacao: "OPERATIONS", gestao: "MANAGEMENT" },
  es: { relacionamento: "RELACIÓN", operacao: "OPERACIÓN", gestao: "GESTIÓN" },
};

type ModuleText = {
  name: string;
  /** Título da página no Google, quando o padrão ("<nome> no Sistema FORX") não basta. */
  seoTitle?: string;
  /** Descrição curta (menu e cartões de outros módulos). */
  menu: string;
  /** Título do topo: o 2º trecho vai em destaque. */
  hero: [string, string];
  description: string;
  /** Destaques do cartão ao lado do título. */
  panel: string[];
  features: { title: string; text: string }[];
  /** Texto de apoio opcional, abaixo do título dos destaques. */
  support?: string;
};

const TEXT: Dict<Record<ModuleSlug, ModuleText>> = {
  pt: {
    crm: {
      name: "CRM",
      menu: "Clientes, histórico e contatos num só lugar",
      hero: ["Todos os seus clientes", "num só lugar."],
      description:
        "Cadastro de clientes (ou pacientes, no FORX Clínica) com contatos, histórico de atendimentos e tudo o que já foi combinado. Sua equipe consulta e atualiza a mesma ficha.",
      panel: ["Ficha completa de cada cliente", "Histórico de atendimentos", "Cobranças geradas na ficha", "Equipe com as mesmas informações"],
      features: [
        { title: "Ficha do cliente", text: "Dados de contato, observações e histórico ficam juntos, sem planilhas nem anotações soltas." },
        { title: "Histórico de atendimentos", text: "Veja quando o cliente veio e o que foi feito antes de cada novo atendimento." },
        { title: "Cobrança pela ficha", text: "Gere a cobrança por Pix, boleto ou cartão pelo Asaas direto na ficha do cliente." },
      ],
    },
    recuperacao: {
      name: "Recuperação",
      menu: "Traga de volta quem parou de voltar",
      hero: ["Traga de volta", "quem parou de voltar."],
      description:
        "Muitos clientes simplesmente param de voltar, e ninguém percebe a tempo. A Recuperação de Clientes identifica quem sumiu, chama de volta pelo WhatsApp e mostra o resultado.",
      panel: ["Clientes que pararam de voltar", "Separação por risco e por valor", "Campanhas no WhatsApp", "Receita recuperada"],
      features: [
        { title: "Quem sumiu, na hora certa", text: "O sistema identifica os clientes que pararam de voltar antes que eles virem clientes perdidos." },
        { title: "Prioridade para quem importa", text: "Os clientes são separados por risco e por valor, para a equipe saber por onde começar." },
        { title: "Resultado à vista", text: "Campanhas no WhatsApp chamam o cliente de volta, e o sistema mostra quantos voltaram e quanta receita foi recuperada." },
      ],
    },
    oportunidades: {
      name: "Oportunidades",
      menu: "Funil de vendas do primeiro contato ao fechamento",
      hero: ["Nenhum orçamento", "esquecido."],
      description:
        "No FORX Pro, contatos e orçamentos viram oportunidades num funil de vendas, para você acompanhar cada negociação até o fechamento.",
      panel: ["Funil de vendas", "Cada negociação em uma etapa", "Orçamentos acompanhados", "Disponível no FORX Pro"],
      features: [
        { title: "Funil de vendas", text: "Veja em que etapa está cada negociação, do primeiro contato ao fechamento." },
        { title: "Orçamentos acompanhados", text: "Contatos e orçamentos ficam registrados e visíveis para a equipe, sem cair no esquecimento." },
        { title: "Ligado ao CRM", text: "Cada oportunidade fica ligada à ficha do cliente, com todo o histórico." },
      ],
    },
    whatsapp: {
      name: "WhatsApp",
      menu: "Lembretes, cobranças e campanhas pelo WhatsApp",
      hero: ["O WhatsApp trabalhando", "pelo seu negócio."],
      description:
        "Lembretes de horário, confirmações, cobranças com lembrete de vencimento e campanhas para trazer clientes de volta, enviados pelo WhatsApp.",
      panel: ["Lembretes automáticos de horário", "Confirmação do atendimento", "Cobrança com lembrete de vencimento", "Campanhas de recuperação"],
      features: [
        { title: "Lembretes e confirmação", text: "O cliente recebe o lembrete do horário no WhatsApp e confirma, o que ajuda a reduzir faltas." },
        { title: "Cobranças pelo WhatsApp", text: "O link de pagamento chega pelo WhatsApp, com lembrete de vencimento." },
        { title: "Campanhas de volta", text: "Quem parou de voltar recebe uma mensagem para agendar de novo." },
      ],
    },
    reputacao: {
      name: "Reputação",
      menu: "Pesquisa de satisfação e avaliações no Google",
      hero: ["Mais avaliações", "no Google."],
      description:
        "Boas avaliações atraem clientes novos, mas quase ninguém lembra de avaliar. Depois do atendimento, o cliente recebe uma pesquisa de satisfação e o convite para avaliar no Google.",
      panel: ["Pesquisa de satisfação", "Convite para avaliar no Google", "Insatisfeitos viram tarefa da equipe"],
      features: [
        { title: "Pesquisa de satisfação", text: "Depois do atendimento, o cliente conta como foi a experiência." },
        { title: "Convite para avaliar", text: "Quem gostou recebe o convite para deixar uma avaliação no Google." },
        { title: "Nenhum insatisfeito esquecido", text: "Quem não ficou satisfeito vira uma tarefa de recuperação para a sua equipe." },
      ],
    },
    agenda: {
      name: "Agenda",
      menu: "Agendamento pelo link, aprovação e lembrete",
      hero: ["Agenda aberta", "24 horas."],
      description:
        "O cliente pede o horário pelo link do seu negócio a qualquer hora, você aprova e ele recebe o lembrete no WhatsApp. No FORX Clínica, a agenda é por profissional e sala.",
      panel: ["Agendamento pelo link", "Aprovação do horário", "Lembrete automático no WhatsApp", "Agenda por profissional e sala (Clínica)"],
      features: [
        { title: "Agendamento pelo link", text: "O cliente escolhe o horário pelo link, mesmo fora do expediente ou enquanto você atende." },
        { title: "Você aprova", text: "Cada pedido de horário passa por você antes de entrar na agenda." },
        { title: "Lembrete e confirmação", text: "O cliente recebe o lembrete no WhatsApp e confirma o horário." },
      ],
    },
    "lista-de-espera": {
      name: "Lista de espera",
      menu: "Vaga aberta, cliente avisado no WhatsApp",
      hero: ["Alguém desmarcou?", "Quem está esperando fica sabendo."],
      description:
        "Quando o horário que o cliente quer está ocupado, ele entra na lista de espera com o serviço, o profissional e os dias e horários que prefere. Se alguém desmarcar, o sistema avisa pelo WhatsApp quem está esperando aquela vaga.",
      panel: ["Preferência de dia e horário", "Separada por serviço e profissional", "Aviso automático no WhatsApp", "Ligada à agenda"],
      features: [
        { title: "Preferências do cliente", text: "O cliente informa os dias e horários que prefere, para ser avisado só das vagas que servem para ele." },
        { title: "Por serviço e profissional", text: "A lista é separada por serviço e por profissional, então o aviso vai para quem espera exatamente aquele atendimento." },
        { title: "Aviso automático no WhatsApp", text: "Quando alguém desmarca, o sistema avisa pelo WhatsApp quem está na lista, sem a equipe precisar ligar um por um." },
      ],
    },
    automacoes: {
      name: "Automações",
      menu: "Lembretes e mensagens que acontecem sozinhos",
      hero: ["Tarefas repetitivas", "no automático."],
      description:
        "Lembretes, mensagens depois do atendimento, lembretes de vencimento e campanhas acontecem sozinhos, sem alguém precisar lembrar de enviar.",
      panel: ["Lembretes de horário", "Pesquisa após o atendimento", "Lembrete de vencimento", "Campanhas de recuperação"],
      features: [
        { title: "Menos trabalho manual", text: "Mensagens que a equipe enviava uma a uma passam a sair automaticamente." },
        { title: "Nada esquecido", text: "Lembretes e cobranças saem na hora certa, todos os dias." },
        { title: "Equipe no atendimento", text: "Com o repetitivo no automático, sobra tempo para cuidar dos clientes." },
      ],
    },
    unidades: {
      name: "Gestão de Unidades",
      menu: "Redes, franquias e várias unidades",
      hero: ["Várias unidades,", "uma só gestão."],
      description:
        "Para redes, franquias e negócios com mais de um endereço: cada unidade com a sua agenda e os seus clientes, relatórios que comparam as unidades e cada pessoa da equipe vendo só a unidade em que trabalha.",
      panel: ["Agenda e clientes por unidade", "Relatórios comparando as unidades", "Acesso de cada usuário por unidade", "Para redes e franquias"],
      features: [
        { title: "Cada unidade com a sua operação", text: "Agenda e clientes separados por unidade, sem misturar o dia a dia de um endereço com o de outro." },
        { title: "Unidades lado a lado", text: "Relatórios comparam os números de cada unidade e mostram o resultado do negócio inteiro." },
        { title: "Acesso por unidade", text: "Cada usuário vê só a unidade em que trabalha, e a gestão acompanha todas." },
      ],
    },
    financeiro: {
      name: "Financeiro",
      menu: "Fluxo de caixa, DRE e pagamentos pelo Asaas",
      hero: ["Veja onde está", "o dinheiro."],
      description:
        "Fluxo de caixa, DRE e pagamentos por Pix, boleto e cartão pelo Asaas, registrados no financeiro. No FORX Clínica, também as receitas de atendimentos e a taxa de falta.",
      panel: ["Fluxo de caixa", "DRE", "Pix, boleto e cartão pelo Asaas", "Taxa de falta (Clínica)"],
      features: [
        { title: "Fluxo de caixa e DRE", text: "Entradas, saídas e resultado do negócio organizados num só lugar." },
        { title: "Pagamentos integrados", text: "A cobrança gerada pelo Asaas fica registrada no financeiro quando o cliente paga." },
        { title: "Receitas de atendimentos", text: "No FORX Clínica, o financeiro registra as receitas de atendimentos e a taxa de falta." },
      ],
    },
    relatorios: {
      name: "Relatórios",
      menu: "Indicadores para decidir com números reais",
      hero: ["Decisões com", "números reais."],
      description:
        "Relatórios e indicadores para ver quais serviços e clientes trazem mais receita e para onde o negócio está indo.",
      panel: ["Indicadores do negócio", "Serviços que mais faturam", "Clientes que mais trazem receita", "Resultado da recuperação de clientes"],
      features: [
        { title: "Indicadores do negócio", text: "Os principais números da operação reunidos para acompanhar o dia a dia." },
        { title: "Receita por serviço e cliente", text: "Descubra o que dá mais resultado e onde vale investir." },
        { title: "Resultado da recuperação", text: "Veja quantos clientes voltaram e quanta receita foi recuperada." },
      ],
    },
    configuracoes: {
      name: "Configurações",
      menu: "Serviços, horários, equipe e mensagens",
      hero: ["O sistema do jeito", "do seu negócio."],
      description:
        "Cadastre serviços com preço e duração, defina os horários de funcionamento, organize a equipe com permissões e edite as mensagens do WhatsApp. A FORX faz a implantação e acompanha com você.",
      panel: ["Serviços, preços e duração", "Horários de funcionamento", "Equipe e permissões", "Mensagens do WhatsApp"],
      features: [
        { title: "Serviços e horários", text: "Cadastre cada serviço com preço e duração e defina os dias e horários de atendimento do negócio e de cada profissional." },
        { title: "Equipe e permissões", text: "Cada pessoa da equipe com o seu usuário e com acesso só ao que precisa. A quantidade de usuários depende do plano." },
        { title: "Mensagens do seu jeito", text: "Edite os textos dos lembretes e das mensagens automáticas do WhatsApp com a linguagem do seu negócio." },
      ],
    },
    "forx-menu": {
      // Só existe no FORX Pro. Sem pagamento online (o cliente paga na entrega ou no balcão) e sem indicadores por enquanto.
      name: "FORX Menu",
      seoTitle: "FORX Menu: cardápio digital com QR Code e pedidos",
      menu: "Cardápio digital com QR Code, retirada e delivery",
      hero: ["O cardápio digital", "que já recebe o pedido."],
      description:
        "Seu cliente abre o cardápio pelo link ou pelo QR Code, sem aplicativo e sem cadastro, e pede para comer no local, retirar ou receber em casa. O pedido chega na hora no painel da sua equipe.",
      panel: ["Link e QR Code próprios", "Mesa, retirada e delivery", "Painel de pedidos na hora", "Sem baixar aplicativo"],
      features: [
        { title: "Link e QR Code", text: "Divulgue o cardápio no WhatsApp, no Instagram, no Google, na porta e no balcão. Ele abre direto no celular do cliente." },
        { title: "QR Code em cada mesa", text: "O cliente aponta a câmera e o pedido chega com a mesa certa. Você imprime os códigos pelo próprio sistema." },
        { title: "Mesa, retirada e delivery", text: "Escolha as formas de pedido que a sua casa oferece, com o tempo de cada uma, os bairros de entrega e a taxa de cada bairro." },
        { title: "Tamanhos, sabores e adicionais", text: "Monte variações com preço próprio, adicionais com mínimo e máximo de escolhas e a opção de retirar ingredientes." },
        { title: "Painel de pedidos", text: "O pedido novo aparece sozinho e toca um aviso. A equipe acompanha do preparo à entrega, e o cliente vê a situação." },
        { title: "Aviso no WhatsApp", text: "A loja pode receber uma mensagem a cada pedido novo, com os itens, o total e a forma de pagamento." },
        { title: "Promoções e esgotados", text: "Produtos em promoção ganham destaque no topo do cardápio. O que acabou no dia é marcado como esgotado com um toque." },
        { title: "Aberto ou fechado", text: "O cardápio segue o seu horário de funcionamento. Com a loja fechada, o cliente consulta, mas não faz pedido." },
        { title: "Cliente, caixa e fidelidade", text: "Quem pede entra no seu cadastro de clientes. Ao concluir, o valor vai para o financeiro e conta pontos no programa de fidelidade." },
      ],
      support:
        "O FORX Menu faz parte do FORX Pro e usa o mesmo cadastro de produtos do sistema. O pagamento é feito na entrega ou no balcão, por Pix, dinheiro ou cartão.",
    },
    "forx-wallet": {
      // Regras do texto: sem Apple Wallet/iPhone; cashback é crédito promocional (não dinheiro, saldo bancário ou conta);
      // sem números de resultado; sem cartão de crédito; sem informações clínicas.
      name: "FORX Wallet",
      menu: "Cartão digital do cliente com pontos, cupons e cashback",
      hero: ["A carteira digital do seu cliente,", "com a marca da sua empresa."],
      description:
        "Seu cliente recebe um cartão digital com a marca da sua empresa e um QR Code. Pelo celular ele acompanha os pontos, as recompensas, os cupons, o cashback, os agendamentos e os documentos, sem precisar baixar nenhum aplicativo.",
      panel: ["Cartão digital com QR Code", "Pontos, cashback e cupons", "Sem baixar aplicativo", "Google Wallet no Android"],
      features: [
        { title: "Cartão digital com QR Code", text: "O cliente apresenta no balcão e a equipe encontra o cadastro na hora." },
        { title: "Pontos e recompensas", text: "O programa de fidelidade, com o saldo de pontos sempre atualizado." },
        { title: "Cashback", text: "Crédito promocional em reais, usado como desconto em novas compras." },
        { title: "Cupons e bônus", text: "Bônus na primeira compra e no retorno, além de cupons de campanha e de aniversário." },
        { title: "Indique e ganhe", text: "O cliente indica amigos e ganha quando a indicação vira compra." },
        { title: "Agendamentos e documentos", text: "O cliente vê os próximos horários e os documentos que a empresa liberou." },
        { title: "Acesso seguro", text: "As informações pessoais só aparecem depois de um código enviado pelo WhatsApp do cliente." },
        { title: "Mensagens automáticas", text: "Boas-vindas, aviso de bônus e lembrete de pontos que vão vencer." },
        { title: "Relatórios", text: "Mostram quantas vendas vieram de cupons, resgates e indicações." },
        { title: "Google Wallet", text: "O cliente pode guardar o cartão na carteira do celular Android." },
      ],
      support:
        "O FORX Wallet usa o mesmo cadastro de clientes do Sistema FORX: não existe cadastro separado. A empresa escolhe as cores, o logo e o que aparece na carteira.",
    },
  },
  en: {
    crm: {
      name: "CRM",
      menu: "Customers, history and contacts in one place",
      hero: ["All your customers", "in one place."],
      description:
        "Customer records (or patients, in FORX Clinic) with contacts, appointment history and everything agreed so far. Your whole team reads and updates the same record.",
      panel: ["A complete record for each customer", "Appointment history", "Payments created from the record", "Your team with the same information"],
      features: [
        { title: "Customer record", text: "Contact details, notes and history stay together, with no spreadsheets or loose notes." },
        { title: "Appointment history", text: "See when the customer came and what was done before each new appointment." },
        { title: "Charge from the record", text: "Create a Pix, boleto or card charge through Asaas straight from the customer record." },
      ],
    },
    recuperacao: {
      name: "Recovery",
      menu: "Bring back customers who stopped coming",
      hero: ["Bring back", "customers who stopped coming."],
      description:
        "Many customers simply stop coming back, and nobody notices in time. Customer Recovery finds who went quiet, invites them back on WhatsApp and shows the results.",
      panel: ["Customers who stopped coming", "Sorted by risk and value", "WhatsApp campaigns", "Recovered revenue"],
      features: [
        { title: "Who went quiet, in time", text: "The system finds customers who stopped coming before they become lost customers." },
        { title: "Priority where it matters", text: "Customers are sorted by risk and value, so your team knows where to start." },
        { title: "Visible results", text: "WhatsApp campaigns invite customers back, and the system shows how many returned and how much revenue was recovered." },
      ],
    },
    oportunidades: {
      name: "Opportunities",
      menu: "Sales pipeline from first contact to close",
      hero: ["No quote", "forgotten."],
      description:
        "In FORX Pro, contacts and quotes become opportunities in a sales pipeline, so you can follow every deal until it closes.",
      panel: ["Sales pipeline", "Each deal at a stage", "Quotes followed up", "Available in FORX Pro"],
      features: [
        { title: "Sales pipeline", text: "See which stage each deal is at, from first contact to close." },
        { title: "Quotes followed up", text: "Contacts and quotes stay recorded and visible to the team, so nothing slips." },
        { title: "Linked to the CRM", text: "Each opportunity is linked to the customer record, with the full history." },
      ],
    },
    whatsapp: {
      name: "WhatsApp",
      menu: "Reminders, payments and campaigns on WhatsApp",
      hero: ["WhatsApp working", "for your business."],
      description:
        "Appointment reminders, confirmations, payment links with due-date reminders and campaigns to bring customers back, all sent on WhatsApp.",
      panel: ["Automatic appointment reminders", "Appointment confirmation", "Payment links with due-date reminders", "Recovery campaigns"],
      features: [
        { title: "Reminders and confirmation", text: "Customers get the appointment reminder on WhatsApp and confirm, which helps reduce no-shows." },
        { title: "Payments on WhatsApp", text: "The payment link arrives on WhatsApp, with a due-date reminder." },
        { title: "Come-back campaigns", text: "Customers who stopped coming get a message inviting them to book again." },
      ],
    },
    reputacao: {
      name: "Reputation",
      menu: "Satisfaction surveys and Google reviews",
      hero: ["More reviews", "on Google."],
      description:
        "Good reviews attract new customers, but almost nobody remembers to leave one. After the appointment, the customer gets a satisfaction survey and an invitation to review you on Google.",
      panel: ["Satisfaction survey", "Invitation to review on Google", "Unhappy customers become team tasks"],
      features: [
        { title: "Satisfaction survey", text: "After the appointment, the customer tells you how it went." },
        { title: "Review invitation", text: "Happy customers are invited to leave a review on Google." },
        { title: "No unhappy customer forgotten", text: "Customers who weren't satisfied become a recovery task for your team." },
      ],
    },
    agenda: {
      name: "Booking",
      menu: "Booking link, approval and reminder",
      hero: ["Booking open", "24 hours a day."],
      description:
        "Customers request a time through your business link at any hour, you approve it and they get the reminder on WhatsApp. In FORX Clinic, the schedule is by professional and room.",
      panel: ["Booking by link", "Appointment approval", "Automatic WhatsApp reminder", "Schedule by professional and room (Clinic)"],
      features: [
        { title: "Booking by link", text: "Customers pick a time through the link, even after hours or while you are busy." },
        { title: "You approve", text: "Every booking request goes through you before it enters the schedule." },
        { title: "Reminder and confirmation", text: "The customer gets the reminder on WhatsApp and confirms the time." },
      ],
    },
    "lista-de-espera": {
      name: "Waiting list",
      menu: "Slot opens, customer notified on WhatsApp",
      hero: ["Someone cancelled?", "Whoever is waiting finds out."],
      description:
        "When the time a customer wants is taken, they join the waiting list with the service, the professional and the days and times they prefer. If someone cancels, the system notifies the people waiting for that slot on WhatsApp.",
      panel: ["Preferred days and times", "By service and professional", "Automatic WhatsApp notice", "Linked to the schedule"],
      features: [
        { title: "Customer preferences", text: "Customers choose the days and times they prefer, so they are only notified about slots that work for them." },
        { title: "By service and professional", text: "The list is split by service and professional, so the notice goes to whoever is waiting for exactly that appointment." },
        { title: "Automatic WhatsApp notice", text: "When someone cancels, the system notifies the people on the list on WhatsApp, without your team calling one by one." },
      ],
    },
    automacoes: {
      name: "Automations",
      menu: "Reminders and messages that happen on their own",
      hero: ["Repetitive tasks", "on autopilot."],
      description:
        "Reminders, after-appointment messages, due-date reminders and campaigns happen on their own, without anyone having to remember to send them.",
      panel: ["Appointment reminders", "Post-appointment survey", "Due-date reminders", "Recovery campaigns"],
      features: [
        { title: "Less manual work", text: "Messages your team used to send one by one now go out automatically." },
        { title: "Nothing forgotten", text: "Reminders and payment notices go out at the right time, every day." },
        { title: "Team focused on customers", text: "With the repetitive work automated, there is more time to care for customers." },
      ],
    },
    unidades: {
      name: "Locations",
      menu: "Chains, franchises and multiple locations",
      hero: ["Many locations,", "one management."],
      description:
        "For chains, franchises and businesses with more than one address: each location with its own schedule and customers, reports comparing locations, and each team member seeing only the location they work at.",
      panel: ["Schedule and customers per location", "Reports comparing locations", "User access by location", "For chains and franchises"],
      features: [
        { title: "Each location with its own operation", text: "Schedules and customers kept separate by location, so one address's day doesn't mix with another's." },
        { title: "Locations side by side", text: "Reports compare each location's numbers and show the results of the whole business." },
        { title: "Access by location", text: "Each user sees only the location they work at, while management follows them all." },
      ],
    },
    financeiro: {
      name: "Finances",
      menu: "Cash flow, P&L and payments through Asaas",
      hero: ["See where", "the money is."],
      description:
        "Cash flow, P&L and Pix, boleto and card payments through Asaas, recorded in your finances. In FORX Clinic, appointment revenue and the no-show fee too.",
      panel: ["Cash flow", "P&L statement", "Pix, boleto and card through Asaas", "No-show fee (Clinic)"],
      features: [
        { title: "Cash flow and P&L", text: "Income, expenses and business results organized in one place." },
        { title: "Integrated payments", text: "A charge created through Asaas is recorded in your finances when the customer pays." },
        { title: "Appointment revenue", text: "In FORX Clinic, finances record appointment revenue and the no-show fee." },
      ],
    },
    relatorios: {
      name: "Reports",
      menu: "Indicators to decide with real numbers",
      hero: ["Decisions based on", "real numbers."],
      description:
        "Reports and indicators showing which services and customers bring in the most revenue and where the business is heading.",
      panel: ["Business indicators", "Top-earning services", "Customers who bring the most revenue", "Customer recovery results"],
      features: [
        { title: "Business indicators", text: "The key numbers of your operation together, to follow day by day." },
        { title: "Revenue by service and customer", text: "Find out what works best and where it is worth investing." },
        { title: "Recovery results", text: "See how many customers came back and how much revenue was recovered." },
      ],
    },
    configuracoes: {
      name: "Settings",
      menu: "Services, hours, team and messages",
      hero: ["The system shaped", "around your business."],
      description:
        "Add services with price and duration, set your business hours, organize your team with permissions and edit your WhatsApp messages. FORX handles the setup and follows up with you.",
      panel: ["Services, prices and duration", "Business hours", "Team and permissions", "WhatsApp messages"],
      features: [
        { title: "Services and hours", text: "Add each service with its price and duration, and set the working days and hours of the business and each professional." },
        { title: "Team and permissions", text: "Each team member with their own user and access only to what they need. The number of users depends on the plan." },
        { title: "Messages your way", text: "Edit the text of reminders and automatic WhatsApp messages in your business's own voice." },
      ],
    },
    "forx-menu": {
      name: "FORX Menu",
      seoTitle: "FORX Menu: digital menu with QR code and orders",
      menu: "Digital menu with QR code, pickup and delivery",
      hero: ["The digital menu", "that also takes the order."],
      description:
        "Customers open your menu from a link or QR code, with no app and no sign-up, and order to dine in, pick up or get delivery. The order reaches your team's panel right away.",
      panel: ["Your own link and QR code", "Dine in, pickup and delivery", "Live order panel", "No app to download"],
      features: [
        { title: "Link and QR code", text: "Share the menu on WhatsApp, Instagram and Google, at the door and at the counter. It opens right on the customer's phone." },
        { title: "A QR code on each table", text: "Customers point the camera and the order arrives with the right table. You print the codes from the system itself." },
        { title: "Dine in, pickup and delivery", text: "Choose the order types you offer, with the time for each one, your delivery areas and the fee for each area." },
        { title: "Sizes, flavors and extras", text: "Set up options with their own price, extras with minimum and maximum choices, and the option to remove ingredients." },
        { title: "Order panel", text: "New orders appear on their own and play an alert. The team follows each one from kitchen to delivery, and the customer sees the status." },
        { title: "WhatsApp alert", text: "Your business can get a message for every new order, with the items, the total and the payment method." },
        { title: "Promotions and sold-out items", text: "Products on promotion are featured at the top of the menu. Mark what ran out today as sold out with one tap." },
        { title: "Open or closed", text: "The menu follows your business hours. When you are closed, customers can browse but cannot order." },
        { title: "Customers, cash flow and loyalty", text: "Whoever orders is added to your customer list. Once completed, the amount goes to your finances and earns loyalty points." },
      ],
      support:
        "FORX Menu is part of FORX Pro and uses the same product list as the system. Customers pay on delivery or at the counter, by Pix, cash or card.",
    },
    "forx-wallet": {
      name: "FORX Wallet",
      menu: "Your customer's digital card with points, coupons and cashback",
      hero: ["Your customer's digital wallet,", "with your company's brand."],
      description:
        "Your customer gets a digital card with your company's brand and a QR code. On their phone, they can follow their points, rewards, coupons, cashback, bookings and documents, with no app to download.",
      panel: ["Digital card with QR code", "Points, cashback and coupons", "No app to download", "Google Wallet on Android"],
      features: [
        { title: "Digital card with QR code", text: "The customer shows it at the counter and the team finds their record right away." },
        { title: "Points and rewards", text: "Your loyalty program, with the points balance always up to date." },
        { title: "Cashback", text: "Promotional credit in reais, used as a discount on new purchases." },
        { title: "Coupons and bonuses", text: "A bonus on the first purchase and on return visits, plus campaign and birthday coupons." },
        { title: "Refer and earn", text: "The customer refers friends and earns when the referral turns into a purchase." },
        { title: "Bookings and documents", text: "The customer sees upcoming appointments and the documents the business has shared." },
        { title: "Secure access", text: "Personal information only appears after a code sent to the customer's WhatsApp." },
        { title: "Automatic messages", text: "Welcome messages, bonus notices and reminders about points that are about to expire." },
        { title: "Reports", text: "See how many sales came from coupons, redemptions and referrals." },
        { title: "Google Wallet", text: "The customer can save the card to the wallet on their Android phone." },
      ],
      support:
        "FORX Wallet uses the same customer records as the FORX System: there is no separate sign-up. The business chooses the colors, the logo and what appears in the wallet.",
    },
  },
  es: {
    crm: {
      name: "CRM",
      menu: "Clientes, historial y contactos en un solo lugar",
      hero: ["Todos tus clientes", "en un solo lugar."],
      description:
        "Registro de clientes (o pacientes, en FORX Clínica) con contactos, historial de atenciones y todo lo acordado. Tu equipo consulta y actualiza la misma ficha.",
      panel: ["Ficha completa de cada cliente", "Historial de atenciones", "Cobros generados en la ficha", "Equipo con la misma información"],
      features: [
        { title: "Ficha del cliente", text: "Datos de contacto, observaciones e historial quedan juntos, sin hojas de cálculo ni notas sueltas." },
        { title: "Historial de atenciones", text: "Mira cuándo vino el cliente y qué se hizo antes de cada nueva atención." },
        { title: "Cobro desde la ficha", text: "Genera el cobro por Pix, boleto o tarjeta con Asaas directamente en la ficha del cliente." },
      ],
    },
    recuperacao: {
      name: "Recuperación",
      menu: "Trae de vuelta a quien dejó de volver",
      hero: ["Trae de vuelta", "a quien dejó de volver."],
      description:
        "Muchos clientes simplemente dejan de volver y nadie se da cuenta a tiempo. La Recuperación de Clientes identifica a quien desapareció, lo invita a volver por WhatsApp y muestra el resultado.",
      panel: ["Clientes que dejaron de volver", "Clasificados por riesgo y valor", "Campañas por WhatsApp", "Ingresos recuperados"],
      features: [
        { title: "Quién desapareció, a tiempo", text: "El sistema identifica a los clientes que dejaron de volver antes de que se pierdan." },
        { title: "Prioridad donde importa", text: "Los clientes se clasifican por riesgo y valor, para que el equipo sepa por dónde empezar." },
        { title: "Resultados a la vista", text: "Las campañas por WhatsApp invitan al cliente a volver, y el sistema muestra cuántos volvieron y cuántos ingresos se recuperaron." },
      ],
    },
    oportunidades: {
      name: "Oportunidades",
      menu: "Embudo de ventas del primer contacto al cierre",
      hero: ["Ningún presupuesto", "olvidado."],
      description:
        "En FORX Pro, contactos y presupuestos se convierten en oportunidades en un embudo de ventas, para seguir cada negociación hasta el cierre.",
      panel: ["Embudo de ventas", "Cada negociación en una etapa", "Presupuestos con seguimiento", "Disponible en FORX Pro"],
      features: [
        { title: "Embudo de ventas", text: "Mira en qué etapa está cada negociación, del primer contacto al cierre." },
        { title: "Presupuestos con seguimiento", text: "Contactos y presupuestos quedan registrados y visibles para el equipo, sin olvidos." },
        { title: "Conectado al CRM", text: "Cada oportunidad queda vinculada a la ficha del cliente, con todo el historial." },
      ],
    },
    whatsapp: {
      name: "WhatsApp",
      menu: "Recordatorios, cobros y campañas por WhatsApp",
      hero: ["WhatsApp trabajando", "para tu negocio."],
      description:
        "Recordatorios de citas, confirmaciones, cobros con recordatorio de vencimiento y campañas para traer clientes de vuelta, enviados por WhatsApp.",
      panel: ["Recordatorios automáticos de citas", "Confirmación de la cita", "Cobro con recordatorio de vencimiento", "Campañas de recuperación"],
      features: [
        { title: "Recordatorios y confirmación", text: "El cliente recibe el recordatorio de la cita por WhatsApp y confirma, lo que ayuda a reducir ausencias." },
        { title: "Cobros por WhatsApp", text: "El enlace de pago llega por WhatsApp, con recordatorio de vencimiento." },
        { title: "Campañas de regreso", text: "Quien dejó de volver recibe un mensaje para agendar de nuevo." },
      ],
    },
    reputacao: {
      name: "Reputación",
      menu: "Encuesta de satisfacción y reseñas en Google",
      hero: ["Más reseñas", "en Google."],
      description:
        "Las buenas reseñas atraen clientes nuevos, pero casi nadie se acuerda de dejarlas. Después de la atención, el cliente recibe una encuesta de satisfacción y la invitación a reseñar en Google.",
      panel: ["Encuesta de satisfacción", "Invitación a reseñar en Google", "Insatisfechos se vuelven tareas del equipo"],
      features: [
        { title: "Encuesta de satisfacción", text: "Después de la atención, el cliente cuenta cómo fue su experiencia." },
        { title: "Invitación a reseñar", text: "Quien quedó contento recibe la invitación para dejar una reseña en Google." },
        { title: "Ningún insatisfecho olvidado", text: "Quien no quedó satisfecho se convierte en una tarea de recuperación para tu equipo." },
      ],
    },
    agenda: {
      name: "Agenda",
      menu: "Agenda por enlace, aprobación y recordatorio",
      hero: ["Agenda abierta", "las 24 horas."],
      description:
        "El cliente pide la cita por el enlace de tu negocio a cualquier hora, tú apruebas y él recibe el recordatorio por WhatsApp. En FORX Clínica, la agenda es por profesional y sala.",
      panel: ["Agenda por enlace", "Aprobación de la cita", "Recordatorio automático por WhatsApp", "Agenda por profesional y sala (Clínica)"],
      features: [
        { title: "Agenda por enlace", text: "El cliente elige la hora por el enlace, incluso fuera del horario o mientras atiendes." },
        { title: "Tú apruebas", text: "Cada pedido de cita pasa por ti antes de entrar en la agenda." },
        { title: "Recordatorio y confirmación", text: "El cliente recibe el recordatorio por WhatsApp y confirma la cita." },
      ],
    },
    "lista-de-espera": {
      name: "Lista de espera",
      menu: "Cita libre, cliente avisado por WhatsApp",
      hero: ["¿Alguien canceló?", "Quien está esperando se entera."],
      description:
        "Cuando la hora que el cliente quiere está ocupada, entra en la lista de espera con el servicio, el profesional y los días y horarios que prefiere. Si alguien cancela, el sistema avisa por WhatsApp a quien espera esa cita.",
      panel: ["Preferencia de día y horario", "Separada por servicio y profesional", "Aviso automático por WhatsApp", "Conectada a la agenda"],
      features: [
        { title: "Preferencias del cliente", text: "El cliente indica los días y horarios que prefiere, para recibir aviso solo de las citas que le sirven." },
        { title: "Por servicio y profesional", text: "La lista está separada por servicio y por profesional, así el aviso llega a quien espera exactamente esa atención." },
        { title: "Aviso automático por WhatsApp", text: "Cuando alguien cancela, el sistema avisa por WhatsApp a quienes están en la lista, sin que el equipo tenga que llamar uno por uno." },
      ],
    },
    automacoes: {
      name: "Automatizaciones",
      menu: "Recordatorios y mensajes que se envían solos",
      hero: ["Tareas repetitivas", "en automático."],
      description:
        "Recordatorios, mensajes después de la atención, recordatorios de vencimiento y campañas se envían solos, sin que nadie tenga que acordarse.",
      panel: ["Recordatorios de citas", "Encuesta después de la atención", "Recordatorio de vencimiento", "Campañas de recuperación"],
      features: [
        { title: "Menos trabajo manual", text: "Los mensajes que el equipo enviaba uno por uno ahora salen automáticamente." },
        { title: "Nada olvidado", text: "Recordatorios y cobros salen a la hora correcta, todos los días." },
        { title: "Equipo en la atención", text: "Con lo repetitivo en automático, queda tiempo para cuidar a los clientes." },
      ],
    },
    unidades: {
      name: "Gestión de Unidades",
      menu: "Redes, franquicias y varias unidades",
      hero: ["Varias unidades,", "una sola gestión."],
      description:
        "Para redes, franquicias y negocios con más de una dirección: cada unidad con su agenda y sus clientes, informes que comparan las unidades y cada persona del equipo viendo solo la unidad donde trabaja.",
      panel: ["Agenda y clientes por unidad", "Informes comparando las unidades", "Acceso de cada usuario por unidad", "Para redes y franquicias"],
      features: [
        { title: "Cada unidad con su operación", text: "Agenda y clientes separados por unidad, sin mezclar el día a día de una dirección con otra." },
        { title: "Unidades lado a lado", text: "Los informes comparan los números de cada unidad y muestran el resultado de todo el negocio." },
        { title: "Acceso por unidad", text: "Cada usuario ve solo la unidad donde trabaja, y la gestión sigue todas." },
      ],
    },
    financeiro: {
      name: "Finanzas",
      menu: "Flujo de caja, estado de resultados y pagos con Asaas",
      hero: ["Mira dónde está", "el dinero."],
      description:
        "Flujo de caja, estado de resultados y pagos por Pix, boleto y tarjeta con Asaas, registrados en las finanzas. En FORX Clínica, también los ingresos por atenciones y la tarifa por ausencia.",
      panel: ["Flujo de caja", "Estado de resultados", "Pix, boleto y tarjeta con Asaas", "Tarifa por ausencia (Clínica)"],
      features: [
        { title: "Flujo de caja y resultados", text: "Entradas, salidas y resultado del negocio organizados en un solo lugar." },
        { title: "Pagos integrados", text: "El cobro generado con Asaas queda registrado en las finanzas cuando el cliente paga." },
        { title: "Ingresos por atenciones", text: "En FORX Clínica, las finanzas registran los ingresos por atenciones y la tarifa por ausencia." },
      ],
    },
    relatorios: {
      name: "Informes",
      menu: "Indicadores para decidir con números reales",
      hero: ["Decisiones con", "números reales."],
      description:
        "Informes e indicadores para ver qué servicios y clientes generan más ingresos y hacia dónde va el negocio.",
      panel: ["Indicadores del negocio", "Servicios que más facturan", "Clientes que más ingresos generan", "Resultado de la recuperación de clientes"],
      features: [
        { title: "Indicadores del negocio", text: "Los principales números de la operación reunidos para seguir el día a día." },
        { title: "Ingresos por servicio y cliente", text: "Descubre qué da más resultado y dónde vale la pena invertir." },
        { title: "Resultado de la recuperación", text: "Mira cuántos clientes volvieron y cuántos ingresos se recuperaron." },
      ],
    },
    configuracoes: {
      name: "Configuración",
      menu: "Servicios, horarios, equipo y mensajes",
      hero: ["El sistema a la medida", "de tu negocio."],
      description:
        "Registra servicios con precio y duración, define los horarios de atención, organiza el equipo con permisos y edita los mensajes de WhatsApp. FORX hace la implementación y te acompaña.",
      panel: ["Servicios, precios y duración", "Horarios de atención", "Equipo y permisos", "Mensajes de WhatsApp"],
      features: [
        { title: "Servicios y horarios", text: "Registra cada servicio con precio y duración y define los días y horarios de atención del negocio y de cada profesional." },
        { title: "Equipo y permisos", text: "Cada persona del equipo con su usuario y acceso solo a lo que necesita. La cantidad de usuarios depende del plan." },
        { title: "Mensajes a tu manera", text: "Edita los textos de los recordatorios y de los mensajes automáticos de WhatsApp con el tono de tu negocio." },
      ],
    },
    "forx-menu": {
      name: "FORX Menu",
      seoTitle: "FORX Menu: menú digital con código QR y pedidos",
      menu: "Menú digital con código QR, retiro y delivery",
      hero: ["El menú digital", "que ya recibe el pedido."],
      description:
        "Tu cliente abre el menú desde un enlace o código QR, sin aplicación y sin registro, y pide para comer en el local, retirar o recibir en casa. El pedido llega al instante al panel de tu equipo.",
      panel: ["Enlace y código QR propios", "Mesa, retiro y delivery", "Panel de pedidos al instante", "Sin descargar aplicaciones"],
      features: [
        { title: "Enlace y código QR", text: "Comparte el menú en WhatsApp, Instagram y Google, en la puerta y en el mostrador. Se abre directo en el celular del cliente." },
        { title: "Código QR en cada mesa", text: "El cliente apunta la cámara y el pedido llega con la mesa correcta. Imprimes los códigos desde el propio sistema." },
        { title: "Mesa, retiro y delivery", text: "Elige las formas de pedido que ofreces, con el tiempo de cada una, los barrios de entrega y la tarifa de cada barrio." },
        { title: "Tamaños, sabores y adicionales", text: "Crea variaciones con precio propio, adicionales con mínimo y máximo de opciones y la posibilidad de quitar ingredientes." },
        { title: "Panel de pedidos", text: "El pedido nuevo aparece solo y suena un aviso. El equipo lo sigue de la preparación a la entrega, y el cliente ve el estado." },
        { title: "Aviso por WhatsApp", text: "El negocio puede recibir un mensaje por cada pedido nuevo, con los productos, el total y la forma de pago." },
        { title: "Promociones y agotados", text: "Los productos en promoción se destacan al inicio del menú. Lo que se acabó en el día se marca como agotado con un toque." },
        { title: "Abierto o cerrado", text: "El menú sigue tu horario de atención. Con el local cerrado, el cliente consulta, pero no puede pedir." },
        { title: "Clientes, caja y fidelidad", text: "Quien pide entra en tu registro de clientes. Al completar el pedido, el valor pasa a las finanzas y suma puntos de fidelidad." },
      ],
      support:
        "FORX Menu es parte de FORX Pro y usa el mismo registro de productos del sistema. El pago se hace en la entrega o en el mostrador, con Pix, efectivo o tarjeta.",
    },
    "forx-wallet": {
      name: "FORX Wallet",
      menu: "Tarjeta digital del cliente con puntos, cupones y cashback",
      hero: ["La billetera digital de tu cliente,", "con la marca de tu empresa."],
      description:
        "Tu cliente recibe una tarjeta digital con la marca de tu empresa y un código QR. Desde el celular sigue sus puntos, recompensas, cupones, cashback, citas y documentos, sin descargar ninguna aplicación.",
      panel: ["Tarjeta digital con código QR", "Puntos, cashback y cupones", "Sin descargar aplicaciones", "Google Wallet en Android"],
      features: [
        { title: "Tarjeta digital con código QR", text: "El cliente la muestra en el mostrador y el equipo encuentra su registro al instante." },
        { title: "Puntos y recompensas", text: "El programa de fidelidad, con el saldo de puntos siempre actualizado." },
        { title: "Cashback", text: "Crédito promocional en reales, usado como descuento en nuevas compras." },
        { title: "Cupones y bonos", text: "Bono en la primera compra y en el regreso, además de cupones de campaña y de cumpleaños." },
        { title: "Recomienda y gana", text: "El cliente recomienda a sus amigos y gana cuando la recomendación se convierte en compra." },
        { title: "Citas y documentos", text: "El cliente ve sus próximos horarios y los documentos que la empresa ha liberado." },
        { title: "Acceso seguro", text: "La información personal solo aparece después de un código enviado al WhatsApp del cliente." },
        { title: "Mensajes automáticos", text: "Bienvenida, aviso de bonos y recordatorio de puntos por vencer." },
        { title: "Informes", text: "Muestran cuántas ventas vinieron de cupones, canjes y recomendaciones." },
        { title: "Google Wallet", text: "El cliente puede guardar la tarjeta en la billetera de su celular Android." },
      ],
      support:
        "FORX Wallet usa el mismo registro de clientes del Sistema FORX: no hay un registro aparte. La empresa elige los colores, el logo y lo que aparece en la billetera.",
    },
  },
};

export type SystemModule = ModuleText & {
  slug: ModuleSlug;
  icon: LucideIcon;
  group: ModuleGroup;
  featureIcons?: LucideIcon[];
  href: string;
};

/** Módulos do idioma, na ordem do menu do CRM. */
export function getModules(lang: Locale): SystemModule[] {
  return MODULE_SLUGS.map((slug) => ({
    slug,
    ...BASE[slug],
    ...TEXT[lang][slug],
    href: `/sistema-forx/${slug}`,
  }));
}

export function isModuleSlug(value: string): value is ModuleSlug {
  return (MODULE_SLUGS as readonly string[]).includes(value);
}
