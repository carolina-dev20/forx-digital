"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Contact,
  HeartPulse,
  Mail,
  MapPin,
  MessageCircle,
  MonitorSmartphone,
  Search,
  Target,
  TrendingUp,
  UtensilsCrossed,
  WalletCards,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";

import c from "./ServicesCoverflow.module.css";
import s from "./scenes/scenes.module.css";
import { useHref, useLang } from "./LangProvider";
import WhatsAppLink from "./WhatsAppLink";
import { type Dict, type Locale } from "@/app/i18n";

// ==========================================
// DADOS
// ==========================================

type VisualKey = "sites" | "pro" | "clinica" | "menu" | "seo" | "trafego" | "automacao" | "crm" | "wallet";

type SlideBase = {
  id: string;
  /** Âncoras (atuais e antigas) que abrem este card, ex.: /#trafego-pago. */
  anchors: string[];
  icon: LucideIcon;
  visual: VisualKey;
  href: (lang: Locale) => string;
};

const SLIDES: SlideBase[] = [
  { id: "criacao-de-sites", anchors: ["criacao-de-sites", "desenvolvimento-software"], icon: MonitorSmartphone, visual: "sites", href: () => "/criacao-de-sites" },
  { id: "forx-pro", anchors: ["sistema-forx", "gestao-processos"], icon: BarChart3, visual: "pro", href: () => "/sistema-forx#forx-pro" },
  { id: "forx-clinica", anchors: ["forx-clinica"], icon: HeartPulse, visual: "clinica", href: () => "/sistema-forx#forx-clinica" },
  // O FORX Menu é um módulo do FORX Pro e ainda não tem página própria.
  { id: "forx-menu", anchors: ["cardapio-digital"], icon: UtensilsCrossed, visual: "menu", href: () => "/sistema-forx#forx-pro" },
  // A página do Google Meu Negócio existe só em português (os outros idiomas são redirecionados para ela).
  { id: "seo-presenca-digital", anchors: ["google-meu-negocio", "seo", "presenca-google"], icon: MapPin, visual: "seo", href: () => "/google-meu-negocio" },
  { id: "trafego-pago", anchors: ["trafego-pago", "marketing-digital"], icon: Target, visual: "trafego", href: () => "/trafego-pago" },
  { id: "automacoes", anchors: ["automacao"], icon: Workflow, visual: "automacao", href: () => "/gestao/automacao" },
  { id: "crm-relacionamento", anchors: ["relacionamento-clientes", "crm"], icon: Contact, visual: "crm", href: () => "/gestao/crm" },
  { id: "forx-wallet", anchors: ["wallet"], icon: WalletCards, visual: "wallet", href: () => "/sistema-forx/forx-wallet" },
];

/** Âncoras antigas sem card próprio: continuam levando para a seção. */
const EXTRA_ANCHORS = ["redes-sociais"];

type SlideText = { title: string; category: string; description: string };

