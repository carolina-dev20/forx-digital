import type { Metadata } from "next";
import { ImagePlus } from "lucide-react";
import { CalendarDays, Palette, PenLine } from "lucide-react";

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

const PATH = "/redes-sociais";

const TEXT: Dict<{
  title: string;
  /** Nome do serviço (breadcrumb e schema.org). */
  name: string;
  description: string;
  eyebrow: string;
  hero: [string, string];
  lead: string;
  heroNote: string;
  benefitsLabel: string;
  benefitsTitle: [string, string];
  benefitsLead: string;
  cards: { title: string; description: string }[];
  processLabel: string;
  processTitle: [string, string];
  process: { title: string; description: string }[];
  ctaLabel: string;
  ctaTitle: [string, string];
  ctaText: string;
  ctaButton: string;
  whatsapp: string;
}> = {
  pt: {
    title: "Conteúdo para Redes Sociais: Instagram e Facebook",
    name: "Conteúdo para redes sociais",
    description: "Produção de conteúdo para Instagram e Facebook: artes alinhadas à sua marca, legendas com chamadas para ação e calendário de publicações.",
    eyebrow: "REDES SOCIAIS",
    heroNote: "Você aprova cada post antes de publicar.",
    hero: ["Perfil parado também", "afasta clientes."],
    lead: "Antes de chamar no WhatsApp, o cliente olha o seu Instagram. A FORX cria conteúdo para o seu negócio parecer ativo, profissional e fácil de escolher.",
    benefitsLabel: "O QUE A FORX PRODUZ",
    benefitsTitle: ["Conteúdo pensado para", "o seu negócio."],
    benefitsLead: "Cada publicação combina identidade visual, mensagem e planejamento para apresentar melhor o que você oferece.",
    cards: [
      { title: "Artes com a sua marca", description: "Posts e stories com as cores e o estilo do seu negócio, para o perfil ficar bonito e fácil de reconhecer." },
      { title: "Legendas que chamam para a ação", description: "Textos claros, com convite para agendar ou chamar no WhatsApp, pensados para clientes da sua região." },
      { title: "Calendário de publicações", description: "Planejamento do que postar e quando, para o seu perfil não ficar parado." },
    ],
    processLabel: "COMO FUNCIONA",
    processTitle: ["Da ideia à publicação,", "com você no controle."],
    process: [
      { title: "Entendemos sua marca", description: "Alinhamos seus serviços, público, estilo visual e objetivo para criar conteúdo coerente com o seu negócio." },
      { title: "Planejamos os temas", description: "Organizamos ideias e datas em um calendário para manter uma presença regular nas redes." },
      { title: "Criamos artes e legendas", description: "Produzimos as peças e os textos com a identidade da sua marca e chamadas claras para seus clientes." },
      { title: "Você aprova e publica", description: "Você revisa o material. Com tudo aprovado, recebe os conteúdos prontos e o calendário para publicar." },
    ],
    ctaLabel: "VAMOS CRIAR?",
    ctaTitle: ["Seu perfil pode", "trabalhar por você."],
    ctaText: "Conte para a FORX sobre o seu negócio e vamos conversar sobre conteúdo para as suas redes sociais.",
    ctaButton: "Quero conteúdo para as minhas redes",
    whatsapp: "Oi! Vim pelo site e quero conteúdo para as redes sociais do meu negócio.",
  },
  en: {
    title: "Social Media Content for Instagram and Facebook",
    name: "Social media content",
    description: "Content for Instagram and Facebook: branded graphics, captions with calls to action, and a posting calendar.",
    eyebrow: "SOCIAL MEDIA",
    heroNote: "You approve every post before it goes live.",
    hero: ["An inactive profile", "can lose customers."],
    lead: "Before messaging you, customers often check your Instagram. FORX creates content that makes your business look active, professional, and easy to choose.",
    benefitsLabel: "WHAT FORX CREATES",
    benefitsTitle: ["Content designed for", "your business."],
    benefitsLead: "Each post brings together your visual identity, message, and planning to present your offer clearly.",
    cards: [
      { title: "Graphics in your brand style", description: "Posts and stories using your business colors and style, so your profile looks polished and recognizable." },
      { title: "Captions that prompt action", description: "Clear copy that invites people to book or message you, written for customers in your area." },
      { title: "Posting calendar", description: "A plan for what to post and when, so your profile stays active." },
    ],
    processLabel: "HOW IT WORKS",
    processTitle: ["From idea to post,", "with you in control."],
    process: [
      { title: "We learn about your brand", description: "We align on your services, audience, visual style, and goals so the content fits your business." },
      { title: "We plan the topics", description: "We organize ideas and dates in a calendar to help you stay consistently present on social media." },
      { title: "We create graphics and captions", description: "We produce branded visuals and copy with clear calls to action for your customers." },
      { title: "You approve and post", description: "You review the materials. Once approved, you receive ready-to-post content and its calendar." },
    ],
    ctaLabel: "LET'S CREATE",
    ctaTitle: ["Your profile can", "work for you."],
    ctaText: "Tell FORX about your business and let's talk about content for your social media.",
    ctaButton: "I want social media content",
    whatsapp: "Hi! I came from the website and want social media content for my business.",
  },
  es: {
    title: "Contenido para Redes Sociales: Instagram y Facebook",
    name: "Contenido para redes sociales",
    description: "Contenido para Instagram y Facebook: diseños alineados con tu marca, textos con llamadas a la acción y calendario de publicaciones.",
    eyebrow: "REDES SOCIALES",
    heroNote: "Apruebas cada publicación antes de publicarla.",
    hero: ["Un perfil inactivo", "también aleja clientes."],
    lead: "Antes de escribirte por WhatsApp, el cliente mira tu Instagram. FORX crea contenido para que tu negocio parezca activo, profesional y fácil de elegir.",
    benefitsLabel: "QUÉ PRODUCE FORX",
    benefitsTitle: ["Contenido pensado para", "tu negocio."],
    benefitsLead: "Cada publicación combina identidad visual, mensaje y planificación para presentar mejor lo que ofreces.",
    cards: [
      { title: "Diseños con tu marca", description: "Posts e historias con los colores y el estilo de tu negocio, para que el perfil se vea atractivo y reconocible." },
      { title: "Textos que invitan a actuar", description: "Mensajes claros que invitan a reservar o escribir por WhatsApp, pensados para clientes de tu zona." },
      { title: "Calendario de publicaciones", description: "Planificación de qué publicar y cuándo, para que tu perfil no quede inactivo." },
    ],
    processLabel: "CÓMO FUNCIONA",
    processTitle: ["De la idea a la publicación,", "con tu aprobación."],
    process: [
      { title: "Conocemos tu marca", description: "Alineamos tus servicios, público, estilo visual y objetivos para crear contenido coherente con tu negocio." },
      { title: "Planificamos los temas", description: "Organizamos ideas y fechas en un calendario para mantener una presencia regular en redes." },
      { title: "Creamos diseños y textos", description: "Preparamos las piezas y los textos con la identidad de tu marca y llamadas claras para tus clientes." },
      { title: "Apruebas y publicas", description: "Revisas el material. Una vez aprobado, recibes el contenido listo y el calendario para publicar." },
    ],
    ctaLabel: "¿CREAMOS?",
    ctaTitle: ["Tu perfil puede", "trabajar por ti."],
    ctaText: "Cuéntale a FORX sobre tu negocio y conversemos sobre contenido para tus redes sociales.",
    ctaButton: "Quiero contenido para mis redes",
    whatsapp: "¡Hola! Vengo del sitio y quiero contenido para las redes sociales de mi negocio.",
  },
};

