import type { Metadata, Viewport } from "next";
import { Inter_Tight } from "next/font/google";
import { notFound } from "next/navigation";

import CookieConsent from "@/app/components/CookieConsent";
import Analytics from "@/app/components/analytics/Analytics";
import EnderecoLimpo from "@/app/components/EnderecoLimpo";
import LangProvider from "@/app/components/LangProvider";
import WhatsAppModal from "@/app/components/WhatsAppModal";
import s from "@/app/components/scenes/scenes.module.css";
import "@/app/globals.css";
import { hasLocale, htmlLang, locales, ogLocale, type Dict } from "@/app/i18n";
import { SITE_NAME, SITE_URL } from "@/app/seo";

// Inter Tight: fonte única do site (400/500/600/700), hospedada pelo next/font
const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/** Gera as páginas em português, inglês e espanhol. */
export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const DEFAULT_TITLE: Dict<string> = {
  pt: "FORX Digital | Sites, Google Meu Negócio e Agenda Online",
  en: "FORX Digital | Websites, Google Business Profile and Online Booking",
  es: "FORX Digital | Sitios web, Perfil de Google y Agenda Online",
};

const DEFAULT_DESCRIPTION: Dict<string> = {
  pt: "Sites, Google Meu Negócio, anúncios e o Sistema FORX com agenda online, CRM e lembretes no WhatsApp. Planos a partir de R$ 195/mês.",
  en: "Websites, Google Business Profile, ads and the FORX System with online booking, CRM and WhatsApp reminders. Plans from R$ 195/month.",
  es: "Sitios web, Perfil de Empresa en Google, anuncios y el Sistema FORX con agenda online, CRM y recordatorios por WhatsApp. Planes desde R$ 195/mes.",
};

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};

  return {
    metadataBase: new URL(SITE_URL),

    title: {
      default: DEFAULT_TITLE[lang],
      template: "%s | FORX Digital",
    },

    description: DEFAULT_DESCRIPTION[lang],

    applicationName: SITE_NAME,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    category: "technology",

    // Padrão das prévias; cada página define título, descrição e endereço próprios.
    openGraph: {
      type: "website",
      locale: ogLocale[lang],
      siteName: SITE_NAME,
      title: DEFAULT_TITLE[lang],
      description: DEFAULT_DESCRIPTION[lang],
    },

    twitter: {
      card: "summary_large_image",
      title: DEFAULT_TITLE[lang],
      description: DEFAULT_DESCRIPTION[lang],
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },

    // Evita que números do texto virem links de telefone automaticamente no iPhone.
    formatDetection: { telephone: false },

    icons: {
      icon: "/favicon.png",
      shortcut: "/favicon.png",
      apple: "/apple-icon.png",
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#0c0c0c",
};

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html
      lang={htmlLang[lang]}
      className={`${interTight.variable} h-full antialiased`}
    >
      {/* Tema escuro em todo o site (o mesmo visual do topo da home): veja .dark em scenes.module.css. */}
      <body className={`min-h-full flex flex-col ${s.dark}`} data-theme="dark">
        <LangProvider lang={lang}>
          {children}
          {/*
            MEDIÇÃO (IDs nas variáveis de ambiente, veja .env.example)
            - Analytics: GA4 (Consent Mode v2), e, após "Aceitar" no aviso de cookies,
              Google Ads, Pixel da Meta e Microsoft Clarity. Também guarda as UTMs da visita.
            - Leads: todo botão de WhatsApp usa o componente WhatsAppLink, que chama
              trackLead (app/lib/track.ts) no clique.
          */}
          <Analytics />
          <EnderecoLimpo />
          <WhatsAppModal />
          <CookieConsent />
        </LangProvider>
      </body>
    </html>
  );
}
