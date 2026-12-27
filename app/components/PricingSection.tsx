"use client";

import Link from "next/link";
import { Check, Minus, ArrowUpRight, Info, Sparkles, MoveHorizontal } from "lucide-react";

import { d } from "./scenes/blocks";
import sc from "./scenes/scenes.module.css";
import { useHref, useLang, useT } from "./LangProvider";
import type { Dict, Locale } from "../i18n";
import WhatsAppLink from "./WhatsAppLink";

/** Marcadores das células: incluso / não incluso (iguais em todos os idiomas). */
const YES = "Sim";
const NO = "—";

type Plan = {
  /** Nome em português (identifica o plano; o nome exibido vem de PLAN_NAMES). */
  id: string;
  name: string;
  /** Valor mensal em reais. Sem valor, o plano aparece como "Sob proposta". */
  price?: string;
  description: string;
  featured?: boolean;
  /** Identificador sem acento, usado na medição (source "precos_<slug>"). */
  slug: string;
};

type ComparisonRow = {
  label: string;
  /** Link opcional no nome da linha (ex.: página do Sistema FORX). */
  href?: string;
  values: [string, string, string, string, string];
};

/** Partes fixas dos planos (preço e destaque); textos em PLAN_TEXT. */
const planBase: Omit<Plan, "name" | "description">[] = [
  { id: "Básico", slug: "basico", price: "195" },
  { id: "Essencial", slug: "essencial", price: "397" },
  { id: "Growth", slug: "growth", price: "797", featured: true },
  { id: "Premium", slug: "premium", price: "1.197" },
  { id: "Enterprise", slug: "enterprise" },
];

const PLAN_NAMES: Dict<Record<string, string>> = {
  pt: { Básico: "Básico", Essencial: "Essencial", Growth: "Growth", Premium: "Premium", Enterprise: "Enterprise" },
  en: { Básico: "Basic", Essencial: "Essential", Growth: "Growth", Premium: "Premium", Enterprise: "Enterprise" },
  es: { Básico: "Básico", Essencial: "Esencial", Growth: "Growth", Premium: "Premium", Enterprise: "Enterprise" },
};

/** Nome do plano no idioma (recebe o nome em português, como em data/cases.ts). */
export function planName(lang: Locale, ptName: string) {
  return PLAN_NAMES[lang][ptName] ?? ptName;
}

/** Preço mensal do plano em reais, como número (recebe o nome em português). */
export function planPrice(ptName: string) {
  return Number((planBase.find((plan) => plan.id === ptName)?.price ?? "0").replace(".", ""));
}

const PLAN_DESCRIPTIONS: Dict<string[]> = {
  pt: [
    "Página profissional, CRM e link de agendamento.",
    "Site completo e lembretes no WhatsApp.",
    "Para atrair novos clientes com anúncios.",
    "Estratégia completa com acompanhamento.",
    "Para redes, franquias e várias unidades.",
  ],
  en: [
    "Professional page, CRM and booking link.",
    "Full website and WhatsApp reminders.",
    "To attract new customers with ads.",
    "Complete strategy with ongoing support.",
    "For chains, franchises and multiple locations.",
  ],
  es: [
    "Página profesional, CRM y enlace de agenda.",
    "Sitio completo y recordatorios por WhatsApp.",
    "Para atraer nuevos clientes con anuncios.",
    "Estrategia completa con acompañamiento.",
    "Para redes, franquicias y varias sucursales.",
  ],
};

