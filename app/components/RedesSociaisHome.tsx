"use client";

import { ArrowUpRight, CalendarDays, Palette, PenLine } from "lucide-react";

import { BlockHead, d } from "./scenes/blocks";
import s from "./scenes/scenes.module.css";
import { useLang } from "./LangProvider";
import WhatsAppLink from "./WhatsAppLink";
import type { Dict } from "../i18n";

const TEXT: Dict<{
  label: string;
  title: string;
  lead: string;
  cards: { title: string; text: string }[];
  button: string;
  message: string;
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
    button: "Quero conteúdo para as minhas redes",
    message: "Oi! Vim pelo site e quero saber sobre a produção de conteúdo para redes sociais.",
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
    button: "I want content for my social media",
    message: "Hi! I came from the website and I want to know about social media content.",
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
    button: "Quiero contenido para mis redes",
    message: "¡Hola! Vengo del sitio web y quiero saber sobre la creación de contenido para redes sociales.",
  },
};

const ICONS = [Palette, PenLine, CalendarDays];

/** Home: produção de conteúdo para redes sociais (logo depois da identidade visual). */
export default function RedesSociaisHome() {
  const lang = useLang();
  const t = TEXT[lang];

  return (
    <section id="conteudo-redes-sociais" className={`${s.block} scroll-mt-20`} data-tone="light">
      <BlockHead label={t.label} title={[{ text: t.title }]} lead={t.lead} />

      <ul className="mt-10 grid gap-5 md:grid-cols-3">
        {t.cards.map((card, index) => {
          const Icon = ICONS[index];
          return (
            <li
              key={card.title}
              className={`${s.fade} group rounded-[20px] border border-[var(--panel-line)] bg-[var(--card)] p-6 transition-[border-color,box-shadow,translate] duration-300 hover:border-[#7942E8]/40 hover:shadow-[0_18px_40px_-18px_rgba(59,7,100,0.35)] motion-safe:hover:-translate-y-1`}
              data-fade
              style={d(0.08 * index)}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#3b0764] text-white transition-colors duration-300 group-hover:bg-[#7942E8]">
                <Icon size={20} aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-[20px] font-medium tracking-[-0.02em] text-[var(--fg)]">{card.title}</h3>
              <p className="mt-2 text-[15px] leading-6 text-[var(--fg-2)]">{card.text}</p>
            </li>
          );
        })}
      </ul>

      <p className={`${s.fade} mt-9`} data-fade>
        <WhatsAppLink
          source="home_redes_sociais"
          message={t.message}
          className="inline-flex items-center gap-2 rounded-full bg-[#1a1238] px-6 py-3.5 text-sm font-semibold text-white! transition-colors hover:bg-[#3b0764] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7942E8]"
        >
          {t.button}
          <ArrowUpRight size={16} aria-hidden="true" />
        </WhatsAppLink>
      </p>
    </section>
  );
}