const SLIDE_TEXT: Dict<SlideText[]> = {
  pt: [
    { title: "Sites e Landing Pages", category: "Web", description: "Sites institucionais, páginas de conversão e experiências digitais profissionais." },
    { title: "FORX PRO", category: "Gestão", description: "Sistema de gestão para empresas, com CRM, clientes, agendamentos, vendas, cálculo de comissões, cartão virtual de fidelidade e relatórios inteligentes." },
    { title: "FORX CLÍNICA", category: "Saúde", description: "Gestão de clínicas e consultórios, com organização de pacientes, agendamentos, histórico, relacionamento e indicadores." },
    { title: "FORX Menu", category: "Cardápio digital", description: "Cardápio digital do FORX Pro: o cliente abre pelo link, sem aplicativo, e pede para comer no local, retirar ou receber em casa." },
    { title: "SEO e Presença Digital", category: "Google", description: "Otimização para mecanismos de busca, SEO local e posicionamento estratégico no Google." },
    { title: "Tráfego Pago", category: "Anúncios", description: "Estratégias de aquisição de clientes através de Google Ads e Meta Ads." },
    { title: "Automações Inteligentes", category: "Automação", description: "Automação de processos, notificações, integrações e fluxos de trabalho para reduzir tarefas manuais." },
    { title: "CRM e Relacionamento", category: "Relacionamento", description: "Gestão de leads, acompanhamento comercial, gestão financeira, cartão virtual de fidelidade, histórico de clientes e campanhas de relacionamento." },
    { title: "FORX Wallet", category: "Fidelidade", description: "Cartão digital do cliente com a marca da sua empresa e QR Code, com pontos, cupons e cashback, sem baixar aplicativo." },
  ],
  en: [
    { title: "Websites and Landing Pages", category: "Web", description: "Business websites, conversion pages and professional digital experiences." },
    { title: "FORX PRO", category: "Management", description: "Business management system with CRM, customers, bookings, sales, commission calculation, a virtual loyalty card and smart reports." },
    { title: "FORX CLINIC", category: "Healthcare", description: "Management for clinics and practices: patients, bookings, history, relationships and key metrics." },
    { title: "FORX Menu", category: "Digital menu", description: "The digital menu in FORX Pro: customers open it from a link, with no app, and order to dine in, pick up or get delivery." },
    { title: "SEO and Online Presence", category: "Google", description: "Search engine optimization, local SEO and strategic positioning on Google." },
    { title: "Paid Ads", category: "Ads", description: "Customer acquisition strategies with Google Ads and Meta Ads." },
    { title: "Smart Automations", category: "Automation", description: "Process automation, notifications, integrations and workflows that cut manual work." },
    { title: "CRM and Relationships", category: "Relationships", description: "Lead management, sales follow-up, financial management, a virtual loyalty card, customer history and relationship campaigns." },
    { title: "FORX Wallet", category: "Loyalty", description: "Your customer's digital card with your brand and a QR code, with points, coupons and cashback, and no app to download." },
  ],
  es: [
    { title: "Sitios web y Landing Pages", category: "Web", description: "Sitios institucionales, páginas de conversión y experiencias digitales profesionales." },
    { title: "FORX PRO", category: "Gestión", description: "Sistema de gestión para empresas, con CRM, clientes, agendas, ventas, cálculo de comisiones, tarjeta virtual de fidelidad e informes inteligentes." },
    { title: "FORX CLÍNICA", category: "Salud", description: "Gestión de clínicas y consultorios: pacientes, agendas, historial, relación e indicadores." },
    { title: "FORX Menu", category: "Menú digital", description: "El menú digital de FORX Pro: el cliente lo abre desde un enlace, sin aplicación, y pide para comer en el local, retirar o recibir en casa." },
    { title: "SEO y Presencia Digital", category: "Google", description: "Optimización para buscadores, SEO local y posicionamiento estratégico en Google." },
    { title: "Publicidad Pagada", category: "Anuncios", description: "Estrategias de captación de clientes con Google Ads y Meta Ads." },
    { title: "Automatizaciones Inteligentes", category: "Automatización", description: "Automatización de procesos, notificaciones, integraciones y flujos de trabajo para reducir tareas manuales." },
    { title: "CRM y Relación", category: "Relación", description: "Gestión de leads, seguimiento comercial, gestión financiera, tarjeta virtual de fidelidad, historial de clientes y campañas de relación." },
    { title: "FORX Wallet", category: "Fidelización", description: "Tarjeta digital del cliente con la marca de tu empresa y código QR, con puntos, cupones y cashback, sin descargar aplicaciones." },
  ],
};

