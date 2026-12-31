import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";

import { defaultLocale } from "@/app/i18n";
import { getLang } from "@/app/i18n-server";
import { SITE_NAME, breadcrumbSchema, faqSchema, jsonLd, serviceSchema } from "@/app/seo";
import ClinicasContent from "./ClinicasContent";
import { FAQS, META } from "./content";

/**
 * /clinicas: clínicas odontológicas, de estética e consultórios (destino de anúncios).
 * Só em português: /en/... e /es/... levam para cá. Fica no sitemap (só a versão pt).
 */
const PATH = "/clinicas";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  if (lang !== defaultLocale) return {};

  return {
    title: { absolute: META.title },
    description: META.description,
    alternates: { canonical: PATH },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: SITE_NAME,
      url: PATH,
      title: META.title,
      description: META.description,
    },
    twitter: { card: "summary_large_image", title: META.title, description: META.description },
  };
}

export default async function ClinicasPage() {
  const lang = await getLang();
  if (lang !== defaultLocale) permanentRedirect(PATH);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd([
          serviceSchema({ lang, name: "Marketing e sistema para clínicas", description: META.description, path: PATH }),
          breadcrumbSchema(lang, [{ name: "Clínicas e consultórios", path: PATH }]),
          faqSchema(FAQS),
        ])}
      />
      <ClinicasContent />
    </>
  );
}
