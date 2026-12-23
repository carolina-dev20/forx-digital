"use client";

import { ArrowUpRight, Check } from "lucide-react";

import DeviceMockup from "@/app/components/DeviceMockup";
import WhatsAppFloat from "@/app/components/WhatsAppFloat";
import WhatsAppLink from "@/app/components/WhatsAppLink";
import SplitHero, { HeroPanel } from "@/app/components/scenes/SplitHero";
import SmallFooter from "@/app/components/scenes/SmallFooter";
import { BlockHead, FaqList, SceneEffectsRoot, d } from "@/app/components/scenes/blocks";
import s from "@/app/components/scenes/scenes.module.css";
import { getCases } from "@/data/cases";
import { getNicho } from "@/data/nichos";

/** Conteúdo da landing page de um nicho (dados em data/nichos.ts). Só em português. */
export default function LpContent({ slug }: { slug: string }) {
  const nicho = getNicho(slug);
  if (!nicho) return null;

  const caso = nicho.caseSlug ? getCases("pt").find((c) => c.slug === nicho.caseSlug) : undefined;
  const source = `lp_${nicho.slug}`;
  const whatsapp = (where: string) => ({ source: `${source}_${where}` });
  const analise = whatsapp;

  return (
    <main className={s.main}>
      {/* TOPO SÓ COM O LOGO (sem menu, para não tirar a atenção) */}
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#080808] text-white">
        <div className="mx-auto flex h-[82px] max-w-[1400px] items-center px-6 md:px-10 lg:px-16">
          <span className="text-[24px] font-bold tracking-[-0.07em]">
            FORX
            <span className="ml-1 text-[15px] font-medium tracking-normal text-white/60">Digital</span>
            <span className="text-[#ffd400]">.</span>
          </span>
        </div>
      </header>

      <SplitHero
        eyebrow={nicho.eyebrow}
        title={{ before: nicho.heroTitle[0], highlight: nicho.heroTitle[1] }}
        description={nicho.heroDescription}
        primary={{ label: "Falar no WhatsApp", whatsapp: whatsapp("hero") }}
        secondary={{ label: "Pedir análise grátis", whatsapp: analise("analise_hero") }}
        note={
          <a href="#plano" className="underline underline-offset-4 hover:text-[#ffd400]">
            A partir de R$ {nicho.plano.preco}/mês · Atendimento 100% online
          </a>
        }
        aside={
          caso ? (
            <DeviceMockup desktop={caso.imagens.desktop} mobile={caso.imagens.mobile} />
          ) : (
            <HeroPanel
              icon={<Check size={22} aria-hidden="true" />}
              title={nicho.plano.nome}
              items={nicho.plano.inclui.slice(0, 5)}
              badge={`A partir de R$ ${nicho.plano.preco}/mês`}
            />
          )
        }
      />

      <SceneEffectsRoot className={`${s.scenes} ${s.rest}`}>
        {/* 3 BENEFÍCIOS */}
        <section className={s.block} data-tone="light">
          <BlockHead label="O QUE VOCÊ GANHA" title={[{ text: "Feito para o seu tipo de negócio." }]} />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {nicho.beneficios.map(({ icon: Icon, titulo, texto }, index) => (
              <div
                key={titulo}
                className={`${s.fade} rounded-[20px] border border-[var(--panel-line)] bg-[var(--card)] p-6`}
                data-fade
                style={d(0.08 * index)}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)] text-[#0c0c0c]">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-[20px] font-medium tracking-[-0.02em] text-[var(--fg)]">{titulo}</h3>
                <p className="mt-2 text-[15px] leading-6 text-[var(--fg-2)]">{texto}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CASE REAL (só aparece se existir em data/cases.ts) */}
        {caso && (
          <section id="case" className={`${s.block} scroll-mt-20`} data-tone="light">
            <BlockHead label="CASE" title={[{ text: caso.cliente }]} lead={caso.subtitulo || caso.tipoProjeto} />
            <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center">
              <div className={s.fade} data-fade>
                <DeviceMockup desktop={caso.imagens.desktop} mobile={caso.imagens.mobile} />
              </div>
              <div className={s.fade} data-fade style={d(0.1)}>
                <p className="text-sm text-[var(--fg-2)]">
                  {[caso.segmento, caso.cidade].filter(Boolean).join(" · ")}
                </p>
                <ul className="mt-4 grid gap-3">
                  {caso.oQueFizemos.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[15px] text-[var(--fg)]">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)] text-[#0c0c0c]">
                        <Check size={12} strokeWidth={3} aria-hidden="true" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href={caso.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#fafafa] px-5 py-3 text-sm font-semibold text-[#0c0c0c]! transition-colors hover:bg-[#ffd400]"
                >
                  Ver o site no ar
                  <ArrowUpRight size={16} aria-hidden="true" />
                  <span className="sr-only"> de {caso.cliente} (abre em nova aba)</span>
                </a>
              </div>
            </div>
          </section>
        )}

        {/* PREÇO */}
        <section id="plano" className={`${s.block} scroll-mt-20`} data-tone="light">
          <BlockHead label="INVESTIMENTO" title={[{ text: "Quanto custa?" }]} />
          <div
            className={`${s.fade} mt-10 max-w-2xl rounded-[22px] border border-[var(--panel-line)] bg-[var(--card)] p-6 sm:p-8`}
            data-fade
          >
            <p className="text-sm font-medium text-[var(--fg-2)]">Plano {nicho.plano.nome}</p>
            <p className="mt-2 text-[var(--fg)]">
              <span className="text-sm">a partir de </span>
              <span className="text-[40px] font-medium tracking-[-0.03em]">R$ {nicho.plano.preco}</span>
              <span className="text-sm">/mês</span>
            </p>
            <ul className="mt-6 grid gap-3">
              {nicho.plano.inclui.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] text-[var(--fg)]">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)] text-[#0c0c0c]">
                    <Check size={12} strokeWidth={3} aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            {nicho.plano.observacao && (
              <p className="mt-5 text-sm leading-6 text-[var(--fg-2)]">{nicho.plano.observacao}</p>
            )}
            <WhatsAppLink
              {...whatsapp("plano")}
              plan={nicho.plano.preco}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)] px-6 py-3.5 text-sm font-semibold text-[#0c0c0c]! transition-colors hover:brightness-110"
            >
              Começar agora
              <ArrowUpRight size={16} aria-hidden="true" />
            </WhatsAppLink>
          </div>
        </section>

        {/* ANÁLISE GRATUITA: direto no WhatsApp (sem formulário, converte mais) */}
        <section id="contato" className={`${s.block} scroll-mt-20`} data-tone="light">
          <BlockHead
            label="ANÁLISE GRATUITA"
            title={[{ text: "Peça sua análise grátis." }]}
            lead="Chame no WhatsApp e receba a análise do seu negócio, sem compromisso."
          />
          <div className={`${s.fade} mt-8 inline-flex max-w-full flex-col gap-4`} data-fade>
            <div className="flex flex-wrap items-center gap-3">
              <WhatsAppLink
                {...analise("analise")}
                className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)] px-6 py-3.5 text-sm font-semibold text-[#0c0c0c]! transition-colors hover:brightness-110"
              >
                Pedir análise grátis no WhatsApp
                <ArrowUpRight size={16} aria-hidden="true" />
              </WhatsAppLink>
            </div>
          </div>
        </section>

        {/* PERGUNTAS FREQUENTES */}
        <section className={s.block} data-tone="light">
          <BlockHead label="PERGUNTAS FREQUENTES" title={[{ text: "Dúvidas comuns" }]} />
          <FaqList faqs={nicho.faqs} />
        </section>
      </SceneEffectsRoot>

      <SmallFooter />

      {/* WhatsApp fixo: botão redondo no computador; no celular, a barra fixa do layout. */}
      <WhatsAppFloat />
    </main>
  );
}
