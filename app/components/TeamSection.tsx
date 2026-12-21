"use client";

import Image from "next/image";
import { Check, MessageCircle } from "lucide-react";

import { type Dict } from "@/app/i18n";
import { useLang } from "./LangProvider";
import WhatsAppLink from "./WhatsAppLink";
import ContactNote from "./ContactNote";
import { BlockHead, d } from "./scenes/blocks";
import s from "./scenes/scenes.module.css";

type PersonKey = "ceo" | "coo";

/** Sem `name`, o cartão mostra só o cargo e a área. */
const PEOPLE: { key: PersonKey; name: string; role: string; src: string; position: string }[] = [
  { key: "ceo", name: "Carolina", role: "CEO", src: "/equipe/carolina.jpg", position: "object-[center_30%]" },
  { key: "coo", name: "Camila", role: "COO", src: "/equipe/camila.jpg", position: "object-[center_25%]" },
];

type PersonText = { area: string; description: string; withYou: string[] };

const TEXT: Dict<{
  label: string;
  title: string;
  lead: string;
  withYouLabel: string;
  photoAlt: (who: string) => string;
  people: Record<PersonKey, PersonText>;
  promisesTitle: string;
  promises: { title: string; text: string }[];
  ctaText: string;
  cta: string;
}> = {
  pt: {
    label: "NOSSO TIME",
    title: "Quem cuida do seu projeto",
    lead: "Seu negócio não precisa de várias plataformas. Precisa de uma solução inteligente que conecte tudo.",
    withYouLabel: "Com você em",
    photoAlt: (who) => `Foto de ${who}, FORX Digital`,
    people: {
      ceo: {
        area: "Estratégia e direção",
        description: "Entende o seu negócio, define a estratégia de cada projeto e garante que tudo o que entregamos esteja ligado a um resultado concreto: mais clientes.",
        withYou: ["Diagnóstico inicial", "Plano e prioridades", "Decisões estratégicas"],
      },
      coo: {
        area: "Operação e entregas",
        description: "Organiza o passo a passo do projeto, acompanha prazos e é quem te mantém atualizado do início ao fim, para nada ficar parado.",
        withYou: ["Cronograma e prazos", "Acompanhamento semanal", "Suporte depois da entrega"],
      },
    },
    promisesTitle: "Como trabalhamos com você",
    promises: [
      { title: "Atendimento direto", text: "Você conversa com as pessoas que tocam o seu projeto." },
      { title: "Tudo combinado antes", text: "Escopo, prazo e valores claros antes de começar." },
      { title: "Acompanhamento de perto", text: "Você sabe em que etapa o projeto está a cada passo." },
    ],
    ctaText: "Quer conversar com a gente antes de decidir?",
    cta: "Falar com a equipe no WhatsApp",
  },
  en: {
    label: "OUR TEAM",
    title: "Who takes care of your project",
    lead: "Your business doesn't need several platforms. It needs one smart solution that connects everything.",
    withYouLabel: "With you on",
    photoAlt: (who) => `Photo of ${who}, FORX Digital`,
    people: {
      ceo: {
        area: "Strategy and direction",
        description: "Understands your business, sets the strategy for each project and makes sure everything we deliver is tied to a concrete result: more customers.",
        withYou: ["Initial diagnosis", "Plan and priorities", "Strategic decisions"],
      },
      coo: {
        area: "Operations and delivery",
        description: "Organizes every step of the project, tracks deadlines and keeps you updated from start to finish, so nothing stalls.",
        withYou: ["Schedule and deadlines", "Weekly follow-up", "Support after delivery"],
      },
    },
    promisesTitle: "How we work with you",
    promises: [
      { title: "Direct contact", text: "You talk to the people working on your project." },
      { title: "Agreed upfront", text: "Clear scope, timeline and pricing before we start." },
      { title: "Close follow-up", text: "You always know which stage your project is in." },
    ],
    ctaText: "Want to talk to us before deciding?",
    cta: "Talk to the team on WhatsApp",
  },
  es: {
    label: "NUESTRO EQUIPO",
    title: "Quién cuida tu proyecto",
    lead: "Tu negocio no necesita varias plataformas. Necesita una solución inteligente que lo conecte todo.",
    withYouLabel: "Contigo en",
    photoAlt: (who) => `Foto de ${who}, FORX Digital`,
    people: {
      ceo: {
        area: "Estrategia y dirección",
        description: "Entiende tu negocio, define la estrategia de cada proyecto y garantiza que todo lo que entregamos esté ligado a un resultado concreto: más clientes.",
        withYou: ["Diagnóstico inicial", "Plan y prioridades", "Decisiones estratégicas"],
      },
      coo: {
        area: "Operación y entregas",
        description: "Organiza el paso a paso del proyecto, sigue los plazos y te mantiene informado de principio a fin, para que nada se detenga.",
        withYou: ["Cronograma y plazos", "Seguimiento semanal", "Soporte después de la entrega"],
      },
    },
    promisesTitle: "Cómo trabajamos contigo",
    promises: [
      { title: "Atención directa", text: "Hablas con las personas que llevan tu proyecto." },
      { title: "Todo acordado antes", text: "Alcance, plazos y precios claros antes de empezar." },
      { title: "Seguimiento cercano", text: "Siempre sabes en qué etapa está tu proyecto." },
    ],
    ctaText: "¿Quieres hablar con nosotros antes de decidir?",
    cta: "Hablar con el equipo por WhatsApp",
  },
};

