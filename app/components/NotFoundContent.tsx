"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import MegaMenu from "@/app/components/MegaMenu";
import SiteFooter from "@/app/components/SiteFooter";
import WhatsAppFloat from "@/app/components/WhatsAppFloat";
import { useHref, useLang } from "@/app/components/LangProvider";
import SplitHero from "@/app/components/scenes/SplitHero";
import s from "@/app/components/scenes/scenes.module.css";
import type { Dict } from "@/app/i18n";

/**
 * 404 com o visual do site: quem cai num link antigo ou errado
 * continua com o menu, o WhatsApp e atalhos para as páginas principais.
 */
const TEXT: Dict<{
  eyebrow: string;
  title: [string, string];
  description: string;
  primary: string;
  secondary: string;
  message: string;
  linksTitle: string;
  links: [string, string][];
}> = {
  pt: {
    eyebrow: "PÁGINA NÃO ENCONTRADA",
    title: ["Esta página não existe,", "mas a FORX está aqui."],
    description: "O endereço pode ter mudado ou sido digitado errado. Fale com a gente pelo WhatsApp ou escolha um dos caminhos ao lado.",
    primary: "Falar com a FORX",
    secondary: "Ir para o início",
    message: "Oi! Vim pelo site da FORX e quero conversar.",
    linksTitle: "Páginas mais procuradas",
    links: [
      ["Criação de sites", "/criacao-de-sites"],
      ["Google Meu Negócio", "/google-meu-negocio"],
      ["Sistema FORX", "/sistema-forx"],
      ["Tráfego pago", "/trafego-pago"],
      ["Preços e planos", "/precos"],
    ],
  },
  en: {
    eyebrow: "PAGE NOT FOUND",
    title: ["This page doesn't exist,", "but FORX is here."],
    description: "The address may have changed or been mistyped. Talk to us on WhatsApp or pick one of the paths on the side.",
    primary: "Talk to FORX",
    secondary: "Go to the home page",
    message: "Hi! I came from the FORX website and I want to talk.",
    linksTitle: "Most visited pages",
    links: [
      ["Website design", "/criacao-de-sites"],
      ["FORX System", "/sistema-forx"],
      ["Paid advertising", "/trafego-pago"],
      ["Social media", "/redes-sociais"],
      ["Pricing", "/precos"],
    ],
  },
  es: {
    eyebrow: "PÁGINA NO ENCONTRADA",
    title: ["Esta página no existe,", "pero FORX está aquí."],
    description: "La dirección puede haber cambiado o estar mal escrita. Háblanos por WhatsApp o elige uno de los caminos al lado.",
    primary: "Hablar con FORX",
    secondary: "Ir al inicio",
    message: "¡Hola! Vengo del sitio de FORX y quiero conversar.",
    linksTitle: "Páginas más visitadas",
    links: [
      ["Creación de sitios web", "/criacao-de-sites"],
      ["Sistema FORX", "/sistema-forx"],
      ["Publicidad digital", "/trafego-pago"],
      ["Redes sociales", "/redes-sociais"],
      ["Precios y planes", "/precos"],
    ],
  },
};

export default function NotFoundContent() {
  const lang = useLang();
  const href = useHref();
  const t = TEXT[lang];

  return (
    <main className={s.main}>
      <MegaMenu />

      <SplitHero
        eyebrow={t.eyebrow}
        title={{ before: t.title[0], highlight: t.title[1] }}
        description={t.description}
        primary={{ label: t.primary, whatsapp: { source: "404_whatsapp", message: t.message } }}
        secondary={{ label: t.secondary, href: href("/") }}
        aside={
          <nav
            aria-label={t.linksTitle}
            className="rounded-[22px] border border-[#1a1238]/10 bg-white p-5 shadow-[0_14px_40px_rgba(26,18,56,.1)]"
          >
            <p className="px-2 text-[19px] font-semibold tracking-[-0.02em] text-[#1a1238]">{t.linksTitle}</p>
            <ul className="mt-3 grid gap-1">
              {t.links.map(([label, path]) => (
                <li key={path}>
                  <Link
                    // Google Meu Negócio só existe em português (mesmo endereço em todos os idiomas).
                    href={path === "/google-meu-negocio" ? path : href(path)}
                    className="group flex items-center justify-between rounded-xl px-2 py-3 text-[15px] font-medium text-[#1a1238] transition-colors hover:bg-[#7942E8]/[0.06] hover:text-[#7942E8]"
                  >
                    {label}
                    <ArrowUpRight size={16} className="text-black/30 group-hover:text-[#7942E8]" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        }
      />

      <SiteFooter />

      <WhatsAppFloat source="404_flutuante" message={t.message} />
    </main>
  );
}
