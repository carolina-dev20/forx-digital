"use client";

import { useId, useState } from "react";

import { CtaMicro } from "./CtaMicro";
import { useLang } from "./LangProvider";
import { planName, planPrice } from "./PricingSection";
import { BlockHead, d } from "./scenes/blocks";
import { DotButton } from "./scenes/Scenes";
import s from "./scenes/scenes.module.css";
import type { Dict } from "../i18n";

/**
 * Home, seção de contato: quanto o negócio perde por mês e quanto custa resolver.
 * Todos os valores saem dos números que a própria pessoa informa: não há promessa de resultado
 * nem estatística. O preço vem da tabela de planos (PricingSection).
 */

/** Plano da comparação: o primeiro com link de agendamento e lembretes no WhatsApp. */
const PLAN = "Essencial";
const WEEKS = 4;
const START = { value: 100, lost: 4 };

const GRADIENT = "bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)]";

const brl = (n: number) => `R$ ${n.toLocaleString("pt-BR")}`;

const TEXT: Dict<{
  label: string;
  title: [string, string];
  lead: string;
  value: string;
  lost: string;
  lostHint: string;
  month: string;
  year: (total: string) => string;
  plan: (name: string) => string;
  perMonth: string;
  equals: (n: number) => string;
  half: string;
  halfNote: string;
  small: string;
  note: string;
  cta: string;
  micro: string;
}> = {
  pt: {
    label: "QUANTO VOCÊ ESTÁ PERDENDO",
    title: ["Quanto dinheiro o seu negócio", "perde todo mês?"],
    lead: "Cliente que falta, mensagem sem resposta, orçamento esquecido: cada um é dinheiro que sai do seu caixa sem você ver. Faça a conta com os seus números.",
    value: "Quanto vale, em média, um atendimento ou venda?",
    lost: "Quantos clientes você perde por semana?",
    lostHint: "Conte faltas, mensagens sem resposta e orçamentos sem retorno.",
    month: "Você deixa de receber por mês",
    year: (total) => `Em 12 meses, são ${total}.`,
    plan: (name) => `Plano ${name} da FORX`,
    perMonth: "/mês",
    equals: (n) => (n === 1 ? "O mesmo que 1 cliente perdido." : `O mesmo que ${n} clientes perdidos.`),
    half: "Se recuperar metade, você economiza",
    halfNote: "Por mês, já descontado o plano.",
    small: "Com esses números, um plano menor pode fazer mais sentido. Fale com a gente antes de decidir.",
    note: "Simulação com os números que você informou, considerando 4 semanas por mês. Não é promessa de resultado: ele depende do seu negócio.",
    cta: "Quero parar de perder dinheiro",
    micro: "Diagnóstico grátis, sem compromisso · Atendimento 100% online",
  },
  en: {
    label: "HOW MUCH YOU ARE LOSING",
    title: ["How much money does your business", "lose every month?"],
    lead: "No-shows, unanswered messages, forgotten quotes: each one is money leaving your business without you noticing. Do the math with your own numbers.",
    value: "What is an average appointment or sale worth?",
    lost: "How many customers do you lose per week?",
    lostHint: "Count no-shows, unanswered messages and quotes without follow-up.",
    month: "You miss out on, per month",
    year: (total) => `Over 12 months, that is ${total}.`,
    plan: (name) => `FORX ${name} plan`,
    perMonth: "/month",
    equals: (n) => (n === 1 ? "The same as 1 lost customer." : `The same as ${n} lost customers.`),
    half: "If you win back half, you save",
    halfNote: "Per month, with the plan already paid.",
    small: "With these numbers, a smaller plan may make more sense. Talk to us before deciding.",
    note: "Simulation based on the numbers you entered, assuming 4 weeks per month. It is not a promise of results, which depend on your business.",
    cta: "I want to stop losing money",
    micro: "Free assessment, no commitment · 100% online service",
  },
  es: {
    label: "CUÁNTO ESTÁS PERDIENDO",
    title: ["¿Cuánto dinero pierde", "tu negocio cada mes?"],
    lead: "Clientes que faltan, mensajes sin respuesta, presupuestos olvidados: cada uno es dinero que sale de tu caja sin que lo veas. Haz la cuenta con tus números.",
    value: "¿Cuánto vale, en promedio, una atención o venta?",
    lost: "¿Cuántos clientes pierdes por semana?",
    lostHint: "Cuenta inasistencias, mensajes sin respuesta y presupuestos sin seguimiento.",
    month: "Dejas de recibir por mes",
    year: (total) => `En 12 meses, son ${total}.`,
    plan: (name) => `Plan ${name} de FORX`,
    perMonth: "/mes",
    equals: (n) => (n === 1 ? "Lo mismo que 1 cliente perdido." : `Lo mismo que ${n} clientes perdidos.`),
    half: "Si recuperas la mitad, ahorras",
    halfNote: "Por mes, con el plan ya descontado.",
    small: "Con estos números, un plan más pequeño puede tener más sentido. Habla con nosotros antes de decidir.",
    note: "Simulación con los números que ingresaste, considerando 4 semanas por mes. No es una promesa de resultados: dependen de tu negocio.",
    cta: "Quiero dejar de perder dinero",
    micro: "Diagnóstico gratis, sin compromiso · Atención 100% online",
  },
};

