import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";

import GmnContent from "@/app/components/gmn/GmnContent";
import { gmnFaqsAnswered } from "@/app/components/gmn/data";
import { getLang } from "@/app/i18n-server";
import { defaultLocale } from "@/app/i18n";
import { SITE_NAME, breadcrumbSchema, faqSchema, jsonLd, serviceSchema } from "@/app/seo";

/**
 * /google-meu-negocio: landing page do Google Meu Negócio (destino dos anúncios).
 * Só em português: /en/... e /es/... dão 404. Fica no sitemap (só a versão pt).
 */
const PATH = "/google-meu-negocio";
const TITLE = "Google Meu Negócio para empresas locais | FORX Digital";
const DESCRIPTION =
  "Apareça no Google Maps com perfil completo, fotos e botão de WhatsApp. Configuração feita por mim, a partir de R$ 195/mês.";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  if (lang !== defaultLocale) return {};

  return {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: PATH },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: SITE_NAME,
      url: PATH,
      title: TITLE,
      description: DESCRIPTION,
    },
    twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  };
}

export default async function GoogleMeuNegocioPage() {
  const lang = await getLang();
  // Página só em português: /en/... e /es/... levam para a versão em português.
  if (lang !== defaultLocale) permanentRedirect(PATH);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd([
          serviceSchema({ lang, name: "Google Meu Negócio", description: DESCRIPTION, path: PATH }),
          breadcrumbSchema(lang, [{ name: "Google Meu Negócio", path: PATH }]),
          faqSchema(gmnFaqsAnswered()),
        ])}
      />
      <GmnContent />
    </>
  );
}
