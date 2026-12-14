import type { Metadata } from "next";

import MegaMenu from "@/app/components/MegaMenu";
import PricingSection from "@/app/components/PricingSection";
import WhatsAppFloat from "@/app/components/WhatsAppFloat";
import Scenes from "@/app/components/scenes/Scenes";
import SmallFooter from "@/app/components/scenes/SmallFooter";
import { BlockHead, CtaGlow, FaqList, SceneEffectsRoot } from "@/app/components/scenes/blocks";
import s from "@/app/components/scenes/scenes.module.css";
import { getLang } from "@/app/i18n-server";
import type { Dict } from "@/app/i18n";
import { breadcrumbSchema, faqSchema, jsonLd, pageMetadata } from "@/app/seo";
import { SHOW_PRECOS_FAQ, answeredFaqs, precosFaqs } from "./faqs";

const PATH = "/precos";

const TEXT: Dict<{
  title: string;
  description: string;
  crumb: string;
  eyebrow: string;
  hero: [string, string];
  lead: string;
  faqLabel: string;
  faqTitle: string;
  ctaLabel: string;
  ctaTitle: [string, string];
  ctaText: string;
  ctaButton: string;
  whatsapp: string;
}> = {
  pt: {
    title: "Preços e Planos: Site, Sistema e Tráfego",
    description:
      "Compare os planos da FORX Digital: site, Google Meu Negócio, Sistema FORX com agenda online e tráfego pago, a partir de R$ 195/mês.",
    crumb: "Preços e Planos",
    eyebrow: "PLANOS FORX DIGITAL",
    hero: ["Escolha o plano ideal", "para o seu negócio."],
    lead: "Compare site, sistema e tráfego pago em cada plano e descubra quais soluções fazem sentido para o momento da sua empresa.",
    faqLabel: "PERGUNTAS FREQUENTES",
    faqTitle: "Dúvidas sobre os planos",
    ctaLabel: "AINDA NA DÚVIDA?",
    ctaTitle: ["A gente ajuda a escolher", "o plano certo."],
    ctaText: "Conte como é o seu negócio e a FORX indica o plano que faz sentido para o seu momento, sem compromisso.",
    ctaButton: "Me ajude a escolher",
    whatsapp: "Oi! Vim pela página de preços e quero ajuda para escolher o plano certo.",
  },
  en: {
    title: "Pricing and Plans: Website, System and Ads",
    description:
      "Compare FORX Digital's plans: website, Google Business Profile, the FORX System with online booking, and paid ads, from R$ 195/month.",
    crumb: "Pricing",
    eyebrow: "FORX DIGITAL PLANS",
    hero: ["Choose the right plan", "for your business."],
    lead: "Compare website, system and paid ads in each plan and find the solutions that make sense for where your company is right now.",
    faqLabel: "FAQ",
    faqTitle: "Questions about the plans",
    ctaLabel: "STILL UNSURE?",
    ctaTitle: ["We'll help you pick", "the right plan."],
    ctaText: "Tell us about your business and FORX will recommend the plan that fits where you are now, with no commitment.",
    ctaButton: "Help me choose",
    whatsapp: "Hi! I came from the pricing page and I'd like help choosing the right plan.",
  },
  es: {
    title: "Precios y Planes: Sitio Web, Sistema y Publicidad",
    description:
      "Compara los planes de FORX Digital: sitio web, Perfil de Empresa en Google, Sistema FORX con agenda online y publicidad pagada, desde R$ 195/mes.",
    crumb: "Precios y Planes",
    eyebrow: "PLANES FORX DIGITAL",
    hero: ["Elige el plan ideal", "para tu negocio."],
    lead: "Compara sitio web, sistema y publicidad pagada en cada plan y descubre qué soluciones tienen sentido para el momento de tu empresa.",
    faqLabel: "PREGUNTAS FRECUENTES",
    faqTitle: "Dudas sobre los planes",
    ctaLabel: "¿AÚN CON DUDAS?",
    ctaTitle: ["Te ayudamos a elegir", "el plan correcto."],
    ctaText: "Cuéntanos cómo es tu negocio y FORX te indica el plan que tiene sentido para tu momento, sin compromiso.",
    ctaButton: "Ayúdame a elegir",
    whatsapp: "¡Hola! Vengo de la página de precios y quiero ayuda para elegir el plan correcto.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const t = TEXT[lang];
  return pageMetadata({ lang, title: t.title, description: t.description, path: PATH });
}

export default async function PrecosPage() {
  const lang = await getLang();
  const t = TEXT[lang];
  // FAQ: oculta até SHOW_PRECOS_FAQ = true; só entram perguntas já respondidas.
  const faqs = SHOW_PRECOS_FAQ ? answeredFaqs(precosFaqs[lang]) : [];
  const breadcrumb = breadcrumbSchema(lang, [{ name: t.crumb, path: PATH }]);

  return (
    <main className={s.main}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(faqs.length > 0 ? [breadcrumb, faqSchema(faqs)] : breadcrumb)}
      />

      <MegaMenu />

      {/* TOPO: branco com brilho roxo e título revelado */}
      <Scenes
        compact
        eyebrow={t.eyebrow}
        heroTitle={[{ text: t.hero[0] }, { br: true }, { text: t.hero[1], hl: true }]}
        description={t.lead}
      />

      {/* TABELA DE PLANOS EM ROXO-CLARO */}
      <SceneEffectsRoot className={`${s.scenes} ${s.lightPanel}`}>
        <PricingSection />

        {/* PERGUNTAS FREQUENTES (abaixo da tabela) */}
        {faqs.length > 0 && (
          <section id="perguntas" className={`${s.block} scroll-mt-20`} data-tone="light">
            <BlockHead label={t.faqLabel} title={[{ text: t.faqTitle }]} />
            <FaqList faqs={faqs} />
          </section>
        )}

        {/* CHAMADA FINAL */}
        <CtaGlow
          label={t.ctaLabel}
          title={[{ text: t.ctaTitle[0] }, { br: true }, { text: ` ${t.ctaTitle[1]}` }]}
          text={t.ctaText}
          button={{ label: t.ctaButton, whatsapp: { source: "precos_final", message: t.whatsapp } }}
        />
      </SceneEffectsRoot>

      <SmallFooter />

      <WhatsAppFloat source="precos_flutuante" message={t.whatsapp} />
    </main>
  );
}