const TEXT: Dict<{
  title: [string, string];
  lead: string;
  explore: string;
  prev: string;
  next: string;
  carousel: string;
  slide: (i: number, n: number) => string;
  goTo: (name: string) => string;
  ctaTitle: string;
  ctaButton: string;
  v: {
    revenue: string;
    today: string;
    confirmed: string;
    query: string;
    leads: string;
    proChips: [string, string, string];
    columns: [string, string, string];
    menu: { items: [string, string, string]; order: string; modes: [string, string, string] };
    wallet: { brand: string; points: string; perks: [string, string] };
    flow: [string, string, string, string];
  };
}> = {
  pt: {
    title: ["Do primeiro contato à gestão completa do seu negócio.", "Tecnologia que conecta tudo."],
    lead: "Sites, Google, anúncios, sistemas e automações trabalhando juntos, em um só lugar.",
    explore: "Explorar solução",
    prev: "Serviço anterior",
    next: "Próximo serviço",
    carousel: "Serviços da FORX",
    slide: (i, n) => `${i} de ${n}`,
    goTo: (name) => `Ver ${name}`,
    ctaTitle: "Vamos transformar seu negócio?",
    ctaButton: "Falar com a FORX",
    v: {
      revenue: "Faturamento",
      today: "Hoje",
      confirmed: "Confirmado",
      query: "clínica perto de mim",
      leads: "Mais leads",
      proChips: ["CRM", "Vendas", "Fidelização"],
      columns: ["Novo", "Proposta", "Cliente"],
      menu: { items: ["Hambúrguer", "Açaí", "Suco"], order: "Novo pedido", modes: ["No local", "Retirada", "Delivery"] },
      wallet: { brand: "Sua marca", points: "pontos", perks: ["Cupom 10%", "Cashback"] },
      flow: ["Agendou", "WhatsApp", "E-mail", "Lembrete"],
    },
  },
  en: {
    title: ["From first contact to running your whole business.", "Technology that connects everything."],
    lead: "Websites, Google, ads, systems and automations working together, in one place.",
    explore: "Explore solution",
    prev: "Previous service",
    next: "Next service",
    carousel: "FORX services",
    slide: (i, n) => `${i} of ${n}`,
    goTo: (name) => `Show ${name}`,
    ctaTitle: "Ready to transform your business?",
    ctaButton: "Talk to FORX",
    v: {
      revenue: "Revenue",
      today: "Today",
      confirmed: "Confirmed",
      query: "clinic near me",
      leads: "More leads",
      proChips: ["CRM", "Sales", "Loyalty"],
      columns: ["New", "Proposal", "Customer"],
      menu: { items: ["Burger", "Açaí bowl", "Juice"], order: "New order", modes: ["Dine in", "Pickup", "Delivery"] },
      wallet: { brand: "Your brand", points: "points", perks: ["10% coupon", "Cashback"] },
      flow: ["Booked", "WhatsApp", "Email", "Reminder"],
    },
  },
  es: {
    title: ["Del primer contacto a la gestión completa de tu negocio.", "Tecnología que lo conecta todo."],
    lead: "Sitios web, Google, anuncios, sistemas y automatizaciones trabajando juntos, en un solo lugar.",
    explore: "Explorar solución",
    prev: "Servicio anterior",
    next: "Siguiente servicio",
    carousel: "Servicios de FORX",
    slide: (i, n) => `${i} de ${n}`,
    goTo: (name) => `Ver ${name}`,
    ctaTitle: "¿Transformamos tu negocio?",
    ctaButton: "Hablar con FORX",
    v: {
      revenue: "Facturación",
      today: "Hoy",
      confirmed: "Confirmado",
      query: "clínica cerca de mí",
      leads: "Más leads",
      proChips: ["CRM", "Ventas", "Fidelización"],
      columns: ["Nuevo", "Propuesta", "Cliente"],
      menu: { items: ["Hamburguesa", "Açaí", "Jugo"], order: "Nuevo pedido", modes: ["En el local", "Retiro", "Delivery"] },
      wallet: { brand: "Tu marca", points: "puntos", perks: ["Cupón 10%", "Cashback"] },
      flow: ["Agendó", "WhatsApp", "Email", "Recordatorio"],
    },
  },
};

