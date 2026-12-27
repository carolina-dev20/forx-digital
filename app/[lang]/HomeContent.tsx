"use client";

import { useRef } from "react";

import MegaMenu from "@/app/components/MegaMenu";
import WhyForx from "@/app/components/WhyForx";
import EmpresasStrip from "@/app/components/EmpresasStrip";
import HomePortfolio from "@/app/components/HomePortfolio";
import SistemaProdutos from "@/app/components/SistemaProdutos";
import Depoimentos from "@/app/components/Depoimentos";
import TeamSection from "@/app/components/TeamSection";
import WhatsAppFloat from "@/app/components/WhatsAppFloat";
import SiteFooter from "@/app/components/SiteFooter";
import ServicesCoverflow from "@/app/components/ServicesCoverflow";
import PerdaCalculadora from "@/app/components/PerdaCalculadora";
import HomeHero from "@/app/components/home/HomeHero";
import {
  BlockHead,
  FaqList,
  useSceneEffects,
} from "@/app/components/scenes/blocks";
import s from "@/app/components/scenes/scenes.module.css";
import { useLang } from "@/app/components/LangProvider";
import { type Dict } from "@/app/i18n";
import { homeFaqs } from "./home-faqs";

// ==========================================
// TEXTOS DA PÁGINA
// ==========================================

const TEXT: Dict<{
  faq: { label: string; title: string; lead: string };
}> = {
  pt: {
    faq: {
      label: "PERGUNTAS FREQUENTES",
      title: "Ainda tem dúvidas?",
      lead: "Confira algumas respostas sobre nossos serviços e o desenvolvimento do seu projeto.",
    },
  },
  en: {
    faq: {
      label: "FREQUENTLY ASKED QUESTIONS",
      title: "Still have questions?",
      lead: "Here are some answers about our services and how your project is developed.",
    },
  },
  es: {
    faq: {
      label: "PREGUNTAS FRECUENTES",
      title: "¿Todavía tienes dudas?",
      lead: "Consulta algunas respuestas sobre nuestros servicios y el desarrollo de tu proyecto.",
    },
  },
};

// ==========================================
// PÁGINA PRINCIPAL
// ==========================================

export default function HomeContent() {
  const rootRef = useRef<HTMLDivElement>(null);
  useSceneEffects(rootRef);
  const portfolioRef = useRef<HTMLDivElement>(null);
  useSceneEffects(portfolioRef);

  const lang = useLang();
  const t = TEXT[lang];
  const faqs = homeFaqs[lang];

  return (
    <main className={s.main}>

      <MegaMenu />

      {/* TOPO: título, caixa de mensagem, serviços e exemplo de conversa */}
      <div id="inicio">
        <HomeHero>
          {/* PORTFÓLIO: projetos que já fazemos, logo abaixo do título e antes do exemplo de conversa */}
          <div ref={portfolioRef} className={s.dark} data-theme="dark">
            <div className={`${s.scenes} ${s.rest}`}>
              <HomePortfolio />
            </div>
          </div>
        </HomeHero>
      </div>

      {/* SISTEMA FORX: demonstração interativa do painel (dados ilustrativos) */}

      {/* Daqui para baixo: tema escuro, no mesmo visual do topo (fundo preto e gradiente amarelo → turquesa). */}
      <div ref={rootRef} className={s.dark} data-theme="dark">
        {/* O QUE FAZEMOS: carrossel 3D com um card por serviço */}
        <ServicesCoverflow id="servicos" />

        {/* Depois de O que fazemos: Avaliações no Google > Quem somos > Por que escolher a FORX */}
        <div className={`${s.scenes} ${s.rest}`}>
          {/* AVALIAÇÕES NO GOOGLE (não aparece enquanto data/depoimentos.ts estiver vazio) */}
          <Depoimentos />

          {/* QUEM SOMOS: a equipe (a mesma seção da página /equipe) */}
          <TeamSection />

          {/* POR QUE ESCOLHER A FORX DIGITAL: lucro, estratégias e cuidados */}
          <WhyForx />

          {/* PARA EMPRESAS: faixa discreta para /empresas */}
          <EmpresasStrip />

          {/* SISTEMA FORX: CRM nas versões FORX Pro e FORX Clínica */}
          <SistemaProdutos />

          {/* CONTATO: quanto o negócio perde por mês x preço do plano */}
          <section id="contato" className={`${s.block} scroll-mt-20`} data-tone="light">
            {/* Sem formulário: o contato é direto pelo WhatsApp (converte mais). */}
            <PerdaCalculadora />
          </section>

          {/* PERGUNTAS FREQUENTES */}
          <section className={s.block} data-tone="light">
            <BlockHead
              label={t.faq.label}
              title={[{ text: t.faq.title }]}
              lead={t.faq.lead}
            />
            <FaqList faqs={faqs} />
          </section>
        </div>

        {/* RODAPÉ (o mesmo de todas as páginas) */}
        <SiteFooter />
      </div>

      {/* WHATSAPP FLUTUANTE */}
      <WhatsAppFloat />
    </main>
  );
}
