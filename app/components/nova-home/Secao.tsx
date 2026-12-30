import type { ReactNode } from "react";

/** Seção da home: largura máxima de 1120 px e respiro vertical padrão. */
export default function Secao({
  id,
  alternada = false,
  children,
}: {
  id?: string;
  /** Fundo um pouco mais claro, para separar das seções vizinhas. */
  alternada?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className={alternada ? "bg-fundo-alt" : undefined}>
      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-6 px-5 py-11 lg:gap-9 lg:px-6 lg:py-[72px]">
        {children}
      </div>
    </section>
  );
}

export function Titulo({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-[28px] leading-[1.1] font-medium tracking-[-0.035em] text-balance md:text-[34px] lg:text-[40px]">
      {children}
    </h2>
  );
}

/** Link amarelo sublinhado. O "!" vence a regra global a { text-decoration: none }. */
export const LINK =
  "inline-flex min-h-11 items-center self-start text-[16px] font-medium text-amarelo underline! decoration-1 underline-offset-[5px] hover:text-white";
