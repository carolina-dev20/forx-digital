"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, MessageCircle, X } from "lucide-react";

import DeviceMockup from "../DeviceMockup";
import MegaMenu from "../MegaMenu";
import WhatsAppFloat from "../WhatsAppFloat";
import WhatsAppLink from "../WhatsAppLink";
import SmallFooter from "../scenes/SmallFooter";
import { BlockHead, CtaGlow, FaqList, SceneEffectsRoot, d } from "../scenes/blocks";
import s from "../scenes/scenes.module.css";
import { getCases } from "@/data/cases";
import { GMN_INCLUDED, GMN_MESSAGE, GMN_PRICE, GMN_STEPS, gmnFaqsAnswered } from "./data";
import ProfileMockup from "./ProfileMockup";

const PHONE_DISPLAY = "(11) 99488-0312";

/** Botão de WhatsApp desta página (mesma mensagem curta em todos). */
function WhatsButton({ source, children, className }: { source: string; children: React.ReactNode; className?: string }) {
  return (
    <WhatsAppLink
      source={source}
      message={GMN_MESSAGE}
      className={
        className ??
        "inline-flex items-center justify-center gap-2 rounded-full bg-[#7942E8] px-7 py-4 text-base font-semibold text-white! shadow-[0_10px_30px_rgba(121,66,232,0.3)] transition-colors hover:bg-[#6934D4]"
      }
    >
      <MessageCircle size={18} aria-hidden="true" />
      {children}
    </WhatsAppLink>
  );
}

function CheckItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-[15px] leading-6 text-[var(--fg)]">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#3b0764] text-white">
        <Check size={12} strokeWidth={3} aria-hidden="true" />
      </span>
      {children}
    </li>
  );
}

const MOCKUP_LABELS = {
  call: "Ligar",
  route: "Rota",
  whatsapp: "WhatsApp",
  open: "Aberto agora · fecha às 19h",
  noPhotos: "Sem fotos",
  noHours: "Horário não informado",
  noReviews: "Nenhuma avaliação",
  category: "Empresa local",
};

