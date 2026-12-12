import type { Metadata } from "next";

import HomeContent from "./HomeContent";
import { homeFaqs } from "./home-faqs";
import { getLang } from "@/app/i18n-server";
import type { Dict } from "@/app/i18n";
import {
  faqSchema,
  jsonLd,
  organizationSchema,
  pageMetadata,
  websiteSchema,
} from "@/app/seo";

const META: Dict<{ title: string; description: string }> = {
  pt: {
    title: "Sites, Google Meu Negócio e Agenda Online | FORX Digital",
    description:
      "Sites, Google Meu Negócio, identidade visual, anúncios e o Sistema FORX com agenda online, CRM e lembretes no WhatsApp. Planos a partir de R$ 195/mês.",
  },
  en: {
    title: "Websites, Google Business Profile and Online Booking | FORX Digital",
    description:
      "Websites, Google Business Profile, ads and the FORX System with online booking, CRM and WhatsApp reminders. Plans from R$ 195/month.",
  },
  es: {
    title: "Sitios web, Perfil de Google y Agenda Online | FORX Digital",
    description:
      "Sitios web, Perfil de Empresa en Google, anuncios y el Sistema FORX con agenda online, CRM y recordatorios por WhatsApp. Planes desde R$ 195/mes.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return pageMetadata({ lang, ...META[lang], path: "/", absoluteTitle: true });
}

export default async function Home() {
  const lang = await getLang();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd([
          organizationSchema(lang),
          websiteSchema(lang),
          faqSchema(homeFaqs[lang]),
        ])}
      />
      <HomeContent />
    </>
  );
}
