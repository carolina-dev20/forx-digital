"use client";

import { useRef } from "react";
import Link from "next/link";

import { CalendarCheck, MapPin, MonitorSmartphone, Target } from "lucide-react";

import MegaMenu from "@/app/components/MegaMenu";
import GmnHome from "@/app/components/gmn/GmnHome";
import IdentidadeHome from "@/app/components/identidade/IdentidadeHome";
import HomePortfolio from "@/app/components/HomePortfolio";
import QuemCuida from "@/app/components/QuemCuida";
import SistemaProdutos from "@/app/components/SistemaProdutos";
import Depoimentos from "@/app/components/Depoimentos";
import WhatsAppFloat from "@/app/components/WhatsAppFloat";
import ServicesShowcase, { type ShowcaseService } from "@/app/components/ServicesShowcase";
import Scenes, { DotButton } from "@/app/components/scenes/Scenes";
import {
  BlockHead,
  FaqList,
  d,
  useSceneEffects,
} from "@/app/components/scenes/blocks";
import s from "@/app/components/scenes/scenes.module.css";
import { useHref, useLang } from "@/app/components/LangProvider";
import type { Dict } from "@/app/i18n";
import WhatsAppLink from "@/app/components/WhatsAppLink";
import { INSTAGRAM } from "@/app/seo";
import { homeFaqs } from "./home-faqs";

// ==========================================
// SERVIÇOS
// ==========================================

/**
 * Dados fixos de cada serviço (ícone, âncora e link); os textos ficam em SERVICE_TEXT.
 * Os 4 serviços principais. Gestão, CRM, automação e software deixaram de ser
 * serviços avulsos na home (as páginas /gestao/* continuam no ar, só sem link aqui).
 */
const serviceBase = [
  // aliases: âncoras dos serviços antigos, para links e sitelinks já publicados continuarem funcionando.
  { id: "criacao-de-sites", aliases: ["desenvolvimento-software"], number: "01", icon: MonitorSmartphone, href: "/criacao-de-sites" },
  { id: "google-meu-negocio", number: "02", icon: MapPin, href: "#presenca-google" },
  { id: "trafego-pago", aliases: ["marketing-digital"], number: "03", icon: Target, href: "#contato" },
  {
    id: "sistema-forx",
    aliases: ["gestao-processos", "relacionamento-clientes", "automacao"],
    number: "04",
    icon: CalendarCheck,
    href: "/sistema-forx",
  },
];

type ServiceText = { tab: string; title: string; description: string; tags: string[] };

