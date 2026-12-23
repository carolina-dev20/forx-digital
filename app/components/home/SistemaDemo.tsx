"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  CalendarCheck,
  CalendarDays,
  Check,
  FileText,
  LayoutGrid,
  Menu,
  MessageCircle,
  Plus,
  Search,
  Send,
  Star,
  UserPlus,
  UserX,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

import { useHref, useLang, useT } from "@/app/components/LangProvider";
import { type Dict } from "@/app/i18n";
import s from "./SistemaDemo.module.css";

// ==========================================
// TEXTOS (dados ilustrativos)
// ==========================================

type Txt = {
  h2: [string, string];
  sub: string;
  note: string;
  more: string;
  region: string;
  menu: string;
  nav: [string, string, string, string];
  search: string;
  notifTitle: string;
  notifs: [string, string, string];
  chips: [string, string][];
  revenue: string;
  newSale: string;
  report: string;
  goal: string;
  of: string;
  reached: string;
  today: string;
  confirmedOf: (n: number, total: number) => string;
  flow: string;
  ranges: [string, string, string];
  inLbl: string;
  outLbl: string;
  balance: string;
  days: string[];
  months: string[];
  remind: {
    title: string;
    pick: string;
    message: (name: string, time: string) => string;
    send: string;
    sent: string;
    history: string;
    empty: string;
  };
  stages: [string, string, string];
  advance: string;
  won: string;
  noResults: string;
  services: [string, string, string, string];
  agendaTitle: string;
  agendaSvc: [string, string, string, string];
  confirmed: string;
  pending: string;
  confirm: string;
  reminded: string;
  finTitle: string;
  filters: [string, string, string];
  tx: string[];
  toastSale: string;
  toastReport: string;
  toastSent: (name: string) => string;
};

