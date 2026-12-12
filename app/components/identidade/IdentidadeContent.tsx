"use client";

import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronDown,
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
import { BlockHead, SceneEffectsRoot, d } from "../scenes/blocks";
import s from "../scenes/scenes.module.css";
import BrandMockup from "./BrandMockup";
import { IDV_FAQS, IDV_INCLUDED, IDV_MESSAGE, IDV_PROBLEMS, IDV_RESULTS, IDV_STEPS } from "./data";

/**
 * TODO_CONTEUDO: para usar um exemplo real no Antes × Depois, coloque as imagens em
 * /public/identidade/ (proporção 4:5) e preencha os caminhos abaixo.
 */
const ANTES_IMG: string | undefined = undefined; // ex.: "/identidade/antes.webp"
const DEPOIS_IMG: string | undefined = undefined; // ex.: "/identidade/depois.webp"

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7942E8]";

/** Botão de WhatsApp desta página (mesma mensagem em todos). */
function WhatsButton({ source, children }: { source: string; children: React.ReactNode }) {
  return (
    <WhatsAppLink
      source={source}
      message={IDV_MESSAGE}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#7942E8] px-7 py-4 text-base font-semibold text-white! shadow-[0_10px_30px_rgba(121,66,232,0.3)] transition-colors hover:bg-[#6934D4] ${FOCUS}`}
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
  "transition-[border-color,box-shadow,translate] duration-300 hover:border-[#7942E8]/40 hover:shadow-[0_18px_40px_-18px_rgba(59,7,100,0.35)] motion-safe:hover:-translate-y-1";

/** Página /identidade-visual (conteúdo + conversão), com o menu do site. */
export default function IdentidadeContent() {
  return (
    <main className={s.main}>
      <MegaMenu />

      <SceneEffectsRoot className={`${s.scenes} ${s.rest}`}>
        {/* 1. HERO */}
        <section
          className="relative overflow-hidden px-5 pb-16 pt-12 sm:px-10 md:pb-24 md:pt-20 lg:px-16"
          style={{
            background:
              "radial-gradient(ellipse 80% 70% at 50% 0%, rgba(167,139,250,0.55), rgba(237,230,255,0.6) 45%, #fff 80%)",
          }}
        >
          <div className="mx-auto grid max-w-[1180px] items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#3b0764]">IDENTIDADE VISUAL</p>
              <h1 className="mt-4 text-[34px] font-normal leading-[1.08] tracking-[-0.035em] text-[#1a1238] sm:text-[46px] lg:text-[54px]">
                Como uma identidade visual forte <span className="text-[#4c1d95]">gera mais clientes</span>
              </h1>
              <p className="mt-5 max-w-xl text-[17px] leading-7 text-[#3d3558]">
                Antes de chamar no WhatsApp, o cliente olha seu Instagram, seu site e seu Google. Se a marca parece
                amadora, ele vai para o concorrente. A FORX cria uma marca que passa confiança e trabalha por você em
                todos esses lugares.
              </p>
              <div className="mt-8">
                <WhatsButton source="idv-hero">Quero uma marca profissional</WhatsButton>
              </div>
            </div>

            <div className="mx-auto w-full max-w-[380px]">
              <BrandMockup
                variant="com"
                src={DEPOIS_IMG}
                alt="Exemplo de perfil de Instagram com identidade visual: logo, cores e posts no mesmo padrão (marca fictícia)."
              />
            </div>
          </div>
        </section>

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
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fdecea] text-[#b42318]">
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
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#3b0764] text-white transition-colors duration-300 group-hover:bg-[#7942E8]">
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
              className={`${s.fade} rounded-[22px] border border-[#7942E8]/30 bg-[var(--card)] p-5`}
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
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#3b0764] text-white">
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
              className="absolute bottom-5 left-5 top-5 w-px bg-[#7942E8]/25 md:bottom-auto md:left-5 md:right-5 md:top-5 md:h-px md:w-auto"
              aria-hidden="true"
            />
            {IDV_STEPS.map((step, index) => (
              <li
                key={step.title}
                className={`${s.fade} relative flex gap-4 md:flex-col md:gap-0`}
                data-fade
                style={d(0.08 * index)}
              >
                <span className="relative z-[1] flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#3b0764] text-sm font-semibold text-white ring-4 ring-white">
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

        {/* 7. FAQ (details/summary: acordeão acessível, funciona sem JavaScript) */}
        <section className={s.block} data-tone="light">
          <BlockHead label="PERGUNTAS FREQUENTES" title={[{ text: "Dúvidas comuns." }]} />
          <div className="mt-10 max-w-3xl divide-y divide-[var(--panel-line)] border-y border-[var(--panel-line)]">
            {IDV_FAQS.map((faq) => (
              <details key={faq.question} className="group py-1">
                <summary
                  className={`flex cursor-pointer list-none items-center justify-between gap-4 rounded-md py-5 text-[17px] text-[var(--fg)] [&::-webkit-details-marker]:hidden ${FOCUS}`}
                >
                  {faq.question}
                  <ChevronDown
                    size={20}
                    className="shrink-0 text-[var(--hl)] transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="pb-5 text-[15px] leading-7 text-[var(--fg-2)]">
                  {faq.answer}
                  {faq.question === "Já vem com site?" && (
                    <>
                      {" "}
                      <Link
                        href="/precos"
                        className={`inline-flex items-center gap-1 font-semibold text-[#3b0764]! ${FOCUS}`}
                        style={{ textDecoration: "underline", textUnderlineOffset: "4px" }}
                      >
                        Ver planos <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </>
                  )}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* 8. CHAMADA FINAL */}
        <section id="contato" className={`${s.block} scroll-mt-20`} data-tone="light">
          <BlockHead
            label="VAMOS CONVERSAR"
            title={[{ text: "Sua marca pode vender mais do que vende hoje." }]}
            lead="Chama no WhatsApp e conta sobre o seu negócio. A conversa é sem compromisso."
          />
          <div className={`${s.fade} mt-10`} data-fade style={d(0.1)}>
            <WhatsButton source="idv-final">Quero uma marca que vende</WhatsButton>
          </div>
        </section>
      </SceneEffectsRoot>

      <SmallFooter />

      <WhatsAppFloat source="idv-flutuante" message={IDV_MESSAGE} />
    </main>
  );
}
