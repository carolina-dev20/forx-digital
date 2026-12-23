import type { CSSProperties, ReactNode } from "react";

import s from "./scenes.module.css";

/**
 * Cartões padrão das seções claras do site (mesmo visual em todas as páginas).
 * Sem "use client": servem tanto às páginas de servidor quanto às de cliente.
 * Os ícones chegam já renderizados (ex.: <Palette size={20} />).
 */

const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

export const CARD = "rounded-[20px] border border-[var(--panel-line)] bg-[var(--card)] p-6";
export const CARD_HOVER =
  "transition-[border-color,box-shadow,translate] duration-300 hover:border-white/10 hover:shadow-[0_18px_40px_-18px_rgba(0,0,0,0.35)] motion-safe:hover:-translate-y-1";

const COLS = { 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "md:grid-cols-2 lg:grid-cols-4" } as const;

type Columns = keyof typeof COLS;

/** Grade de cartões com ícone, título, texto e (opcional) uma linha de destaque no rodapé. */
export function FeatureCards({
  items,
  columns = 3,
}: {
  items: { icon: ReactNode; title: string; text: string; footer?: string }[];
  columns?: Columns;
}) {
  return (
    <ul className={`mt-10 grid gap-5 ${COLS[columns]}`}>
      {items.map((item, index) => (
        <li
          key={item.title}
          className={`${s.fade} group flex flex-col ${CARD} ${CARD_HOVER}`}
          data-fade
          style={delay(0.08 * (index % 3))}
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)] text-[#0c0c0c] transition-colors duration-300 group-hover:brightness-110">
            {item.icon}
          </span>
          <h3 className="mt-5 text-[20px] font-medium tracking-[-0.02em] text-[var(--fg)]">{item.title}</h3>
          <p className="mt-2 flex-1 text-[15px] leading-6 text-[var(--fg-2)]">{item.text}</p>
          {item.footer && (
            <p className="mt-5 border-t border-[var(--panel-line)] pt-4 text-sm font-medium text-[var(--hl)]">
              {item.footer}
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}

/** Passo a passo numerado (1, 2, 3...) em cartões. */
export function StepCards({
  steps,
  columns = 4,
}: {
  steps: { title: string; text: string }[];
  columns?: Columns;
}) {
  return (
    <ol className={`mt-10 grid gap-5 ${COLS[columns]}`}>
      {steps.map((step, index) => (
        <li
          key={step.title}
          className={`${s.fade} ${CARD}`}
          data-fade
          style={delay(0.08 * (index % 4))}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[linear-gradient(90deg,#ffe776_0%,#ffd400_22%,#ffd000_40%,#c9c93c_60%,#86ca8a_76%,#78d0cd_100%)] text-sm font-semibold text-[#0c0c0c]">
            {index + 1}
          </span>
          <h3 className="mt-5 text-[20px] font-medium tracking-[-0.02em] text-[var(--fg)]">{step.title}</h3>
          <p className="mt-2 text-[15px] leading-6 text-[var(--fg-2)]">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
