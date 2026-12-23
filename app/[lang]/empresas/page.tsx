import type { Metadata } from "next";
import Image from "next/image";
import { Montserrat } from "next/font/google";
import { ChartColumn, ChevronDown, MessageCircle, Phone, Repeat, Unplug, UserX, type LucideIcon } from "lucide-react";

import MegaMenu from "@/app/components/MegaMenu";
import SiteFooter from "@/app/components/SiteFooter";
import WhatsAppFloat from "@/app/components/WhatsAppFloat";
import WhatsAppLink from "@/app/components/WhatsAppLink";
import s from "@/app/components/scenes/scenes.module.css";
import { getLang } from "@/app/i18n-server";
import { breadcrumbSchema, faqSchema, jsonLd, pageMetadata, serviceSchema } from "@/app/seo";
import CallLink from "./CallLink";
import { EMPRESAS } from "./content";

const PATH = "/empresas";

// Montserrat só nesta página (o resto do site usa Inter Tight).
const montserrat = Montserrat({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600", "700"], display: "swap" });

const ACCENT = "#ffd400";
const PROBLEM_ICONS: LucideIcon[] = [UserX, Unplug, ChartColumn, Repeat];

const PRIMARY =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)] px-7 text-[15px] font-semibold text-[#0c0c0c]! transition-[filter] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const SECONDARY =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-7 text-[15px] font-semibold text-white! transition-colors hover:border-white/40 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const { meta } = EMPRESAS[lang];
  return pageMetadata({ lang, title: meta.title, description: meta.description, path: PATH });
}

function SectionHead({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="max-w-2xl">
      <h2 className="text-[clamp(26px,3vw,40px)] leading-[1.15] font-semibold tracking-[-0.02em] text-white">{title}</h2>
      {lead && <p className="mt-4 text-[16px] leading-7 text-white/65">{lead}</p>}
    </div>
  );
}

/** Botões das chamadas: WhatsApp (diagnóstico) e ligar. */
function Actions({ where, primary, call }: { where: string; primary: string; call: string }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <WhatsAppLink source={`empresas_${where}`} context="empresas" className={PRIMARY}>
        <MessageCircle size={18} aria-hidden="true" />
        {primary}
      </WhatsAppLink>
      <CallLink source={`empresas_${where}_ligar`} className={SECONDARY}>
        <Phone size={17} aria-hidden="true" />
        {call}
      </CallLink>
    </div>
  );
}

