import type { Metadata } from "next";

import MegaMenu from "@/app/components/MegaMenu";
import WhatsAppFloat from "@/app/components/WhatsAppFloat";
import SystemCard from "@/app/components/cases/SystemCard";
import SistemaFaturamento from "@/app/components/SistemaFaturamento";
import SistemaProdutos from "@/app/components/SistemaProdutos";
import Scenes from "@/app/components/scenes/Scenes";
import SmallFooter from "@/app/components/scenes/SmallFooter";
import { SceneEffectsRoot } from "@/app/components/scenes/blocks";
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
}> = {
  pt: {
    title: "Sistema FORX: CRM, Agenda Online e WhatsApp",
    description:
      "Sistema FORX nas versões FORX Pro e FORX Clínica: agenda online pelo link, lembretes automáticos no WhatsApp, pagamentos por Pix, boleto e cartão pelo Asaas, CRM e relatórios.",
    name: "Sistema FORX",
    eyebrow: "SISTEMA FORX",
    hero: ["Agenda e lembretes", "automáticos."],
    lead: "Sistema próprio da FORX para negócios que trabalham com horário marcado: o cliente agenda pelo link, você aprova e ele recebe o lembrete no WhatsApp.",
  },
  en: {
    title: "FORX System: CRM, Online Booking and WhatsApp",
    description:
      "The FORX System in FORX Pro and FORX Clínica editions: online booking by link, automatic WhatsApp reminders, Pix, boleto and card payments by Asaas, CRM and reports.",
    name: "FORX System",
    eyebrow: "FORX SYSTEM",
    hero: ["Automatic booking", "and reminders."],
    lead: "FORX's own system for appointment-based businesses: the customer books through the link, you approve and they get the reminder on WhatsApp.",
  },
  es: {
    title: "Sistema FORX: CRM, Agenda Online y WhatsApp",
    description:
      "Sistema FORX en las versiones FORX Pro y FORX Clínica: agenda online por enlace, recordatorios automáticos por WhatsApp, pagos por Pix, boleto y tarjeta con Asaas, CRM e informes.",
    name: "Sistema FORX",
    eyebrow: "SISTEMA FORX",
    hero: ["Agenda y recordatorios", "automáticos."],
    lead: "Sistema propio de FORX para negocios con cita previa: el cliente agenda por el enlace, tú apruebas y él recibe el recordatorio por WhatsApp.",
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

      <Scenes
        compact
        eyebrow={t.eyebrow}
        heroTitle={[{ text: t.hero[0] }, { br: true }, { text: t.hero[1], hl: true }]}
        description={t.lead}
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
      </SceneEffectsRoot>

      <SmallFooter />

      <WhatsAppFloat />
    </main>
  );
}