const ROWS: Dict<ComparisonRow[]> = {
  pt: [
    { label: "Google Meu Negócio configurado", href: "/google-meu-negocio", values: [YES, YES, YES, YES, YES] },
    { label: "Site", values: ["Landing page (1 página)", "Site até 5 páginas", "Site até 5 páginas", "Site até 8 páginas + blog", "Sob medida"] },
    { label: "Hospedagem, domínio e SSL", values: [YES, YES, YES, YES, YES] },
    { label: "Alterações no site por mês", values: ["1", "2", "3", "Ilimitadas (pequenas)", "Sob medida"] },
    { label: "Sistema FORX com CRM (Pro ou Clínica)", href: "/sistema-forx", values: ["Sim, 1 usuário", "Sim, até 3 usuários", "Sim, até 5 usuários", "Sim, até 10 usuários", "Usuários e unidades sob medida"] },
    { label: "Link de agendamento", values: [YES, YES, YES, YES, YES] },
    { label: "Lembretes automáticos no WhatsApp", values: [NO, YES, YES, YES, YES] },
    { label: "Tráfego pago", values: [NO, NO, "1 plataforma (Google ou Meta)", "Google + Meta", "Multicanal"] },
    { label: "Relatório de resultados", values: [NO, NO, "Mensal", "Quinzenal", "Sob medida"] },
    { label: "Reunião de acompanhamento", values: [NO, NO, NO, "Mensal (online)", "Sob medida"] },
    { label: "Suporte", values: ["WhatsApp, horário comercial", "WhatsApp, horário comercial", "WhatsApp, prioridade", "WhatsApp, prioridade", "Dedicado"] },
  ],
  en: [
    { label: "Google Business Profile set up", values: [YES, YES, YES, YES, YES] },
    { label: "Website", values: ["Landing page (1 page)", "Website up to 5 pages", "Website up to 5 pages", "Website up to 8 pages + blog", "Custom"] },
    { label: "Hosting, domain and SSL", values: [YES, YES, YES, YES, YES] },
    { label: "Website changes per month", values: ["1", "2", "3", "Unlimited (small)", "Custom"] },
    { label: "FORX System with CRM (Pro or Clinic)", href: "/sistema-forx", values: ["Yes, 1 user", "Yes, up to 3 users", "Yes, up to 5 users", "Yes, up to 10 users", "Custom users and locations"] },
    { label: "Booking link", values: [YES, YES, YES, YES, YES] },
    { label: "Automatic WhatsApp reminders", values: [NO, YES, YES, YES, YES] },
    { label: "Paid ads", values: [NO, NO, "1 platform (Google or Meta)", "Google + Meta", "Multichannel"] },
    { label: "Results report", values: [NO, NO, "Monthly", "Every two weeks", "Custom"] },
    { label: "Follow-up meeting", values: [NO, NO, NO, "Monthly (online)", "Custom"] },
    { label: "Support", values: ["WhatsApp, business hours", "WhatsApp, business hours", "WhatsApp, priority", "WhatsApp, priority", "Dedicated"] },
  ],
  es: [
    { label: "Perfil de Empresa en Google configurado", values: [YES, YES, YES, YES, YES] },
    { label: "Sitio web", values: ["Landing page (1 página)", "Sitio de hasta 5 páginas", "Sitio de hasta 5 páginas", "Sitio de hasta 8 páginas + blog", "A medida"] },
    { label: "Alojamiento, dominio y SSL", values: [YES, YES, YES, YES, YES] },
    { label: "Cambios en el sitio por mes", values: ["1", "2", "3", "Ilimitados (pequeños)", "A medida"] },
    { label: "Sistema FORX con CRM (Pro o Clínica)", href: "/sistema-forx", values: ["Sí, 1 usuario", "Sí, hasta 3 usuarios", "Sí, hasta 5 usuarios", "Sí, hasta 10 usuarios", "Usuarios y sucursales a medida"] },
    { label: "Enlace de agenda", values: [YES, YES, YES, YES, YES] },
    { label: "Recordatorios automáticos por WhatsApp", values: [NO, YES, YES, YES, YES] },
    { label: "Publicidad pagada", values: [NO, NO, "1 plataforma (Google o Meta)", "Google + Meta", "Multicanal"] },
    { label: "Informe de resultados", values: [NO, NO, "Mensual", "Quincenal", "A medida"] },
    { label: "Reunión de seguimiento", values: [NO, NO, NO, "Mensual (online)", "A medida"] },
    { label: "Soporte", values: ["WhatsApp, horario comercial", "WhatsApp, horario comercial", "WhatsApp, prioridad", "WhatsApp, prioridad", "Dedicado"] },
  ],
};