export default async function EmpresasPage() {
  const lang = await getLang();
  const t = EMPRESAS[lang];
  const faqs = t.faq.items.filter((f) => f.answer);

  return (
    <main className={s.main} style={{ background: "#0c0c0c" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd([
          breadcrumbSchema(lang, [{ name: t.meta.crumb, path: PATH }]),
          serviceSchema({ lang, name: t.meta.title, description: t.meta.description, path: PATH }),
          ...(faqs.length ? [faqSchema(faqs)] : []),
        ])}
      />

      <MegaMenu />

      <div className={`${montserrat.className} relative overflow-hidden text-white`}>
        {/* Névoa lilás e azulada (fixa, sem animação) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[900px]">
          <div className="absolute -top-40 left-1/2 h-[620px] w-[1100px] max-w-[160vw] -translate-x-1/2 rounded-full bg-[#ffaa00]/[0.12] blur-[120px]" />
          <div className="absolute top-40 -right-40 h-[420px] w-[520px] rounded-full bg-[#78d0cd]/15 blur-[120px]" />
          <div className="absolute top-72 -left-40 h-[380px] w-[480px] rounded-full bg-[#ffd400]/[0.06] blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-[1180px] px-5 sm:px-10">
          {/* 1. TOPO */}
          <section className="pt-[clamp(120px,18vh,180px)] pb-[clamp(72px,12vh,120px)]">
            <p className="text-[12px] font-semibold tracking-[0.18em] uppercase" style={{ color: "#ffe776" }}>
              {t.hero.eyebrow}
            </p>
            <h1 className="mt-5 max-w-[22em] text-[clamp(30px,4.4vw,58px)] leading-[1.1] font-semibold tracking-[-0.03em] text-balance">
              {t.hero.title[0]}
              <span style={{ color: ACCENT }}>{t.hero.title[1]}</span>
            </h1>
            <p className="mt-6 max-w-[40em] text-[clamp(16px,1.3vw,19px)] leading-[1.65] text-white/70">{t.hero.lead}</p>
            <div className="mt-10">
              <Actions where="topo" primary={t.hero.primary} call={t.hero.call} />
            </div>
            <p className="mt-5 text-sm text-white/50">{t.hero.online}</p>
          </section>

          {/* 2. PROBLEMAS QUE RESOLVEMOS */}
          <section className="border-t border-white/10 py-[clamp(64px,10vh,112px)]">
            <SectionHead title={t.problems.title} lead={t.problems.lead} />
            <ul className="mt-12 grid gap-4 sm:grid-cols-2">
              {t.problems.items.map((item, i) => {
                const Icon = PROBLEM_ICONS[i];
                return (
                  <li key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-7">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#ffd400]/10" style={{ color: "#ffe776" }}>
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
                    <p className="mt-2 text-[15px] leading-7 text-white/65">{item.text}</p>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* 3. O QUE PODE ENTRAR NO PROJETO (só com escopo informado) */}
          {t.scope.items.length > 0 && (
            <section className="border-t border-white/10 py-[clamp(64px,10vh,112px)]">
              <SectionHead title={t.scope.title} lead={t.scope.lead || undefined} />
              <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {t.scope.items.map((item) => (
                  <li key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="mt-2 text-[15px] leading-7 text-white/65">{item.text}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* 4. COMO FUNCIONA */}
          <section className="border-t border-white/10 py-[clamp(64px,10vh,112px)]">
            <SectionHead title={t.steps.title} lead={t.steps.lead} />
            <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
              {t.steps.items.map((step, i) => (
                <li key={step.title} className="grid gap-4 bg-[#0c0c0c] p-6 sm:p-7 lg:grid-cols-[220px_1fr_1fr] lg:items-start lg:gap-10">
                  <div className="flex items-baseline gap-4">
                    <span className="text-sm font-semibold tabular-nums" style={{ color: ACCENT }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-lg font-semibold">{step.title}</h3>
                  </div>
                  <p className="text-[15px] leading-7 text-white/65">{step.text}</p>
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                    <p className="text-[11px] font-semibold tracking-[0.14em] uppercase" style={{ color: "#ffe776" }}>
                      {t.steps.receiveLabel}
                    </p>
                    <p className="mt-1 text-[14px] leading-6 text-white/85">{step.receive}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* 5. CASES: só com resultado real informado (nenhum por enquanto) */}

          {/* 6. QUEM CONDUZ */}
          <section className="border-t border-white/10 py-[clamp(64px,10vh,112px)]">
            <SectionHead title={t.leads.title} lead={t.leads.lead} />
            <ul className="mt-12 grid gap-4 sm:grid-cols-2">
              {t.leads.items.map((person) => (
                <li key={person.key} className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
                  <Image
                    src={person.src}
                    alt={person.name}
                    width={96}
                    height={96}
                    className={`h-20 w-20 shrink-0 rounded-2xl object-cover sm:h-24 sm:w-24 ${person.position}`}
                  />
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.14em] uppercase" style={{ color: "#ffe776" }}>
                      {person.area}
                    </p>
                    <h3 className="mt-1 text-xl font-semibold">{person.name}</h3>
                    <p className="text-sm text-white/55">{person.role}</p>
                    {person.experience && <p className="mt-3 text-[14px] leading-6 text-white/70">{person.experience}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* 7. DÚVIDAS (só perguntas com resposta) */}
          {faqs.length > 0 && (
            <section className="border-t border-white/10 py-[clamp(64px,10vh,112px)]">
              <SectionHead title={t.faq.title} />
              <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
                {faqs.map((faq) => (
                  <details key={faq.question} className="group">
                    <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-5 text-[16px] font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white [&::-webkit-details-marker]:hidden">
                      {faq.question}
                      <ChevronDown size={18} className="shrink-0 text-white/50 transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
                    </summary>
                    <p className="max-w-3xl pb-6 text-[15px] leading-7 text-white/65">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* 8. CHAMADA FINAL */}
          <section className="border-t border-white/10 py-[clamp(72px,12vh,128px)]">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] px-6 py-12 sm:px-12 sm:py-16">
              <div aria-hidden="true" className="pointer-events-none absolute -top-32 -right-24 h-80 w-80 rounded-full bg-[#78d0cd]/20 blur-[100px]" />
              <h2 className="relative max-w-[18em] text-[clamp(26px,3vw,40px)] leading-[1.15] font-semibold tracking-[-0.02em]">{t.final.title}</h2>
              <p className="relative mt-4 max-w-xl text-[16px] leading-7 text-white/65">{t.final.lead}</p>
              <div className="relative mt-8">
                <Actions where="final" primary={t.final.primary} call={t.final.call} />
              </div>
            </div>
          </section>
        </div>
      </div>

      <SiteFooter />
      <WhatsAppFloat source="empresas_flutuante" />
    </main>
  );
}