const SERVICE_TEXT: Dict<ServiceText[]> = {
  pt: [
    {
      tab: "Sites",
      title: "Sites e landing pages",
      description:
        "Sites institucionais e landing pages profissionais, responsivos e preparados para o Google, que fortalecem sua presença no mercado.",
      tags: ["Institucionais", "Landing pages", "SEO"],
    },
    {
      tab: "Google",
      title: "Google Meu Negócio",
      description:
        "Criamos ou organizamos o Perfil da Empresa no Google para o seu negócio ser encontrado por quem pesquisa na sua região, com informações completas que passam confiança.",
      tags: ["Perfil da Empresa", "Google Maps", "Busca local"],
    },
    {
      tab: "Anúncios",
      title: "Tráfego pago no Google e na Meta",
      description:
        "Campanhas no Google Ads e na Meta (Instagram e Facebook) para atrair clientes da sua região de forma consistente.",
      tags: ["Google Ads", "Meta Ads", "Campanhas locais"],
    },
    {
      tab: "Sistema FORX",
      title: "Sistema FORX",
      description:
        "Agenda online pelo link do seu negócio, lembretes automáticos no WhatsApp e CRM para acompanhar seus clientes, tudo em um só lugar.",
      tags: ["Agenda online", "Lembretes no WhatsApp", "CRM"],
    },
  ],
  en: [
    {
      tab: "Websites",
      title: "Websites and landing pages",
      description:
        "Professional business websites and landing pages, responsive and ready for Google, that strengthen your market presence.",
      tags: ["Business websites", "Landing pages", "SEO"],
    },
    {
      tab: "Google",
      title: "Google Business Profile",
      description:
        "We create or organize your Google Business Profile so people searching in your area can find your business, with complete information that inspires trust.",
      tags: ["Business Profile", "Google Maps", "Local search"],
    },
    {
      tab: "Ads",
      title: "Paid ads on Google and Meta",
      description:
        "Google Ads and Meta (Instagram and Facebook) campaigns to attract customers in your area consistently.",
      tags: ["Google Ads", "Meta Ads", "Local campaigns"],
    },
    {
      tab: "FORX System",
      title: "FORX System",
      description:
        "Online booking through your business link, automatic WhatsApp reminders and a CRM to keep track of your customers, all in one place.",
      tags: ["Online booking", "WhatsApp reminders", "CRM"],
    },
  ],
  es: [
    {
      tab: "Sitios web",
      title: "Sitios web y landing pages",
      description:
        "Sitios institucionales y landing pages profesionales, adaptables a cualquier pantalla y preparados para Google, que fortalecen tu presencia en el mercado.",
      tags: ["Institucionales", "Landing pages", "SEO"],
    },
    {
      tab: "Google",
      title: "Perfil de Empresa en Google",
      description:
        "Creamos u organizamos el Perfil de Empresa en Google para que quien busca en tu zona encuentre tu negocio, con información completa que transmite confianza.",
      tags: ["Perfil de Empresa", "Google Maps", "Búsqueda local"],
    },
    {
      tab: "Anuncios",
      title: "Publicidad pagada en Google y Meta",
      description:
        "Campañas en Google Ads y Meta (Instagram y Facebook) para atraer clientes de tu zona de forma constante.",
      tags: ["Google Ads", "Meta Ads", "Campañas locales"],
    },
    {
      tab: "Sistema FORX",
      title: "Sistema FORX",
      description:
        "Agenda online por el enlace de tu negocio, recordatorios automáticos por WhatsApp y CRM para seguir a tus clientes, todo en un solo lugar.",
      tags: ["Agenda online", "Recordatorios por WhatsApp", "CRM"],
    },
  ],
};

// ==========================================
// TEXTOS DA PÁGINA
// ==========================================

