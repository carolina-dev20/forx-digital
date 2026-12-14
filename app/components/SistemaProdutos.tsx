"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Stethoscope,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

import { BlockHead, d } from "./scenes/blocks";
import s from "./scenes/scenes.module.css";
import { useHref, useLang } from "./LangProvider";
import WhatsAppLink from "./WhatsAppLink";
import type { Dict } from "../i18n";

/**
 * Home: o sistema de CRM e gestão da FORX nas duas versões (FORX Pro e FORX Clínica).
 * Textos tirados da própria plataforma (forx-platform, src/config/brands.ts).
 * Se os recursos mudarem lá, atualize aqui também.
 */

type Produto = {
  slug: "pro" | "clinica";
  icon: LucideIcon;
  name: string;
  tagline: string;
  description: string;
  audience: string;
  features: string[];
  cta: string;
  message: string;
};

const TEXT: Dict<{
  label: string;
  title: [string, string];
  lead: string;
  forWhom: string;
  more: string;
  produtos: Produto[];
}> = {
  pt: {
    label: "SISTEMA FORX",
    title: ["Um CRM para cada tipo de negócio:", "FORX Pro e FORX Clínica."],
    lead: "Clientes, agenda, financeiro e lembretes no WhatsApp num só lugar. Escolha a versão feita para o seu segmento.",
    forWhom: "Para quem é",
    more: "Veja como o Sistema FORX pode aumentar seu faturamento",
    produtos: [
      {
        slug: "pro",
        icon: BriefcaseBusiness,
        name: "FORX Pro",
        tagline: "Sua empresa no controle, do primeiro contato ao caixa.",
        description: "Gestão para comércio e prestadores de serviços: clientes, vendas, agenda e financeiro num só lugar.",
        audience: "Oficinas, funilarias, lava-rápidos, lojas, salões de cabeleireiro, nail designers e prestadores de serviço.",
        features: [
          "Clientes e funil de vendas",
          "Agenda de compromissos e serviços",
          "Financeiro, fluxo de caixa e DRE",
          "Pagamentos por Pix, boleto e cartão pelo Asaas",
          "Lembretes e automações no WhatsApp",
          "Relatórios e indicadores do negócio",
        ],
        cta: "Quero conhecer o FORX Pro",
        message: "Oi! Vim pelo site e quero conhecer o FORX Pro.",
      },
      {
        slug: "clinica",
        icon: Stethoscope,
        name: "FORX Clínica",
        tagline: "Mais tempo para cuidar. Menos tempo com a administração.",
        description: "Gestão para clínicas e consultórios: pacientes, agenda de atendimentos e financeiro.",
        audience: "Clínicas médicas e odontológicas, consultórios, psicólogos, estética, terapias e estúdios de fitness, yoga e pilates.",
        features: [
          "Cadastro de pacientes e histórico de atendimentos",
          "Agenda por profissional e sala, com confirmação",
          "Procedimentos com valor e duração",
          "Financeiro com receitas de atendimentos e taxa de falta",
          "Pagamentos por Pix, boleto e cartão pelo Asaas",
          "Lembretes de consulta pelo WhatsApp",
        ],
        cta: "Quero conhecer o FORX Clínica",
        message: "Oi! Vim pelo site e quero conhecer o FORX Clínica.",
      },
    ],
  },
  en: {
    label: "FORX SYSTEM",
    title: ["A CRM for each type of business:", "FORX Pro and FORX Clinic."],
    lead: "Customers, schedule, finances and WhatsApp reminders in one place. Choose the version built for your field.",
    forWhom: "Who it is for",
    more: "See how the FORX System can increase your revenue",
    produtos: [
      {
        slug: "pro",
        icon: BriefcaseBusiness,
        name: "FORX Pro",
        tagline: "Your business under control, from first contact to cash flow.",
        description: "Management for retail and service providers: customers, sales, schedule and finances in one place.",
        audience: "Auto repair and body shops, car washes, stores, hair salons, nail designers and service providers.",
        features: [
          "Customers and sales pipeline",
          "Schedule for appointments and services",
          "Finances, cash flow and income statement",
          "Pix, boleto and card payments by Asaas",
          "WhatsApp reminders and automations",
          "Business reports and metrics",
        ],
        cta: "I want to know FORX Pro",
        message: "Hi! I came from the website and I want to know FORX Pro.",
      },
      {
        slug: "clinica",
        icon: Stethoscope,
        name: "FORX Clinic",
        tagline: "More time to care. Less time on admin.",
        description: "Management for clinics and practices: patients, appointment schedule and finances.",
        audience: "Medical and dental clinics, private practices, psychologists, aesthetics, therapies, and fitness, yoga and Pilates studios.",
        features: [
          "Patient records and appointment history",
          "Schedule by professional and room, with confirmation",
          "Procedures with price and duration",
          "Finances with appointment revenue and no-show fee",
          "Pix, boleto and card payments by Asaas",
          "Appointment reminders via WhatsApp",
        ],
        cta: "I want to know FORX Clinic",
        message: "Hi! I came from the website and I want to know FORX Clinic.",
      },
    ],
  },
  es: {
    label: "SISTEMA FORX",
    title: ["Un CRM para cada tipo de negocio:", "FORX Pro y FORX Clínica."],
    lead: "Clientes, agenda, finanzas y recordatorios por WhatsApp en un solo lugar. Elige la versión hecha para tu rubro.",
    forWhom: "Para quién es",
    more: "Mira cómo el Sistema FORX puede aumentar tu facturación",
    produtos: [
      {
        slug: "pro",
        icon: BriefcaseBusiness,
        name: "FORX Pro",
        tagline: "Tu empresa bajo control, del primer contacto a la caja.",
        description: "Gestión para comercio y prestadores de servicios: clientes, ventas, agenda y finanzas en un solo lugar.",
        audience: "Talleres mecánicos y de chapa, lavaderos de autos, tiendas, peluquerías, manicuristas y prestadores de servicios.",
        features: [
          "Clientes y embudo de ventas",
          "Agenda de citas y servicios",
          "Finanzas, flujo de caja y estado de resultados",
          "Pagos por Pix, boleto y tarjeta con Asaas",
          "Recordatorios y automatizaciones por WhatsApp",
          "Informes e indicadores del negocio",
        ],
        cta: "Quiero conocer FORX Pro",
        message: "¡Hola! Vengo del sitio web y quiero conocer FORX Pro.",
      },
      {
        slug: "clinica",
        icon: Stethoscope,
        name: "FORX Clínica",
        tagline: "Más tiempo para cuidar. Menos tiempo con la administración.",
        description: "Gestión para clínicas y consultorios: pacientes, agenda de atenciones y finanzas.",
        audience: "Clínicas médicas y odontológicas, consultorios, psicólogos, estética, terapias y estudios de fitness, yoga y pilates.",
        features: [
          "Registro de pacientes e historial de atenciones",
          "Agenda por profesional y sala, con confirmación",
          "Procedimientos con precio y duración",
          "Finanzas con ingresos por atención y tarifa por inasistencia",
          "Pagos por Pix, boleto y tarjeta con Asaas",
          "Recordatorios de cita por WhatsApp",
        ],
        cta: "Quiero conocer FORX Clínica",
        message: "¡Hola! Vengo del sitio web y quiero conocer FORX Clínica.",
      },
    ],
  },
};

