"use client";

import { useState, type SubmitEvent } from "react";
import { motion } from "motion/react";
import { CheckCircle2, LoaderCircle, Send } from "lucide-react";

import { whatsappUrl, type Dict } from "../i18n";
import { formatPhone, isValidPhone } from "../lib/phone";
import { trackLead } from "../lib/track";
import { getUtm, utmSuffix } from "../lib/utm";
import { useLang, useT } from "./LangProvider";

/**
 * Formulário de contato que não perde leads:
 * 1. salva o lead em /api/leads (Supabase), com a origem da visita (UTMs);
 * 2. registra a conversão (trackLead);
 * 3. leva a pessoa ao WhatsApp com a mensagem pronta.
 * Se a gravação falhar, a pessoa vai para o WhatsApp do mesmo jeito.
 */

type Fields = {
  nome: string;
  whatsapp: string;
  negocio: string;
  instagram: string;
  /** Honeypot: campo invisível para pessoas; robôs costumam preencher. */
  website: string;
};

const EMPTY: Fields = { nome: "", whatsapp: "", negocio: "", instagram: "", website: "" };

/** Tempo máximo esperando a gravação antes de seguir para o WhatsApp. */
const SAVE_TIMEOUT_MS = 6000;

const TEXT: Dict<{
  errRequired: string;
  errPhone: string;
  message: (nome: string, negocio: string) => string;
  badge: string;
  title: string;
  lead: string;
  name: string;
  namePh: string;
  phone: string;
  business: string;
  businessPh: string;
  instagram: string;
  instagramPh: string;
  optional: string;
  submit: string;
  sending: string;
  note: string;
  honeypot: string;
}> = {
  pt: {
    errRequired: "Preencha seu nome, seu WhatsApp e o tipo do seu negócio.",
    errPhone: "Informe um WhatsApp válido com DDD, ex.: (11) 99999-9999.",
    message: (nome, negocio) =>
      `Oi! Sou ${nome}, tenho um(a) ${negocio} e quero minha análise gratuita.`,
    badge: "Análise gratuita",
    title: "Conte sobre o seu negócio.",
    lead: "Deixe seus dados e continue a conversa direto no WhatsApp.",
    name: "Seu nome",
    namePh: "Como podemos te chamar?",
    phone: "Seu WhatsApp",
    business: "Tipo de negócio",
    businessPh: "Ex.: salão, clínica, oficina",
    instagram: "Instagram",
    instagramPh: "@seunegocio",
    optional: "opcional",
    submit: "Quero minha análise gratuita",
    sending: "Enviando...",
    note: "Ao enviar, você continua a conversa no WhatsApp da FORX.",
    honeypot: "Não preencha este campo",
  },
  en: {
    errRequired: "Please fill in your name, your WhatsApp number and your type of business.",
    errPhone: "Please enter a valid WhatsApp number with area code, e.g. (11) 99999-9999.",
    message: (nome, negocio) =>
      `Hi! I'm ${nome}, I run a ${negocio} and I want my free assessment.`,
    badge: "Free assessment",
    title: "Tell us about your business.",
    lead: "Leave your details and continue the conversation on WhatsApp.",
    name: "Your name",
    namePh: "What should we call you?",
    phone: "Your WhatsApp",
    business: "Type of business",
    businessPh: "E.g. salon, clinic, repair shop",
    instagram: "Instagram",
    instagramPh: "@yourbusiness",
    optional: "optional",
    submit: "I want my free assessment",
    sending: "Sending...",
    note: "After sending, you continue the conversation on FORX's WhatsApp.",
    honeypot: "Do not fill in this field",
  },
  es: {
    errRequired: "Completa tu nombre, tu WhatsApp y el tipo de tu negocio.",
    errPhone: "Ingresa un WhatsApp válido con código de área, ej.: (11) 99999-9999.",
    message: (nome, negocio) =>
      `¡Hola! Soy ${nome}, tengo un(a) ${negocio} y quiero mi análisis gratuito.`,
    badge: "Análisis gratuito",
    title: "Cuéntanos sobre tu negocio.",
    lead: "Deja tus datos y sigue la conversación directo en WhatsApp.",
    name: "Tu nombre",
    namePh: "¿Cómo te llamamos?",
    phone: "Tu WhatsApp",
    business: "Tipo de negocio",
    businessPh: "Ej.: salón, clínica, taller",
    instagram: "Instagram",
    instagramPh: "@tunegocio",
    optional: "opcional",
    submit: "Quiero mi análisis gratuito",
    sending: "Enviando...",
    note: "Al enviar, sigues la conversación en el WhatsApp de FORX.",
    honeypot: "No completes este campo",
  },
};

const inputClass =
  "w-full rounded-2xl border border-[#1a1238]/12 bg-white px-5 py-4 text-base text-[#1a1238] outline-none transition duration-300 placeholder:text-[#1a1238]/35 focus:border-[#7942E8] focus:ring-1 focus:ring-[#7942E8]/25 sm:text-sm";

const labelClass =
  "mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-[#5b5375]";

/** Envia o lead para a API; nunca lança erro (retorna se salvou ou não). */
async function saveLead(payload: Record<string, string>): Promise<boolean> {
  try {
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(SAVE_TIMEOUT_MS),
    });
    const data = (await res.json().catch(() => null)) as { ok?: boolean } | null;
    return res.ok && data?.ok === true;
  } catch {
    return false;
  }
}