type V = (typeof TEXT)["pt"]["v"];

/** Atraso da entrada em cascata do cabeçalho: 0,1s, 0,2s... */
const delay = (step: number) => ({ "--d": `${step / 10}s` }) as CSSProperties;

const pad = (n: number) => String(n).padStart(2, "0");

// ==========================================
// ELEMENTOS VISUAIS (um por serviço)
// ==========================================

function VisualSites() {
  return (
    <div className={c.browser}>
      <div className={c.browserBar}>
        <i /><i /><i />
        <span className={c.url}>suaempresa.com.br</span>
      </div>
      <div className={c.browserBody}>
        <div className={c.heroCopy}>
          <span className={c.line} style={{ width: "88%" }} />
          <span className={c.line} style={{ width: "64%" }} />
          <span className={c.lineSoft} style={{ width: "76%" }} />
          <span className={c.cta} />
        </div>
        <div className={c.heroImg} />
        <div className={c.tiles}>
          <span /><span /><span />
        </div>
      </div>
      <span className={c.cursor} />
    </div>
  );
}

function VisualPro({ v }: { v: V }) {
  const bars = [38, 52, 44, 66, 58, 80, 92];
  return (
    <div className={c.dash}>
      <div className={c.kpi}>
        <span className={c.kpiLabel}>{v.revenue}</span>
        {/* Sem número: só a seta de crescimento (ilustração). */}
        <strong aria-hidden="true">
          <TrendingUp size={20} />
        </strong>
      </div>
      <div className={c.bars}>
        {bars.map((h, i) => (
          <span key={i} style={{ "--h": `${h}%`, "--i": i } as CSSProperties} />
        ))}
      </div>
      <div className={c.chips}>
        {v.proChips.map((chip) => (
          <span key={chip}>{chip}</span>
        ))}
      </div>
    </div>
  );
}

function VisualClinica({ v }: { v: V }) {
  const rows = ["09:00", "10:30", "14:00"];
  return (
    <div className={c.agenda}>
      <div className={c.agendaHead}>
        <CalendarCheck size={14} aria-hidden="true" />
        {v.today}
      </div>
      {rows.map((time, i) => (
        <div key={time} className={c.agendaRow} style={{ "--i": i } as CSSProperties}>
          <span className={c.time}>{time}</span>
          <span className={c.avatar} />
          <span className={c.lineSoft} style={{ width: `${56 - i * 8}%` }} />
          {i === 0 && <span className={c.badge}>{v.confirmed}</span>}
        </div>
      ))}
      <svg className={c.pulse} viewBox="0 0 300 40" preserveAspectRatio="none">
        <path d="M0 22 H90 L102 22 L110 6 L120 36 L130 14 L138 22 H300" />
      </svg>
    </div>
  );
}

function VisualMenu({ v }: { v: V }) {
  return (
    <div className={c.menu}>
      <div className={c.menuList}>
        {v.menu.items.map((item, i) => (
          <div key={item} className={c.menuItem} style={{ "--i": i } as CSSProperties}>
            <span className={c.menuPhoto} />
            <span className={c.menuName}>{item}</span>
            <span className={c.menuAdd}>+</span>
          </div>
        ))}
      </div>
      <div className={c.menuFoot}>
        {v.menu.modes.map((mode) => (
          <span key={mode}>{mode}</span>
        ))}
      </div>
      <span className={c.menuOrder}>
        <UtensilsCrossed size={12} aria-hidden="true" />
        {v.menu.order}
      </span>
    </div>
  );
}

