import type { Metadata } from "next";

import { htmlLang, localizePath, locales, ogLocale, type Dict, type Locale } from "./i18n";

// ==========================================
// DADOS DO SITE (usados em metas, sitemap, robots e schema.org)
// ==========================================

export const SITE_URL = "https://www.forxdigital.com.br";
export const SITE_NAME = "FORX Digital";
export const PHONE = "+55 11 99488-0312";
export const INSTAGRAM = "https://www.instagram.com/forxpdigital";

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/** Endereços da mesma página em cada idioma (hreflang), para o Google. */
export function languageAlternates(path: string): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const lang of locales) languages[htmlLang[lang]] = localizePath(lang, path);
  languages["x-default"] = path;
  return languages;
}

/**
 * Metas de uma página: título, descrição, endereço canônico, versões em outros
 * idiomas e prévias de compartilhamento (Open Graph e Twitter/X).
 * A imagem de compartilhamento vem dos arquivos opengraph-image.tsx.
 */
export function pageMetadata({
  lang,
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  lang: Locale;
  title: string;
  description: string;
  /** Endereço em português, sem prefixo de idioma (ex.: "/precos"). */
  path: string;
  /** true: usa o título exatamente como está (sem "| FORX Digital" no fim). */
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const url = localizePath(lang, path);

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      locale: ogLocale[lang],
      alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocale[l]),
      siteName: SITE_NAME,
      url,
      title: fullTitle,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

// ==========================================
// SCHEMA.ORG (dados estruturados para o Google)
// ==========================================

type Json = Record<string, unknown>;

const ORG_DESCRIPTION: Dict<string> = {
  pt: "Marketing, tecnologia e gestão para pequenos negócios: sites, Google Meu Negócio, identidade visual, anúncios e o Sistema FORX com agenda online, CRM e lembretes no WhatsApp. Atendimento 100% online.",
  en: "Marketing, technology and management for small businesses: websites, Google Business Profile, brand identity, ads and the FORX System with online booking, CRM and WhatsApp reminders. 100% online service.",
  es: "Marketing, tecnología y gestión para pequeños negocios: sitios web, Perfil de Empresa en Google, identidad visual, anuncios y el Sistema FORX con agenda online, CRM y recordatorios por WhatsApp. Atención 100% online.",
};

const ORG_TOPICS: Dict<string[]> = {
  pt: ["Criação de sites", "Landing pages", "Google Meu Negócio", "SEO local", "Identidade visual", "Google Ads", "Meta Ads", "Conteúdo para redes sociais", "Agenda online", "CRM", "Lembretes automáticos no WhatsApp"],
  en: ["Website design", "Landing pages", "Google Business Profile", "Local SEO", "Brand identity", "Google Ads", "Meta Ads", "Social media content", "Online booking", "CRM", "Automatic WhatsApp reminders"],
  es: ["Creación de sitios web", "Landing pages", "Perfil de Empresa en Google", "SEO local", "Identidad visual", "Google Ads", "Meta Ads", "Contenido para redes sociales", "Agenda online", "CRM", "Recordatorios automáticos por WhatsApp"],
};

/** Serviços com página própria (Google Meu Negócio e Identidade visual só existem em português). */
const SERVICES_LABEL: Dict<string> = { pt: "Serviços FORX Digital", en: "FORX Digital services", es: "Servicios FORX Digital" };
const SERVICES: Dict<[string, string][]> = {
  pt: [
    ["Criação de sites e landing pages", "/criacao-de-sites"],
    ["Google Meu Negócio", "/google-meu-negocio"],
    ["Identidade visual", "/identidade-visual"],
    ["Catálogo de produtos com painel para editar", "/catalogo-de-produtos"],
    ["Tráfego pago: Google Ads, Meta Ads e outras plataformas", "/trafego-pago"],
    ["Conteúdo para redes sociais", "/redes-sociais"],
    ["Sistema FORX: agenda online, CRM e lembretes no WhatsApp", "/sistema-forx"],
  ],
  en: [
    ["Websites and landing pages", "/en/criacao-de-sites"],
    ["Google Business Profile", "/google-meu-negocio"],
    ["Brand identity", "/identidade-visual"],
    ["Product catalog with an editing panel", "/en/catalogo-de-produtos"],
    ["Paid advertising: Google Ads, Meta Ads and more", "/en/trafego-pago"],
    ["Social media content", "/en/redes-sociais"],
    ["FORX System: online booking, CRM and WhatsApp reminders", "/en/sistema-forx"],
  ],
  es: [
    ["Sitios web y landing pages", "/es/criacao-de-sites"],
    ["Perfil de Empresa en Google", "/google-meu-negocio"],
    ["Identidad visual", "/identidade-visual"],
    ["Catálogo de productos con panel para editar", "/es/catalogo-de-produtos"],
    ["Publicidad digital: Google Ads, Meta Ads y más", "/es/trafego-pago"],
    ["Contenido para redes sociales", "/es/redes-sociais"],
    ["Sistema FORX: agenda online, CRM y recordatorios por WhatsApp", "/es/sistema-forx"],
  ],
};

/** Empresa: serviço profissional com atendimento online (sede em Guarulhos/SP). */
export const organizationSchema = (lang: Locale): Json => ({
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": ORG_ID,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/icon.png`,
  image: `${SITE_URL}/opengraph-image`,
  description: ORG_DESCRIPTION[lang],
  telephone: PHONE,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Guarulhos",
    addressRegion: "SP",
    addressCountry: "BR",
  },
  sameAs: [INSTAGRAM],
  knowsAbout: ORG_TOPICS[lang],
  priceRange: "A partir de R$ 195/mês",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: SERVICES_LABEL[lang],
    itemListElement: SERVICES[lang].map(([name, path]) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name, url: `${SITE_URL}${path}` },
    })),
  },
});

export const websiteSchema = (lang: Locale): Json => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE_NAME,
  url: `${SITE_URL}${localizePath(lang, "/")}`,
  inLanguage: htmlLang[lang],
  publisher: { "@id": ORG_ID },
});

/** Serviço oferecido pela FORX numa página específica. */
export function serviceSchema({
  lang,
  name,
  description,
  path,
}: {
  lang: Locale;
  name: string;
  description: string;
  path: string;
}): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${SITE_URL}${localizePath(lang, path)}`,
    inLanguage: htmlLang[lang],
    serviceType: name,
    provider: { "@id": ORG_ID },
  };
}

/** Caminho de navegação (Início › Página) mostrado nos resultados do Google. */
const HOME_LABEL: Dict<string> = { pt: "Início", en: "Home", es: "Inicio" };

export function breadcrumbSchema(lang: Locale, items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: HOME_LABEL[lang], path: "/" }, ...items].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${localizePath(lang, item.path)}`,
    })),
  };
}

/** Perguntas frequentes da página. */
export function faqSchema(faqs: { question: string; answer: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

/** Bloco <script type="application/ld+json"> pronto para renderizar. */
export function jsonLd(data: Json | Json[]) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
