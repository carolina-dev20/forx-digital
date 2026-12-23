"use client";

import { useEffect, useRef, useState } from "react";
import { BellRing, CalendarCheck, Check, CheckCheck, ChevronLeft } from "lucide-react";

import { useT } from "../LangProvider";

/**
 * Animação (HTML/CSS) do Sistema FORX funcionando, no lugar dos prints:
 * - celular 1: o cliente agenda pelo link (serviço → profissional → horário → dados → enviado);
 * - celular 2: o negócio aprova e o cliente recebe o lembrete no WhatsApp.
 *
 * Todos os nomes, serviços e valores são FICTÍCIOS (só ilustração).
 * Roda só quando está na tela; com "reduzir movimento" fica parada numa cena.
 */

const SCENE_MS = 2000;
const SCENES = 8; // 0 serviço · 1 profissional · 2 horário · 3 dados · 4 enviado · 5 pedido · 6 aprovado · 7 lembrete

const TEXT = {
  pt: {
    business: "Studio Lumière",
    booking: "AGENDAMENTO ONLINE",
    steps: ["Serviço", "Profissional", "Horário", "Seus dados"],
    whichService: "Qual serviço você quer agendar?",
    services: [
      { name: "Corte de cabelo", time: "30 min", price: "R$ 80,00" },
      { name: "Escova", time: "45 min", price: "R$ 60,00" },
      { name: "Manicure", time: "1h", price: "R$ 45,00" },
    ],
    withWhom: "Com quem?",
    anyone: "Qualquer profissional",
    pros: ["Lívia", "Rafaela"],
    when: "Escolha o horário",
    day: "Segunda, 14",
    slots: ["09:00", "09:30", "10:00", "10:30", "11:00", "14:00"],
    yourData: "Seus dados",
    nameLabel: "Nome completo",
    phoneLabel: "WhatsApp com DDD",
    clientName: "Marina Alves",
    clientPhone: "(11) 90000-0000",
    request: "Solicitar horário",
    sent: "Pedido enviado!",
    sentText: "Você recebe a confirmação pelo WhatsApp.",
    summary: "Corte de cabelo · seg, 14 às 10:00 · Lívia",
    panel: "Agenda · hoje",
    newRequest: "Novo pedido de horário",
    approve: "Aprovar",
    approved: "Aprovado",
    chatName: "Studio Lumière",
    reminder:
      "Olá, Marina! Lembrete do seu horário: Corte de cabelo na segunda, 14, às 10:00 com Lívia. Até lá! 💜",
    online: "online",
    label: "Animação: cliente agendando pelo link, negócio aprovando o horário e lembrete automático chegando no WhatsApp (nomes fictícios).",
  },
  en: {
    business: "Studio Lumière",
    booking: "ONLINE BOOKING",
    steps: ["Service", "Professional", "Time", "Your details"],
    whichService: "Which service do you want to book?",
    services: [
      { name: "Haircut", time: "30 min", price: "R$ 80.00" },
      { name: "Blow-dry", time: "45 min", price: "R$ 60.00" },
      { name: "Manicure", time: "1h", price: "R$ 45.00" },
    ],
    withWhom: "With whom?",
    anyone: "Any professional",
    pros: ["Lívia", "Rafaela"],
    when: "Choose a time",
    day: "Monday, 14",
    slots: ["09:00", "09:30", "10:00", "10:30", "11:00", "14:00"],
    yourData: "Your details",
    nameLabel: "Full name",
    phoneLabel: "WhatsApp with area code",
    clientName: "Marina Alves",
    clientPhone: "(11) 90000-0000",
    request: "Request time",
    sent: "Request sent!",
    sentText: "You will get the confirmation on WhatsApp.",
    summary: "Haircut · Mon 14 at 10:00 · Lívia",
    panel: "Schedule · today",
    newRequest: "New booking request",
    approve: "Approve",
    approved: "Approved",
    chatName: "Studio Lumière",
    reminder: "Hi, Marina! Reminder of your appointment: Haircut on Monday 14 at 10:00 with Lívia. See you! 💜",
    online: "online",
    label: "Animation: customer booking through the link, business approving the time and the automatic reminder arriving on WhatsApp (fictional names).",
  },
  es: {
    business: "Studio Lumière",
    booking: "AGENDA ONLINE",
    steps: ["Servicio", "Profesional", "Horario", "Tus datos"],
    whichService: "¿Qué servicio quieres agendar?",
    services: [
      { name: "Corte de cabello", time: "30 min", price: "R$ 80,00" },
      { name: "Brushing", time: "45 min", price: "R$ 60,00" },
      { name: "Manicura", time: "1h", price: "R$ 45,00" },
    ],
    withWhom: "¿Con quién?",
    anyone: "Cualquier profesional",
    pros: ["Lívia", "Rafaela"],
    when: "Elige el horario",
    day: "Lunes, 14",
    slots: ["09:00", "09:30", "10:00", "10:30", "11:00", "14:00"],
    yourData: "Tus datos",
    nameLabel: "Nombre completo",
    phoneLabel: "WhatsApp con código de área",
    clientName: "Marina Alves",
    clientPhone: "(11) 90000-0000",
    request: "Solicitar horario",
    sent: "¡Solicitud enviada!",
    sentText: "Recibirás la confirmación por WhatsApp.",
    summary: "Corte de cabello · lun 14 a las 10:00 · Lívia",
    panel: "Agenda · hoy",
    newRequest: "Nueva solicitud de cita",
    approve: "Aprobar",
    approved: "Aprobado",
    chatName: "Studio Lumière",
    reminder: "¡Hola, Marina! Recordatorio de tu cita: Corte de cabello el lunes 14 a las 10:00 con Lívia. ¡Hasta pronto! 💜",
    online: "en línea",
    label: "Animación: cliente agendando por el enlace, negocio aprobando el horario y recordatorio automático llegando por WhatsApp (nombres ficticios).",
  },
};

