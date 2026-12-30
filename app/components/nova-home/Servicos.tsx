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
      <div className="flex flex-col">
        {t.frentes.map((frente) => (
          <div
            key={frente.nome}
            className="flex flex-col gap-3 border-t border-linha-2 py-6 lg:grid lg:grid-cols-[1fr_1fr_0.8fr] lg:gap-8 lg:py-9"
          >
            <h3 className="text-[28px] leading-[1.1] font-medium tracking-[-0.03em] lg:text-[36px]">{frente.nome}</h3>
            <p className="text-[17px] leading-normal text-apoio lg:text-[19px]">{frente.texto}</p>
            <ul className="flex flex-col text-[17px] leading-[1.4]">
              {frente.itens.map((item) => (
                <li key={item.texto} className="flex min-h-11 items-center lg:pointer-fine:min-h-8 lg:pointer-fine:first:-mt-1">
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
