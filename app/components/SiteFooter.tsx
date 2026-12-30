"use client";

import Image from "next/image";
import Link from "next/link";

import { useHref, useLang } from "./LangProvider";
import WhatsAppLink from "./WhatsAppLink";
import CallLink from "@/app/[lang]/empresas/CallLink";
import s from "./scenes/scenes.module.css";
import { PHONE_DISPLAY, type Dict } from "../i18n";
import { INSTAGRAM } from "../seo";

const TEXT: Dict<{
  text: string;
  tagline: string;
  nav: string;
  contact: string;
  /** [rótulo, endereço em português sem prefixo de idioma] */
  links: [string, string][];
  quote: string;
  rights: string;
  privacy: string;
  design: string;
  instagram: string;
}> = {
  pt: {
    text: "Sites, Google Meu Negócio, anúncios e agenda online para negócios locais.",
    tagline: "FORX Digital — Tecnologia, gestão e crescimento.",
    nav: "NAVEGAÇÃO",
    contact: "CONTATO",
    // Google Meu Negócio só existe em português.
    links: [
      ["Serviços", "/#servicos"],
      ["Criação de Sites", "/criacao-de-sites"],
      ["Google Meu Negócio", "/google-meu-negocio"],
      ["Catálogo de Produtos", "/catalogo-de-produtos"],
      ["Tráfego Pago", "/trafego-pago"],
      ["Sistema FORX", "/sistema-forx"],
      ["Preços e Planos", "/precos"],
      ["Para empresas", "/empresas"],
      ["Cases", "/cases"],
    ],
    quote: "Solicitar orçamento ↗",
    rights: "© 2026 FORX Digital. Todos os direitos reservados.",
    privacy: "Política de Privacidade",
    design: "Design & desenvolvimento digital.",
    instagram: "Instagram da FORX Digital",
  },
  en: {
    text: "Websites, Google Business Profile, ads and online booking for local businesses.",
    tagline: "FORX Digital — Technology, management and growth.",
    nav: "NAVIGATION",
    contact: "CONTACT",
    links: [
      ["Services", "/#servicos"],
      ["Website Design", "/criacao-de-sites"],
      ["Product Catalog", "/catalogo-de-produtos"],
      ["Paid Advertising", "/trafego-pago"],
      ["FORX System", "/sistema-forx"],
      ["Pricing", "/precos"],
      ["For companies", "/empresas"],
      ["Case studies", "/cases"],
    ],
    quote: "Request a quote ↗",
    rights: "© 2026 FORX Digital. All rights reserved.",
    privacy: "Privacy Policy",
    design: "Digital design & development.",
    instagram: "FORX Digital on Instagram",
  },
  es: {
    text: "Sitios web, Perfil de Empresa en Google, anuncios y agenda online para negocios locales.",
    tagline: "FORX Digital — Tecnología, gestión y crecimiento.",
    nav: "NAVEGACIÓN",
    contact: "CONTACTO",
    links: [
      ["Servicios", "/#servicos"],
      ["Creación de Sitios Web", "/criacao-de-sites"],
      ["Catálogo de Productos", "/catalogo-de-produtos"],
      ["Publicidad Digital", "/trafego-pago"],
      ["Sistema FORX", "/sistema-forx"],
      ["Precios y Planes", "/precos"],
      ["Para empresas", "/empresas"],
      ["Casos", "/cases"],
    ],
    quote: "Solicitar presupuesto ↗",
    rights: "© 2026 FORX Digital. Todos los derechos reservados.",
    privacy: "Política de Privacidad",
    design: "Diseño y desarrollo digital.",
    instagram: "Instagram de FORX Digital",
  },
};

/** Rodapé completo do site (o mesmo em todas as páginas). */
export default function SiteFooter({
  larguraHome = false,
}: {
  /** Home: rodapé mais baixo, alinhado à largura do conteúdo (1120 px). */
  larguraHome?: boolean;
} = {}) {
  const lang = useLang();
  const href = useHref();
  const t = TEXT[lang];

  return (
    <footer
      className={`${s.scenes} ${s.footBig} ${
        larguraHome
          ? "pt-10! [--gut:max(20px,calc((100%-1072px)/2))]! lg:[--gut:max(24px,calc((100%-1072px)/2))]!"
          : ""
      }`}
    >
      <div className={s.footGrid}>
        <div>
          <Link href={href("/")} className={s.footBrand} aria-label="FORX Digital">
            <Image src="/logo-forx.png" alt="FORX" width={480} height={118} className={s.footLogo} />
          </Link>
          <p className={s.footText}>
            {t.text}
            <strong>{t.tagline}</strong>
          </p>
        </div>

        <div className={s.footCols}>
          <div>
            <h3>{t.nav}</h3>
            <ul className={larguraHome ? "sm:grid! sm:grid-cols-2! sm:gap-x-10!" : undefined}>
              {t.links.map(([label, link]) => (
                <li key={link}>
                  {/* Páginas só em português: mesmo endereço em todos os idiomas. */}
                  <Link href={link === "/google-meu-negocio" ? link : href(link)}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>{t.contact}</h3>
            <ul>
              <li>
                <WhatsAppLink source="footer_orcamento">
                  {t.quote}
                </WhatsAppLink>
              </li>
              <li>
                <WhatsAppLink source="footer">
                  WhatsApp ↗
                </WhatsAppLink>
              </li>
              <li>
                <CallLink source="footer_telefone">{PHONE_DISPLAY}</CallLink>
              </li>
              <li>
                <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label={t.instagram}>
                  Instagram ↗
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className={s.footBottom}>
        <p>{t.rights}</p>
        <p>
          <Link href={href("/privacidade")}>{t.privacy}</Link> · {t.design}
        </p>
      </div>
    </footer>
  );
}
