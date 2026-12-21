import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowDown, Check, MessageCircle } from "lucide-react";

import ContactNote from "../ContactNote";
import WhatsAppLink, { type WhatsAppTarget } from "../WhatsAppLink";

/**
 * TOPO PADRÃO DE TODAS AS PÁGINAS (o mesmo visual do Google Meu Negócio):
 * fundo branco com brilho roxo, texto à esquerda e ilustração à direita.
 * Sem "use client": funciona em páginas de servidor e de cliente.
 * Links internos (href) chegam já com o prefixo de idioma, quando houver.
 */

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7942E8]";

const PRIMARY =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[#7942E8] px-7 py-4 text-base font-semibold text-white! shadow-[0_10px_30px_rgba(121,66,232,0.3)] transition-colors hover:bg-[#6934D4]";
const SECONDARY =
  "inline-flex items-center justify-center gap-2 rounded-full border border-[#3b0764]/15 bg-white/80 px-7 py-4 text-base font-semibold text-[#1a1238]! transition-colors hover:border-[#7942E8]/50 hover:bg-white";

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
  aside,
}: {
  /** Rótulo acima do título: o site não mostra mais esses rótulos (mantido só por compatibilidade). */
  eyebrow?: string;
  /** Título: trecho normal + trecho em destaque roxo (+ final opcional). */
  title: { before: string; highlight: string; after?: string };
  description: ReactNode;
  /** Bloco opcional entre a descrição e os botões (ex.: caixa de preço). */
  children?: ReactNode;
  primary?: HeroButton;
  secondary?: HeroButton;
  /** Linha pequena abaixo dos botões (ex.: "Diagnóstico gratuito em até 24h"). */
  note?: ReactNode;
  /** Ilustração da coluna da direita. */
  aside: ReactNode;
}) {
  return (
    <section
      className="relative overflow-hidden px-5 pb-16 pt-12 sm:px-10 md:pb-24 md:pt-20 lg:px-16"
      style={{
        background:
          "radial-gradient(ellipse 80% 70% at 50% 0%, rgba(167,139,250,0.55), rgba(237,230,255,0.6) 45%, #fff 80%)",
      }}
    >
      <div className="mx-auto grid max-w-[1180px] items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h1 className="text-[34px] font-normal leading-[1.08] tracking-[-0.035em] text-[#1a1238] sm:text-[46px] lg:text-[54px]">
            {title.before} <span className="text-[#4c1d95]">{title.highlight}</span>
            {title.after ? ` ${title.after}` : null}
          </h1>
          <div className="mt-5 max-w-xl text-[17px] leading-7 text-[#3d3558]">{description}</div>

          {children}

          {(primary || secondary || note) && (
            <div className="mt-7 flex flex-col items-start gap-3">
              {(primary || secondary) && (
                // Botões + microtexto centralizado embaixo deles (quando há WhatsApp no topo).
                <div className="inline-flex max-w-full flex-col gap-3">
                  <div className="flex flex-wrap gap-3">
                    {primary && <HeroAction button={primary} primary />}
                    {secondary && <HeroAction button={secondary} primary={false} />}
                  </div>
                  {(primary?.whatsapp || secondary?.whatsapp) && <ContactNote />}
                </div>
              )}
              {note && <p className="text-sm text-[#5b5375]">{note}</p>}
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
    <div className="mt-7 inline-flex flex-col rounded-2xl border border-[#3b0764]/15 bg-white/80 px-5 py-4">
      <p className="text-[#1a1238]">
        <span className="text-[38px] font-semibold tracking-[-0.03em]">{value}</span>
        {suffix && <span className="text-base font-medium">{suffix}</span>}
      </p>
      <p className="text-sm text-[#5b5375]">{caption}</p>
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
  /** Selo roxo no fim do cartão (opcional). */
  badge?: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-[22px] border border-[#1a1238]/10 bg-[#eef0f4] p-4 sm:p-5">
      {/* Fundo decorativo */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(255,255,255,.95) 10px, transparent 10px), linear-gradient(0deg, rgba(255,255,255,.95) 10px, transparent 10px), linear-gradient(35deg, transparent 47%, rgba(255,255,255,.9) 47%, rgba(255,255,255,.9) 53%, transparent 53%)",
          backgroundSize: "120px 90px, 120px 90px, 100% 100%",
          backgroundPosition: "30px 10px, 30px 10px, 0 0",
        }}
      />
      <span aria-hidden="true" className="absolute right-[18%] top-5 h-16 w-24 rounded-xl bg-[#e4d9ff]" />
      <span aria-hidden="true" className="absolute bottom-6 left-6 h-12 w-20 rounded-xl bg-[#d7e3f4]" />

      {/* Ícone em destaque */}
      <div className="relative flex justify-center pb-3 pt-2">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#7942E8] text-white shadow-[0_8px_20px_rgba(26,18,56,.25)]">
          {icon}
        </span>
      </div>

      {/* Cartão */}
      <div className="relative rounded-2xl bg-white p-5 shadow-[0_14px_40px_rgba(26,18,56,.14)]">
        <p className="text-[19px] font-semibold tracking-[-0.02em] text-[#1a1238]">{title}</p>
        {subtitle && <p className="mt-1 text-sm text-[#5b5375]">{subtitle}</p>}
        <ul className="mt-4 space-y-2.5">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-3 text-[15px] leading-6 text-[#1a1238]">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#3b0764] text-white">
                <Check size={12} strokeWidth={3} aria-hidden="true" />
              </span>
              {item}
            </li>
          ))}
        </ul>
        {badge && (
          <p className="mt-5 rounded-xl bg-[#7942E8] px-4 py-3 text-center text-sm font-semibold text-white">{badge}</p>
        )}
      </div>
    </div>
  );
}
