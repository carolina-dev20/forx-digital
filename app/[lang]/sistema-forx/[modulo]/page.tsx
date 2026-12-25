import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import MegaMenu from "@/app/components/MegaMenu";
import SiteFooter from "@/app/components/SiteFooter";
import WhatsAppFloat from "@/app/components/WhatsAppFloat";
import AgendaDemo from "@/app/components/cases/AgendaDemo";
import SplitHero, { HeroPanel } from "@/app/components/scenes/SplitHero";
import { BlockHead, CtaGlow, SceneEffectsRoot } from "@/app/components/scenes/blocks";
import { CARD, CARD_HOVER, FeatureCards } from "@/app/components/scenes/cards";
import s from "@/app/components/scenes/scenes.module.css";
import { getLang } from "@/app/i18n-server";
import { localizePath, type Dict } from "@/app/i18n";
import { breadcrumbSchema, jsonLd, pageMetadata, serviceSchema } from "@/app/seo";
import { MODULE_GROUPS, MODULE_SLUGS, getModules, isModuleSlug } from "@/data/modulos";

/** Página de cada módulo do Sistema FORX: /sistema-forx/crm, /sistema-forx/agenda... */
type Props = { params: Promise<{ modulo: string }> };

/**
 * Sem validação de "navegação instantânea" (o mesmo das landing pages /lp): a página lê o
 * módulo da URL fora de <Suspense>, mas todos os módulos já são pré-gerados no build
 * (generateStaticParams), então a página inteira é estática e não espera dados.
 */
export const instant = false;

export async function generateStaticParams() {
  return MODULE_SLUGS.map((modulo) => ({ modulo }));
}

const UI: Dict<{
  system: string;
  seoTitle: (name: string) => string;
  primary: (name: string) => string;
  overview: string;
  note: string;
  featuresLabel: string;
  featuresTitle: (name: string) => string;
  othersLabel: string;
  othersTitle: string;
  ctaLabel: string;
  ctaTitle: [string, string];
  ctaText: string;
  /** Chamada final do FORX Menu, que só existe no FORX Pro. */
  ctaTextMenu: string;
  ctaButton: string;
}> = {
  pt: {
    system: "Sistema FORX",
    seoTitle: (name) => `${name} no Sistema FORX`,
    primary: () => "Quero ver funcionando",
    overview: "Conhecer o Sistema FORX",
    note: "A FORX implanta o sistema e acompanha com você.",
    featuresLabel: "O QUE O MÓDULO FAZ",
    featuresTitle: (name) => `${name} no dia a dia.`,
    othersLabel: "OUTROS MÓDULOS",
    othersTitle: "Tudo o que o Sistema FORX faz.",
    ctaLabel: "VAMOS CONVERSAR?",
    ctaTitle: ["Veja o Sistema FORX", "funcionando no seu negócio."],
    ctaText: "Peça uma demonstração pelo WhatsApp e descubra qual versão, FORX Pro ou FORX Clínica, combina com a sua rotina.",
    ctaTextMenu: "Peça uma demonstração pelo WhatsApp e veja o FORX Menu, no FORX Pro, com os produtos do seu negócio.",
    ctaButton: "Quero uma demonstração",
  },
  en: {
    system: "FORX System",
    seoTitle: (name) => `${name} in the FORX System`,
    primary: () => "See it in action",
    overview: "Explore the FORX System",
    note: "FORX sets up the system and follows up with you.",
    featuresLabel: "WHAT THE MODULE DOES",
    featuresTitle: (name) => `${name}, day to day.`,
    othersLabel: "OTHER MODULES",
    othersTitle: "Everything the FORX System does.",
    ctaLabel: "SHALL WE TALK?",
    ctaTitle: ["See the FORX System", "working in your business."],
    ctaText: "Request a demo on WhatsApp and find out which edition, FORX Pro or FORX Clínica, fits your routine.",
    ctaTextMenu: "Request a demo on WhatsApp and see FORX Menu, in FORX Pro, with your own products.",
    ctaButton: "I want a demo",
  },
  es: {
    system: "Sistema FORX",
    seoTitle: (name) => `${name} en el Sistema FORX`,
    primary: () => "Verlo funcionando",
    overview: "Conocer el Sistema FORX",
    note: "FORX implementa el sistema y te acompaña.",
    featuresLabel: "QUÉ HACE EL MÓDULO",
    featuresTitle: (name) => `${name} en el día a día.`,
    othersLabel: "OTROS MÓDULOS",
    othersTitle: "Todo lo que hace el Sistema FORX.",
    ctaLabel: "¿HABLAMOS?",
    ctaTitle: ["Mira el Sistema FORX", "funcionando en tu negocio."],
    ctaText: "Pide una demostración por WhatsApp y descubre qué versión, FORX Pro o FORX Clínica, encaja con tu rutina.",
    ctaTextMenu: "Pide una demostración por WhatsApp y mira FORX Menu, en FORX Pro, con los productos de tu negocio.",
    ctaButton: "Quiero una demostración",
  },
};