function VisualSeo({ v }: { v: V }) {
  return (
    <div className={c.serp}>
      <div className={c.searchBar}>
        <Search size={14} aria-hidden="true" />
        <span className={c.typed}>{v.query}</span>
      </div>
      <div className={`${c.result} ${c.resultTop}`}>
        <span className={c.rank}>1º</span>
        <div className="flex-1">
          <span className={c.line} style={{ width: "70%" }} />
          <span className={c.lineSoft} style={{ width: "92%" }} />
        </div>
        <MapPin size={16} className={c.pin} aria-hidden="true" />
      </div>
      <div className={c.result}>
        <span className={c.rankMuted}>2º</span>
        <div className="flex-1">
          <span className={c.lineMuted} style={{ width: "58%" }} />
          <span className={c.lineMuted} style={{ width: "80%" }} />
        </div>
      </div>
    </div>
  );
}

function VisualTrafego({ v }: { v: V }) {
  return (
    <div className={c.ads}>
      <div className={c.adsHead}>
        <span className={c.pill}>Google Ads</span>
        <span className={c.pill}>Meta Ads</span>
        <strong className="inline-flex items-center gap-1">
          <TrendingUp size={15} aria-hidden="true" />
          {v.leads}
        </strong>
      </div>
      <svg className={c.chart} viewBox="0 0 300 110" preserveAspectRatio="none">
        <defs>
          <linearGradient id="forx-ads-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#ffd400" stopOpacity="0.45" />
            <stop offset="1" stopColor="#ffd400" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path className={c.area} d="M0 96 C40 90 60 84 90 74 S150 70 180 50 S240 30 300 10 V110 H0 Z" fill="url(#forx-ads-fill)" />
        <path className={c.trend} d="M0 96 C40 90 60 84 90 74 S150 70 180 50 S240 30 300 10" />
      </svg>
    </div>
  );
}

function VisualAutomacao({ v }: { v: V }) {
  const nodes: { icon: LucideIcon; label: string }[] = [
    { icon: CalendarCheck, label: v.flow[0] },
    { icon: MessageCircle, label: v.flow[1] },
    { icon: Mail, label: v.flow[2] },
    { icon: Zap, label: v.flow[3] },
  ];
  return (
    <div className={c.flow}>
      <svg className={c.wires} viewBox="0 0 300 150" preserveAspectRatio="none">
        <path d="M60 40 C130 40 130 40 240 40" />
        <path d="M60 40 C100 40 110 112 160 112" />
        <path d="M160 112 C200 112 210 40 240 40" />
      </svg>
      {nodes.map(({ icon: Icon, label }, i) => (
        <span key={label} className={c.node} data-n={i} style={{ "--i": i } as CSSProperties}>
          <Icon size={15} aria-hidden="true" />
          <small>{label}</small>
        </span>
      ))}
    </div>
  );
}

function VisualCrm({ v }: { v: V }) {
  return (
    <div className={c.kanban}>
      {v.columns.map((col, i) => (
        <div key={col} className={c.col}>
          <span className={c.colHead}>{col}</span>
          <span className={c.deal} />
          {i < 2 && <span className={c.deal} />}
          {i === 0 && <span className={c.deal} />}
        </div>
      ))}
      <span className={c.moving} />
    </div>
  );
}

/** QR Code decorativo (padrão fixo, não é um código real). */
const QR = [
  "1110101", "1010010", "1110111", "0001000", "1011101", "0100101", "1110110",
];

function VisualWallet({ v }: { v: V }) {
  return (
    <div className={c.wallet}>
      <div className={c.pass}>
        <div className={c.passHead}>
          <span className={c.passLogo} />
          <span>{v.wallet.brand}</span>
        </div>
        <div className={c.passBody}>
          <div>
            <strong className={c.points}>1.250</strong>
            <small>{v.wallet.points}</small>
            <span className={c.progress}><i /></span>
          </div>
          <span className={c.qr}>
            {QR.join("").split("").map((b, i) => (
              <i key={i} data-on={b === "1" || undefined} />
            ))}
          </span>
        </div>
      </div>
      <div className={c.perks}>
        {v.wallet.perks.map((perk) => (
          <span key={perk}>{perk}</span>
        ))}
      </div>
    </div>
  );
}

