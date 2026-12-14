import type { Metadata } from "next";
import { BriefcaseBusiness, Monitor, PanelsTopLeft, Search, Target, Video } from "lucide-react";

import MegaMenu from "@/app/components/MegaMenu";
import WhatsAppFloat from "@/app/components/WhatsAppFloat";
import SplitHero, { HeroPanel } from "@/app/components/scenes/SplitHero";
import SmallFooter from "@/app/components/scenes/SmallFooter";
import { BlockHead, CtaGlow, SceneEffectsRoot } from "@/app/components/scenes/blocks";
import { FeatureCards, StepCards } from "@/app/components/scenes/cards";
import s from "@/app/components/scenes/scenes.module.css";
import { getLang } from "@/app/i18n-server";
import type { Dict } from "@/app/i18n";
import { breadcrumbSchema, jsonLd, pageMetadata, serviceSchema } from "@/app/seo";

const PATH = "/trafego-pago";

const TEXT: Dict<{
  title: string;
  /** Nome do serviço (breadcrumb e schema.org). */
  name: string;
  description: string;
  eyebrow: string;
  hero: [string, string];
  lead: string;
  heroNote: string;
  platformsLabel: string;
  platformsTitle: [string, string];
  platformsLead: string;
  platforms: { name: string; description: string; objective: string }[];
  processLabel: string;
  processTitle: [string, string];
  steps: { title: string; description: string }[];
  ctaLabel: string;
  ctaTitle: [string, string];
  ctaText: string;
  ctaButton: string;
  whatsapp: string;
}> = {
  pt: {
    title: "Tráfego Pago: Google Ads, Meta Ads e Microsoft Ads",
    description: "Conheça como a FORX planeja, cria e acompanha campanhas no Google Ads, Meta Ads, Microsoft Ads, TikTok Ads e LinkedIn Ads para atrair oportunidades para o seu negócio.",
    name: "Tráfego pago",
    eyebrow: "TRÁFEGO PAGO",
    heroNote: "Você acompanha os resultados de cada campanha.",
    hero: ["Anúncios para alcançar", "quem importa."],
    lead: "Cada plataforma encontra pessoas em momentos diferentes. A FORX ajuda a escolher os canais, criar campanhas e acompanhar os resultados com objetivos definidos para o seu negócio.",
    platformsLabel: "PLATAFORMAS DE ANÚNCIOS",
    platformsTitle: ["Cinco canais,", "diferentes oportunidades."],
    platformsLead: "A estratégia depende do seu público, da sua região e do que você quer divulgar.",
    platforms: [
      { name: "Google Ads", description: "Anúncios na busca do Google para aparecer quando alguém pesquisa por produtos ou serviços como os seus. A campanha pode ser direcionada por termos, localização e objetivo.", objective: "Alcançar quem já está procurando" },
      { name: "Meta Ads", description: "Campanhas no Instagram e no Facebook para apresentar sua marca, divulgar uma oferta e alcançar públicos por região e interesses.", objective: "Descobrir e atrair novos públicos" },
      { name: "Microsoft Ads", description: "Anúncios na busca do Bing e em canais da rede Microsoft, ampliando a presença da sua empresa para pessoas que pesquisam por lá.", objective: "Expandir sua presença nas buscas" },
      { name: "TikTok Ads", description: "Anúncios em vídeo no TikTok para apresentar produtos e serviços a públicos que consomem e descobrem novidades pela plataforma.", objective: "Gerar descoberta com conteúdo em vídeo" },
      { name: "LinkedIn Ads", description: "Campanhas na rede profissional do LinkedIn para alcançar públicos por área de atuação, cargo, setor ou empresa, especialmente em estratégias B2B.", objective: "Conectar sua empresa a públicos profissionais" },
    ],
    processLabel: "COMO FUNCIONA",
    processTitle: ["Campanhas acompanhadas", "de ponta a ponta."],
    steps: [
      { title: "Definimos o objetivo", description: "Entendemos seu serviço, público, região e metas para escolher os canais e estruturar a estratégia." },
      { title: "Preparamos as campanhas", description: "Configuramos públicos ou termos de busca, localização, anúncios e destino dos cliques de acordo com o plano." },
      { title: "Acompanhamos e ajustamos", description: "Monitoramos o desempenho e fazemos ajustes nas campanhas para manter o trabalho alinhado aos objetivos." },
      { title: "Analisamos os resultados", description: "Você acompanha os principais dados e recebe informações para entender o que está funcionando e orientar os próximos passos." },
    ],
    ctaLabel: "VAMOS PLANEJAR?",
    ctaTitle: ["Encontre o canal", "certo para crescer."],
    ctaText: "Converse com a FORX sobre seus objetivos e descubra quais campanhas fazem sentido para o seu negócio.",
    ctaButton: "Quero anunciar",
    whatsapp: "Oi! Vim pelo site e quero conversar sobre campanhas de tráfego pago para o meu negócio.",
  },
  en: {
    title: "Paid Advertising: Google Ads, Meta Ads and Microsoft Ads",
    description: "Learn how FORX plans, creates, and monitors Google Ads, Meta Ads, Microsoft Ads, TikTok Ads, and LinkedIn Ads campaigns to bring opportunities to your business.",
    name: "Paid advertising",
    eyebrow: "PAID ADVERTISING",
    heroNote: "You can follow the results of every campaign.",
    hero: ["Ads that reach", "the right people."],
    lead: "Each platform reaches people at different moments. FORX helps you choose the channels, create campaigns, and track results around your business goals.",
    platformsLabel: "ADVERTISING PLATFORMS",
    platformsTitle: ["Five channels,", "different opportunities."],
    platformsLead: "The strategy depends on your audience, location, and what you want to promote.",
    platforms: [
      { name: "Google Ads", description: "Search ads on Google that can appear when people look for products or services like yours. Campaigns can be tailored by search terms, location, and goal.", objective: "Reach people already searching" },
      { name: "Meta Ads", description: "Campaigns on Instagram and Facebook to introduce your brand, promote an offer, and reach audiences by location and interests.", objective: "Discover and attract new audiences" },
      { name: "Microsoft Ads", description: "Search ads on Bing and across Microsoft network placements, extending your presence to people who search there.", objective: "Expand your search presence" },
      { name: "TikTok Ads", description: "Video ads on TikTok to introduce products and services to audiences who watch and discover new things on the platform.", objective: "Drive discovery through video" },
      { name: "LinkedIn Ads", description: "Campaigns on LinkedIn's professional network to reach audiences by role, industry, job title, or company, especially for B2B goals.", objective: "Reach professional audiences" },
    ],
    processLabel: "HOW IT WORKS",
    processTitle: ["Campaigns managed", "from start to finish."],
    steps: [
      { title: "We define the goal", description: "We learn about your service, audience, location, and goals to choose channels and shape the strategy." },
      { title: "We prepare the campaigns", description: "We set up audiences or search terms, locations, ads, and click destinations according to the plan." },
      { title: "We monitor and adjust", description: "We track performance and make campaign adjustments to keep the work aligned with your goals." },
      { title: "We review the results", description: "You can follow the key data and understand what is working to guide the next steps." },
    ],
    ctaLabel: "LET'S PLAN",
    ctaTitle: ["Find the right channel", "for your next step."],
    ctaText: "Talk to FORX about your goals and find out which campaigns make sense for your business.",
    ctaButton: "I want to advertise",
    whatsapp: "Hi! I came from the website and want to discuss paid advertising campaigns for my business.",
  },
  es: {
    title: "Publicidad: Google Ads, Meta Ads y Microsoft Ads",
    description: "Conoce cómo FORX planifica, crea y acompaña campañas en Google Ads, Meta Ads, Microsoft Ads, TikTok Ads y LinkedIn Ads para atraer oportunidades a tu negocio.",
    name: "Publicidad digital",
    eyebrow: "PUBLICIDAD DIGITAL",
    heroNote: "Sigues los resultados de cada campaña.",
    hero: ["Anuncios para llegar", "a las personas indicadas."],
    lead: "Cada plataforma llega a las personas en momentos distintos. FORX te ayuda a elegir los canales, crear campañas y seguir los resultados según los objetivos de tu negocio.",
    platformsLabel: "PLATAFORMAS DE ANUNCIOS",
    platformsTitle: ["Cinco canales,", "distintas oportunidades."],
    platformsLead: "La estrategia depende de tu público, tu zona y lo que quieras promocionar.",
    platforms: [
      { name: "Google Ads", description: "Anuncios en las búsquedas de Google para aparecer cuando alguien busca productos o servicios como los tuyos. La campaña puede orientarse por términos, ubicación y objetivo.", objective: "Llegar a quienes ya están buscando" },
      { name: "Meta Ads", description: "Campañas en Instagram y Facebook para presentar tu marca, promocionar una oferta y llegar a públicos por zona e intereses.", objective: "Descubrir y atraer nuevos públicos" },
      { name: "Microsoft Ads", description: "Anuncios en las búsquedas de Bing y en canales de la red Microsoft, ampliando la presencia de tu negocio entre quienes buscan allí.", objective: "Ampliar tu presencia en búsquedas" },
      { name: "TikTok Ads", description: "Anuncios en video en TikTok para presentar productos y servicios a públicos que descubren novedades en la plataforma.", objective: "Generar descubrimiento con videos" },
      { name: "LinkedIn Ads", description: "Campañas en la red profesional de LinkedIn para llegar a públicos por cargo, sector, área de trabajo o empresa, especialmente en estrategias B2B.", objective: "Conectar con públicos profesionales" },
    ],
    processLabel: "CÓMO FUNCIONA",
    processTitle: ["Campañas acompañadas", "de principio a fin."],
    steps: [
      { title: "Definimos el objetivo", description: "Conocemos tu servicio, público, zona y metas para elegir los canales y definir la estrategia." },
      { title: "Preparamos las campañas", description: "Configuramos públicos o términos de búsqueda, ubicación, anuncios y destino de los clics según el plan." },
      { title: "Acompañamos y ajustamos", description: "Seguimos el rendimiento y ajustamos las campañas para mantener el trabajo alineado con tus objetivos." },
      { title: "Analizamos los resultados", description: "Puedes seguir los datos principales y entender qué funciona para orientar los próximos pasos." },
    ],
    ctaLabel: "¿LO PLANIFICAMOS?",
    ctaTitle: ["Encuentra el canal", "adecuado para crecer."],
    ctaText: "Conversa con FORX sobre tus objetivos y descubre qué campañas tienen sentido para tu negocio.",
    ctaButton: "Quiero anunciarme",
    whatsapp: "¡Hola! Vengo del sitio y quiero conversar sobre campañas de publicidad para mi negocio.",
  },
};

