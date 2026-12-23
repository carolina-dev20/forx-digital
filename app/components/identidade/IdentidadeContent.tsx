"use client";

import Link from "next/link";
import {
  ArrowRight,
  Check,
  Fingerprint,
  Images,
  LayoutGrid,
  MessageCircle,
  PenTool,
  ShieldCheck,
  TrendingUp,
  Type,
  X,
} from "lucide-react";

import MegaMenu from "../MegaMenu";
import WhatsAppFloat from "../WhatsAppFloat";
import WhatsAppLink from "../WhatsAppLink";
import SmallFooter from "../scenes/SmallFooter";
import { BlockHead, CtaGlow, FaqList, SceneEffectsRoot, d } from "../scenes/blocks";
import SplitHero from "../scenes/SplitHero";
import s from "../scenes/scenes.module.css";
import BrandMockup from "./BrandMockup";
import { IDV_FAQS, IDV_INCLUDED, IDV_PROBLEMS, IDV_RESULTS, IDV_STEPS } from "./data";

/**
 * TODO_CONTEUDO: para usar um exemplo real no Antes × Depois, coloque as imagens em
 * /public/identidade/ (proporção 4:5) e preencha os caminhos abaixo.
 */
const ANTES_IMG: string | undefined = undefined; // ex.: "/identidade/antes.webp"
const DEPOIS_IMG: string | undefined = undefined; // ex.: "/identidade/depois.webp"

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffd400]";

/** Botão de WhatsApp desta página (mesma mensagem em todos). */
function WhatsButton({ source, children }: { source: string; children: React.ReactNode }) {
  return (
    <WhatsAppLink
      source={source}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)] px-7 py-4 text-base font-semibold text-[#0c0c0c]! shadow-[0_10px_30px_rgba(255,212,0,0.3)] transition-colors hover:brightness-110 ${FOCUS}`}
    >
      <MessageCircle size={18} aria-hidden="true" />
      {children}
    </WhatsAppLink>
  );
}

const RESULT_ICONS = [ShieldCheck, Fingerprint, LayoutGrid, TrendingUp];
const INCLUDED_ICONS = [PenTool, LayoutGrid, Type, Images, Check, Check];

const CARD = "rounded-[20px] border border-[var(--panel-line)] bg-[var(--card)] p-6";
const CARD_HOVER =
  "transition-[border-color,box-shadow,translate] duration-300 hover:border-white/10 hover:shadow-[0_18px_40px_-18px_rgba(0,0,0,0.35)] motion-safe:hover:-translate-y-1";

