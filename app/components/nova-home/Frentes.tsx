import Link from "next/link";
import type { ReactNode } from "react";

import { localizePath, type Locale } from "@/app/i18n";
import Abas from "./Abas";
import type { Frente } from "./textos";

/** Abas com texto e itens à esquerda e uma demonstração à direita (home e /clinicas). */
export default function Frentes({
  lang,
  rotulo,
  frentes,
  demos,
}: {
  lang: Locale;
  rotulo: string;
  frentes: Frente[];
  /** Uma demonstração por frente, na mesma ordem. */
  demos: ReactNode[];
}) {
  return (
    <Abas
      rotulo={rotulo}
      abas={frentes.map(({ nome, curto }) => ({ nome, curto }))}
      paineis={frentes.map((frente, i) => (
        <div
          key={frente.nome}
          className="grid h-full gap-6 rounded-3xl border border-linha-1 bg-cartao-2 p-5 lg:grid-cols-2 lg:gap-12 lg:p-8 xl:p-10"
        >
          <div className="flex min-w-0 flex-col justify-center gap-3">
            <h3 className="text-[22px] leading-[1.2] font-medium tracking-[-0.02em] lg:text-[28px]">{frente.nome}</h3>
            <p className="max-w-[520px] text-[16px] leading-normal text-apoio lg:text-[18px]">{frente.texto}</p>
            <ul className="mt-1 flex flex-col text-[16px] leading-[1.4]">
              {frente.itens.map((item) => (
                <li key={item.texto} className="flex min-h-11 items-center gap-3 border-t border-linha-2">
                  <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-agua" />
                  {item.href ? (
                    <Link
                      href={localizePath(lang, item.href)}
                      className="flex min-h-11 grow items-center underline-offset-4 hover:text-agua hover:underline!"
                    >
                      {item.texto}
                    </Link>
                  ) : (
                    item.texto
                  )}
                </li>
              ))}
            </ul>
          </div>
          {demos[i]}
        </div>
      ))}
    />
  );
}
