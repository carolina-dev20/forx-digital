"use client";

import { useRef } from "react";

import { MapPin } from "lucide-react";

import MegaMenu from "@/app/components/MegaMenu";
import GmnHome from "@/app/components/gmn/GmnHome";
import IdentidadeHome from "@/app/components/identidade/IdentidadeHome";
import RedesSociaisHome from "@/app/components/RedesSociaisHome";
import HomePortfolio from "@/app/components/HomePortfolio";
import SistemaProdutos from "@/app/components/SistemaProdutos";
import Depoimentos from "@/app/components/Depoimentos";
import TeamSection from "@/app/components/TeamSection";
import WhatsAppFloat from "@/app/components/WhatsAppFloat";
import SiteFooter from "@/app/components/SiteFooter";
import ServicesCoverflow from "@/app/components/ServicesCoverflow";
import Scenes, { DotButton } from "@/app/components/scenes/Scenes";
import {
  BlockHead,
  FaqList,
  d,
  useSceneEffects,
} from "@/app/components/scenes/blocks";
import s from "@/app/components/scenes/scenes.module.css";
import { useLang } from "@/app/components/LangProvider";
import { HOME_WHATSAPP_MESSAGE, type Dict } from "@/app/i18n";
import { homeFaqs } from "./home-faqs";

// ==========================================
// TEXTOS DA PÁGINA
// ==========================================

const TEXT: Dict<{
  hero: { title: [string, string, string]; description: string; note: string; primary: string; primaryMsg: string; secondary: string; footnote: string };
  faq: { label: string; title: string; lead: string };
  contact: { label: string; title: string; lead: string; area: string; whatsapp: string; whatsappMsg: string };
}> = {
  pt: {
    hero: {
      title: ["Mais clientes.", " Agenda cheia.", " Zero bagunça."],
      description: "Site, Google Meu Negócio, anúncios e agenda online integrada ao CRM com lembretes no WhatsApp, tudo em um só plano mensal.",
      note: "Você atende, a FORX traz os clientes e organiza o resto.",
      primary: "Quero mais clientes",
      primaryMsg: HOME_WHATSAPP_MESSAGE.pt,
      secondary: "Análise grátis do meu Google",
      footnote: "Planos a partir de R$ 195/mês · Atendimento 100% online",
    },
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
      whatsappMsg: HOME_WHATSAPP_MESSAGE.pt,
    },
  },
  en: {
    hero: {
      title: ["More customers.", " A full schedule.", " Zero mess."],
      description: "Website, Google Business Profile, ads and online booking integrated with a CRM and WhatsApp reminders, all in one monthly plan.",
      note: "You serve your customers, FORX brings them in and organizes the rest.",
      primary: "I want more customers",
      primaryMsg: HOME_WHATSAPP_MESSAGE.en,
      secondary: "Free review of my Google profile",
      footnote: "Plans from R$ 195/month · 100% online service",
    },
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
      whatsappMsg: HOME_WHATSAPP_MESSAGE.en,
    },
  },
  es: {
    hero: {
      title: ["Más clientes.", " Agenda llena.", " Cero desorden."],
      description: "Sitio web, Perfil de Empresa en Google, anuncios y agenda online integrada al CRM con recordatorios por WhatsApp, todo en un solo plan mensual.",
      note: "Tú atiendes, FORX trae los clientes y organiza el resto.",
      primary: "Quiero más clientes",
      primaryMsg: HOME_WHATSAPP_MESSAGE.es,
      secondary: "Análisis gratis de mi Google",
      footnote: "Planes desde R$ 195/mes · Atención 100% online",
    },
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
      whatsappMsg: HOME_WHATSAPP_MESSAGE.es,
    },
  },
};

/** Mensagens do WhatsApp dos botões que antes levavam ao formulário. */
const MSG: Dict<{ secondary: string }> = {
  pt: {
    secondary: HOME_WHATSAPP_MESSAGE.pt,
  },
  en: {
    secondary: HOME_WHATSAPP_MESSAGE.en,
  },
  es: {
    secondary: HOME_WHATSAPP_MESSAGE.es,
  },
};

// ==========================================
// PÁGINA PRINCIPAL
// ==========================================

export default function HomeContent() {
  const rootRef = useRef<HTMLDivElement>(null);
  useSceneEffects(rootRef);

  const lang = useLang();
  const t = TEXT[lang];
  const faqs = homeFaqs[lang];

  const msg = MSG[lang];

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
        {/* O QUE FAZEMOS: carrossel 3D com um card por serviço */}
        <ServicesCoverflow id="servicos" />

        {/* Depois de O que fazemos: Portfólio > Avaliações no Google > Quem somos > Google Meu Negócio */}
        <div className={`${s.scenes} ${s.rest}`}>
          {/* PORTFÓLIO: projetos que já fazemos */}
          <HomePortfolio />

          {/* AVALIAÇÕES NO GOOGLE (não aparece enquanto data/depoimentos.ts estiver vazio) */}
          <Depoimentos />

          {/* QUEM SOMOS: a equipe (a mesma seção da página /equipe) */}
          <TeamSection />

          {/* GOOGLE MEU NEGÓCIO (leva para /google-meu-negocio) */}
          <GmnHome />

          {/* IDENTIDADE VISUAL (leva para /identidade-visual) */}
          <IdentidadeHome />

          {/* REDES SOCIAIS (conteúdo para postagem) */}
          <RedesSociaisHome />

          {/* SISTEMA FORX: CRM nas versões FORX Pro e FORX Clínica */}
          <SistemaProdutos message={HOME_WHATSAPP_MESSAGE[lang]} />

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

        {/* RODAPÉ (o mesmo de todas as páginas) */}
        <SiteFooter />
      </div>

      {/* WHATSAPP FLUTUANTE */}
      <WhatsAppFloat message={HOME_WHATSAPP_MESSAGE[lang]} />
    </main>
  );
}
