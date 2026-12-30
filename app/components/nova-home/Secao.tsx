import type { ReactNode } from "react";

/** Seção da home: largura máxima de 1280 px e respiro vertical padrão. */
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
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[30px] px-5 py-[60px] lg:gap-14 lg:px-6 lg:py-[104px]">
        {children}
      </div>
    </section>
  );
}

export function Titulo({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-[36px] leading-[1.06] font-medium tracking-[-0.035em] text-balance md:text-[46px] xl:text-[60px]">
      {children}
    </h2>
  );
}

/** Link amarelo sublinhado. O "!" vence a regra global a { text-decoration: none }. */
export const LINK =
  "inline-flex min-h-11 items-center self-start text-[17px] font-medium text-amarelo underline! decoration-1 underline-offset-[5px] hover:text-white";