function Slider({
  label,
  hint,
  display,
  ...input
}: {
  label: string;
  hint?: string;
  display: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onValue: (n: number) => void;
}) {
  const id = useId();
  const { onValue, ...range } = input;
  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <label htmlFor={id} className="text-[15px] leading-6 text-[var(--fg)]">
          {label}
        </label>
        <span className="shrink-0 text-[22px] font-medium tabular-nums tracking-[-0.02em] text-[var(--hl)]" aria-hidden="true">
          {display}
        </span>
      </div>
      <input
        {...range}
        id={id}
        type="range"
        aria-valuetext={display}
        aria-describedby={hint ? `${id}-hint` : undefined}
        onChange={(event) => onValue(Number(event.target.value))}
        className="mt-3 h-6 w-full cursor-pointer accent-[#ffd400]"
      />
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-[13px] leading-5 text-[var(--fg-2)]">
          {hint}
        </p>
      )}
    </div>
  );
}

export default function PerdaCalculadora() {
  const lang = useLang();
  const t = TEXT[lang];
  const [value, setValue] = useState(START.value);
  const [lost, setLost] = useState(START.lost);

  const price = planPrice(PLAN);
  const month = value * lost * WEEKS;
  const saved = month / 2 - price;

  return (
    <>
      <div className="max-w-3xl">
        <BlockHead
          label={t.label}
          title={[{ text: t.title[0] }, { br: true }, { text: ` ${t.title[1]}`, hl: true }]}
          lead={t.lead}
        />
      </div>

      <div
        className={`${s.fade} mt-10 grid overflow-hidden rounded-[22px] border border-[var(--panel-line)] bg-[var(--card)] lg:grid-cols-2`}
        data-fade
        style={d(0.15)}
      >
        {/* OS NÚMEROS DA PESSOA */}
        <div className="flex flex-col justify-center gap-9 p-6 sm:p-8">
          <Slider label={t.value} display={brl(value)} value={value} min={20} max={1000} step={10} onValue={setValue} />
          <Slider label={t.lost} hint={t.lostHint} display={String(lost)} value={lost} min={1} max={30} step={1} onValue={setLost} />
        </div>

        {/* A PERDA E O CUSTO DE RESOLVER */}
        <div className="border-t border-[var(--panel-line)] bg-white/[0.025] p-6 sm:p-8 lg:border-t-0 lg:border-l">
          <div aria-live="polite" aria-atomic="true">
            <p className="text-[15px] text-[var(--fg-2)]">{t.month}</p>
            <p className={`${GRADIENT} mt-1 w-fit bg-clip-text text-[44px] leading-[1.15] font-medium tabular-nums tracking-[-0.03em] text-transparent sm:text-[56px]`}>
              {brl(month)}
            </p>
            <p className="mt-1 text-[15px] text-[var(--fg)]">{t.year(brl(month * 12))}</p>
          </div>

          <dl className="mt-7 grid gap-5 border-t border-[var(--panel-line)] pt-6 sm:grid-cols-2">
            <div>
              <dt className="text-sm leading-5 text-[var(--fg-2)]">{t.plan(planName(lang, PLAN))}</dt>
              <dd className="mt-1 text-[22px] font-medium tabular-nums text-[var(--fg)]">
                {brl(price)}
                <span className="text-sm font-normal text-[var(--fg-2)]">{t.perMonth}</span>
              </dd>
              <dd className="mt-1 text-[13px] leading-5 text-[var(--fg-2)]">{t.equals(Math.ceil(price / value))}</dd>
            </div>
            {saved > 0 ? (
              <div>
                <dt className="text-sm leading-5 text-[var(--fg-2)]">{t.half}</dt>
                <dd className="mt-1 text-[22px] font-medium tabular-nums text-[var(--hl)]">{brl(saved)}</dd>
                <dd className="mt-1 text-[13px] leading-5 text-[var(--fg-2)]">{t.halfNote}</dd>
              </div>
            ) : (
              <div>
                <dd className="text-sm leading-6 text-[var(--fg-2)]">{t.small}</dd>
              </div>
            )}
          </dl>
        </div>
      </div>

      <p className="mt-4 max-w-3xl text-[13px] leading-5 text-[var(--fg-2)]">{t.note}</p>

      <div className={`${s.fade} mt-8 inline-flex max-w-full flex-col gap-4`} data-fade style={d(0.2)}>
        <DotButton large whatsapp={{ source: "contato_whatsapp", context: "diagnostico" }}>
          {t.cta}
        </DotButton>
        <CtaMicro>{t.micro}</CtaMicro>
      </div>
    </>
  );
}