/** Landing page do Google Meu Negócio (destino dos anúncios), com o menu do site. */
export default function GmnContent() {
  const cleide = getCases("pt").find((c) => c.slug === "cleide-beauty-salao");
  const faqs = gmnFaqsAnswered();

  return (
    <main className={s.main}>
      {/* MENU COMPLETO DO SITE (o logo leva para a página principal) */}
      <MegaMenu />

      <SceneEffectsRoot className={`${s.scenes} ${s.rest}`}>
        {/* a) HERO */}
        <section
          className="relative overflow-hidden px-5 pb-16 pt-12 sm:px-10 md:pb-24 md:pt-20 lg:px-16"
          style={{
            background:
              "radial-gradient(ellipse 80% 70% at 50% 0%, rgba(167,139,250,0.55), rgba(237,230,255,0.6) 45%, #fff 80%)",
          }}
        >
          <div className="mx-auto grid max-w-[1180px] items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#3b0764]">GOOGLE MEU NEGÓCIO</p>
              <h1 className="mt-4 text-[34px] font-normal leading-[1.08] tracking-[-0.035em] text-[#1a1238] sm:text-[46px] lg:text-[54px]">
                Eu coloco sua empresa no Google Maps.{" "}
                <span className="text-[#4c1d95]">Você só atende os clientes.</span>
              </h1>
              <p className="mt-5 max-w-xl text-[17px] leading-7 text-[#3d3558]">
                Configuração completa do seu Perfil da Empresa no Google, com fotos, serviços, horários e botão de
                WhatsApp. Para qualquer negócio local: lojas, restaurantes, clínicas, salões, oficinas e prestadores de serviço.
              </p>

              <div className="mt-7 inline-flex flex-col rounded-2xl border border-[#3b0764]/15 bg-white/80 px-5 py-4">
                <p className="text-[#1a1238]">
                  <span className="text-[38px] font-semibold tracking-[-0.03em]">R$ {GMN_PRICE}</span>
                  <span className="text-base font-medium">/mês</span>
                </p>
                <p className="text-sm text-[#5b5375]">Plano Básico · Google Meu Negócio + landing page inclusos</p>
              </div>

              <div className="mt-7 flex flex-col items-start gap-3">
                <WhatsButton source="gmn-hero">Quero aparecer no Google</WhatsButton>
                <p className="text-sm text-[#5b5375]">Diagnóstico gratuito do seu perfil em até 24h. Sem compromisso.</p>
              </div>
            </div>

            <div className="mx-auto w-full max-w-[400px]">
              <ProfileMockup labels={MOCKUP_LABELS} />
            </div>
          </div>
        </section>

        {/* b) ANTES × DEPOIS */}
        <section className={s.block} data-tone="light">
          <BlockHead label="ANTES × DEPOIS" title={[{ text: "O que o cliente vê quando procura você." }]} />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className={`${s.fade} rounded-[22px] border border-[var(--panel-line)] bg-[var(--card)] p-5`} data-fade>
              <p className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#b42318]">
                <X size={16} aria-hidden="true" /> Antes
              </p>
              <ProfileMockup variant="incompleto" labels={MOCKUP_LABELS} />
              <p className="mt-4 text-[15px] font-medium text-[var(--fg)]">Cliente vai para o concorrente.</p>
            </div>
            <div className={`${s.fade} rounded-[22px] border border-[#7942E8]/30 bg-[var(--card)] p-5`} data-fade style={d(0.08)}>
              <p className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#1e8e3e]">
                <Check size={16} aria-hidden="true" /> Depois
              </p>
              <ProfileMockup labels={MOCKUP_LABELS} />
              <p className="mt-4 text-[15px] font-medium text-[var(--fg)]">Cliente chama você.</p>
            </div>
          </div>
        </section>

        {/* c) O QUE ESTÁ INCLUSO */}
        <section id="incluso" className={`${s.block} scroll-mt-20`} data-tone="light">
          <BlockHead
            label="PLANO BÁSICO · R$ 195/MÊS"
            title={[{ text: "O que está incluso." }]}
            lead="Eu faço tudo por você. Você só atende os clientes."
          />
          <div className={`${s.fade} mt-10 max-w-3xl rounded-[22px] border border-[var(--panel-line)] bg-[var(--card)] p-6 sm:p-8`} data-fade>
            <ul className="grid gap-3.5">
              {GMN_INCLUDED.map((item) => (
                <CheckItem key={item}>{item}</CheckItem>
              ))}
            </ul>
            <div className="mt-7">
              <WhatsButton source="gmn-incluso">Quero o Plano Básico</WhatsButton>
            </div>
          </div>
          <p className={`${s.fade} mt-6`} data-fade>
            <Link
              href="/precos"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#3b0764]! hover:text-[#1a1238]!"
              style={{ textDecoration: "underline", textUnderlineOffset: "4px" }}
            >
              Quer mais? Veja os planos com agenda online e anúncios
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </p>
        </section>

        {/* d) CASE */}
        {cleide && (
          <section id="case" className={`${s.block} scroll-mt-20`} data-tone="light">
            <BlockHead label="CASE" title={[{ text: cleide.cliente }]} lead="Google Meu Negócio + landing page" />
            <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center">
              <div className={s.fade} data-fade>
                <DeviceMockup desktop={cleide.imagens.desktop} mobile={cleide.imagens.mobile} />
              </div>
              <div className={s.fade} data-fade style={d(0.1)}>
                <p className="text-sm text-[var(--fg-2)]">
                  {[cleide.segmento, cleide.cidade].filter(Boolean).join(" · ")}
                </p>
                <ul className="mt-4 grid gap-3">
                  {cleide.oQueFizemos.map((item) => (
                    <CheckItem key={item}>{item}</CheckItem>
                  ))}
                </ul>
                {/* TODO_CONTEUDO: print do Perfil da Empresa no Google da Cleide (ex.: /projetos/cleide-perfil-google.webp). */}
                {/* TODO_CONTEUDO: depoimento real da cliente (texto + nome), só com autorização. */}
                <a
                  href={cleide.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1a1238] px-5 py-3 text-sm font-semibold text-white! transition-colors hover:bg-[#3b0764]"
                >
                  Ver o site no ar
                  <ArrowUpRight size={16} aria-hidden="true" />
                  <span className="sr-only"> de {cleide.cliente} (abre em nova aba)</span>
                </a>
              </div>
            </div>
          </section>
        )}

        {/* e) COMO FUNCIONA */}
        <section className={s.block} data-tone="light">
          <BlockHead label="COMO FUNCIONA" title={[{ text: "Três passos e seu perfil está no ar." }]} />
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {GMN_STEPS.map((step, index) => (
              <li
                key={step.title}
                className={`${s.fade} rounded-[20px] border border-[var(--panel-line)] bg-[var(--card)] p-6`}
                data-fade
                style={d(0.08 * index)}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#3b0764] text-sm font-semibold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-5 text-[20px] font-medium tracking-[-0.02em] text-[var(--fg)]">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-[var(--fg-2)]">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* f) PERGUNTAS FREQUENTES */}
        <section className={s.block} data-tone="light">
          <BlockHead label="PERGUNTAS FREQUENTES" title={[{ text: "Dúvidas comuns." }]} />
          <FaqList faqs={faqs} />
        </section>

        {/* g) CHAMADA FINAL (sem formulário: o contato é direto pelo WhatsApp, converte mais) */}
        <div id="contato" className="scroll-mt-20">
          <CtaGlow
            label="DIAGNÓSTICO GRATUITO"
            title={[{ text: "Vamos colocar sua" }, { br: true }, { text: " empresa no mapa?", hl: true }]}
            text={`Me chama no WhatsApp ou no ${PHONE_DISPLAY}. Eu analiso seu perfil e te respondo, sem compromisso.`}
            button={{ label: "Quero meu diagnóstico grátis", whatsapp: { source: "gmn-final", message: GMN_MESSAGE } }}
          />
        </div>
      </SceneEffectsRoot>

      <SmallFooter />

      <WhatsAppFloat source="gmn-flutuante" message={GMN_MESSAGE} />
    </main>
  );
}
