import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";

import { defaultLocale } from "@/app/i18n";
import { faqSchema, jsonLd } from "@/app/seo";
import { getNicho, nichos } from "@/data/nichos";
import LpContent from "./LpContent";

/**
 * Landing pages por nicho para anúncios: /lp/saloes, /lp/psicologos...
 * - Só em português (/en/lp/... e /es/lp/... dão 404).
 * - noindex: o conteúdo se parece com o da home; ficam fora do sitemap.
 */
type Props = { params: Promise<{ lang: string; nicho: string }> };

/**
 * Sem validação de "navegação instantânea": as landing pages são abertas direto pelos
 * anúncios (não por links do site) e já são pré-geradas para cada nicho.
 */
export const instant = false;

export async function generateStaticParams() {
  return nichos.map((n) => ({ nicho: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, nicho } = await params;
  const data = lang === defaultLocale ? getNicho(nicho) : undefined;
  if (!data) return {};

  return {
    title: data.metaTitle,
    description: data.metaDescription,
    robots: { index: false, follow: true },
  };
}

export default async function LandingPage({ params }: Props) {
  const { lang, nicho } = await params;
  const data = getNicho(nicho);
  if (!data) notFound();
  // Só em português: /en/lp/... e /es/lp/... levam para a versão em português.
  if (lang !== defaultLocale) permanentRedirect(`/lp/${data.slug}`);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(faqSchema(data.faqs))}
      />
      <LpContent slug={data.slug} />
    </>
  );
}