const UI: Dict<{
  included: string;
  notIncluded: string;
  onRequest: string;
  onRequestNote: string;
  perMonth: string;
  title: string;
  plansLabel: string;
  whatsIncluded: string;
  featured: string;
  start: string;
  requestProposal: string;
  whichPlan: string;
  talkPlan: string;
  adsTitle: string;
  adsText: string;
  doubts: string;
  talk: string;
  swipe: string;
}> = {
  pt: {
    included: "Incluso",
    notIncluded: "Não incluso",
    onRequest: "Sob proposta",
    onRequestNote: "Conforme sua operação",
    perMonth: "/mês",
    title: "Site, sistema e tráfego em um só lugar.",
    plansLabel: "Planos FORX",
    whatsIncluded: "O que está incluso",
    featured: "MAIS ESCOLHIDO",
    start: "Começar agora",
    requestProposal: "Solicitar proposta",
    whichPlan: "Qual plano combina com você?",
    talkPlan: "Falar sobre o plano",
    adsTitle: "Importante sobre o tráfego pago:",
    adsText: "a verba de anúncios não está inclusa em nenhum plano. O investimento é pago separadamente, direto à plataforma (Google ou Meta), conforme o orçamento definido para as campanhas.",
    doubts: "Ainda tem dúvidas sobre qual plano escolher?",
    talk: "Converse com a FORX",
    swipe: "Arraste a tabela para o lado para ver os 5 planos",
  },
  en: {
    included: "Included",
    notIncluded: "Not included",
    onRequest: "Custom quote",
    onRequestNote: "Based on your operation",
    perMonth: "/month",
    title: "Website, system and ads in one place.",
    plansLabel: "FORX plans",
    whatsIncluded: "What's included",
    featured: "MOST POPULAR",
    start: "Get started",
    requestProposal: "Request a proposal",
    whichPlan: "Which plan suits you?",
    talkPlan: "Talk about this plan",
    adsTitle: "Important about paid ads:",
    adsText: "the ad budget is not included in any plan. It is paid separately, directly to the platform (Google or Meta), according to the budget set for the campaigns.",
    doubts: "Still not sure which plan to choose?",
    talk: "Talk to FORX",
    swipe: "Swipe the table sideways to see all 5 plans",
  },
  es: {
    included: "Incluido",
    notIncluded: "No incluido",
    onRequest: "Bajo propuesta",
    onRequestNote: "Según tu operación",
    perMonth: "/mes",
    title: "Sitio web, sistema y publicidad en un solo lugar.",
    plansLabel: "Planes FORX",
    whatsIncluded: "Qué incluye",
    featured: "EL MÁS ELEGIDO",
    start: "Empezar ahora",
    requestProposal: "Solicitar propuesta",
    whichPlan: "¿Qué plan va contigo?",
    talkPlan: "Hablar sobre el plan",
    adsTitle: "Importante sobre la publicidad pagada:",
    adsText: "el presupuesto de anuncios no está incluido en ningún plan. La inversión se paga por separado, directamente a la plataforma (Google o Meta), según el presupuesto definido para las campañas.",
    doubts: "¿Todavía tienes dudas sobre qué plan elegir?",
    talk: "Habla con FORX",
    swipe: "Desliza la tabla hacia el lado para ver los 5 planes",
  },
};

const featuredIndex = planBase.findIndex((plan) => plan.featured);

const gridCols =
  "grid grid-cols-[132px_repeat(5,minmax(148px,1fr))] sm:grid-cols-[170px_repeat(5,minmax(150px,1fr))] lg:grid-cols-[200px_repeat(5,minmax(0,1fr))]";

/** Primeira coluna fica fixa ao rolar a tabela para o lado no celular. */
const stickyCol = "sticky left-0 z-10";

function ComparisonCell({ value }: { value: string }) {
  const t = useT(UI);
  if (value === YES) {
    return (
      <div className="flex min-h-[54px] w-full items-center justify-center px-2 py-2.5">
        <Check size={17} className="text-[#ffd400]" aria-hidden />
        <span className="sr-only">{t.included}</span>
      </div>
    );
  }

  if (value === NO) {
    return (
      <div className="flex min-h-[54px] w-full items-center justify-center px-2 py-2.5">
        <Minus size={15} className="text-[#fafafa]/25" aria-hidden />
        <span className="sr-only">{t.notIncluded}</span>
      </div>
    );
  }

  return (
    <div className="flex min-h-[54px] w-full items-center justify-center px-2 py-2.5 text-center sm:px-3">
      <span className="break-words text-xs leading-5 text-[#fafafa]/75 sm:text-[13px]">
        {value}
      </span>
    </div>
  );
}