/**
 * Equipe (home e /equipe). withNote: na página /equipe, esta é a chamada final da página,
 * então ganha o microtexto embaixo do botão de WhatsApp.
 */
export default function TeamSection({ withNote = false }: { withNote?: boolean }) {
  const t = TEXT[useLang()];

  return (
    <section id="equipe" className={`${s.block} scroll-mt-20`} data-tone="light">
      <BlockHead label={t.label} title={[{ text: t.title }]} lead={t.lead} />

      {/* Pessoas: foto à esquerda; nome, cargo e o que fazem pelo cliente à direita (empilha no celular) */}
      <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-5 max-[820px]:relative max-[820px]:-left-2.5">
        {PEOPLE.map((person, index) => {
          const text = t.people[person.key];
          const who = person.name || `${person.role} · ${text.area}`;

          return (
            <article
              key={person.key}
              className={`${s.fade} flex flex-col overflow-hidden rounded-[24px] sm:flex-row border border-[var(--panel-line)] bg-[var(--card)]`}
              data-fade
              style={d(index * 0.1)}
            >
              <div className="relative aspect-[16/11] w-full shrink-0 overflow-hidden bg-[#eeeaf5] sm:aspect-auto sm:min-h-[300px] sm:w-[40%] lg:w-[34%]">
                <Image
                  src={person.src}
                  alt={t.photoAlt(who)}
                  fill
                  sizes="(max-width: 639px) 100vw, 420px"
                  quality={90}
                  className={`object-cover ${person.position}`}
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold tracking-[0.14em] text-[var(--hl)] backdrop-blur">
                  {person.role}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-center p-4 sm:p-7 lg:px-12">
                {person.name ? (
                  <>
                    <h3 className="text-[19px] font-medium sm:text-[21px] tracking-[-0.02em] text-[var(--fg)]">{person.name}</h3>
                    <p className="mt-1 text-sm font-semibold text-[var(--hl)]">
                      {person.role} · {text.area}
                    </p>
                  </>
                ) : (
                  <h3 className="text-[20px] font-medium tracking-[-0.02em] text-[var(--fg)]">{text.area}</h3>
                )}

                <p className="mt-2 text-[13.5px] leading-[1.6] text-[var(--fg-2)] sm:text-[14.5px] sm:leading-6">{text.description}</p>

                <div className="pt-4 sm:pt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--fg-2)]">
                    {t.withYouLabel}
                  </p>
                  <ul className="mt-2.5 flex flex-wrap gap-1.5 sm:mt-3 sm:gap-2">
                    {text.withYou.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-[var(--panel-line)] bg-white px-2.5 py-1 text-[12px] text-[var(--fg)] sm:text-[13px]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Compromissos: o que o cliente pode esperar */}
      <div
        className={`${s.fade} mt-5 rounded-[24px] max-[820px]:relative max-[820px]:-left-2.5 border border-[var(--panel-line)] bg-[var(--card)] p-6 sm:p-8`}
        data-fade
        style={d(0.2)}
      >
        <h3 className="text-lg font-medium tracking-[-0.01em] text-[var(--fg)]">{t.promisesTitle}</h3>
        <ul className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {t.promises.map((promise) => (
            <li key={promise.title} className="flex gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--hl)] text-white">
                <Check size={14} aria-hidden="true" />
              </span>
              <div>
                <p className="font-semibold text-[var(--fg)]">{promise.title}</p>
                <p className="mt-1 text-sm leading-6 text-[var(--fg-2)]">{promise.text}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col items-start gap-4 border-t border-[var(--panel-line)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-base font-medium text-[var(--fg)]">{t.ctaText}</p>
          <div className="inline-flex max-w-full flex-col gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <WhatsAppLink
                source="equipe"
                className="inline-flex items-center gap-2 rounded-full bg-[#1a1238] px-5 py-3 text-sm font-semibold text-white! transition-colors hover:bg-[#3b0764]"
              >
                <MessageCircle size={16} aria-hidden="true" />
                {t.cta}
              </WhatsAppLink>
            </div>
            {withNote && <ContactNote />}
          </div>
        </div>
      </div>
    </section>
  );
}