export default function ContactForm({
  source = "form_contato",
  compact = false,
}: {
  /** Origem do lead (medição e coluna origem_botao), ex.: "form_contato", "lp_saloes". */
  source?: string;
  /** Sem o cabeçalho (para páginas que já têm título próprio). */
  compact?: boolean;
}) {
  const [form, setForm] = useState<Fields>(EMPTY);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const lang = useLang();
  const t = useT(TEXT);

  function update(field: keyof Fields, value: string) {
    setForm((previous) => ({
      ...previous,
      [field]: field === "whatsapp" ? formatPhone(value) : value,
    }));
    if (error) setError("");
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const nome = form.nome.trim();
    const negocio = form.negocio.trim();

    if (nome.length < 2 || negocio.length < 2 || !form.whatsapp) {
      setError(t.errRequired);
      return;
    }
    if (!isValidPhone(form.whatsapp)) {
      setError(t.errPhone);
      return;
    }

    setSending(true);
    setError("");

    const utm = getUtm();
    const saved = await saveLead({
      nome,
      whatsapp: form.whatsapp,
      negocio,
      instagram: form.instagram.trim(),
      website: form.website,
      origem_botao: source,
      ...Object.fromEntries(
        Object.entries(utm).filter((entry): entry is [string, string] => Boolean(entry[1]))
      ),
    });

    const url = whatsappUrl(t.message(nome, negocio) + utmSuffix(lang));

    // Só depois da resposta da API: registra a conversão e segue para o WhatsApp
    // (mesmo que a gravação tenha falhado, o contato não se perde).
    trackLead(source, { lead_saved: saved ? "yes" : "no" }, () => {
      window.location.assign(url);
    });
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      noValidate
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="w-full space-y-6"
      data-lead-form
    >
      {!compact && (
        <div className="mb-8">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#A879F5]/30 bg-[#7942E8]/10 px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#A879F5]" />
            <span className="text-xs font-medium text-[#59168b]">{t.badge}</span>
          </div>

          <h3 className="text-2xl font-medium tracking-[-0.04em] text-[#1a1238] sm:text-[28px]">
            {t.title}
          </h3>

          <p className="mt-3 text-sm leading-7 text-[#5b5375]">{t.lead}</p>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${source}-nome`} className={labelClass}>
            {t.name} *
          </label>
          <input
            id={`${source}-nome`}
            name="nome"
            type="text"
            autoComplete="name"
            maxLength={80}
            required
            placeholder={t.namePh}
            value={form.nome}
            onChange={(event) => update("nome", event.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor={`${source}-whatsapp`} className={labelClass}>
            {t.phone} *
          </label>
          <input
            id={`${source}-whatsapp`}
            name="whatsapp"
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            required
            placeholder="(11) 99999-9999"
            value={form.whatsapp}
            onChange={(event) => update("whatsapp", event.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${source}-negocio`} className={labelClass}>
            {t.business} *
          </label>
          <input
            id={`${source}-negocio`}
            name="negocio"
            type="text"
            maxLength={80}
            required
            placeholder={t.businessPh}
            value={form.negocio}
            onChange={(event) => update("negocio", event.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor={`${source}-instagram`} className={labelClass}>
            {t.instagram}{" "}
            <span className="normal-case tracking-normal text-[#77708f]">({t.optional})</span>
          </label>
          <input
            id={`${source}-instagram`}
            name="instagram"
            type="text"
            autoComplete="off"
            autoCapitalize="none"
            maxLength={80}
            placeholder={t.instagramPh}
            value={form.instagram}
            onChange={(event) => update("instagram", event.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      {/* Honeypot: fora da tela e fora do Tab (pessoas não veem; robôs preenchem). */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${source}-website`}>{t.honeypot}</label>
        <input
          id={`${source}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(event) => update("website", event.target.value)}
        />
      </div>

      {error && (
        <motion.div
          role="alert"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-red-300 bg-red-50 px-5 py-4 text-sm leading-6 text-red-700"
        >
          {error}
        </motion.div>
      )}

      <motion.button
        type="submit"
        disabled={sending}
        whileHover={sending ? undefined : { scale: 1.015 }}
        whileTap={sending ? undefined : { scale: 0.985 }}
        transition={{ duration: 0.2 }}
        className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-[#7942E8] px-6 py-5 text-sm font-semibold text-white shadow-[0_0_0_2px_rgba(168,121,245,0.7)] outline-none ring-4 ring-transparent transition-all duration-300 hover:bg-[#8F57F5] hover:shadow-[0_0_25px_rgba(121,66,232,0.35)] focus-visible:ring-[#A879F5]/40 disabled:cursor-wait disabled:opacity-80 sm:text-base"
      >
        <span className="relative z-10">{sending ? t.sending : t.submit}</span>
        {sending ? (
          <LoaderCircle size={19} className="relative z-10 animate-spin" aria-hidden="true" />
        ) : (
          <Send
            size={19}
            aria-hidden="true"
            className="relative z-10 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        )}
      </motion.button>

      <div className="flex items-start justify-center gap-2">
        <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#7942E8]" aria-hidden="true" />
        <p className="max-w-md text-center text-xs leading-6 text-[#77708f]">{t.note}</p>
      </div>
    </motion.form>
  );
}