const TEXT: Dict<Txt> = {
  pt: {
    h2: ["Tudo da sua empresa em um só painel.", "Clientes, agenda e financeiro juntos."],
    sub: "Clique e explore: é assim que o Sistema FORX organiza o seu dia a dia.",
    note: "Demonstração com dados ilustrativos",
    more: "Conhecer o Sistema FORX",
    region: "Demonstração interativa do Sistema FORX",
    menu: "MENU PRINCIPAL",
    nav: ["Painel", "Clientes", "Agenda", "Financeiro"],
    search: "Buscar cliente…",
    notifTitle: "Notificações",
    notifs: ["Novo lead pelo Google: Felipe Nunes", "Carla Mendes confirmou pelo WhatsApp", "Nova avaliação 5 estrelas no Google"],
    chips: [["Leads novos", "18"], ["Agendamentos", "42"], ["Confirmados", "36"], ["Faltas", "2"], ["Nota no Google", "5,0"], ["Mensagens", "128"]],
    revenue: "Faturamento do mês",
    newSale: "Nova venda",
    report: "Relatório",
    goal: "Meta do mês",
    of: "de",
    reached: "atingido",
    today: "Agenda de hoje",
    confirmedOf: (n, total) => `${n} de ${total} confirmados`,
    flow: "Fluxo de caixa",
    ranges: ["7 dias", "30 dias", "12 meses"],
    inLbl: "Entradas",
    outLbl: "Saídas",
    balance: "Saldo",
    days: ["seg", "ter", "qua", "qui", "sex", "sáb", "dom"],
    months: ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"],
    remind: {
      title: "Lembrete no WhatsApp",
      pick: "Horário",
      message: (name, time) => `Olá, ${name.split(" ")[0]}! Passando para lembrar do seu horário hoje às ${time}. Podemos confirmar?`,
      send: "Enviar lembrete",
      sent: "Enviado",
      history: "Enviados hoje",
      empty: "Nenhum lembrete enviado ainda.",
    },
    stages: ["Novo contato", "Proposta", "Fechado"],
    advance: "Avançar",
    won: "Venda fechada",
    noResults: "Nenhum cliente encontrado.",
    services: ["Site institucional", "Google Meu Negócio", "Tráfego pago", "Sistema FORX"],
    agendaTitle: "Horários de hoje",
    agendaSvc: ["Avaliação inicial", "Retorno", "Consulta", "Reunião de proposta"],
    confirmed: "Confirmado",
    pending: "Pendente",
    confirm: "Confirmar",
    reminded: "Lembrete enviado",
    finTitle: "Movimentações recentes",
    filters: ["Todas", "Entradas", "Saídas"],
    tx: ["Pix · Ana Souza", "Cartão · Carla Mendes", "Anúncios no Google", "Boleto · Elisa Prado", "Aluguel da sala", "Pix · Gabriela Reis", "Software e ferramentas"],
    toastSale: "Venda registrada no financeiro",
    toastReport: "Relatório do mês gerado",
    toastSent: (name) => `Lembrete enviado para ${name.split(" ")[0]}`,
  },
  en: {
    h2: ["Your whole business in one dashboard.", "Customers, schedule and finances together."],
    sub: "Click and explore: this is how the FORX System organizes your day.",
    note: "Demo with sample data",
    more: "See the FORX System",
    region: "Interactive demo of the FORX System",
    menu: "MAIN MENU",
    nav: ["Dashboard", "Customers", "Schedule", "Finances"],
    search: "Search customer…",
    notifTitle: "Notifications",
    notifs: ["New lead from Google: Felipe Nunes", "Carla Mendes confirmed on WhatsApp", "New 5-star review on Google"],
    chips: [["New leads", "18"], ["Bookings", "42"], ["Confirmed", "36"], ["No-shows", "2"], ["Google rating", "5.0"], ["Messages", "128"]],
    revenue: "Monthly revenue",
    newSale: "New sale",
    report: "Report",
    goal: "Monthly goal",
    of: "of",
    reached: "reached",
    today: "Today's schedule",
    confirmedOf: (n, total) => `${n} of ${total} confirmed`,
    flow: "Cash flow",
    ranges: ["7 days", "30 days", "12 months"],
    inLbl: "Income",
    outLbl: "Expenses",
    balance: "Balance",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    remind: {
      title: "WhatsApp reminder",
      pick: "Appointment",
      message: (name, time) => `Hi, ${name.split(" ")[0]}! Just a reminder of your appointment today at ${time}. Can we confirm?`,
      send: "Send reminder",
      sent: "Sent",
      history: "Sent today",
      empty: "No reminders sent yet.",
    },
    stages: ["New contact", "Proposal", "Closed"],
    advance: "Move on",
    won: "Sale closed",
    noResults: "No customers found.",
    services: ["Business website", "Google Business Profile", "Paid ads", "FORX System"],
    agendaTitle: "Today's appointments",
    agendaSvc: ["First visit", "Follow-up", "Consultation", "Proposal meeting"],
    confirmed: "Confirmed",
    pending: "Pending",
    confirm: "Confirm",
    reminded: "Reminder sent",
    finTitle: "Recent transactions",
    filters: ["All", "Income", "Expenses"],
    tx: ["Pix · Ana Souza", "Card · Carla Mendes", "Google Ads", "Bank slip · Elisa Prado", "Office rent", "Pix · Gabriela Reis", "Software and tools"],
    toastSale: "Sale added to finances",
    toastReport: "Monthly report generated",
    toastSent: (name) => `Reminder sent to ${name.split(" ")[0]}`,
  },
  es: {
    h2: ["Toda tu empresa en un solo panel.", "Clientes, agenda y finanzas juntos."],
    sub: "Haz clic y explora: así organiza el Sistema FORX tu día a día.",
    note: "Demostración con datos ilustrativos",
    more: "Conocer el Sistema FORX",
    region: "Demostración interactiva del Sistema FORX",
    menu: "MENÚ PRINCIPAL",
    nav: ["Panel", "Clientes", "Agenda", "Finanzas"],
    search: "Buscar cliente…",
    notifTitle: "Notificaciones",
    notifs: ["Nuevo lead desde Google: Felipe Nunes", "Carla Mendes confirmó por WhatsApp", "Nueva reseña de 5 estrellas en Google"],
    chips: [["Leads nuevos", "18"], ["Citas", "42"], ["Confirmadas", "36"], ["Ausencias", "2"], ["Nota en Google", "5,0"], ["Mensajes", "128"]],
    revenue: "Facturación del mes",
    newSale: "Nueva venta",
    report: "Informe",
    goal: "Meta del mes",
    of: "de",
    reached: "alcanzado",
    today: "Agenda de hoy",
    confirmedOf: (n, total) => `${n} de ${total} confirmadas`,
    flow: "Flujo de caja",
    ranges: ["7 días", "30 días", "12 meses"],
    inLbl: "Ingresos",
    outLbl: "Gastos",
    balance: "Saldo",
    days: ["lun", "mar", "mié", "jue", "vie", "sáb", "dom"],
    months: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
    remind: {
      title: "Recordatorio por WhatsApp",
      pick: "Horario",
      message: (name, time) => `¡Hola, ${name.split(" ")[0]}! Te recordamos tu cita de hoy a las ${time}. ¿Podemos confirmar?`,
      send: "Enviar recordatorio",
      sent: "Enviado",
      history: "Enviados hoy",
      empty: "Aún no se envió ningún recordatorio.",
    },
    stages: ["Nuevo contacto", "Propuesta", "Cerrado"],
    advance: "Avanzar",
    won: "Venta cerrada",
    noResults: "No se encontraron clientes.",
    services: ["Sitio institucional", "Perfil de Empresa en Google", "Tráfico pago", "Sistema FORX"],
    agendaTitle: "Horarios de hoy",
    agendaSvc: ["Evaluación inicial", "Seguimiento", "Consulta", "Reunión de propuesta"],
    confirmed: "Confirmada",
    pending: "Pendiente",
    confirm: "Confirmar",
    reminded: "Recordatorio enviado",
    finTitle: "Movimientos recientes",
    filters: ["Todos", "Ingresos", "Gastos"],
    tx: ["Pix · Ana Souza", "Tarjeta · Carla Mendes", "Anuncios en Google", "Boleto · Elisa Prado", "Alquiler de la sala", "Pix · Gabriela Reis", "Software y herramientas"],
    toastSale: "Venta registrada en finanzas",
    toastReport: "Informe del mes generado",
    toastSent: (name) => `Recordatorio enviado a ${name.split(" ")[0]}`,
  },
};

