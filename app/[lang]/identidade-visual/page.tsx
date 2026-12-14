import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";

import IdentidadeContent from "@/app/components/identidade/IdentidadeContent";
import { IDV_FAQS, IDV_PAGE } from "@/app/components/identidade/data";
import { getLang } from "@/app/i18n-server";
import { defaultLocale } from "@/app/i18n";
import { SITE_NAME, breadcrumbSchema, faqSchema, jsonLd, serviceSchema } from "@/app/seo";

/**
 * /identidade-visual: página de conteúdo e conversão da identidade visual.
 * Só em português: /en/... e /es/... dão 404. Fica no sitemap (só a versão pt).
 */
const TITLE = "Identidade visual para pequenos negócios | FORX Digital";
const DESCRIPTION =
  "Logo, cores, fontes e padrão para posts criados para o seu negócio passar confiança, ser lembrado e vender mais. Aplicação no site e no Google Meu Negócio.";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  if (lang !== defaultLocale) return {};

  return {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: IDV_PAGE },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: SITE_NAME,
      url: IDV_PAGE,
      title: TITLE,
      description: DESCRIPTION,
    },
    twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  };
}

export default async function IdentidadeVisualPage() {
  const lang = await getLang();
  // Página só em português: /en/... e /es/... levam para a versão em português.
  if (lang !== defaultLocale) permanentRedirect(IDV_PAGE);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd([
          serviceSchema({ lang, name: "Identidade visual", description: DESCRIPTION, path: IDV_PAGE }),
          breadcrumbSchema(lang, [{ name: "Identidade visual", path: IDV_PAGE }]),
          faqSchema(IDV_FAQS),
        ])}
      />
      <IdentidadeContent />
    </>
  );
}