async function getModule(params: Props["params"]) {
  const [{ modulo }, lang] = await Promise.all([params, getLang()]);
  // Módulo que não existe: leva para a página do Sistema FORX (sem beco sem saída).
  if (!isModuleSlug(modulo)) redirect(localizePath(lang, "/sistema-forx"));
  const modules = getModules(lang);
  const current = modules.find((m) => m.slug === modulo)!;
  return { lang, modules, current };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, current } = await getModule(params);
  return pageMetadata({
    lang,
    title: current.seoTitle ?? UI[lang].seoTitle(current.name),
    description: current.description,
    path: current.href,
  });
}

export default async function ModuloPage({ params }: Props) {
  const { lang, modules, current } = await getModule(params);
  const t = UI[lang];
  const Icon = current.icon;
  const whatsapp = (place: string) => ({
    source: `sistema_${current.slug.replace(/-/g, "_")}_${place}`,
    context: current.slug === "forx-menu" ? ("menu" as const) : undefined,
  });
  const others = modules.filter((m) => m.slug !== current.slug);

  return (
    <main className={s.main}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd([
          breadcrumbSchema(lang, [
            { name: t.system, path: "/sistema-forx" },
            { name: current.name, path: current.href },
          ]),
          serviceSchema({ lang, name: current.seoTitle ?? t.seoTitle(current.name), description: current.description, path: current.href }),
        ])}
      />

      <MegaMenu />

      {/* TOPO (padrão do site) */}
      <SplitHero
        eyebrow={`${t.system.toUpperCase()} · ${MODULE_GROUPS[lang][current.group]}`}
        title={{ before: current.hero[0], highlight: current.hero[1] }}
        description={current.description}
        primary={{ label: t.primary(current.name), whatsapp: whatsapp("hero") }}
        secondary={{ label: t.overview, href: localizePath(lang, "/sistema-forx") }}
        note={t.note}
        aside={
          current.slug === "agenda" ? (
            <AgendaDemo />
          ) : (
            <HeroPanel
              icon={<Icon size={22} aria-hidden="true" />}
              title={current.name}
              subtitle={t.system}
              items={current.panel}
            />
          )
        }
      />

      <SceneEffectsRoot className={`${s.scenes} ${s.rest}`}>
        {/* O QUE O MÓDULO FAZ */}
        <section className={s.block} data-tone="light">
          <BlockHead
            label={t.featuresLabel}
            title={[{ text: t.featuresTitle(current.name) }]}
            lead={current.support}
          />
          <FeatureCards
            // 3 destaques: 3 colunas; listas maiores que não fecham em 3 (ex.: 10): 2 colunas.
            columns={current.features.length % 3 === 0 ? 3 : 2}
            items={current.features.map((feature, index) => {
              const FeatureIcon = current.featureIcons?.[index] ?? Icon;
              return {
                icon: <FeatureIcon size={20} aria-hidden="true" />,
                title: feature.title,
                text: feature.text,
              };
            })}
          />
        </section>

        {/* OUTROS MÓDULOS */}
        <section className={s.block} data-tone="light">
          <BlockHead label={t.othersLabel} title={[{ text: t.othersTitle }]} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((item) => {
              const ItemIcon = item.icon;
              return (
                <li key={item.slug}>
                  <Link
                    href={localizePath(lang, item.href)}
                    className={`group flex h-full items-start gap-4 ${CARD} ${CARD_HOVER} p-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffd400]`}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)] text-[#0c0c0c] transition-colors duration-300 group-hover:brightness-110">
                      <ItemIcon size={18} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-[17px] font-medium text-[var(--fg)]">{item.name}</span>
                      <span className="mt-1 block text-sm leading-5 text-[var(--fg-2)]">{item.menu}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        {/* CHAMADA FINAL */}
        <CtaGlow
          label={t.ctaLabel}
          title={[{ text: t.ctaTitle[0] }, { br: true }, { text: ` ${t.ctaTitle[1]}` }]}
          text={current.slug === "forx-menu" ? t.ctaTextMenu : t.ctaText}
          button={{ label: t.ctaButton, whatsapp: whatsapp("final") }}
        />
      </SceneEffectsRoot>

      <SiteFooter />

      <WhatsAppFloat {...whatsapp("flutuante")} />
    </main>
  );
}