const PHONE =
  "relative aspect-[4/5] overflow-hidden rounded-[14px] border-[5px] border-[#242329] bg-[#0e0e0e] sm:aspect-[3/4]";

/** Cena visível: aparece suave; as outras ficam escondidas por cima. */
function Scene({ on, children, className = "" }: { on: boolean; children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`absolute inset-0 flex flex-col transition-all duration-500 ease-out ${
        on ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function AgendaDemo() {
  const t = useT(TEXT);
  const rootRef = useRef<HTMLDivElement>(null);
  const [scene, setScene] = useState(2);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || reduced) return;
    const timer = window.setInterval(() => setScene((n) => (n + 1) % SCENES), SCENE_MS);
    return () => window.clearInterval(timer);
  }, [visible, reduced]);

  // Com movimento reduzido: celular 1 no horário, celular 2 no lembrete.
  const left = reduced ? 2 : Math.min(scene, 4);
  const right = reduced ? 7 : scene;
  const stepIndex = Math.min(left, 3);

  return (
    <div
      ref={rootRef}
      role="img"
      aria-label={t.label}
      className="grid gap-4 rounded-[16px] bg-gradient-to-br from-white/[0.03] to-white/[0.06] p-4 sm:grid-cols-2 sm:p-6"
    >
      {/* CELULAR 1: cliente agendando */}
      <div className={PHONE} aria-hidden="true">
        <div className="flex h-full flex-col text-[#fafafa]">
          <div className="flex items-center gap-2 border-b border-white/10 bg-[#111111] px-3 py-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)] text-xs font-bold text-[#0c0c0c]">
              SL
            </span>
            <span className="leading-tight">
              <span className="block text-[8px] font-semibold tracking-[0.12em] text-[#ffd400]">{t.booking}</span>
              <span className="block text-[12px] font-semibold">{t.business}</span>
            </span>
          </div>

          {/* barra de etapas */}
          <div className="grid grid-cols-4 gap-1 px-3 pt-2.5">
            {t.steps.map((step, i) => (
              <span key={step} className="min-w-0">
                <span
                  className={`block h-[3px] rounded-full transition-colors duration-500 ${
                    i <= stepIndex ? "bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)]" : "bg-white/10"
                  }`}
                />
                <span
                  className={`mt-1 block truncate text-[7px] ${i <= stepIndex ? "text-[#ffd400]" : "text-[#fafafa]/40"}`}
                >
                  {step}
                </span>
              </span>
            ))}
          </div>

          <div className="relative mx-3 mt-3 flex-1">
            {/* 0. serviço */}
            <Scene on={left === 0}>
              <p className="text-[11px] font-semibold">{t.whichService}</p>
              <div className="mt-2 grid gap-1.5">
                {t.services.map((s, i) => (
                  <div
                    key={s.name}
                    className={`flex items-start justify-between rounded-lg border bg-[#111111] px-2.5 py-2 transition-all duration-500 ${
                      i === 0 && scene === 0 ? "border-white/30 shadow-[0_0_0_2px_rgba(255,212,0,.15)]" : "border-white/10"
                    }`}
                  >
                    <span>
                      <span className="block text-[10px] font-medium">{s.name}</span>
                      <span className="block text-[9px] text-[#fafafa]/50">{s.time}</span>
                    </span>
                    <span className="text-[9px] font-semibold">{s.price}</span>
                  </div>
                ))}
              </div>
            </Scene>

            {/* 1. profissional */}
            <Scene on={left === 1}>
              <p className="flex items-center gap-1 text-[9px] text-[#ffd400]">
                <ChevronLeft size={10} /> {t.steps[0]}
              </p>
              <p className="mt-1 text-[11px] font-semibold">{t.withWhom}</p>
              <div className="mt-2 grid gap-1.5">
                <div className="rounded-lg border border-white/10 bg-[#111111] px-2.5 py-2 text-[10px] font-medium">
                  {t.anyone}
                </div>
                {t.pros.map((p, i) => (
                  <div
                    key={p}
                    className={`flex items-center gap-2 rounded-lg border bg-[#111111] px-2.5 py-1.5 transition-all duration-500 ${
                      i === 0 ? "border-white/30 shadow-[0_0_0_2px_rgba(255,212,0,.15)]" : "border-white/10"
                    }`}
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#ffd400] text-[9px] font-bold text-[#0c0c0c]">
                      {p[0]}
                    </span>
                    <span className="text-[10px] font-medium">{p}</span>
                  </div>
                ))}
              </div>
            </Scene>

            {/* 2. horário */}
            <Scene on={left === 2}>
              <p className="text-[11px] font-semibold">{t.when}</p>
              <div className="mt-2 grid grid-cols-5 gap-1">
                {[12, 13, 14, 15, 16].map((n) => (
                  <span
                    key={n}
                    className={`rounded-md py-1.5 text-center text-[9px] font-semibold ${
                      n === 14 ? "bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)] text-[#0c0c0c]" : n < 14 ? "text-[#fafafa]/25" : "bg-white/[0.04] text-[#ffd400]"
                    }`}
                  >
                    {n}
                  </span>
                ))}
              </div>
              <p className="mt-2.5 text-[9px] text-[#fafafa]/60">{t.day}</p>
              <div className="mt-1 grid grid-cols-3 gap-1">
                {t.slots.map((slot) => (
                  <span
                    key={slot}
                    className={`rounded-md border py-1.5 text-center text-[9px] font-medium transition-all duration-500 ${
                      slot === "10:00" ? "border-white/30 bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)] text-[#0c0c0c]" : "border-white/10 bg-[#111111]"
                    }`}
                  >
                    {slot}
                  </span>
                ))}
              </div>
            </Scene>

            {/* 3. dados */}
            <Scene on={left === 3}>
              <div className="rounded-lg border border-white/10 bg-[#ffd400]/10 px-2.5 py-1.5 text-[8.5px] leading-snug text-[#ffd400]">
                {t.summary}
              </div>
              <p className="mt-1.5 text-[11px] font-semibold">{t.yourData}</p>
              <p className="mt-1 text-[8.5px] text-[#fafafa]/60">{t.nameLabel}</p>
              <div className="mt-0.5 rounded-md border border-white/15 bg-[#111111] px-2 py-1 text-[9.5px]">
                {/* key muda quando a cena aparece: a digitação recomeça a cada volta */}
                <span
                  key={left === 3 ? `typing-${scene}` : "idle"}
                  className={`${left === 3 && !reduced ? "agenda-typing" : ""} inline-block overflow-hidden whitespace-nowrap align-bottom`}
                >
                  {t.clientName}
                </span>
              </div>
              <p className="mt-1 text-[8.5px] text-[#fafafa]/60">{t.phoneLabel}</p>
              <div className="mt-0.5 rounded-md border border-white/15 bg-[#111111] px-2 py-1 text-[9.5px]">{t.clientPhone}</div>
              <div className="mt-2 rounded-lg bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)] py-1.5 text-center text-[10px] font-semibold text-[#0c0c0c]">{t.request}</div>
            </Scene>

            {/* 4. enviado */}
            <Scene on={left === 4} className="items-center justify-center pb-8 text-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1e8e3e] text-white">
                <Check size={22} strokeWidth={3} />
              </span>
              <p className="mt-3 text-[12px] font-semibold">{t.sent}</p>
              <p className="mt-1 px-2 text-[9.5px] leading-snug text-[#fafafa]/60">{t.sentText}</p>
            </Scene>
          </div>
        </div>
      </div>

      {/* CELULAR 2: negócio aprova + lembrete no WhatsApp */}
      <div className={PHONE} aria-hidden="true">
        {/* Painel do negócio (cenas 0 a 6) */}
        <Scene on={right <= 6} className="bg-[#0e0e0e] text-[#fafafa]">
          <div className="flex items-center gap-2 bg-[#161616] px-3 py-2.5 text-[#fafafa]">
            <CalendarCheck size={14} />
            <span className="text-[11px] font-semibold">{t.panel}</span>
          </div>
          <div className="grid gap-1 px-3 pt-2.5">
            {["09:00", "09:30", "10:00", "10:30", "11:00"].map((slot) => {
              const isNew = slot === "10:00";
              const status = right >= 6 ? "approved" : right >= 5 ? "pending" : "free";
              return (
                <div key={slot} className="flex items-center gap-2">
                  <span className="w-8 text-[9px] text-[#fafafa]/50">{slot}</span>
                  <span
                    className={`h-5 flex-1 rounded-md transition-all duration-500 ${
                      isNew && status === "approved"
                        ? "bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)]"
                        : isNew && status === "pending"
                          ? "border border-dashed border-white/30 bg-white/[0.04]"
                          : slot === "09:00" || slot === "11:00"
                            ? "bg-white/[0.04]"
                            : "bg-[#111111]"
                    }`}
                  />
                </div>
              );
            })}
          </div>

          {/* notificação do pedido */}
          <div
            className={`absolute inset-x-3 bottom-3 rounded-xl bg-[#111111] p-2.5 shadow-[0_10px_30px_rgba(0,0,0,.18)] transition-all duration-500 ${
              right >= 5 ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
            }`}
          >
            <p className="flex items-center gap-1.5 text-[9px] font-semibold text-[#ffd400]">
              <BellRing size={11} /> {t.newRequest}
            </p>
            <p className="mt-1 text-[10px] font-semibold">{t.clientName}</p>
            <p className="text-[8.5px] leading-snug text-[#fafafa]/60">{t.summary}</p>
            <div
              className={`mt-2 flex items-center justify-center gap-1 rounded-md py-1.5 text-[10px] font-semibold text-[#0c0c0c] transition-colors duration-500 ${
                right >= 6 ? "bg-[#1e8e3e]" : "bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)]"
              }`}
            >
              {right >= 6 && <Check size={11} strokeWidth={3} />}
              {right >= 6 ? t.approved : t.approve}
            </div>
          </div>
        </Scene>

        {/* WhatsApp do cliente (cena 7) */}
        <Scene on={right === 7} className="bg-[#0b141a]">
          <div className="flex items-center gap-2 bg-[#075e54] px-3 py-2.5 text-white">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)] text-[10px] font-bold">SL</span>
            <span className="leading-tight">
              <span className="block text-[11px] font-semibold">{t.chatName}</span>
              <span className="block text-[8px] text-white/70">{t.online}</span>
            </span>
          </div>
          <div className="px-3 pt-4">
            <div className="max-w-[92%] rounded-lg rounded-tl-none bg-[#111111] px-2.5 py-2 text-[10px] leading-snug text-[#fafafa] shadow-sm">
              {t.reminder}
              <span className="mt-1 flex items-center justify-end gap-0.5 text-[8px] text-[#fafafa]/45">
                09:00 <CheckCheck size={11} className="text-[#34b7f1]" />
              </span>
            </div>
          </div>
        </Scene>
      </div>
    </div>
  );
}
