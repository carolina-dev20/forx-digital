"use client";

import Link from "next/link";
import { ArrowRight, CalendarDays, Palette, PenLine } from "lucide-react";

import { BlockHead } from "./scenes/blocks";
import { FeatureCards } from "./scenes/cards";
import s from "./scenes/scenes.module.css";
import { useHref, useLang } from "./LangProvider";
import type { Dict } from "../i18n";

const TEXT: Dict<{
  label: string;
  title: string;
  lead: string;
  cards: { title: string; text: string }[];
  button: string;
}> = {
  pt: {
    label: "REDES SOCIAIS",
    title: "Perfil parado também afasta clientes.",
    lead: "Antes de chamar no WhatsApp, o cliente olha o seu Instagram. A FORX cria o conteúdo para o seu negócio parecer ativo, profissional e fácil de escolher.",
    cards: [
      { title: "Artes com a sua marca", text: "Posts e stories com as cores e o estilo do seu negócio, para o perfil ficar bonito e fácil de reconhecer." },
      { title: "Legendas que chamam para a ação", text: "Textos claros, com convite para agendar ou chamar no WhatsApp, pensados para clientes da sua região." },
      { title: "Calendário de publicações", text: "Planejamento do que postar e quando, para o seu perfil não ficar parado." },
    ],
    button: "Veja como funciona o conteúdo para redes",
  },
  en: {
    label: "SOCIAL MEDIA",
    title: "An inactive profile also drives customers away.",
    lead: "Before messaging you on WhatsApp, customers check your Instagram. FORX creates content so your business looks active, professional and easy to choose.",
    cards: [
      { title: "Graphics with your brand", text: "Posts and stories with your business's colors and style, so your profile looks good and is easy to recognize." },
      { title: "Captions with a call to action", text: "Clear copy that invites people to book or message you on WhatsApp, written for customers in your area." },
      { title: "Posting calendar", text: "A plan for what to post and when, so your profile never goes quiet." },
    ],
    button: "See how social media content works",
  },
  es: {
    label: "REDES SOCIALES",
    title: "Un perfil inactivo también aleja clientes.",
    lead: "Antes de escribirte por WhatsApp, el cliente mira tu Instagram. FORX crea el contenido para que tu negocio se vea activo, profesional y fácil de elegir.",
    cards: [
      { title: "Diseños con tu marca", text: "Posts y stories con los colores y el estilo de tu negocio, para que tu perfil se vea bien y sea fácil de reconocer." },
      { title: "Textos que invitan a actuar", text: "Textos claros, con invitación a agendar o escribir por WhatsApp, pensados para clientes de tu zona." },
      { title: "Calendario de publicaciones", text: "Planificación de qué publicar y cuándo, para que tu perfil no quede inactivo." },
    ],
    button: "Mira cómo funciona el contenido para redes",
  },
};

const ICONS = [Palette, PenLine, CalendarDays];

/** Home: produção de conteúdo para redes sociais (leva para /redes-sociais). */
export default function RedesSociaisHome() {
  const lang = useLang();
  const href = useHref();
  const t = TEXT[lang];

  return (
    <section id="conteudo-redes-sociais" className={`${s.block} scroll-mt-20`} data-tone="light">
      <BlockHead label={t.label} title={[{ text: t.title }]} lead={t.lead} />

      <FeatureCards
        items={t.cards.map((card, index) => {
          const Icon = ICONS[index];
          return { icon: <Icon size={20} aria-hidden="true" />, title: card.title, text: card.text };
        })}
      />

      <p className={`${s.fade} mt-9`} data-fade>
        <Link
          href={href("/redes-sociais")}
          className="inline-flex items-center gap-2 rounded-full bg-[#1a1238] px-6 py-3.5 text-sm font-semibold text-white! transition-colors hover:bg-[#3b0764] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7942E8]"
        >
          {t.button}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </p>
    </section>
  );
}