function Visual({ kind, v }: { kind: VisualKey; v: V }) {
  switch (kind) {
    case "sites":
      return <VisualSites />;
    case "pro":
      return <VisualPro v={v} />;
    case "clinica":
      return <VisualClinica v={v} />;
    case "menu":
      return <VisualMenu v={v} />;
    case "seo":
      return <VisualSeo v={v} />;
    case "trafego":
      return <VisualTrafego v={v} />;
    case "automacao":
      return <VisualAutomacao v={v} />;
    case "crm":
      return <VisualCrm v={v} />;
    case "wallet":
      return <VisualWallet v={v} />;
  }
}

// ==========================================
// SEÇÃO
// ==========================================

const SWIPE_PX = 45;

export default function ServicesCoverflow({ id = "servicos" }: { id?: string }) {
  const lang = useLang();
  const localize = useHref();
  const t = TEXT[lang];
  const texts = SLIDE_TEXT[lang];
  const n = SLIDES.length;

  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [on, setOn] = useState(false);

  // Arrastar / swipe
  const drag = useRef<{ x: number; y: number; id: number } | null>(null);
  const swiped = useRef(false);

  const go = useCallback((i: number) => setActive(((i % n) + n) % n), [n]);
  const next = useCallback(() => setActive((a) => (a + 1) % n), [n]);
  const prev = useCallback(() => setActive((a) => (a - 1 + n) % n), [n]);

  // Entrada dos cards quando a seção aparece.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Link com âncora de um serviço (ex.: /#trafego-pago) centraliza o card certo.
  useEffect(() => {
    function syncWithHash() {
      const hash = window.location.hash.slice(1);
      const i = SLIDES.findIndex((sl) => sl.id === hash || sl.anchors.includes(hash));
      if (i >= 0) setActive(i);
    }
    syncWithHash();
    window.addEventListener("hashchange", syncWithHash);
    return () => window.removeEventListener("hashchange", syncWithHash);
  }, []);

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    } else if (e.key === "Home") {
      e.preventDefault();
      go(0);
    } else if (e.key === "End") {
      e.preventDefault();
      go(n - 1);
    }
  }

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    drag.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
    swiped.current = false;
  }

  function onPointerUp(e: PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    drag.current = null;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy)) {
      swiped.current = true;
      if (dx < 0) next();
      else prev();
    }
  }

  // Depois de um swipe, o "click" que o navegador dispara não abre link nem troca de card.
  function onClickCapture(e: MouseEvent<HTMLDivElement>) {
    if (swiped.current) {
      e.preventDefault();
      e.stopPropagation();
      swiped.current = false;
    }
  }

  // Luz que acompanha o ponteiro no card central.
  function onCardPointerMove(e: PointerEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    e.currentTarget.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  }

  const current = texts[active];

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`${c.section} relative z-[2] scroll-mt-20 overflow-hidden`}
    >
      {/* Âncoras do menu (atuais e antigas) */}
      {[...SLIDES.flatMap((sl) => [sl.id, ...sl.anchors]), ...EXTRA_ANCHORS]
        .filter((a, i, all) => all.indexOf(a) === i)
        .map((anchor) => (
          <span key={anchor} id={anchor} className="block h-0 scroll-mt-24" aria-hidden="true" />
        ))}

      <div className={c.backdrop} aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-6 pt-[clamp(72px,12vh,128px)] pb-[clamp(64px,10vh,112px)]">
        {/* CABEÇALHO */}
        <div className="text-center">
          <h2 data-fade className={`${s.fade} ${s.h2} mx-auto mt-0! max-w-[20em]`} style={delay(1)}>
            {t.title[0]}
            <br />
            <span className={c.gradient}>{t.title[1]}</span>
          </h2>
          <p
            data-fade
            className={`${s.fade} mx-auto mt-5 max-w-xl text-[15px] leading-7 text-[#9e9e9e] sm:text-base`}
            style={delay(3)}
          >
            {t.lead}
          </p>
        </div>

        {/* CARROSSEL 3D */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label={t.carousel}
          tabIndex={0}
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (drag.current = null)}
          onClickCapture={onClickCapture}
          className={`${c.stage} mt-10 sm:mt-14`}
          data-on={on || undefined}
        >
          {SLIDES.map((slide, i) => {
            let off = (((i - active) % n) + n) % n;
            if (off > n / 2) off -= n;
            const abs = Math.abs(off);
            const isActive = off === 0;
            const text = texts[i];
            const Icon = slide.icon;
            const href = slide.href(lang);

            return (
              <div
                key={slide.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${t.slide(i + 1, n)}: ${text.title}`}
                aria-hidden={!isActive || undefined}
                className={c.slide}
                data-abs={abs}
                data-active={isActive || undefined}
                style={{ "--o": off, "--abs": abs, zIndex: 20 - abs } as CSSProperties}
                onClick={isActive ? undefined : () => go(i)}
              >
                <div className={c.enter} style={{ "--d": `${0.15 + abs * 0.09}s` } as CSSProperties}>
                  <article
                    className={`${c.card} ${isActive ? c.live : ""}`}
                    onPointerMove={isActive ? onCardPointerMove : undefined}
                  >
                    <span className={c.sheen} aria-hidden="true" />

                    <header className="flex items-center justify-between">
                      <span className={c.num}>{pad(i + 1)}</span>
                      <span className={c.category}>
                        <Icon size={13} aria-hidden="true" />
                        {text.category}
                      </span>
                    </header>

                    <div className={c.visual} aria-hidden="true">
                      <Visual kind={slide.visual} v={t.v} />
                    </div>

                    <h3 className={c.title}>{text.title}</h3>
                    <p className={c.desc}>{text.description}</p>

                    {href.startsWith("#") ? (
                      <a
                        href={href}
                        tabIndex={isActive ? undefined : -1}
                        onClick={isActive ? undefined : (e) => e.preventDefault()}
                        className={c.explore}
                      >
                        {t.explore}
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        href={localize(href)}
                        tabIndex={isActive ? undefined : -1}
                        onClick={isActive ? undefined : (e) => e.preventDefault()}
                        className={c.explore}
                      >
                        {t.explore}
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </Link>
                    )}
                  </article>
                </div>
              </div>
            );
          })}
        </div>

        {/* Anúncio para leitores de tela */}
        <p className="sr-only" aria-live="polite">
          {t.slide(active + 1, n)}: {current.title}
        </p>

        {/* CONTROLES */}
        <div className="mt-8 flex items-center justify-center gap-4 sm:mt-10 sm:gap-6">
          <button type="button" onClick={prev} aria-label={t.prev} className={c.arrow}>
            <ChevronLeft size={20} aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2" role="group" aria-label={t.carousel}>
            {SLIDES.map((slide, i) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => go(i)}
                aria-label={t.goTo(texts[i].title)}
                aria-current={i === active || undefined}
                className={c.dot}
              />
            ))}
          </div>

          <button type="button" onClick={next} aria-label={t.next} className={c.arrow}>
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
        <p className="mt-3 text-center text-xs font-medium tabular-nums tracking-[0.14em] text-[#6a6a6a]" aria-hidden="true">
          {pad(active + 1)} / {pad(n)}
        </p>

        {/* CTA FINAL */}
        <div data-fade className={`${s.fade} ${c.ctaBox} mx-auto mt-14 max-w-3xl sm:mt-16`} style={delay(2)}>
          <p className="text-center text-[22px] font-medium tracking-[-0.02em] sm:text-left sm:text-[26px] text-[#fafafa]">
            {t.ctaTitle}
          </p>
          <WhatsAppLink source="servicos_cta" className={c.ctaButton}>
            {t.ctaButton}
            <ArrowRight size={16} aria-hidden="true" />
          </WhatsAppLink>
        </div>
      </div>
    </section>
  );
}
