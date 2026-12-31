import { Check } from "lucide-react";

import type { Locale } from "@/app/i18n";
import Secao, { Titulo } from "./Secao";
import { TEXTOS } from "./textos";

const CELULA = "px-5 py-4 lg:px-7";

export default function Comparacao({ lang }: { lang: Locale }) {
  const t = TEXTOS[lang].comparacao;

  return (
    <Secao>
      <Titulo>{t.titulo}</Titulo>

      {/* COMPUTADOR E TABLET: tabela */}
      <table className="w-full table-fixed border-separate border-spacing-0 text-left text-[16px] leading-[1.4] max-md:hidden lg:text-[17px]">
        <caption className="sr-only">{t.titulo}</caption>
        <thead>
          <tr>
            <th scope="col" className="py-4 pr-5 font-normal text-discreto">{t.colunas[0]}</th>
            <th scope="col" className={`${CELULA} font-normal text-discreto`}>{t.colunas[1]}</th>
            <th scope="col" className={`${CELULA} rounded-t-2xl bg-agua font-semibold text-fundo`}>{t.colunas[2]}</th>
          </tr>
        </thead>
        <tbody className="revela-lista">
          {t.linhas.map((linha, i) => (
            <tr key={linha.necessidade}>
              <th scope="row" className="border-t border-linha-2 py-4 pr-5 font-medium">{linha.necessidade}</th>
              <td className={`${CELULA} border-t border-linha-2 text-apoio`}>{linha.separado}</td>
              <td
                className={`${CELULA} border-t border-linha-2 bg-cartao-2 ${
                  i === t.linhas.length - 1 ? "rounded-b-2xl" : ""
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Check size={18} aria-hidden="true" className="shrink-0 text-agua" />
                  {linha.forx}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* CELULAR: um bloco por necessidade */}
      <ul className="revela-lista flex flex-col gap-3 md:hidden">
        {t.linhas.map((linha) => (
          <li key={linha.necessidade} className="flex flex-col gap-3 rounded-2xl border border-linha-1 bg-cartao-1 p-5">
            <h3 className="text-[18px] leading-[1.3] font-medium tracking-[-0.015em]">{linha.necessidade}</h3>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-[15px] leading-[1.4]">
              <dt className="text-discreto">{t.curtas[0]}</dt>
              <dd className="text-apoio">{linha.separado}</dd>
              <dt className="text-agua">{t.curtas[1]}</dt>
              <dd className="font-medium">{linha.forx}</dd>
            </dl>
          </li>
        ))}
      </ul>

      <p className="max-w-[760px] text-[16px] leading-normal text-apoio">{t.nota}</p>
    </Secao>
  );
}
