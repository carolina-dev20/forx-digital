"use client";

import Link from "next/link";

import { useHref, useLang } from "./LangProvider";
import WhatsAppLink from "./WhatsAppLink";
import s from "./scenes/scenes.module.css";
import { HOME_WHATSAPP_MESSAGE, stripLocale, type Dict } from "../i18n";
import { usePathname } from "next/navigation";
import { INSTAGRAM } from "../seo";

const TEXT: Dict<{
  text: string;
  tagline: string;
  nav: string;
  contact: string;
  /** [rótulo, endereço em português sem prefixo de idioma] */
  links: [string, string][];
  quote: string;
  quoteMsg: string;
  whatsappMsg: string;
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
    // Google Meu Negócio e Identidade Visual só existem em português.
    links: [
      ["Serviços", "/#servicos"],
      ["Criação de Sites", "/criacao-de-sites"],
      ["Google Meu Negócio", "/google-meu-negocio"],
      ["Identidade Visual", "/identidade-visual"],
      ["Catálogo de Produtos", "/catalogo-de-produtos"],
      ["Tráfego Pago", "/trafego-pago"],
      ["Redes Sociais", "/redes-sociais"],
      ["Sistema FORX", "/sistema-forx"],
      ["Preços e Planos", "/precos"],
      ["Cases", "/cases"],
    ],
    quote: "Solicitar orçamento ↗",
    quoteMsg: "Oi! Vim pelo site e quero um orçamento.",
    whatsappMsg: "Oi! Vim pelo site e quero falar com a FORX.",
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
      ["Social Media", "/redes-sociais"],
      ["FORX System", "/sistema-forx"],
      ["Pricing", "/precos"],
      ["Case studies", "/cases"],
    ],
    quote: "Request a quote ↗",
    quoteMsg: "Hi! I came from the website and I want a quote.",
    whatsappMsg: "Hi! I came from the website and I want to talk to FORX.",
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
      ["Redes Sociales", "/redes-sociais"],
      ["Sistema FORX", "/sistema-forx"],
      ["Precios y Planes", "/precos"],
      ["Casos", "/cases"],
    ],
    quote: "Solicitar presupuesto ↗",
    quoteMsg: "¡Hola! Vengo del sitio web y quiero un presupuesto.",
    whatsappMsg: "¡Hola! Vengo del sitio web y quiero hablar con FORX.",
    rights: "© 2026 FORX Digital. Todos los derechos reservados.",
    privacy: "Política de Privacidad",
    design: "Diseño y desarrollo digital.",
    instagram: "Instagram de FORX Digital",
  },
};

/** Rodapé completo do site (o mesmo em todas as páginas). */
export default function SiteFooter() {
  const lang = useLang();
  const href = useHref();
  const t = TEXT[lang];
  // Na home, todos os botões usam a mesma mensagem pronta.
  const isHome = stripLocale(usePathname() || "/") === "/";

  return (
    <footer className={`${s.scenes} ${s.footBig}`}>
      <div className={s.footGrid}>
        <div>
          <Link href={href("/")} className={s.footBrand}>
            FORX DIGITAL<em>.</em>
          </Link>
          <p className={s.footText}>
            {t.text}
            <strong>{t.tagline}</strong>
          </p>
        </div>

        <div className={s.footCols}>
          <div>
            <h3>{t.nav}</h3>
            <ul>
              {t.links.map(([label, link]) => (
                <li key={link}>
                  {/* Páginas só em português: mesmo endereço em todos os idiomas. */}
                  <Link href={link === "/google-meu-negocio" || link === "/identidade-visual" ? link : href(link)}>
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
                <WhatsAppLink source="footer_orcamento" message={isHome ? HOME_WHATSAPP_MESSAGE[lang] : t.quoteMsg}>
                  {t.quote}
                </WhatsAppLink>
              </li>
              <li>
                <WhatsAppLink source="footer" message={isHome ? HOME_WHATSAPP_MESSAGE[lang] : t.whatsappMsg}>
                  WhatsApp ↗
                </WhatsAppLink>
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