/**
 * showPageLink: botão para /sistema-forx (desligado na própria página do sistema).
 * message: mensagem do WhatsApp para os dois produtos (a home usa a mensagem dela).
 */
export default function SistemaProdutos({
  showPageLink = true,
  message,
}: {
  showPageLink?: boolean;
  message?: string;
}) {
  const lang = useLang();
  const href = useHref();
  const t = TEXT[lang];

  return (
    <section id="crm-forx" className={`${s.block} scroll-mt-20`} data-tone="light">
      {/* Âncora antiga desta posição (seção "Nosso processo"). */}
      <span id="processo" className="block h-0 scroll-mt-24" aria-hidden="true" />

      <BlockHead
        label={t.label}
        title={[{ text: t.title[0] }, { br: true }, { text: t.title[1], hl: true }]}
        lead={t.lead}
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {t.produtos.map(({ slug, icon: Icon, ...p }, index) => (
          <article
            key={slug}
            id={slug === "pro" ? "forx-pro" : "forx-clinica"}
            className={`${s.fade} scroll-mt-24 flex flex-col rounded-[22px] border border-[var(--panel-line)] bg-[var(--card)] p-6 sm:p-8`}
            data-fade
            style={d(0.08 * index)}
          >
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#3b0764] text-white">
                <Icon size={22} aria-hidden="true" />
              </span>
              <h3 className="text-[26px] font-medium tracking-[-0.02em] text-[var(--fg)]">{p.name}</h3>
            </div>

            <p className="mt-5 text-[17px] font-medium leading-7 text-[var(--hl)]">{p.tagline}</p>
            <p className="mt-2 text-[15px] leading-7 text-[var(--fg-2)]">{p.description}</p>

            <ul className="mt-6 grid gap-3">
              {p.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-[15px] text-[var(--fg)]">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#3b0764] text-white">
                    <Check size={12} strokeWidth={3} aria-hidden="true" />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-xl bg-[var(--card-2)] px-4 py-3">
              <p className="text-xs font-semibold tracking-[0.12em] text-[var(--hl)] uppercase">{t.forWhom}</p>
              <p className="mt-1 text-sm leading-6 text-[var(--fg-2)]">{p.audience}</p>
            </div>

            <div className="mt-auto pt-7">
              <WhatsAppLink
                source={`sistema_${slug}`}
                message={message ?? p.message}
                className="inline-flex items-center gap-2 rounded-full bg-[#1a1238] px-5 py-3 text-sm font-semibold text-white! transition-colors hover:bg-[#3b0764]"
              >
                {p.cta}
                <ArrowUpRight size={16} aria-hidden="true" />
              </WhatsAppLink>
            </div>
          </article>
        ))}
      </div>

      {showPageLink && (
        <div className={`${s.fade} mt-8`} data-fade>
          <Link
            href={href("/sistema-forx#faturamento")}
            className="inline-flex items-center gap-2 rounded-full border border-[#3b0764]/25 px-6 py-3.5 text-sm font-semibold text-[#3b0764]! transition-colors hover:border-[#3b0764] hover:bg-[#3b0764]/[0.06]"
          >
            <TrendingUp size={17} aria-hidden="true" />
            {t.more}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      )}
    </section>
  );
}
