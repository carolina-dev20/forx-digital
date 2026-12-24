import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowDown, Check, MessageCircle } from "lucide-react";

import WhatsAppLink, { type WhatsAppTarget } from "../WhatsAppLink";
import { CtaMicro } from "../CtaMicro";
import s from "./scenes.module.css";

/**
 * TOPO PADRÃO DE TODAS AS PÁGINAS (o mesmo visual do topo da home):
 * fundo quase preto com brilho amarelo e turquesa, texto à esquerda e ilustração à direita.
 * Sem "use client": funciona em páginas de servidor e de cliente.
 * Links internos (href) chegam já com o prefixo de idioma, quando houver.
 */

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffd400]";

const PRIMARY =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)] px-7 py-4 text-base font-semibold text-[#0c0c0c]! shadow-[0_10px_30px_rgba(255,212,0,0.18)] transition-[filter] hover:brightness-110";
const SECONDARY =
  "inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 py-4 text-base font-semibold text-[#fafafa]! transition-colors hover:border-white/30 hover:bg-white/[0.07]";

export type HeroButton = {
  label: string;
  /** Abre o WhatsApp (com medição). */
  whatsapp?: WhatsAppTarget;
  /** Ou leva para um endereço / âncora da página (ex.: "#planos"). */
  href?: string;
};

function HeroAction({ button, primary }: { button: HeroButton; primary: boolean }) {
  const cls = `${primary ? PRIMARY : SECONDARY} ${FOCUS}`;

  if (button.whatsapp) {
    return (
      <WhatsAppLink {...button.whatsapp} className={cls}>
        <MessageCircle size={18} aria-hidden="true" />
        {button.label}
      </WhatsAppLink>
    );
  }

  const href = button.href ?? "#";
  const content = (
    <>
      {button.label}
      {href.startsWith("#") && <ArrowDown size={18} aria-hidden="true" />}
    </>
  );
  return href.startsWith("#") ? (
    <a href={href} className={cls}>
      {content}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}

export default function SplitHero({
  title,
  description,
  children,
  primary,
  secondary,
  note,
  micro,
  aside,
}: {
  /** Rótulo acima do título: o site não mostra mais esses rótulos (mantido só por compatibilidade). */
  eyebrow?: string;
  /** Título: trecho normal + trecho em destaque no gradiente (+ final opcional). */
  title: { before: string; highlight: string; after?: string };
  description: ReactNode;
  /** Bloco opcional entre a descrição e os botões (ex.: caixa de preço). */
  children?: ReactNode;
  primary?: HeroButton;
  secondary?: HeroButton;
  /** Linha pequena abaixo dos botões (ex.: "Diagnóstico gratuito em até 24h"). */
  note?: ReactNode;
  /** Texto pequeno centralizado logo abaixo dos botões (ex.: "Respondo em até 1h · ..."). */
  micro?: ReactNode;
  /** Ilustração da coluna da direita. */
  aside: ReactNode;
}) {
  return (
    <section
      className="relative isolate overflow-hidden bg-[#0c0c0c] px-5 pb-16 pt-12 sm:px-10 md:pb-24 md:pt-20 lg:px-16"
    >
      {/* Brilho amarelo (esquerda) e turquesa (direita) + grade de pontos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(45% 60% at 8% 10%, rgba(255,170,0,0.16), transparent 70%), radial-gradient(45% 60% at 95% 30%, rgba(120,208,205,0.14), transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [background-image:radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1.2px)] [background-size:6px_6px] [mask-image:radial-gradient(70%_70%_at_50%_40%,#000_10%,transparent_100%)]"
      />
      <div className="mx-auto grid max-w-[1180px] items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h1 className="text-[34px] font-medium leading-[1.06] tracking-[-0.03em] text-[#fafafa] sm:text-[46px] lg:text-[56px]">
            {title.before} <span className={s.gradText}>{title.highlight}</span>
            {title.after ? ` ${title.after}` : null}
          </h1>
          <div className="mt-5 max-w-xl text-[17px] leading-7 text-[#9e9e9e]">{description}</div>

          {children}

          {(primary || secondary || note) && (
            <div className="mt-7 flex flex-col items-start gap-3">
              {(primary || secondary) && (
                <div className="inline-flex max-w-full flex-col gap-3">
                  <div className="flex flex-wrap gap-3">
                    {primary && <HeroAction button={primary} primary />}
                    {secondary && <HeroAction button={secondary} primary={false} />}
                  </div>
                  {micro && <CtaMicro>{micro}</CtaMicro>}
                </div>
              )}
              {note && <p className="text-sm text-[#6a6a6a]">{note}</p>}
            </div>
          )}
        </div>

        <div className="mx-auto w-full max-w-[460px]">{aside}</div>
      </div>
    </section>
  );
}

/** Caixa de destaque abaixo da descrição (ex.: preço "R$ 195/mês"). */
export function HeroHighlight({ value, suffix, caption }: { value: string; suffix?: string; caption: string }) {
  return (
    <div className={`${s.glowCard} mt-7 inline-flex flex-col rounded-2xl px-5 py-4`}>
      <p className="text-[#fafafa]">
        <span className="text-[38px] font-semibold tracking-[-0.03em]">{value}</span>
        {suffix && <span className="text-base font-medium">{suffix}</span>}
      </p>
      <p className="text-sm text-[#9e9e9e]">{caption}</p>
    </div>
  );
}

/**
 * Ilustração padrão da direita (mesma moldura do mockup do Google Meu Negócio):
 * fundo cinza com "ruas", ícone em destaque e um cartão branco com a lista de destaques.
 */
export function HeroPanel({
  icon,
  title,
  subtitle,
  items,
  badge,
}: {
  icon: ReactNode;
  title: string;
  subtitle?: string;
  items: string[];
  /** Selo em gradiente no fim do cartão (opcional). */
  badge?: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-[22px] border border-white/[0.07] bg-[#111111] p-4 shadow-[0_2px_40px_rgba(0,0,0,0.45)] sm:p-5">
      {/* Fundo decorativo */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(255,255,255,.035) 10px, transparent 10px), linear-gradient(0deg, rgba(255,255,255,.035) 10px, transparent 10px), linear-gradient(35deg, transparent 47%, rgba(255,255,255,.04) 47%, rgba(255,255,255,.04) 53%, transparent 53%)",
          backgroundSize: "120px 90px, 120px 90px, 100% 100%",
          backgroundPosition: "30px 10px, 30px 10px, 0 0",
        }}
      />
      <span aria-hidden="true" className="absolute right-[18%] top-5 h-16 w-24 rounded-xl bg-[#ffd400]/10" />
      <span aria-hidden="true" className="absolute bottom-6 left-6 h-12 w-20 rounded-xl bg-[#78d0cd]/10" />

      {/* Ícone em destaque */}
      <div className="relative flex justify-center pb-3 pt-2">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)] text-[#0c0c0c] shadow-[0_8px_24px_rgba(255,212,0,.25)]">
          {icon}
        </span>
      </div>

      {/* Cartão */}
      <div className="relative rounded-2xl border border-white/[0.07] bg-[#161616] p-5 shadow-[0_14px_40px_rgba(0,0,0,.5)]">
        <p className="text-[19px] font-semibold tracking-[-0.02em] text-[#fafafa]">{title}</p>
        {subtitle && <p className="mt-1 text-sm text-[#9e9e9e]">{subtitle}</p>}
        <ul className="mt-4 space-y-2.5">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-3 text-[15px] leading-6 text-[#e8e8e8]">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ffd400]/15 text-[#ffd400]">
                <Check size={12} strokeWidth={3} aria-hidden="true" />
              </span>
              {item}
            </li>
          ))}
        </ul>
        {badge && (
          <p className="mt-5 rounded-xl bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)] px-4 py-3 text-center text-sm font-semibold text-[#0c0c0c]">{badge}</p>
        )}
      </div>
    </div>
  );
}