const PLATFORM_ICONS = [Search, PanelsTopLeft, Monitor, Video, BriefcaseBusiness];

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const t = TEXT[lang];
  return pageMetadata({ lang, title: t.title, description: t.description, path: PATH });
}

export default async function TrafegoPagoPage() {
  const lang = await getLang();
  const t = TEXT[lang];

  return (
    <main className={s.main}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd([
          breadcrumbSchema(lang, [{ name: t.name, path: PATH }]),
          serviceSchema({ lang, name: t.name, description: t.description, path: PATH }),
        ])}
      />
      <MegaMenu />
      <SplitHero
        eyebrow={t.eyebrow}
        title={{ before: t.hero[0], highlight: t.hero[1] }}
        description={t.lead}
        primary={{ label: t.ctaButton, whatsapp: { source: "trafego_pago_hero", message: t.whatsapp } }}
        note={t.heroNote}
        aside={
          <HeroPanel
            icon={<Target size={22} aria-hidden="true" />}
            title={t.name}
            subtitle={t.platformsLabel}
            items={t.platforms.map((platform) => platform.name)}
          />
        }
      />

      <SceneEffectsRoot className={`${s.scenes} ${s.rest}`}>
        <section id="plataformas" className={s.block} data-tone="light">
          <BlockHead
            label={t.platformsLabel}
            title={[{ text: t.platformsTitle[0] }, { br: true }, { text: ` ${t.platformsTitle[1]}` }]}
            lead={t.platformsLead}
          />
          <FeatureCards
            items={t.platforms.map((platform, index) => {
              const Icon = PLATFORM_ICONS[index];
              return {
                icon: <Icon size={20} aria-hidden="true" />,
                title: platform.name,
                text: platform.description,
                footer: platform.objective,
              };
            })}
          />
        </section>

        <section className={s.block} data-tone="light">
          <BlockHead
            label={t.processLabel}
            title={[{ text: t.processTitle[0] }, { br: true }, { text: ` ${t.processTitle[1]}` }]}
          />
          <StepCards steps={t.steps.map((step) => ({ title: step.title, text: step.description }))} />
        </section>

        <div id="contato">
          <CtaGlow
            label={t.ctaLabel}
            title={[{ text: t.ctaTitle[0] }, { br: true }, { text: ` ${t.ctaTitle[1]}` }]}
            text={t.ctaText}
            button={{ label: t.ctaButton, whatsapp: { source: "trafego_pago_campanhas", message: t.whatsapp } }}
          />
        </div>
      </SceneEffectsRoot>
      <SmallFooter />
      <WhatsAppFloat source="trafego_pago_flutuante" message={t.whatsapp} />
    </main>
  );
}