/** Página /identidade-visual (conteúdo + conversão), com o menu do site. */
export default function IdentidadeContent() {
  return (
    <main className={s.main}>
      <MegaMenu />

      <SceneEffectsRoot className={`${s.scenes} ${s.rest}`}>
        {/* 1. TOPO (padrão do site) */}
        <SplitHero
          eyebrow="IDENTIDADE VISUAL"
          title={{ before: "Como uma identidade visual forte", highlight: "gera mais clientes" }}
          description="Antes de chamar no WhatsApp, o cliente olha seu Instagram, seu site e seu Google. Se a marca parece amadora, ele vai para o concorrente. A FORX cria uma marca que passa confiança e trabalha por você em todos esses lugares."
          primary={{ label: "Quero uma marca profissional", whatsapp: { source: "idv-hero" } }}
          aside={
            <BrandMockup
              variant="com"
              src={DEPOIS_IMG}
              alt="Exemplo de perfil de Instagram com identidade visual: logo, cores e posts no mesmo padrão (marca fictícia)."
            />
          }
        />

        {/* 2. O PROBLEMA */}
        <section className={s.block} data-tone="light">
          <BlockHead
            label="O PROBLEMA"
            title={[{ text: "Negócio bom com cara de amador perde cliente." }]}
            lead="O cliente não conhece seu trabalho ainda. Ele julga pela aparência e escolhe o concorrente que parece mais profissional, mesmo que seja pior."
          />
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {IDV_PROBLEMS.map((item, index) => (
              <li key={item.title} className={`${s.fade} ${CARD}`} data-fade style={d(0.08 * index)}>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#b42318]/15 text-[#ff6b5e]">
                  <X size={18} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-[20px] font-medium tracking-[-0.02em] text-[var(--fg)]">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-[var(--fg-2)]">{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* 3. COMO A IDENTIDADE GERA RESULTADO */}
        <section className={s.block} data-tone="light">
          <BlockHead label="O RESULTADO" title={[{ text: "Como uma marca forte traz mais clientes." }]} />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {IDV_RESULTS.map((item, index) => {
              const Icon = RESULT_ICONS[index];
              return (
                <li key={item.title} className={`${s.fade} ${CARD} ${CARD_HOVER} group`} data-fade style={d(0.08 * index)}>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)] text-[#0c0c0c] transition-colors duration-300 group-hover:brightness-110">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-[20px] font-medium tracking-[-0.02em] text-[var(--fg)]">{item.title}</h3>
                  <p className="mt-2 text-[15px] leading-6 text-[var(--fg-2)]">{item.text}</p>
                </li>
              );
            })}
          </ul>
        </section>

        {/* 4. ANTES × DEPOIS */}
        <section className={s.block} data-tone="light">
          <BlockHead label="ANTES × DEPOIS" title={[{ text: "O mesmo negócio, duas primeiras impressões." }]} />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className={`${s.fade} rounded-[22px] border border-[var(--panel-line)] bg-[var(--card)] p-5`} data-fade>
              <p className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#b42318]">
                <X size={16} aria-hidden="true" /> Sem identidade
              </p>
              <BrandMockup
                variant="sem"
                src={ANTES_IMG}
                alt="Exemplo de perfil de Instagram sem identidade visual: logo improvisado e cada post de uma cor e fonte (marca fictícia)."
              />
              <p className="mt-4 text-[15px] font-medium text-[var(--fg)]">Parece provisório. O cliente desconfia e passa direto.</p>
            </div>
            <div
              className={`${s.fade} rounded-[22px] border border-white/10 bg-[var(--card)] p-5`}
              data-fade
              style={d(0.08)}
            >
              <p className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#1e8e3e]">
                <Check size={16} aria-hidden="true" /> Com identidade
              </p>
              <BrandMockup
                variant="com"
                src={DEPOIS_IMG}
                alt="Exemplo de perfil de Instagram com identidade visual: logo, cores e posts no mesmo padrão (marca fictícia)."
              />
              <p className="mt-4 text-[15px] font-medium text-[var(--fg)]">Parece sério e é lembrado. O cliente sente confiança e chama.</p>
            </div>
          </div>
        </section>

        {/* 5. O QUE ESTÁ INCLUSO */}
        <section id="incluso" className={`${s.block} scroll-mt-20`} data-tone="light">
          <BlockHead
            label="O QUE ESTÁ INCLUSO"
            title={[{ text: "Tudo para sua marca aparecer igual em todo lugar." }]}
          />
          <div
            className={`${s.fade} mt-10 max-w-3xl rounded-[22px] border border-[var(--panel-line)] bg-[var(--card)] p-6 sm:p-8`}
            data-fade
          >
            <ul className="grid gap-4">
              {IDV_INCLUDED.map((item, index) => {
                const Icon = INCLUDED_ICONS[index] ?? Check;
                return (
                  <li key={item} className="flex items-start gap-3 text-[15px] leading-6 text-[var(--fg)]">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)] text-[#0c0c0c]">
                      <Icon size={14} aria-hidden="true" />
                    </span>
                    <span className="pt-0.5">{item}</span>
                  </li>
                );
              })}
            </ul>
            <div className="mt-8">
              <WhatsButton source="idv-incluso">Quero minha identidade visual</WhatsButton>
            </div>
          </div>
        </section>

        {/* 6. COMO FUNCIONA (linha do tempo) */}
        <section className={s.block} data-tone="light">
          <BlockHead label="COMO FUNCIONA" title={[{ text: "Quatro passos até sua marca nova." }]} />
          <ol className="relative mt-10 grid gap-8 md:grid-cols-4 md:gap-6">
            {/* Linha: vertical no celular, horizontal no computador */}
            <span
              className="absolute bottom-5 left-5 top-5 w-px bg-[#ffd400]/25 md:bottom-auto md:left-5 md:right-5 md:top-5 md:h-px md:w-auto"
              aria-hidden="true"
            />
            {IDV_STEPS.map((step, index) => (
              <li
                key={step.title}
                className={`${s.fade} relative flex gap-4 md:flex-col md:gap-0`}
                data-fade
                style={d(0.08 * index)}
              >
                <span className="relative z-[1] flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)] text-sm font-semibold text-[#0c0c0c] ring-4 ring-white">
                  {index + 1}
                </span>
                <div className="md:mt-5">
                  <h3 className="text-[20px] font-medium tracking-[-0.02em] text-[var(--fg)]">{step.title}</h3>
                  <p className="mt-2 text-[15px] leading-6 text-[var(--fg-2)]">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* 7. PERGUNTAS FREQUENTES */}
        <section className={s.block} data-tone="light">
          <BlockHead label="PERGUNTAS FREQUENTES" title={[{ text: "Dúvidas comuns." }]} />
          <FaqList
            faqs={IDV_FAQS.map((faq) =>
              faq.question === "Já vem com site?"
                ? {
                    ...faq,
                    extra: (
                      <>
                        {" "}
                        <Link
                          href="/precos"
                          className={`inline-flex items-center gap-1 font-semibold text-[#ffd400]! ${FOCUS}`}
                          style={{ textDecoration: "underline", textUnderlineOffset: "4px" }}
                        >
                          Ver planos <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                      </>
                    ),
                  }
                : faq
            )}
          />
        </section>

        {/* 8. CHAMADA FINAL */}
        <div id="contato" className="scroll-mt-20">
          <CtaGlow
            label="VAMOS CONVERSAR"
            title={[{ text: "Sua marca pode vender" }, { br: true }, { text: " mais do que vende hoje.", hl: true }]}
            text="Chama no WhatsApp e conta sobre o seu negócio. A conversa é sem compromisso."
            button={{ label: "Quero uma marca que vende", whatsapp: { source: "idv-final" } }}
          />
        </div>
      </SceneEffectsRoot>

      <SmallFooter />

      <WhatsAppFloat source="idv-flutuante" />
    </main>
  );
}