// ==========================================
// DADOS ILUSTRATIVOS
// ==========================================

const CHIP_ICONS: LucideIcon[] = [UserPlus, CalendarDays, CalendarCheck, UserX, Star, MessageCircle];
const NAV_ICONS: LucideIcon[] = [LayoutGrid, Users, CalendarDays, Wallet];

type View = 0 | 1 | 2 | 3;
type Deal = { id: number; name: string; svc: number; value: number; stage: number };
type Slot = { time: string; name: string; svc: number; confirmed: boolean; reminded: boolean };

const DEALS: Deal[] = [
  { id: 1, name: "Ana Souza", svc: 0, value: 1890, stage: 0 },
  { id: 2, name: "Bruno Lima", svc: 1, value: 3200, stage: 0 },
  { id: 3, name: "Felipe Nunes", svc: 2, value: 1290, stage: 0 },
  { id: 4, name: "Carla Mendes", svc: 3, value: 950, stage: 1 },
  { id: 5, name: "Diego Rocha", svc: 0, value: 2400, stage: 1 },
  { id: 6, name: "Elisa Prado", svc: 3, value: 4800, stage: 2 },
];

const SLOTS: Slot[] = [
  { time: "08:30", name: "Ana Souza", svc: 0, confirmed: true, reminded: false },
  { time: "09:30", name: "Bruno Lima", svc: 1, confirmed: false, reminded: false },
  { time: "11:00", name: "Carla Mendes", svc: 2, confirmed: true, reminded: false },
  { time: "14:00", name: "Diego Rocha", svc: 3, confirmed: false, reminded: false },
  { time: "15:30", name: "Gabriela Reis", svc: 2, confirmed: true, reminded: false },
  { time: "17:00", name: "Elisa Prado", svc: 1, confirmed: false, reminded: false },
];

const TX_VALUES = [1890, 950, -620, 4800, -1450, 380, -189];
const TX_DATES = ["23/12", "23/12", "22/12", "22/12", "21/12", "20/12", "19/12"];

const GOAL = 38000;
const START_REVENUE = 27169.85;

/** Série pseudoaleatória fixa (igual no servidor e no navegador). */
function series(range: number) {
  const n = range === 0 ? 7 : range === 1 ? 15 : 12;
  const base = range === 2 ? 26000 : 3400;
  let seed = range * 97 + 13;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: n }, () => {
    const inc = base * (0.5 + rnd() * 0.6);
    return { inc, out: inc * (0.3 + rnd() * 0.4) };
  });
}