function PlanPrice({ price }: { price?: string }) {
  const t = useT(UI);
  if (!price) {
    return (
      <div className="mt-4 flex flex-col">
        <span className="text-xl font-medium tracking-tight text-[#fafafa] sm:text-2xl">
          {t.onRequest}
        </span>
        <span className="mt-1 text-xs text-[#9e9e9e]">{t.onRequestNote}</span>
      </div>
    );
  }

  return (
    <div className="mt-4 flex flex-wrap items-baseline gap-1.5">
      <span className="text-sm text-[#9e9e9e]">R$</span>
      <span className="text-2xl font-medium tracking-tight text-[#fafafa] sm:text-[28px]">
        {price}
      </span>
      <span className="text-xs text-[#9e9e9e]">{t.perMonth}</span>
    </div>
  );
}

function PlanButton({ plan, label }: { plan: Plan; label: string }) {
  const href = useHref();
  const className = `flex min-h-10 w-full items-center justify-center gap-1.5 rounded-full px-2 text-center text-xs font-medium transition-all duration-300 sm:px-3 sm:text-[13px] ${
    plan.featured
      ? "bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)] text-[#0c0c0c]! hover:brightness-110 hover:shadow-[0_8px_22px_rgba(0,0,0,0.35)]"
      : "border border-white/15 text-[#fafafa]! hover:border-white/30 hover:bg-[#ffd400]/[0.06]"
  }`;

  // Enterprise: projeto sob medida, apresentado na página /empresas.
  if (plan.slug === "enterprise") {
    return (
      <Link href={href("/empresas")} className={className}>
        {label}
        <ArrowUpRight size={14} />
      </Link>
    );
  }

  return (
    <WhatsAppLink source={`precos_${plan.slug}`} plan={plan.price} className={className}>
      {label}
      <ArrowUpRight size={14} />
    </WhatsAppLink>
  );
}

