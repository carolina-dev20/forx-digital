import Link from "next/link";

import { localizePath, type Locale } from "@/app/i18n";
import Secao, { Titulo } from "./Secao";
import { TEXTOS } from "./textos";

export default function Servicos({ lang }: { lang: Locale }) {
  const t = TEXTOS[lang].servicos;

  return (
    <Secao id="servicos" alternada>
      <Titulo>
        {t.titulo[0]}
        <br />
        {t.titulo[1]}
      </Titulo>
      <div className="grid gap-6 lg:grid-cols-3">
        {t.frentes.map((frente) => (
          <div
            key={frente.nome}
            className="flex flex-col gap-2.5 border-t border-linha-2 pt-5"
          >
            <h3 className="text-[22px] leading-[1.2] font-medium tracking-[-0.02em] lg:text-[24px]">{frente.nome}</h3>
            <p className="text-[16px] leading-normal text-apoio lg:min-h-[4.5em]">{frente.texto}</p>
            <ul className="flex flex-col text-[16px] leading-[1.4]">
              {frente.itens.map((item) => (
                <li key={item.texto} className="flex min-h-11 items-center lg:pointer-fine:min-h-8">
                  {item.href ? (
                    <Link
                      href={localizePath(lang, item.href)}
                      className="flex min-h-11 items-center underline-offset-4 hover:text-amarelo hover:underline! lg:pointer-fine:min-h-8"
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
        ))}
      </div>
    </Secao>
  );
}