/** Moeda sem Intl (evita diferença de formatação entre servidor e navegador). */
function money(v: number, lang: string, cents = true) {
  const [int, dec] = Math.abs(v).toFixed(2).split(".");
  const sep = lang === "en" ? [",", "."] : [".", ","];
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, sep[0]);
  return `${v < 0 ? "−" : ""}R$ ${grouped}${cents ? sep[1] + dec : ""}`;
}

// ==========================================
// COMPONENTE
// ==========================================

export default function SistemaDemo({ embedded = false }: { embedded?: boolean }) {
  const t = useT(TEXT);
  const lang = useLang();
  const href = useHref();

  const sectionRef = useRef<HTMLElement>(null);
  const bellRef = useRef<HTMLDivElement>(null);

  const [view, setView] = useState<View>(0);
  const [collapsed, setCollapsed] = useState(false);
  const [query, setQuery] = useState("");
  const [bell, setBell] = useState(false);
  const [toast, setToast] = useState("");

  const [revenue, setRevenue] = useState(START_REVENUE);
  const [range, setRange] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const [deals, setDeals] = useState(DEALS);
  const [slots, setSlots] = useState(SLOTS);
  const [pick, setPick] = useState(1);
  const [sent, setSent] = useState<number[]>([]);
  const [filter, setFilter] = useState(0);

  // Entrada: a moldura sobe quando a seção aparece. Visível por padrão; só é escondida
  // (data-armed) com o script rodando e a seção ainda fora da tela, para nunca sumir sem JS.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return;
    el.dataset.armed = "";
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.dataset.in = "";
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Fecha as notificações ao clicar fora.
  useEffect(() => {
    if (!bell) return;
    const close = (e: MouseEvent) => {
      if (!bellRef.current?.contains(e.target as Node)) setBell(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [bell]);

  // Aviso some sozinho.
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(""), 2200);
    return () => clearTimeout(id);
  }, [toast]);

  const data = useMemo(() => series(range), [range]);
  const peak = Math.max(...data.map((d) => d.inc));
  const scale = peak * 1.15;
  const labels =
    range === 0 ? t.days : range === 2 ? t.months : data.map((_, i) => `${1 + i * 2}`);
  const tipLabel = (i: number) =>
    range === 1 ? `${1 + i * 2} ${t.months[11]}` : range === 0 ? `${labels[i]} · ${17 + i}/12` : `${labels[i]} 2026`;

  const pct = Math.min(100, Math.round((revenue / GOAL) * 100));
  const confirmedCount = slots.filter((x) => x.confirmed).length;
  const q = query.trim().toLowerCase();
  const shown = deals.filter((d) => !q || d.name.toLowerCase().includes(q));
  const txs = TX_VALUES.map((v, i) => ({ v, d: t.tx[i], date: TX_DATES[i] })).filter(
    (x) => filter === 0 || (filter === 1 ? x.v > 0 : x.v < 0),
  );

  function addSale() {
    setRevenue((r) => r + 380);
    setToast(t.toastSale);
  }

  function sendReminder() {
    const slot = slots[pick];
    setSlots((all) => all.map((x, i) => (i === pick ? { ...x, reminded: true } : x)));
    setSent((list) => (list.includes(pick) ? list : [pick, ...list]));
    setToast(t.toastSent(slot.name));
  }

  function onSearch(value: string) {
    setQuery(value);
    if (value.trim()) setView(1);
  }

  return (
    <section
      ref={sectionRef}
      id="painel-forx"
      className={`${s.section} ${embedded ? s.embedded : ""} scroll-mt-20`}
    >
      {!embedded && <div className={s.dots} aria-hidden="true" />}

      {!embedded && (
      <div className={s.head}>
        <h2 className={s.h2}>
          <span className={s.reveal}>{t.h2[0]}</span>{" "}
          <span className={`${s.reveal} ${s.dim}`} style={{ "--d": "0.08s" } as CSSProperties}>
            {t.h2[1]}
          </span>
        </h2>
        <p className={`${s.sub} ${s.reveal}`} style={{ "--d": "0.18s" } as CSSProperties}>
          {t.sub}
        </p>
      </div>
      )}

      <div className={s.stage}>
        <div className={s.glowL} aria-hidden="true" />
        <div className={s.glowR} aria-hidden="true" />

        <div className={s.frame}>
          <div className={s.app} role="region" aria-label={t.region} data-collapsed={collapsed || undefined}>
            {/* MENU LATERAL */}
            <aside className={s.side}>
              <div className={s.brandRow}>
                <span className={s.logo} aria-hidden="true">F</span>
                <span className={s.brandName}>FORX</span>
                <button
                  type="button"
                  className={s.iconBtn}
                  onClick={() => setCollapsed((c) => !c)}
                  aria-label="Menu"
                  aria-expanded={!collapsed}
                >
                  <Menu size={15} />
                </button>
              </div>
              <p className={s.menuLabel}>{t.menu}</p>
              <nav className={s.nav}>
                {t.nav.map((label, i) => {
                  const Icon = NAV_ICONS[i];
                  return (
                    <button
                      key={label}
                      type="button"
                      className={s.navItem}
                      aria-current={view === i ? "page" : undefined}
                      onClick={() => setView(i as View)}
                      title={label}
                    >
                      <Icon size={15} aria-hidden="true" />
                      <span className={s.navText}>{label}</span>
                    </button>
                  );
                })}
              </nav>
            </aside>

            {/* CONTEÚDO */}
            <div className={s.main}>
              <header className={s.top}>
                <p className={s.pageTitle}>
                  {(() => {
                    const Icon = NAV_ICONS[view];
                    return <Icon size={15} aria-hidden="true" />;
                  })()}
                  {t.nav[view]}
                </p>
                <label className={s.search}>
                  <Search size={14} aria-hidden="true" />
                  <input
                    value={query}
                    onChange={(e) => onSearch(e.target.value)}
                    placeholder={t.search}
                    aria-label={t.search}
                  />
                </label>
                <div className={s.bellWrap} ref={bellRef}>
                  <button
                    type="button"
                    className={s.iconBtn}
                    onClick={() => setBell((b) => !b)}
                    aria-label={t.notifTitle}
                    aria-expanded={bell}
                  >
                    <Bell size={15} />
                    <span className={s.badge} aria-hidden="true" />
                  </button>
                  {bell && (
                    <div className={s.popover}>
                      <p className={s.popTitle}>{t.notifTitle}</p>
                      {t.notifs.map((n) => (
                        <p key={n} className={s.popItem}>
                          <span className={s.popDot} aria-hidden="true" />
                          {n}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
                <span className={s.balancePill}>
                  <Wallet size={14} aria-hidden="true" />
                  {money(revenue, lang)}
                </span>
              </header>

              {/* PAINEL */}
              {view === 0 && (
                <div className={s.view} key="painel">
                  <ul className={s.chips}>
                    {t.chips.map(([label, value], i) => {
                      const Icon = CHIP_ICONS[i];
                      return (
                        <li key={label} className={s.chip}>
                          <Icon size={13} aria-hidden="true" />
                          <span>{label}</span>
                          <strong>{value}</strong>
                        </li>
                      );
                    })}
                  </ul>

                  <div className={s.stats}>
                    <div className={`${s.card} ${s.revenueCard}`}>
                      <div>
                        <p className={s.cardLabel}>
                          <Wallet size={14} aria-hidden="true" />
                          {t.revenue}
                        </p>
                        <p className={s.big}>{money(revenue, lang)}</p>
                      </div>
                      <div className={s.cardBtns}>
                        <button type="button" className={s.btnLight} onClick={addSale}>
                          <Plus size={13} aria-hidden="true" />
                          {t.newSale}
                        </button>
                        <button type="button" className={s.btnDark} onClick={() => setToast(t.toastReport)}>
                          <FileText size={13} aria-hidden="true" />
                          {t.report}
                        </button>
                      </div>
                    </div>

                    <div className={s.card}>
                      <p className={s.cardLabel}>
                        <span className={s.bar} aria-hidden="true" />
                        {t.goal}
                      </p>
                      <p className={s.mid}>
                        {money(revenue, lang, false)} <small>{t.of} {money(GOAL, lang, false)}</small>
                      </p>
                      <div className={s.progress} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
                        <i style={{ width: `${pct}%` }} />
                      </div>
                      <p className={s.muted}>{pct}% {t.reached}</p>
                    </div>

                    <button type="button" className={`${s.card} ${s.cardLink}`} onClick={() => setView(2)}>
                      <p className={s.cardLabel}>
                        <span className={`${s.bar} ${s.barTeal}`} aria-hidden="true" />
                        {t.today}
                      </p>
                      <p className={s.mid}>
                        {confirmedCount} <small>/ {slots.length}</small>
                      </p>
                      <div className={s.slotDots} aria-hidden="true">
                        {slots.map((x) => (
                          <i key={x.time} data-on={x.confirmed || undefined} />
                        ))}
                      </div>
                      <p className={s.muted}>{t.confirmedOf(confirmedCount, slots.length)}</p>
                    </button>
                  </div>

                  <div className={s.bottom}>
                    {/* GRÁFICO */}
                    <div className={s.card}>
                      <div className={s.chartHead}>
                        <p className={s.cardLabel}>{t.flow}</p>
                        <div className={s.legend} aria-hidden="true">
                          <span><i className={s.lgIn} />{t.inLbl}</span>
                          <span><i className={s.lgOut} />{t.outLbl}</span>
                        </div>
                        <div className={s.seg} role="group" aria-label={t.flow}>
                          {t.ranges.map((r, i) => (
                            <button
                              key={r}
                              type="button"
                              aria-pressed={range === i}
                              onClick={() => {
                                setRange(i);
                                setHover(null);
                              }}
                            >
                              {r}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className={s.chart} onMouseLeave={() => setHover(null)}>
                        <div className={s.peakLine} style={{ bottom: `${(peak / scale) * 100}%` }}>
                          <span>{money(peak, lang, false)}</span>
                        </div>
                        {data.map((d, i) => (
                          <button
                            key={`${range}-${i}`}
                            type="button"
                            className={s.group}
                            onMouseEnter={() => setHover(i)}
                            onFocus={() => setHover(i)}
                            onBlur={() => setHover(null)}
                            aria-label={`${tipLabel(i)}: ${t.inLbl} ${money(d.inc, lang)}, ${t.outLbl} ${money(d.out, lang)}`}
                            data-active={hover === i || undefined}
                            data-dim={(hover !== null && hover !== i) || undefined}
                            style={{ "--i": i } as CSSProperties}
                          >
                            <span className={s.bars}>
                              <i className={s.barIn} style={{ height: `${(d.inc / scale) * 100}%` }} />
                              <i className={s.barOut} style={{ height: `${(d.out / scale) * 100}%` }} />
                            </span>
                            <span className={s.xLabel}>{labels[i]}</span>
                            {hover === i && (
                              <span
                                className={s.tip}
                                data-edge={i < 2 ? "start" : i > data.length - 3 ? "end" : undefined}
                                style={{ bottom: `calc(${(d.inc / scale) * 100}% + 26px)` }}
                              >
                                <strong>{tipLabel(i)}</strong>
                                <span><em>{t.inLbl}</em>{money(d.inc, lang)}</span>
                                <span><em>{t.outLbl}</em>{money(d.out, lang)}</span>
                                <span><em>{t.balance}</em>{money(d.inc - d.out, lang)}</span>
                              </span>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* LEMBRETE */}
                    <div className={`${s.card} ${s.remind}`}>
                      <p className={s.cardTitle}>{t.remind.title}</p>
                      <label className={s.field}>
                        <span>{t.remind.pick}</span>
                        <select value={pick} onChange={(e) => setPick(Number(e.target.value))}>
                          {slots.map((x, i) => (
                            <option key={x.time} value={i}>
                              {x.time} · {x.name}
                            </option>
                          ))}
                        </select>
                      </label>
                      <div className={s.bubble}>{t.remind.message(slots[pick].name, slots[pick].time)}</div>
                      <button type="button" className={s.sendBtn} onClick={sendReminder}>
                        <Send size={13} aria-hidden="true" />
                        {slots[pick].reminded ? t.remind.sent : t.remind.send}
                      </button>
                      <p className={s.histTitle}>{t.remind.history}</p>
                      {sent.length === 0 ? (
                        <p className={s.muted}>{t.remind.empty}</p>
                      ) : (
                        <ul className={s.hist}>
                          {sent.slice(0, 3).map((i) => (
                            <li key={i}>
                              <Check size={12} aria-hidden="true" />
                              {slots[i].time} · {slots[i].name}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* CLIENTES: funil */}
              {view === 1 && (
                <div className={s.view} key="clientes">
                  {shown.length === 0 && <p className={s.muted}>{t.noResults}</p>}
                  <div className={s.kanban}>
                    {t.stages.map((stage, si) => {
                      const col = shown.filter((d) => d.stage === si);
                      return (
                        <div key={stage} className={s.col}>
                          <p className={s.colHead}>
                            {stage}
                            <span>{col.length}</span>
                          </p>
                          {col.map((d) => (
                            <div key={d.id} className={s.deal}>
                              <p className={s.dealName}>{d.name}</p>
                              <p className={s.muted}>{t.services[d.svc]}</p>
                              <div className={s.dealFoot}>
                                <strong>{money(d.value, lang, false)}</strong>
                                {si < 2 ? (
                                  <button
                                    type="button"
                                    className={s.advance}
                                    onClick={() =>
                                      setDeals((all) => all.map((x) => (x.id === d.id ? { ...x, stage: x.stage + 1 } : x)))
                                    }
                                  >
                                    {t.advance}
                                    <ArrowRight size={12} aria-hidden="true" />
                                  </button>
                                ) : (
                                  <span className={s.wonTag}>
                                    <Check size={12} aria-hidden="true" />
                                    {t.won}
                                  </span>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* AGENDA */}
              {view === 2 && (
                <div className={s.view} key="agenda">
                  <p className={s.cardTitle}>{t.agendaTitle}</p>
                  <ul className={s.list}>
                    {slots.map((x, i) => (
                      <li key={x.time} className={s.row}>
                        <span className={s.time}>{x.time}</span>
                        <span className={s.rowMain}>
                          <strong>{x.name}</strong>
                          <span className={s.muted}>{t.agendaSvc[x.svc]}</span>
                        </span>
                        {x.reminded && (
                          <span className={s.tagTeal}>
                            <MessageCircle size={11} aria-hidden="true" />
                            {t.reminded}
                          </span>
                        )}
                        <button
                          type="button"
                          className={x.confirmed ? s.tagOn : s.tagOff}
                          aria-pressed={x.confirmed}
                          onClick={() =>
                            setSlots((all) => all.map((y, j) => (j === i ? { ...y, confirmed: !y.confirmed } : y)))
                          }
                        >
                          {x.confirmed ? (
                            <>
                              <Check size={11} aria-hidden="true" />
                              {t.confirmed}
                            </>
                          ) : (
                            t.confirm
                          )}
                        </button>
                        <button
                          type="button"
                          className={s.iconBtn}
                          aria-label={`${t.remind.send}: ${x.name}`}
                          title={t.remind.send}
                          onClick={() => {
                            setPick(i);
                            setSlots((all) => all.map((y, j) => (j === i ? { ...y, reminded: true } : y)));
                            setSent((list) => (list.includes(i) ? list : [i, ...list]));
                            setToast(t.toastSent(x.name));
                          }}
                        >
                          <Send size={13} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* FINANCEIRO */}
              {view === 3 && (
                <div className={s.view} key="financeiro">
                  <div className={s.finHead}>
                    <p className={s.cardTitle}>{t.finTitle}</p>
                    <div className={s.seg} role="group" aria-label={t.finTitle}>
                      {t.filters.map((f, i) => (
                        <button key={f} type="button" aria-pressed={filter === i} onClick={() => setFilter(i)}>
                          {f}
                        </button>
                      ))}
                    </div>
                  </div>
                  <ul className={s.list}>
                    {txs.map((x) => (
                      <li key={x.d} className={s.row}>
                        <span className={x.v > 0 ? s.txIn : s.txOut} aria-hidden="true" />
                        <span className={s.rowMain}>
                          <strong>{x.d}</strong>
                          <span className={s.muted}>{x.date}</span>
                        </span>
                        <span className={x.v > 0 ? s.amountIn : s.amountOut}>{money(x.v, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {toast && (
                <p className={s.toast} role="status">
                  <Check size={13} aria-hidden="true" />
                  {toast}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className={s.foot}>
        <span className={s.note}>{t.note}</span>
        <Link href={href("/sistema-forx")} className={s.more}>
          {t.more}
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