export default function PricingSection() {
  const lang = useLang();
  const href = useHref();
  const t = UI[lang];
  const rows = ROWS[lang];
  const plans: Plan[] = planBase.map((plan, i) => ({
    ...plan,
    name: planName(lang, plan.id),
    description: PLAN_DESCRIPTIONS[lang][i],
  }));

  return (
    <section
      id="pricing"
      className="relative isolate w-full overflow-hidden text-[#fafafa]"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-4 pb-16 pt-12 sm:px-8 sm:pt-14 lg:px-10 lg:pt-16">
        {/* TÍTULO */}
        <div data-fade className={`${sc.fade} mb-8 text-center`}>
          <h2 className="text-2xl font-medium tracking-tight text-[#fafafa] sm:text-3xl">
            {t.title}
          </h2>
        </div>

        {/* AVISO: no celular a tabela rola para o lado */}
        <p className="mb-3 flex items-center justify-center gap-2 text-[13px] font-medium text-[#ffd400] lg:hidden">
          <MoveHorizontal size={16} aria-hidden="true" />
          {t.swipe}
        </p>

        {/* TABELA COMPARATIVA */}
        <div
          data-fade
          style={d(0.08)}
          className={`${sc.fade} w-full overflow-hidden rounded-[20px] border border-white/10 bg-[#111111] shadow-[0_30px_70px_-35px_rgba(0,0,0,0.45)]`}
        >
          {/* ROLAGEM SOMENTE QUANDO NECESSÁRIA */}
          <div className="w-full overflow-x-auto">
            <div className="w-full min-w-[872px] sm:min-w-[920px] lg:min-w-0">
              {/* CABEÇALHO DOS PLANOS */}
              <div className={gridCols}>
                <div
                  className={`${stickyCol} flex flex-col justify-end border-b border-white/[0.08] bg-[#111111] p-4 sm:p-5`}
                >
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#ffd400]">
                    {t.plansLabel}
                  </span>
                  <h3 className="mt-2 text-base font-medium text-[#fafafa]">
                    {t.whatsIncluded}
                  </h3>
                </div>

                {plans.map((plan) => (
                  <div
                    key={plan.name}
                    className={`flex min-w-0 flex-col border-b border-l border-white/[0.08] p-4 ${
                      plan.featured ? "bg-[#ffd400]/[0.07]" : ""
                    }`}
                  >
                    <div className="mb-3 flex min-h-6 items-center justify-center">
                      {plan.featured && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)] px-3 py-1 text-[10px] font-semibold tracking-wide text-[#0c0c0c] shadow-[0_6px_18px_rgba(0,0,0,0.3)]">
                          <Sparkles size={12} />
                          {t.featured}
                        </span>
                      )}
                    </div>

                    <h3 className="break-words text-base font-semibold tracking-tight text-[#fafafa] sm:text-lg">
                      {plan.name}
                    </h3>

                    <p className="mt-1.5 min-h-10 break-words text-xs leading-5 text-[#9e9e9e]">
                      {plan.description}
                    </p>

                    <PlanPrice price={plan.price} />

                    <div className="mt-5">
                      <PlanButton
                        plan={plan}
                        label={plan.price ? t.start : t.requestProposal}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* LINHAS COMPARATIVAS */}
              {rows.map((row, index) => {
                const rowBg = index % 2 === 0 ? "bg-white/[0.04]" : "bg-[#111111]";

                return (
                  <div key={row.label} className={`${gridCols} ${rowBg}`}>
                    <div
                      className={`${stickyCol} ${rowBg} flex min-h-[54px] min-w-0 items-center border-b border-white/[0.06] px-3 py-2.5 sm:px-5`}
                    >
                      {row.href ? (
                        <Link
                          href={href(row.href)}
                          className="break-words text-xs font-medium leading-5 text-[#fafafa] underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#ffd400] hover:decoration-white sm:text-[13px]"
                        >
                          {row.label}
                        </Link>
                      ) : (
                        <span className="break-words text-xs font-medium leading-5 text-[#fafafa] sm:text-[13px]">
                          {row.label}
                        </span>
                      )}
                    </div>

                    {row.values.map((value, i) => (
                      <div
                        key={`${row.label}-${i}`}
                        className={`min-w-0 border-b border-l border-white/[0.06] ${
                          i === featuredIndex ? "bg-[#ffd400]/[0.05]" : ""
                        }`}
                      >
                        <ComparisonCell value={value} />
                      </div>
                    ))}
                  </div>
                );
              })}

              {/* BOTÕES FINAIS */}
              <div className={gridCols}>
                <div className={`${stickyCol} flex items-center bg-[#111111] p-3 sm:p-5`}>
                  <span className="text-xs leading-5 text-[#9e9e9e]">
                    {t.whichPlan}
                  </span>
                </div>

                {plans.map((plan) => (
                  <div
                    key={`footer-${plan.name}`}
                    className={`min-w-0 border-l border-white/[0.08] p-3 ${
                      plan.featured ? "bg-[#ffd400]/[0.07]" : ""
                    }`}
                  >
                    <PlanButton plan={plan} label={t.talkPlan} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* AVISO */}
        <div
          data-fade
          className={`${sc.fade} mx-auto mt-6 flex max-w-4xl items-start gap-3 rounded-xl border border-white/10 bg-[#111111]/70 px-5 py-4`}
        >
          <Info size={18} className="mt-0.5 shrink-0 text-[#ffd400]" />

          <p className="text-xs leading-6 text-[#9e9e9e] sm:text-sm">
            <strong className="font-medium text-[#fafafa]">
              {t.adsTitle}
            </strong>{" "}
            {t.adsText}
          </p>
        </div>

        {/* CHAMADA FINAL */}
        <div data-fade className={`${sc.fade} mt-8 text-center`}>
          <p className="text-sm text-[#9e9e9e]">
            {t.doubts}
          </p>

          <WhatsAppLink
            source="precos_ajuda"
            className="mt-5 inline-flex items-center gap-3 rounded-full bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)] px-7 py-3.5 text-sm font-semibold text-[#0c0c0c]! transition-all hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_0_30px_rgba(0,0,0,0.3)]"
          >
            {t.talk}
            <ArrowUpRight size={17} />
          </WhatsAppLink>
        </div>
      </div>
    </section>
  );
}
