"use client";

import Link from "next/link";
import {
  ArrowRight,
  Check,
  Compass,
  HeartHandshake,
  MessageCircle,
  MapPin,
  Search,
  Sparkles,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

import { BlockHead, d } from "./scenes/blocks";
import s from "./scenes/scenes.module.css";
import { useHref, useLang } from "./LangProvider";
import WhatsAppLink from "./WhatsAppLink";
import { type Dict } from "../i18n";

type Pillar = { word: string; title: string; text: string; points: [string, string, string] };
type Channel = { name: string; text: string };

// Sem números de resultado: só o que a FORX de fato entrega.
const TEXT: Dict<{
  eyebrow: string;
  title: [string, string];
  lead: string;
  pillars: [Pillar, Pillar, Pillar];
  visibility: { label: string; title: string; text: string; channels: [Channel, Channel, Channel] };
  primary: string;
  secondary: string;
}> = {
  pt: {
    eyebrow: "Por que escolher a FORX Digital",
    title: ["Lucro, estratégia e cuidado ", "em cada detalhe."],
    lead: "Não é só entregar um site bonito. É montar o que traz cliente, acompanhar os números e cuidar do seu negócio de perto.",
    pillars: [
      {
        word: "Lucro",
        title: "Foco no que dá retorno",
        text: "Cada ação é pensada para trazer cliente e aumentar o faturamento, não só para enfeitar.",
        points: ["Mais clientes pelo Google e anúncios", "Menos faltas com lembretes no WhatsApp", "Relatórios para ver o retorno"],
      },
      {
        word: "Estratégias",
        title: "Um plano feito para você",
        text: "Antes de começar, estudamos seu público, sua região e seus concorrentes para decidir onde investir.",
        points: ["Diagnóstico grátis do seu Google", "SEO local e anúncios no lugar certo", "Ajustes contínuos com base nos dados"],
      },
      {
        word: "Cuidados",
        title: "Atendimento próximo, de verdade",
        text: "Você fala direto com a gente, sem robô e sem central. Explicamos cada passo e cuidamos do que for preciso.",
        points: ["Atendimento direto no WhatsApp", "Tudo explicado sem termos técnicos", "Plano mensal com preço fixo"],
      },
    ],
    visibility: {
      label: "Visibilidade",
      title: "Você aparecendo onde o cliente procura.",
      text: "Trabalhamos para o seu negócio ser encontrado nas pesquisas do Google, no Google Maps e nas respostas do ChatGPT.",
      channels: [
        { name: "Google", text: "Site preparado para as pesquisas (SEO)" },
        { name: "Google Maps", text: "Perfil completo no Google Meu Negócio" },
        { name: "ChatGPT", text: "Informações claras para as buscas com IA" },
      ],
    },
    primary: "Quero um diagnóstico grátis",
    secondary: "Ver planos",
  },
  en: {
    eyebrow: "Why choose FORX Digital",
    title: ["Profit, strategy and care ", "in every detail."],
    lead: "It’s not just about delivering a nice website. It’s building what brings customers, tracking the numbers and looking after your business up close.",
    pillars: [
      {
        word: "Profit",
        title: "Focused on what pays off",
        text: "Every action is designed to bring customers and grow revenue, not just to look good.",
        points: ["More customers from Google and ads", "Fewer no-shows with WhatsApp reminders", "Reports to see your return"],
      },
      {
        word: "Strategy",
        title: "A plan made for you",
        text: "Before starting, we study your audience, your area and your competitors to decide where to invest.",
        points: ["Free review of your Google profile", "Local SEO and ads in the right place", "Ongoing tweaks based on data"],
      },
      {
        word: "Care",
        title: "Close, real support",
        text: "You talk straight to us, no bots and no call center. We explain every step and handle whatever is needed.",
        points: ["Direct support on WhatsApp", "Everything explained without jargon", "Monthly plan with a fixed price"],
      },
    ],
    visibility: {
      label: "Visibility",
      title: "You show up where customers are looking.",
      text: "We work so your business is found in Google searches, on Google Maps and in ChatGPT answers.",
      channels: [
        { name: "Google", text: "A website ready for search (SEO)" },
        { name: "Google Maps", text: "A complete Google Business Profile" },
        { name: "ChatGPT", text: "Clear information for AI searches" },
      ],
    },
    primary: "I want a free assessment",
    secondary: "See plans",
  },
  es: {
    eyebrow: "Por qué elegir FORX Digital",
    title: ["Ganancia, estrategia y cuidado ", "en cada detalle."],
    lead: "No es solo entregar un sitio bonito. Es armar lo que trae clientes, seguir los números y cuidar tu negocio de cerca.",
    pillars: [
      {
        word: "Ganancia",
        title: "Enfoque en lo que da retorno",
        text: "Cada acción está pensada para traer clientes y aumentar la facturación, no solo para decorar.",
        points: ["Más clientes desde Google y anuncios", "Menos ausencias con recordatorios por WhatsApp", "Informes para ver el retorno"],
      },
      {
        word: "Estrategias",
        title: "Un plan hecho para ti",
        text: "Antes de empezar, estudiamos tu público, tu zona y tus competidores para decidir dónde invertir.",
        points: ["Diagnóstico gratis de tu Google", "SEO local y anuncios en el lugar correcto", "Ajustes continuos según los datos"],
      },
      {
        word: "Cuidados",
        title: "Atención cercana, de verdad",
        text: "Hablas directo con nosotros, sin robots ni centrales. Explicamos cada paso y nos ocupamos de lo que haga falta.",
        points: ["Atención directa por WhatsApp", "Todo explicado sin términos técnicos", "Plan mensual con precio fijo"],
      },
    ],
    visibility: {
      label: "Visibilidad",
      title: "Apareces donde el cliente busca.",
      text: "Trabajamos para que tu negocio sea encontrado en las búsquedas de Google, en Google Maps y en las respuestas de ChatGPT.",
      channels: [
        { name: "Google", text: "Sitio preparado para las búsquedas (SEO)" },
        { name: "Google Maps", text: "Perfil de Empresa en Google completo" },
        { name: "ChatGPT", text: "Información clara para las búsquedas con IA" },
      ],
    },
    primary: "Quiero un diagnóstico gratis",
    secondary: "Ver planes",
  },
};

const ICONS: LucideIcon[] = [TrendingUp, Compass, HeartHandshake];
const CHANNEL_ICONS: LucideIcon[] = [Search, MapPin, Sparkles];

/** Home: "Por que escolher a FORX Digital", com os três pilares (lucro, estratégias e cuidados). */
export default function WhyForx() {
  const lang = useLang();
  const localize = useHref();
  const t = TEXT[lang];

  return (
    <section id="por-que-forx" className={`${s.block} scroll-mt-20`} data-tone="light">
      <p className={`${s.fade} mb-5 flex`} data-fade>
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-[12px] font-semibold tracking-[0.14em] text-[#9e9e9e] uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-[#23d92c] shadow-[0_0_6px_rgba(45,220,55,0.65)]" aria-hidden="true" />
          {t.eyebrow}
        </span>
      </p>

      <BlockHead title={[{ text: t.title[0] }, { text: t.title[1], hl: true }]} lead={t.lead} />

      <ol className="mt-12 grid gap-5 lg:grid-cols-3 lg:gap-6">
        {t.pillars.map((pillar, i) => {
          const Icon = ICONS[i];
          // Pilar do meio em destaque: borda inferior no gradiente, como a caixa de mensagem do topo.
          const featured = i === 1;
          return (
            <li
              key={pillar.word}
              className={`${s.fade} group relative isolate flex flex-col overflow-hidden rounded-[28px] p-7 text-[#fafafa] transition-transform duration-500 hover:-translate-y-1.5 sm:p-8 ${
                featured
                  ? s.glowCard
                  : "border border-white/[0.065] bg-[#111111] shadow-[0_2px_40px_rgba(0,0,0,0.45)]"
              }`}
              data-fade
              style={d(0.08 * i)}
            >
              {/* Brilho no canto */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute -top-24 -right-24 -z-10 h-56 w-56 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-100 ${
                  featured ? "bg-[#ffd400]/20 opacity-80" : "bg-white/[0.05] opacity-60"
                }`}
              />

              <div className="flex items-start justify-between">
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl text-white ${
                    featured
                      ? "text-[#0c0c0c]! [background:var(--icon-bg)] shadow-[0_10px_24px_-8px_rgba(255,212,0,0.55)]"
                      : "bg-white/[0.06] ring-1 ring-white/10"
                  }`}
                >
                  <Icon size={22} aria-hidden="true" />
                </span>
                <span className={`text-sm font-semibold tabular-nums ${featured ? "text-[#ffd400]" : "text-[#6a6a6a]"}`}>
                  0{i + 1}
                </span>
              </div>

              <p
                className={`mt-8 text-[34px] leading-none font-semibold tracking-[-0.03em] sm:text-[40px] ${
                  featured ? s.gradText : "text-[#fafafa]"
                }`}
              >
                {pillar.word}
              </p>
              <h3 className="mt-3 text-lg font-semibold text-[#fafafa]">{pillar.title}</h3>
              <p className="mt-2 text-[15px] leading-6 text-[#9e9e9e]">{pillar.text}</p>

              <ul className="mt-6 grid gap-2.5 border-t border-white/[0.08] pt-6">
                {pillar.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-[14px] leading-5 text-white/85">
                    <span
                      className={`mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                        featured ? "bg-[#ffd400]/15 text-[#ffd400]" : "bg-white/[0.06] text-[#fafafa]"
                      }`}
                    >
                      <Check size={12} strokeWidth={3} aria-hidden="true" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>

      {/* VISIBILIDADE: Google, Google Maps e ChatGPT (painel em gradiente, como o "Exemplo de conversa" do topo) */}
      <div
        className={`${s.fade} relative isolate mt-5 overflow-hidden rounded-[28px] p-7 text-[#0b0c07] [background:var(--grad-panel)] shadow-[0_2px_40px_rgba(0,0,0,0.45)] sm:p-8 lg:mt-6 lg:grid lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-10`}
        data-fade
      >
        {/* Vinheta nas bordas */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(135%_120%_at_50%_50%,transparent_58%,rgba(0,0,0,0.3)_100%)]" />

        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-black/10 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-[#0b0c07] uppercase">
            <Sparkles size={12} aria-hidden="true" />
            {t.visibility.label}
          </span>
          <h3 className="mt-4 text-[26px] leading-tight font-medium tracking-[-0.03em] text-[#0b0c07] sm:text-[32px]">
            {t.visibility.title}
          </h3>
          <p className="mt-3 max-w-[34em] text-[15px] leading-6 text-[#0b0c07]/75">{t.visibility.text}</p>
        </div>

        <ul className="mt-6 grid gap-3 sm:grid-cols-3 lg:mt-0">
          {t.visibility.channels.map((channel, i) => {
            const Icon = CHANNEL_ICONS[i];
            return (
              <li
                key={channel.name}
                className="flex items-center gap-4 rounded-2xl bg-[#0d0d0d] p-4 text-[#fafafa] shadow-[0_20px_50px_rgba(0,0,0,0.28)] transition-colors sm:block hover:bg-[#151515]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#0c0c0c] [background:var(--icon-bg)]">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <span className="block">
                  <span className="block text-base font-semibold sm:mt-4">{channel.name}</span>
                  <span className="mt-1 block text-[13px] leading-5 text-[#9e9e9e]">{channel.text}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className={`${s.fade} mt-10 flex flex-wrap items-center gap-x-6 gap-y-4`} data-fade>
        <WhatsAppLink
          source="home-por-que-forx"
          className="inline-flex items-center gap-2 rounded-full bg-[#fafafa] px-6 py-3.5 text-sm font-semibold text-[#0c0c0c]! transition-colors hover:bg-[#ffd400]"
        >
          <MessageCircle size={16} aria-hidden="true" />
          {t.primary}
        </WhatsAppLink>
        <Link
          href={localize("/precos")}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#fafafa]! hover:text-[#ffd400]!"
          style={{ textDecoration: "underline", textUnderlineOffset: "4px" }}
        >
          {t.secondary}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