const CARD_ICONS = [Palette, PenLine, CalendarDays];

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const t = TEXT[lang];
  return pageMetadata({ lang, title: t.title, description: t.description, path: PATH });
}

export default async function RedesSociaisPage() {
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
        primary={{ label: t.ctaButton, whatsapp: { source: "redes_sociais_hero", message: t.whatsapp } }}
        note={t.heroNote}
        aside={
          <HeroPanel
            icon={<ImagePlus size={22} aria-hidden="true" />}
            title={t.name}
            subtitle="Instagram · Facebook"
            items={t.cards.map((card) => card.title)}
          />
        }
      />

      <SceneEffectsRoot className={`${s.scenes} ${s.rest}`}>
        <section id="conteudo" className={s.block} data-tone="light">
          <BlockHead
            label={t.benefitsLabel}
            title={[{ text: t.benefitsTitle[0] }, { br: true }, { text: ` ${t.benefitsTitle[1]}` }]}
            lead={t.benefitsLead}
          />
          <FeatureCards
            items={t.cards.map((card, index) => {
              const Icon = CARD_ICONS[index];
              return { icon: <Icon size={20} aria-hidden="true" />, title: card.title, text: card.description };
            })}
          />
        </section>

        <section className={s.block} data-tone="light">
          <BlockHead
            label={t.processLabel}
            title={[{ text: t.processTitle[0] }, { br: true }, { text: ` ${t.processTitle[1]}` }]}
          />
          <StepCards steps={t.process.map((step) => ({ title: step.title, text: step.description }))} />
        </section>

        <div id="contato">
          <CtaGlow
            label={t.ctaLabel}
            title={[{ text: t.ctaTitle[0] }, { br: true }, { text: ` ${t.ctaTitle[1]}` }]}
            text={t.ctaText}
            button={{ label: t.ctaButton, whatsapp: { source: "redes_sociais_conteudo", message: t.whatsapp } }}
          />
        </div>
      </SceneEffectsRoot>
      <SmallFooter />
      <WhatsAppFloat source="redes_sociais_flutuante" message={t.whatsapp} />
    </main>
  );
}
