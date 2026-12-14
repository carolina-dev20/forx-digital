import type { Metadata } from "next";
import { CalendarCheck } from "lucide-react";

import MegaMenu from "@/app/components/MegaMenu";
import WhatsAppFloat from "@/app/components/WhatsAppFloat";
import SystemCard from "@/app/components/cases/SystemCard";
import SistemaFaturamento from "@/app/components/SistemaFaturamento";
import SistemaProdutos from "@/app/components/SistemaProdutos";
import SplitHero, { HeroPanel } from "@/app/components/scenes/SplitHero";
import SmallFooter from "@/app/components/scenes/SmallFooter";
import { CtaGlow, SceneEffectsRoot } from "@/app/components/scenes/blocks";
import s from "@/app/components/scenes/scenes.module.css";
import { getLang } from "@/app/i18n-server";
import type { Dict } from "@/app/i18n";
import { breadcrumbSchema, jsonLd, pageMetadata, serviceSchema } from "@/app/seo";

const PATH = "/sistema-forx";

const TEXT: Dict<{
  title: string;
  description: string;
  name: string;
  eyebrow: string;
  hero: [string, string];
  lead: string;
  note?: string;
  panel: string[];
  primary: string;
  secondary: string;
  ctaLabel: string;
  ctaTitle: [string, string];
  ctaText: string;
  ctaButton: string;
  whatsapp: string;
}> = {
  pt: {
    title: "Sistema FORX: CRM, Agenda Online e WhatsApp",
    description:
      "Sistema FORX nas versões FORX Pro e FORX Clínica: agenda online pelo link, lembretes automáticos no WhatsApp, pagamentos por Pix, boleto e cartão pelo Asaas, CRM e relatórios.",
    name: "Sistema FORX",
    eyebrow: "FORX CRM",
    hero: ["Transforme oportunidades", "em clientes."],
    lead: "Centralize seus contatos, organize seu processo comercial e acompanhe cada negociação em um só lugar. Converta cliques em leads, leads em oportunidades e oportunidades em vendas.",
    note: "Mais controle. Mais conversões. Mais resultados.",
    panel: ["Agenda online pelo link", "Lembretes automáticos no WhatsApp", "Pagamentos por Pix, boleto e cartão", "CRM e relatórios"],
    primary: "Pedir uma demonstração",
    secondary: "Veja como funciona",
    ctaLabel: "VAMOS CONVERSAR?",
    ctaTitle: ["Veja o Sistema FORX", "funcionando no seu negócio."],
    ctaText: "Peça uma demonstração pelo WhatsApp e descubra qual versão, FORX Pro ou FORX Clínica, combina com a sua rotina.",
    ctaButton: "Quero uma demonstração",
    whatsapp: "Oi! Vim pelo site e quero uma demonstração do Sistema FORX.",
  },
  en: {
    title: "FORX System: CRM, Online Booking and WhatsApp",
    description:
      "The FORX System in FORX Pro and FORX Clínica editions: online booking by link, automatic WhatsApp reminders, Pix, boleto and card payments by Asaas, CRM and reports.",
    name: "FORX System",
    eyebrow: "FORX CRM",
    hero: ["Turn opportunities", "into customers."],
    lead: "Centralize your contacts, organize your sales process, and track every deal in one place. Turn clicks into leads, leads into opportunities, and opportunities into sales.",
    note: "More control. More conversions. More results.",
    panel: ["Online booking by link", "Automatic WhatsApp reminders", "Pix, boleto and card payments", "CRM and reports"],
    primary: "Request a demo",
    secondary: "See how it works",
    ctaLabel: "SHALL WE TALK?",
    ctaTitle: ["See the FORX System", "working in your business."],
    ctaText: "Request a demo on WhatsApp and find out which edition, FORX Pro or FORX Clínica, fits your routine.",
    ctaButton: "I want a demo",
    whatsapp: "Hi! I came from the website and I want a demo of the FORX System.",
  },
  es: {
    title: "Sistema FORX: CRM, Agenda Online y WhatsApp",
    description:
      "Sistema FORX en las versiones FORX Pro y FORX Clínica: agenda online por enlace, recordatorios automáticos por WhatsApp, pagos por Pix, boleto y tarjeta con Asaas, CRM e informes.",
    name: "Sistema FORX",
    eyebrow: "FORX CRM",
    hero: ["Convierte oportunidades", "en clientes."],
    lead: "Centraliza tus contactos, organiza tu proceso comercial y sigue cada negociación en un solo lugar. Convierte clics en leads, leads en oportunidades y oportunidades en ventas.",
    note: "Más control. Más conversiones. Más resultados.",
    panel: ["Agenda online por enlace", "Recordatorios automáticos por WhatsApp", "Pagos por Pix, boleto y tarjeta", "CRM e informes"],
    primary: "Pedir una demostración",
    secondary: "Mira cómo funciona",
    ctaLabel: "¿HABLAMOS?",
    ctaTitle: ["Mira el Sistema FORX", "funcionando en tu negocio."],
    ctaText: "Pide una demostración por WhatsApp y descubre qué versión, FORX Pro o FORX Clínica, encaja con tu rutina.",
    ctaButton: "Quiero una demostración",
    whatsapp: "¡Hola! Vengo del sitio web y quiero una demostración del Sistema FORX.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const t = TEXT[lang];
  return pageMetadata({ lang, title: t.title, description: t.description, path: PATH });
}

export default async function SistemaForxPage() {
  const lang = await getLang();
  const t = TEXT[lang];

  return (
    <main className={s.main}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd([
          breadcrumbSchema(lang, [{ name: t.name, path: PATH }]),
          serviceSchema({ lang, name: t.name, description: t.description, path: PATH }),
        ])}
      />

      <MegaMenu />

      <SplitHero
        eyebrow={t.eyebrow}
        title={{ before: t.hero[0], highlight: t.hero[1] }}
        description={t.lead}
        primary={{ label: t.primary, whatsapp: { source: "sistema_hero", message: t.whatsapp } }}
        secondary={{ label: t.secondary, href: "#como-funciona" }}
        note={t.note}
        aside={
          <HeroPanel
            icon={<CalendarCheck size={22} aria-hidden="true" />}
            title={t.name}
            items={t.panel}
            badge="FORX Pro · FORX Clínica"
          />
        }
      />

      <SceneEffectsRoot className={`${s.scenes} ${s.rest}`}>
        {/* COMO O SISTEMA AJUDA A AUMENTAR O FATURAMENTO */}
        <SistemaFaturamento />

        {/* COMO FUNCIONA O AGENDAMENTO */}
        <section className={s.block} data-tone="light">
          <div className={`${s.fade} max-w-[1180px]`} data-fade>
            <SystemCard />
          </div>
        </section>

        {/* AS DUAS VERSÕES: FORX PRO E FORX CLÍNICA */}
        <SistemaProdutos showPageLink={false} />

        {/* CHAMADA FINAL */}
        <CtaGlow
          label={t.ctaLabel}
          title={[{ text: t.ctaTitle[0] }, { br: true }, { text: ` ${t.ctaTitle[1]}` }]}
          text={t.ctaText}
          button={{ label: t.ctaButton, whatsapp: { source: "sistema_final", message: t.whatsapp } }}
        />
      </SceneEffectsRoot>

      <SmallFooter />

      <WhatsAppFloat source="sistema_flutuante" message={t.whatsapp} />
    </main>
  );
}