const TEXT: Dict<{
  hero: { title: [string, string, string]; description: string; note: string; primary: string; primaryMsg: string; secondary: string; footnote: string };
  services: { label: string; title: [string, string] };
  faq: { label: string; title: string; lead: string };
  contact: { label: string; title: string; lead: string; area: string; whatsapp: string; whatsappMsg: string };
  footer: { whatsappMsg: string; text: string; tagline: string; nav: string; contact: string; links: [string, string][]; sites: string; quote: string; rights: string; privacy: string; design: string; instagram: string };
}> = {
  pt: {
    hero: {
      title: ["Mais clientes.", " Agenda cheia.", " Zero bagunça."],
      description:
        "Site, Google Meu Negócio, anúncios e agenda online com lembretes no WhatsApp — tudo em um plano mensal.",
      note: "Para negócios locais de qualquer segmento, com atendimento direto e próximo.",
      primary: "Quero mais clientes",
      primaryMsg: "Oi! Vim pelo site e quero mais clientes para o meu negócio.",
      secondary: "Análise grátis do meu Google",
      footnote: "Planos a partir de R$ 195/mês · Atendimento 100% online",
    },
    services: { label: "O que fazemos", title: ["Tudo para o seu negócio", "ser encontrado e lotar a agenda."] },
    faq: {
      label: "PERGUNTAS FREQUENTES",
      title: "Ainda tem dúvidas?",
      lead: "Confira algumas respostas sobre nossos serviços e o desenvolvimento do seu projeto.",
    },
    contact: {
      label: "VAMOS CONVERSAR",
      title: "Vamos transformar seu desafio em solução.",
      lead: "Conte um pouco sobre sua empresa e o que você precisa melhorar. Vamos conversar sobre as possibilidades.",
      area: "Atendimento 100% online, para empresas de qualquer lugar",
      whatsapp: "Conversar com um especialista",
      whatsappMsg: "Oi! Vim pelo site e quero conversar sobre o meu negócio.",
    },
    footer: {
      whatsappMsg: "Oi! Vim pelo site e quero falar com a FORX.",
      text: "Sites, Google Meu Negócio, anúncios e agenda online para negócios locais.",
      tagline: "FORX Digital — Tecnologia, gestão e crescimento.",
      nav: "NAVEGAÇÃO",
      contact: "CONTATO",
      links: [["Serviços", "#servicos"], ["Sistema FORX", "/sistema-forx"], ["Identidade Visual", "/identidade-visual"], ["Cases", "/cases"]],
      sites: "Criação de Sites",
      quote: "Solicitar orçamento ↗",
      rights: "© 2026 FORX Digital. Todos os direitos reservados.",
      privacy: "Política de Privacidade",
      design: "Design & desenvolvimento digital.",
      instagram: "Instagram da FORX Digital",
    },
  },
  en: {
    hero: {
      title: ["More customers.", " A full schedule.", " Zero mess."],
      description:
        "Website, Google Business Profile, ads and online booking with WhatsApp reminders — all in one monthly plan.",
      note: "For local businesses in any field, with direct, personal service.",
      primary: "I want more customers",
      primaryMsg: "Hi! I came from the website and I want more customers for my business.",
      secondary: "Free review of my Google profile",
      footnote: "Plans from R$ 195/month · 100% online service",
    },
    services: { label: "What we do", title: ["Everything your business needs", "to be found and fill its schedule."] },
    faq: {
      label: "FREQUENTLY ASKED QUESTIONS",
      title: "Still have questions?",
      lead: "Here are some answers about our services and how your project is developed.",
    },
    contact: {
      label: "LET'S TALK",
      title: "Let's turn your challenge into a solution.",
      lead: "Tell us a little about your company and what you need to improve. Let's talk about the possibilities.",
      area: "100% online service, for businesses anywhere",
      whatsapp: "Talk to a specialist",
      whatsappMsg: "Hi! I came from the website and I want to talk about my business.",
    },
    footer: {
      whatsappMsg: "Hi! I came from the website and I want to talk to FORX.",
      text: "Websites, Google Business Profile, ads and online booking for local businesses.",
      tagline: "FORX Digital — Technology, management and growth.",
      nav: "NAVIGATION",
      contact: "CONTACT",
      links: [["Services", "#servicos"], ["FORX System", "/sistema-forx"], ["Case studies", "/cases"]],
      sites: "Website Design",
      quote: "Request a quote ↗",
      rights: "© 2026 FORX Digital. All rights reserved.",
      privacy: "Privacy Policy",
      design: "Digital design & development.",
      instagram: "FORX Digital on Instagram",
    },
  },
  es: {
    hero: {
      title: ["Más clientes.", " Agenda llena.", " Cero desorden."],
      description:
        "Sitio web, Perfil de Empresa en Google, anuncios y agenda online con recordatorios por WhatsApp — todo en un plan mensual.",
      note: "Para negocios locales de cualquier rubro, con atención directa y cercana.",
      primary: "Quiero más clientes",
      primaryMsg: "¡Hola! Vengo del sitio web y quiero más clientes para mi negocio.",
      secondary: "Análisis gratis de mi Google",
      footnote: "Planes desde R$ 195/mes · Atención 100% online",
    },
    services: { label: "Lo que hacemos", title: ["Todo para que tu negocio", "sea encontrado y llene su agenda."] },
    faq: {
      label: "PREGUNTAS FRECUENTES",
      title: "¿Todavía tienes dudas?",
      lead: "Consulta algunas respuestas sobre nuestros servicios y el desarrollo de tu proyecto.",
    },
    contact: {
      label: "HABLEMOS",
      title: "Convirtamos tu desafío en una solución.",
      lead: "Cuéntanos un poco sobre tu empresa y lo que necesitas mejorar. Hablemos de las posibilidades.",
      area: "Atención 100% online, para empresas de cualquier lugar",
      whatsapp: "Hablar con un especialista",
      whatsappMsg: "¡Hola! Vengo del sitio web y quiero hablar sobre mi negocio.",
    },
    footer: {
      whatsappMsg: "¡Hola! Vengo del sitio web y quiero hablar con FORX.",
      text: "Sitios web, Perfil de Empresa en Google, anuncios y agenda online para negocios locales.",
      tagline: "FORX Digital — Tecnología, gestión y crecimiento.",
      nav: "NAVEGACIÓN",
      contact: "CONTACTO",
      links: [["Servicios", "#servicos"], ["Sistema FORX", "/sistema-forx"], ["Casos", "/cases"]],
      sites: "Creación de Sitios Web",
      quote: "Solicitar presupuesto ↗",
      rights: "© 2026 FORX Digital. Todos los derechos reservados.",
      privacy: "Política de Privacidad",
      design: "Diseño y desarrollo digital.",
      instagram: "Instagram de FORX Digital",
    },
  },
};

