"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  ChevronDown,
  Menu,
  ShoppingBag,
  Stethoscope,
  X,
} from "lucide-react";

import type { Dict } from "../i18n";
import { MODULE_GROUPS, getModules, type ModuleGroup } from "@/data/modulos";
import WhatsAppLink from "./WhatsAppLink";
import LanguageSwitcher from "./LanguageSwitcher";
import { useHref, useLang } from "./LangProvider";

type MenuKey = "servicos" | "publico" | "cases" | "equipe" | "sistema";

type MenuLink = {
  label: string;
  href: string;
  description?: string;
  /** Se definido, o item abre o WhatsApp direto (com esta origem e mensagem) em vez de ir para href. */
  whatsapp?: { source: string };
};

/** Item do menu: link interno ou, quando tem `whatsapp`, botão direto para o WhatsApp. */
function MenuItemLink({
  link,
  className,
  onClick,
  children,
}: {
  link: MenuLink;
  className: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  const href = useHref();
  if (link.whatsapp) {
    return (
      <WhatsAppLink {...link.whatsapp} onClick={onClick} className={className}>
        {children}
      </WhatsAppLink>
    );
  }
  return (
    <Link href={href(link.href)} onClick={onClick} className={className}>
      {children}
    </Link>
  );
}

/**
 * Ilustração (HTML/CSS) dos cartões FORX Pro e FORX Clínica no menu.
 * Pro: mini funil de vendas. Clínica: mini agenda com horários marcados.
 */
function ProductArt({ kind }: { kind: "pro" | "clinica" }) {
  const pro = kind === "pro";
  const Icon = pro ? BriefcaseBusiness : Stethoscope;

  return (
    <span
      aria-hidden="true"
      className={`relative flex h-[52px] shrink-0 items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br ${
        pro ? "from-[#ffd400]/25 to-[#c9c93c]/10" : "from-[#78d0cd]/25 to-[#86ca8a]/10"
      }`}
    >
      {pro ? (
        /* Funil: três colunas de cartões, como um quadro de vendas */
        <span className="absolute inset-x-2 inset-y-1.5 grid grid-cols-3 gap-1 opacity-90">
          {[3, 2, 1].map((count, col) => (
            <span key={col} className="flex flex-col gap-1 rounded-md bg-black/30 p-1">
              {Array.from({ length: count }).map((_, i) => (
                <span key={i} className={`h-1 rounded-[2px] ${col === 2 ? "bg-[#ffd400]/80" : "bg-white/60"}`} />
              ))}
            </span>
          ))}
        </span>
      ) : (
        /* Agenda: grade de horários com alguns marcados */
        <span className="absolute inset-x-2 inset-y-1.5 grid grid-cols-4 grid-rows-3 gap-0.5 opacity-90">
          {Array.from({ length: 12 }).map((_, i) => (
            <span
              key={i}
              className={`rounded-[4px] ${[1, 6, 8].includes(i) ? "bg-[#78d0cd]/80" : i === 4 ? "bg-[#ffd400]/70" : "bg-white/15"}`}
            />
          ))}
        </span>
      )}

      <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-[#fafafa] text-[#0c0c0c] shadow-[0_8px_20px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:scale-110">
        <Icon size={13} strokeWidth={1.8} />
      </span>
    </span>
  );
}

/** Catálogo de produtos no menu do Sistema FORX (lista RELACIONAMENTO). */
const CATALOG_ITEM: Dict<{ slug: string; icon: typeof ShoppingBag; name: string; menu: string; href: string }> = {
  pt: { slug: "catalogo", icon: ShoppingBag, name: "Catálogo de produtos", menu: "Vitrine com painel para editar produtos e preços", href: "/catalogo-de-produtos" },
  en: { slug: "catalogo", icon: ShoppingBag, name: "Product catalog", menu: "Showcase with a panel to edit products and prices", href: "/catalogo-de-produtos" },
  es: { slug: "catalogo", icon: ShoppingBag, name: "Catálogo de productos", menu: "Vitrina con panel para editar productos y precios", href: "/catalogo-de-produtos" },
};

type MenuSection = {
  title: string;
  subtitle: string;
  links: MenuLink[];
};

// LINK DE LOGIN DA PLATAFORMA (forx-platform)
const platformLoginLink = `${
  process.env.NEXT_PUBLIC_PLATFORM_URL ?? "https://app.forxdigital.com.br"
}/login`;

const UI: Dict<{
  nav: string;
  pricing: string;
  login: string;
  openMenu: string;
  closeMenu: string;
  see: (label: string) => string;
}> = {
  pt: {
    nav: "Navegação principal",
    pricing: "Preços e Planos",
    login: "Entrar",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    see: (label) => `Ver ${label.toLowerCase()}`,
  },
  en: {
    nav: "Main navigation",
    pricing: "Pricing",
    login: "Log in",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    see: (label) => `See ${label.toLowerCase()}`,
  },
  es: {
    nav: "Navegación principal",
    pricing: "Precios y Planes",
    login: "Entrar",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    see: (label) => `Ver ${label.toLowerCase()}`,
  },
};

const MENU: Dict<Record<MenuKey, MenuSection>> = {
  pt: {
    servicos: {
      title: "O que podemos fazer pelo seu negócio",
      subtitle: "Tecnologia e estratégia para crescer no digital.",
      links: [
        { label: "Sites e landing pages", href: "/criacao-de-sites", description: "Sites institucionais e landing pages" },
        { label: "Google Meu Negócio", href: "/google-meu-negocio", description: "Apareça no Google Maps e nas buscas" },
        { label: "Tráfego pago", href: "/trafego-pago", description: "Google, Meta, Microsoft, TikTok e LinkedIn Ads" },
      ],
    },
    publico: {
      title: "Para quem é",
      subtitle: "",
      links: [
        { label: "Clínicas e consultórios", href: "/clinicas", description: "Site, Google, anúncios e agenda para a sua clínica" },
        { label: "Empresas e projetos sob medida", href: "/empresas", description: "Site, CRM, automações e anúncios num só projeto" },
        { label: "Comércios e serviços", href: "/sistema-forx#forx-pro", description: "Clientes, vendas, agenda e financeiro no FORX Pro" },
      ],
    },
    cases: {
      title: "Projetos que ganham vida",
      subtitle: "Conheça alguns dos nossos trabalhos.",
      links: [
        { label: "Cleide Beauty Salão", href: "/cases#cleide-beauty-salao", description: "Site para salão de beleza" },
        { label: "Larissa Barbosa", href: "/cases#larissa-barbosa", description: "Presença digital para profissional da beleza" },
        { label: "EL SHADDAY", href: "/cases#el-shadday", description: "Landing page e Google Meu Negócio para refrigeração" },
        { label: "Julio Jorge Personal", href: "/cases#julio-jorge-personal", description: "Landing page e CRM de agendamentos com pagamentos" },
        { label: "Borracharia Corrêa", href: "/cases#borracharia-correa", description: "Landing page e Google Meu Negócio para borracharia" },
        { label: "Todos os cases", href: "/cases", description: "Explore nosso portfólio" },
      ],
    },
    equipe: {
      title: "Conheça nossa equipe",
      subtitle: "Pessoas que acompanham cada projeto de perto e transformam boas ideias em experiências digitais.",
      links: [
        { label: "Conheça nossa equipe", href: "/equipe", description: "Veja quem está por trás dos projetos da FORX." },
      ],
    },
    sistema: {
      title: "Sistema FORX",
      subtitle: "Agenda online e lembretes automáticos no WhatsApp.",
      links: [
        { label: "Visão geral", href: "/sistema-forx", description: "Para negócios com horário marcado" },
        { label: "FORX Pro", href: "/sistema-forx#forx-pro", description: "Gestão para comércio e prestadores de serviços" },
        { label: "FORX Clínica", href: "/sistema-forx#forx-clinica", description: "Gestão para clínicas, consultórios e estúdios" },
        { label: "Mais faturamento", href: "/sistema-forx#faturamento", description: "Como o sistema ajuda a faturar mais" },
        { label: "Como funciona", href: "/sistema-forx#como-funciona", description: "Agenda pelo link, aprovação e lembrete" },
        { label: "Fale com a FORX", href: "/#contato", description: "Peça uma demonstração do sistema", whatsapp: { source: "menu_sistema_demo" } },
      ],
    },
  },
  en: {
    servicos: {
      title: "What we can do for your business",
      subtitle: "Technology and strategy to grow online.",
      links: [
        { label: "Websites and landing pages", href: "/criacao-de-sites", description: "Business websites and landing pages" },
        { label: "Google Business Profile", href: "/google-meu-negocio", description: "More visibility in searches" },
        { label: "Paid ads", href: "/trafego-pago", description: "Google, Meta, Microsoft, TikTok and LinkedIn Ads" },
      ],
    },
    publico: {
      title: "Who it's for",
      subtitle: "",
      links: [
        { label: "Clinics and practices", href: "/sistema-forx#forx-clinica", description: "Patients, schedule and finances in FORX Clinic" },
        { label: "Companies and custom projects", href: "/empresas", description: "Website, CRM, automations and ads in one project" },
        { label: "Retail and services", href: "/sistema-forx#forx-pro", description: "Customers, sales, schedule and finances in FORX Pro" },
      ],
    },
    cases: {
      title: "Projects brought to life",
      subtitle: "See some of our work.",
      links: [
        { label: "Cleide Beauty Salão", href: "/cases#cleide-beauty-salao", description: "Website for a beauty salon" },
        { label: "Larissa Barbosa", href: "/cases#larissa-barbosa", description: "Online presence for a beauty professional" },
        { label: "EL SHADDAY", href: "/cases#el-shadday", description: "Landing page and Google Business Profile for HVAC" },
        { label: "Julio Jorge Personal", href: "/cases#julio-jorge-personal", description: "Landing page and booking CRM with payments" },
        { label: "Borracharia Corrêa", href: "/cases#borracharia-correa", description: "Landing page and Google Business Profile for a tire shop" },
        { label: "All case studies", href: "/cases", description: "Explore our portfolio" },
      ],
    },
    equipe: {
      title: "Meet our team",
      subtitle: "People who stay close to every project and turn good ideas into digital experiences.",
      links: [
        { label: "Meet our team", href: "/equipe", description: "Meet the people behind FORX projects." },
      ],
    },
    sistema: {
      title: "FORX System",
      subtitle: "Online booking and automatic WhatsApp reminders.",
      links: [
        { label: "Overview", href: "/sistema-forx", description: "For appointment-based businesses" },
        { label: "FORX Pro", href: "/sistema-forx#forx-pro", description: "Management for retail and service providers" },
        { label: "FORX Clinic", href: "/sistema-forx#forx-clinica", description: "Management for clinics, practices and studios" },
        { label: "More revenue", href: "/sistema-forx#faturamento", description: "How the system helps you earn more" },
        { label: "How it works", href: "/sistema-forx#como-funciona", description: "Booking link, approval and reminder" },
        { label: "Talk to FORX", href: "/#contato", description: "Ask for a demo of the system", whatsapp: { source: "menu_sistema_demo" } },
      ],
    },
  },
  es: {
    servicos: {
      title: "Lo que podemos hacer por tu negocio",
      subtitle: "Tecnología y estrategia para crecer en digital.",
      links: [
        { label: "Sitios web y landing pages", href: "/criacao-de-sites", description: "Sitios institucionales y landing pages" },
        { label: "Perfil de Empresa en Google", href: "/google-meu-negocio", description: "Más visibilidad en las búsquedas" },
        { label: "Publicidad pagada", href: "/trafego-pago", description: "Google, Meta, Microsoft, TikTok y LinkedIn Ads" },
      ],
    },
    publico: {
      title: "Para quién es",
      subtitle: "",
      links: [
        { label: "Clínicas y consultorios", href: "/sistema-forx#forx-clinica", description: "Pacientes, agenda y finanzas en FORX Clínica" },
        { label: "Empresas y proyectos a medida", href: "/empresas", description: "Sitio, CRM, automatizaciones y anuncios en un solo proyecto" },
        { label: "Comercios y servicios", href: "/sistema-forx#forx-pro", description: "Clientes, ventas, agenda y finanzas en FORX Pro" },
      ],
    },
    cases: {
      title: "Proyectos que cobran vida",
      subtitle: "Conoce algunos de nuestros trabajos.",
      links: [
        { label: "Cleide Beauty Salão", href: "/cases#cleide-beauty-salao", description: "Sitio web para salón de belleza" },
        { label: "Larissa Barbosa", href: "/cases#larissa-barbosa", description: "Presencia digital para profesional de la belleza" },
        { label: "EL SHADDAY", href: "/cases#el-shadday", description: "Landing page y Perfil en Google para refrigeración" },
        { label: "Julio Jorge Personal", href: "/cases#julio-jorge-personal", description: "Landing page y CRM de agenda con pagos" },
        { label: "Borracharia Corrêa", href: "/cases#borracharia-correa", description: "Landing page y Perfil de Empresa en Google para gomería" },
        { label: "Todos los casos", href: "/cases", description: "Explora nuestro portafolio" },
      ],
    },
    equipe: {
      title: "Conoce a nuestro equipo",
      subtitle: "Personas que acompañan cada proyecto de cerca y transforman buenas ideas en experiencias digitales.",
      links: [
        { label: "Conoce a nuestro equipo", href: "/equipe", description: "Conoce a las personas detrás de los proyectos FORX." },
      ],
    },
    sistema: {
      title: "Sistema FORX",
      subtitle: "Agenda online y recordatorios automáticos por WhatsApp.",
      links: [
        { label: "Visión general", href: "/sistema-forx", description: "Para negocios con cita previa" },
        { label: "FORX Pro", href: "/sistema-forx#forx-pro", description: "Gestión para comercios y prestadores de servicios" },
        { label: "FORX Clínica", href: "/sistema-forx#forx-clinica", description: "Gestión para clínicas, consultorios y estudios" },
        { label: "Más facturación", href: "/sistema-forx#faturamento", description: "Cómo el sistema ayuda a facturar más" },
        { label: "Cómo funciona", href: "/sistema-forx#como-funciona", description: "Agenda por enlace, aprobación y recordatorio" },
        { label: "Habla con FORX", href: "/#contato", description: "Pide una demostración del sistema", whatsapp: { source: "menu_sistema_demo" } },
      ],
    },
  },
};

/** Sem href: o item só abre o submenu (Para quem é). */
const ITEMS: Dict<{ key: MenuKey; label: string; href?: string }[]> = {
  pt: [
    { key: "servicos", label: "Serviços", href: "/#servicos" },
    { key: "publico", label: "Para quem é" },
    { key: "cases", label: "Cases", href: "/#projetos" },
    { key: "equipe", label: "Equipe", href: "/#equipe" },
    { key: "sistema", label: "Sistema FORX", href: "/sistema-forx" },
  ],
  en: [
    { key: "servicos", label: "Services", href: "/#servicos" },
    { key: "publico", label: "Who it's for" },
    { key: "cases", label: "Case studies", href: "/#projetos" },
    { key: "equipe", label: "Team", href: "/#equipe" },
    { key: "sistema", label: "FORX System", href: "/sistema-forx" },
  ],
  es: [
    { key: "servicos", label: "Servicios", href: "/#servicos" },
    { key: "publico", label: "Para quién es" },
    { key: "cases", label: "Casos", href: "/#projetos" },
    { key: "equipe", label: "Equipo", href: "/#equipe" },
    { key: "sistema", label: "Sistema FORX", href: "/sistema-forx" },
  ],
};

export default function MegaMenu({
  larguraHome = false,
}: {
  /** Home: logo e botões alinhados ao conteúdo, que usa a largura da tela. */
  larguraHome?: boolean;
} = {}) {
  const [activeMenu, setActiveMenu] = useState<MenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MenuKey | null>(null);

  const headerRef = useRef<HTMLElement>(null);
  const publicoRef = useRef<HTMLDivElement>(null);
  const publicoBotaoRef = useRef<HTMLButtonElement>(null);

  const lang = useLang();
  const href = useHref();
  const t = UI[lang];
  const menuData = MENU[lang];
  const menuItems = ITEMS[lang];
  // Módulos do Sistema FORX, agrupados como no menu do CRM.
  const modules = getModules(lang);
  const moduleGroups = (["relacionamento", "operacao", "gestao"] as ModuleGroup[]).map((group) => ({
    group,
    label: MODULE_GROUPS[lang][group],
    items: [
      ...modules.filter((m) => m.group === group && m.slug !== "forx-wallet"),
      // Catálogo de produtos: página própria, listada junto com Relacionamento.
      ...(group === "relacionamento" ? [CATALOG_ITEM[lang]] : []),
      // FORX Wallet: no fim da lista de Relacionamento, depois do catálogo.
      ...modules.filter((m) => m.group === group && m.slug === "forx-wallet"),
    ],
  }));

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        // O foco não pode ficar num link que acabou de sumir.
        if (publicoRef.current?.contains(document.activeElement)) publicoBotaoRef.current?.focus();
        setActiveMenu(null);
        setMobileOpen(false);
        setMobileSection(null);
      }
    }

    function handleOutsideClick(event: MouseEvent) {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  /** "Para quem é" abre por clique: tirar o mouse não fecha. */
  const closeHoverMenu = () => setActiveMenu((current) => (current === "publico" ? current : null));

  function closeMenus() {
    setActiveMenu(null);
    setMobileOpen(false);
    setMobileSection(null);
  }

  return (
    <header
      ref={headerRef}
      onMouseLeave={closeHoverMenu}
      className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#0c0c0c]/90 text-white backdrop-blur-md"
    >
      <div className={`mx-auto flex items-center justify-between ${
          larguraHome ? "h-[72px] max-w-[1680px] px-5 md:px-8 lg:px-14" : "h-[82px] max-w-[1400px] px-6 md:px-10 2xl:px-16"
        }`}>

        {/* LOGO */}
        <Link
          href={href("/#inicio")}
          onClick={closeMenus}
          className="shrink-0"
          aria-label="FORX Digital"
        >
          <Image src="/logo-forx.png" alt="FORX" width={480} height={118} priority style={{ height: 22, width: "auto" }} />
        </Link>

        {/* NAVEGAÇÃO DESKTOP */}
        <nav
          aria-label={t.nav}
          className="hidden items-center gap-7 whitespace-nowrap xl:flex"
        >
          {menuItems.map((item) =>
            !item.href ? (
              <div
                key={item.key}
                ref={publicoRef}
                className="relative"
                onMouseEnter={closeHoverMenu}
                onBlur={(event) => {
                  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
                    setActiveMenu((current) => (current === item.key ? null : current));
                  }
                }}
              >
                <button
                  ref={publicoBotaoRef}
                  type="button"
                  aria-expanded={activeMenu === item.key}
                  aria-controls="forx-menu-publico"
                  onClick={() => setActiveMenu((current) => (current === item.key ? null : item.key))}
                  className={`flex cursor-pointer items-center gap-1.5 py-7 text-sm font-medium transition-colors duration-200 ${
                    activeMenu === item.key ? "text-white" : "text-white/55 hover:text-white"
                  }`}
                >
                  {item.label}
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${activeMenu === item.key ? "rotate-180 text-[#ffe776]" : ""}`}
                  />
                </button>
                {/* Sempre no HTML (só escondido), para o Google achar as páginas. */}
                <ul
                  id="forx-menu-publico"
                  hidden={activeMenu !== item.key}
                  className="absolute top-full left-0 mt-3 w-[360px] rounded-[22px] border border-white/[0.08] bg-[#111111] p-3 whitespace-normal shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
                >
                  {menuData[item.key].links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={href(link.href)}
                        onClick={closeMenus}
                        className="group flex min-h-[58px] items-center justify-between gap-3 rounded-xl px-4 py-3 transition-colors hover:bg-[#ffd400]/[0.05]"
                      >
                        <span className="min-w-0">
                          <span className="block text-[14px] leading-snug font-medium text-[#fafafa] group-hover:text-[#ffd400]">{link.label}</span>
                          <span className="mt-1 block text-xs text-white/50">{link.description}</span>
                        </span>
                        <ArrowUpRight size={15} className="shrink-0 text-white/40 group-hover:text-[#ffd400]" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
            <Link
              key={item.key}
              href={href(item.href)}
              aria-expanded={activeMenu === item.key}
              aria-controls="forx-mega-menu"
              onMouseEnter={() => setActiveMenu(item.key)}
              onFocus={() => setActiveMenu(item.key)}
              onClick={closeMenus}
              className={`group relative flex items-center gap-1.5 py-7 text-sm font-medium transition-colors duration-200 ${
                activeMenu === item.key
                  ? "text-white"
                  : "text-white/55 hover:text-white"
              }`}
            >
              {item.label}

              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${
                  activeMenu === item.key
                    ? "rotate-180 text-[#ffe776]"
                    : ""
                }`}
              />

              <span
                className={`absolute bottom-4 left-0 h-[2px] bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)] transition-all duration-300 ${
                  activeMenu === item.key
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }`}
              />
            </Link>
            ),
          )}

          {/* PREÇOS E PLANOS: link direto, sem submenu */}
          <Link
            href={href("/precos")}
            onMouseEnter={closeHoverMenu}
            onFocus={() => setActiveMenu(null)}
            onClick={closeMenus}
            className="py-7 text-sm font-medium text-white/55 transition-colors duration-200 hover:text-white"
          >
            {t.pricing}
          </Link>
        </nav>

        {/* AÇÕES DESKTOP: IDIOMA + ENTRAR */}
        <div
          onMouseEnter={closeHoverMenu}
          className="hidden items-center gap-5 whitespace-nowrap xl:flex"
        >
          <LanguageSwitcher />

          <a
            href={platformLoginLink}
            className="flex min-h-11 items-center text-sm font-medium text-white/70 transition-colors duration-200 hover:text-white"
          >
            {t.login}
          </a>
        </div>

        {/* BOTÃO MOBILE */}
        <button
          type="button"
          aria-label={mobileOpen ? t.closeMenu : t.openMenu}
          aria-expanded={mobileOpen}
          onClick={() => {
            setMobileOpen((current) => !current);
            setActiveMenu(null);
          }}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 xl:hidden"
        >
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {/* MEGA MENU DESKTOP */}
      <AnimatePresence mode="wait">
        {activeMenu && activeMenu !== "publico" && (
          <motion.div
            id="forx-mega-menu"
            key={activeMenu}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="absolute left-0 right-0 top-full hidden px-4 pt-3 xl:block"
          >
            <div
              className={`mx-auto grid max-w-[1400px] gap-7 rounded-[22px] border border-white/[0.08] bg-[#111111] p-6 text-[#fafafa] shadow-[0_24px_60px_rgba(0,0,0,0.6)] lg:px-8 lg:py-6 ${
                activeMenu === "sistema"
                  ? "lg:grid-cols-[290px_minmax(0,1fr)]"
                  : "lg:grid-cols-[minmax(250px,0.78fr)_minmax(0,1.6fr)]"
              }`}
            >
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ffd400]">FORX DIGITAL / EXPLORE</span>
                <div className="mb-5">
                  <h3 className="text-[20px] font-semibold leading-tight tracking-[-0.035em]">{menuData[activeMenu].title}</h3>
                  <p className="mt-2 text-sm text-white/50">{menuData[activeMenu].subtitle}</p>
                </div>
                {activeMenu === "sistema" && (
                  /* FORX PRO E FORX CLÍNICA: quadrados lado a lado, com ilustração */
                  <div className="grid grid-cols-2 gap-3">
                    {menuData.sistema.links.filter((link) => link.href.includes("#forx-")).map((link) => (
                      <MenuItemLink
                        key={link.label}
                        link={link}
                        onClick={closeMenus}
                        className="group flex min-w-0 flex-col rounded-xl border border-white/[0.08] bg-[#161616] p-2 transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-0.5 hover:border-white/10 hover:shadow-[0_14px_30px_-16px_rgba(0,0,0,0.45)]"
                      >
                        <ProductArt kind={link.href.includes("clinica") ? "clinica" : "pro"} />
                        <span className="mt-2 flex items-center justify-between gap-2 px-1">
                          <span className="text-sm font-semibold text-[#fafafa]">{link.label}</span>
                          <ArrowUpRight size={14} className="shrink-0 text-white/30 transition-colors group-hover:text-[#ffd400]" />
                        </span>
                        {link.description && (
                          <span className="mt-0.5 line-clamp-2 px-1 text-[11px] leading-[1.4] text-white/50">{link.description}</span>
                        )}
                      </MenuItemLink>
                    ))}
                  </div>
                )}
              </div>

              {activeMenu === "sistema" ? (
                /* MÓDULOS DO SISTEMA FORX (mesmos grupos do CRM) */
                <div className="grid gap-x-6 gap-y-4 border-t border-white/[0.08] pt-4 sm:grid-cols-3 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
                  {moduleGroups.map(({ group, label, items }, groupIndex) => (
                    <motion.div
                      key={group}
                      className="min-w-0"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: groupIndex * 0.06 }}
                    >
                      <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">{label}</p>
                      <ul className="grid gap-0.5">
                        {items.map((item) => {
                          const Icon = item.icon;
                          return (
                            <li key={item.slug}>
                              <Link
                                href={href(item.href)}
                                onClick={closeMenus}
                                className="group flex items-start gap-3 rounded-lg px-2 py-1.5 transition-colors hover:bg-[#ffd400]/[0.05]"
                              >
                                <Icon size={17} className="mt-0.5 shrink-0 text-white/45 transition-colors group-hover:text-[#ffd400]" />
                                <span className="min-w-0">
                                  <span className="block text-[14px] font-medium leading-snug text-[#fafafa] group-hover:text-[#ffd400]">{item.name}</span>
                                  <span className="mt-0.5 block truncate text-xs text-white/45">{item.menu}</span>
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              ) : (
              <div className="grid grid-cols-1 gap-x-8 border-t border-white/[0.08] pt-4 sm:grid-cols-2 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
                  {menuData[activeMenu].links.map((link, index) => (
                    <motion.div
                      key={`${activeMenu}-${link.label}`}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.045 }}
                    >
                      <MenuItemLink
                        link={link}
                        onClick={closeMenus}
                        className="group flex min-h-[58px] items-center gap-3 border-b border-white/[0.08] py-3 text-left transition-colors hover:text-[#ffd400]"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/[0.05] text-white/55 transition-colors group-hover:bg-[#ffd400]/10 group-hover:text-[#ffd400]"><ArrowUpRight size={15} /></span>
                        <span className="min-w-0">
                          <span className="block text-[14px] font-medium leading-snug">{link.label}</span>
                          {link.description && <span className="mt-1 block line-clamp-1 text-xs text-white/45">{link.description}</span>}
                        </span>
                      </MenuItemLink>
                    </motion.div>
                  ))}
              </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* MENU MOBILE */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-82px)] overflow-y-auto border-t border-white/10 bg-[#0c0c0c] xl:hidden"
          >
            <div className="px-6 py-6">

              {menuItems.map((item) => {
                const isOpen = mobileSection === item.key;

                return (
                  <div
                    key={item.key}
                    className="border-b border-white/10"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setMobileSection(isOpen ? null : item.key)
                      }
                      className="flex w-full items-center justify-between py-5 text-left text-lg"
                    >
                      {item.label}

                      <ChevronDown
                        size={18}
                        className={`transition-transform ${
                          isOpen
                            ? "rotate-180 text-[#ffe776]"
                            : "text-white/50"
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{
                            opacity: 1,
                            height: "auto",
                          }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-2 pb-5">
                            {item.href && (
                            <Link
                              href={href(item.href)}
                              onClick={closeMenus}
                              className="flex items-center justify-between rounded-xl border border-white/10 px-4 py-4 text-sm font-medium text-white"
                            >
                              {t.see(item.label)}
                              <ArrowUpRight
                                size={15}
                                className="text-[#ffe776]"
                              />
                            </Link>
                            )}

                            {/* Sistema: FORX Pro e FORX Clínica lado a lado, como no desktop */}
                            {item.key === "sistema" && (
                              <div className="grid grid-cols-2 gap-2">
                                {menuData.sistema.links.filter((link) => link.href.includes("#forx-")).map((link) => (
                                  <MenuItemLink
                                    key={link.label}
                                    link={link}
                                    onClick={closeMenus}
                                    className="flex flex-col rounded-xl bg-white/5 p-2"
                                  >
                                    <ProductArt kind={link.href.includes("clinica") ? "clinica" : "pro"} />
                                    <span className="mt-2.5 flex items-center justify-between gap-1 px-1 text-sm font-medium text-white">
                                      {link.label}
                                      <ArrowUpRight size={14} className="shrink-0 text-[#ffe776]" />
                                    </span>
                                    {link.description && (
                                      <span className="mt-1 px-1 pb-1 text-[11px] leading-[1.4] text-white/50">{link.description}</span>
                                    )}
                                  </MenuItemLink>
                                ))}
                              </div>
                            )}

                            {item.key !== "sistema" && menuData[item.key].links.map((link) => (
                              <MenuItemLink
                                key={link.label}
                                link={link}
                                onClick={closeMenus}
                                className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-4 text-sm text-white/75"
                              >
                                {link.label}
                                <ArrowUpRight
                                  size={15}
                                  className="text-[#ffe776]"
                                />
                              </MenuItemLink>
                            ))}

                            {/* Módulos do Sistema FORX, agrupados como no CRM */}
                            {item.key === "sistema" &&
                              moduleGroups.map(({ group, label, items }) => (
                                <div key={group} className="pt-3">
                                  <p className="px-1 pb-2 text-[10px] font-semibold tracking-[0.2em] text-white/40">{label}</p>
                                  <div className="grid grid-cols-2 gap-2">
                                    {items.map((module) => {
                                      const Icon = module.icon;
                                      return (
                                        <Link
                                          key={module.slug}
                                          href={href(module.href)}
                                          onClick={closeMenus}
                                          className="flex items-center gap-2.5 rounded-xl bg-white/5 px-3 py-3.5 text-sm text-white/75"
                                        >
                                          <Icon size={16} className="shrink-0 text-[#ffe776]" />
                                          {module.name}
                                        </Link>
                                      );
                                    })}
                                  </div>
                                </div>
                              ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              {/* PREÇOS E PLANOS MOBILE */}
              <Link
                href={href("/precos")}
                onClick={closeMenus}
                className="flex items-center justify-between border-b border-white/10 py-5 text-lg text-white"
              >
                {t.pricing}
                <ArrowUpRight size={18} className="text-white/50" />
              </Link>

              {/* IDIOMA MOBILE */}
              <LanguageSwitcher
                variant="inline"
                onNavigate={closeMenus}
                className="border-b border-white/10 py-4 text-sm"
              />

              {/* ENTRAR MOBILE */}
              <a
                href={platformLoginLink}
                onClick={closeMenus}
                className="block py-5 text-lg text-white"
              >
                {t.login}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