/** Mensagens do WhatsApp dos botões que antes levavam ao formulário. */
const MSG: Dict<{ secondary: string; traffic: string; quote: string }> = {
  pt: {
    secondary: "Oi! Vim pelo site e quero uma análise grátis do meu Google.",
    traffic: "Oi! Vim pelo site e quero saber sobre anúncios no Google e no Instagram.",
    quote: "Oi! Vim pelo site e quero um orçamento.",
  },
  en: {
    secondary: "Hi! I came from the website and I want a free review of my Google profile.",
    traffic: "Hi! I came from the website and I want to know about Google and Instagram ads.",
    quote: "Hi! I came from the website and I want a quote.",
  },
  es: {
    secondary: "¡Hola! Vengo del sitio web y quiero un análisis gratis de mi Google.",
    traffic: "¡Hola! Vengo del sitio web y quiero saber sobre anuncios en Google e Instagram.",
    quote: "¡Hola! Vengo del sitio web y quiero un presupuesto.",
  },
};

// ==========================================
// PÁGINA PRINCIPAL
// ==========================================

export default function HomeContent() {
  const rootRef = useRef<HTMLDivElement>(null);
  useSceneEffects(rootRef);

  const lang = useLang();
  const href = useHref();
  const t = TEXT[lang];
  const faqs = homeFaqs[lang];

  const msg = MSG[lang];
  const services: ShowcaseService[] = serviceBase.map((base, index) => ({
    ...base,
    ...SERVICE_TEXT[lang][index],
    // Tráfego pago não tem página própria: o botão abre o WhatsApp direto.
    ...(base.id === "trafego-pago" ? { whatsapp: { source: "servicos_trafego", message: msg.traffic } } : {}),
  }));

  return (
    <main className={s.main}>

      <MegaMenu />

      {/* TOPO + FRASE + PAINEL (animados com a rolagem) */}
      <div id="inicio">
        <Scenes
          heroTitle={[
            { text: t.hero.title[0] },
            { br: true },
            { text: t.hero.title[1], hl: true },
            { br: true },
            { text: t.hero.title[2] },
          ]}
          description={t.hero.description}
          note={t.hero.note}
          primary={{
            label: t.hero.primary,
            whatsapp: { source: "hero_mais_clientes", message: t.hero.primaryMsg },
          }}
          secondary={{
            label: t.hero.secondary,
            whatsapp: { source: "hero_analise_google", message: msg.secondary },
          }}
          footnote={{ text: t.hero.footnote, href: "/precos" }}
        />

      </div>

      <div ref={rootRef}>
        {/* O QUE FAZEMOS: abas com um card por serviço */}
        <ServicesShowcase
          id="servicos"
          label={t.services.label}
          title={t.services.title}
          services={services}
        />
        <div className={`${s.scenes} ${s.rest}`}>
          {/* IDENTIDADE VISUAL (leva para /identidade-visual) */}
          <IdentidadeHome />

          {/* PORTFÓLIO */}
          <HomePortfolio />

          {/* QUEM CUIDA DO SEU PROJETO (oculta até ser preenchida) */}
          <QuemCuida />

          {/* GOOGLE MEU NEGÓCIO (leva para /google-meu-negocio) */}
          <GmnHome />

          {/* SISTEMA FORX: CRM nas versões FORX Pro e FORX Clínica */}
          <SistemaProdutos />

          {/* AVALIAÇÕES NO GOOGLE (não aparece enquanto data/depoimentos.ts estiver vazio) */}
          <Depoimentos />

          {/* PERGUNTAS FREQUENTES */}
          <section className={s.block} data-tone="light">
            <BlockHead
              label={t.faq.label}
              title={[{ text: t.faq.title }]}
              lead={t.faq.lead}
            />
            <FaqList faqs={faqs} />
          </section>

          {/* CONTATO */}
          <section id="contato" className={`${s.block} scroll-mt-20`} data-tone="light">
            {/* Sem formulário: o contato é direto pelo WhatsApp (converte mais). */}
            <div className="max-w-3xl">
              <BlockHead
                label={t.contact.label}
                title={[{ text: t.contact.title }]}
                lead={t.contact.lead}
              />

              <div
                className={`${s.fade} mt-8 flex items-center gap-3 text-sm text-[var(--fg-2)]`}
                data-fade
                style={d(0.15)}
              >
                <MapPin size={18} className="text-[var(--hl)]" />
                {t.contact.area}
              </div>

              <div className={`${s.fade} mt-8`} data-fade style={d(0.2)}>
                <DotButton
                  large
                  whatsapp={{ source: "contato_whatsapp", message: t.contact.whatsappMsg }}
                >
                  {t.contact.whatsapp}
                </DotButton>
              </div>
            </div>
          </section>
        </div>

        {/* RODAPÉ */}
        <footer className={`${s.scenes} ${s.footBig}`}>
          <div className={s.footGrid}>
            <div>
              <a href="#inicio" className={s.footBrand}>
                FORX DIGITAL<em>.</em>
              </a>
              <p className={s.footText}>
                {t.footer.text}
                <strong>{t.footer.tagline}</strong>
              </p>
            </div>

            <div className={s.footCols}>
              <div>
                <h3>{t.footer.nav}</h3>
                <ul>
                  {t.footer.links.map(([label, link]) => (
                    <li key={link}>
                      <a href={href(link)}>{label}</a>
                    </li>
                  ))}
                  <li>
                    <Link href={href("/criacao-de-sites")}>{t.footer.sites}</Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3>{t.footer.contact}</h3>
                <ul>
                  <li>
                    <WhatsAppLink source="footer_orcamento" message={msg.quote}>
                      {t.footer.quote}
                    </WhatsAppLink>
                  </li>
                  <li>
                    <WhatsAppLink source="footer" message={t.footer.whatsappMsg}>
                      WhatsApp ↗
                    </WhatsAppLink>
                  </li>
                  <li>
                    <a
                      href={INSTAGRAM}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t.footer.instagram}
                    >
                      Instagram ↗
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className={s.footBottom}>
            <p>{t.footer.rights}</p>
            <p>
              <Link href={href("/privacidade")}>{t.footer.privacy}</Link> · {t.footer.design}
            </p>
          </div>
        </footer>
      </div>

      {/* WHATSAPP FLUTUANTE */}
      <WhatsAppFloat />
    </main>
  );
}
