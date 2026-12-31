import type { Locale } from "@/app/i18n";
import { GOOGLE_REVIEWS_URL, depoimentos } from "@/data/depoimentos";
import { avaliacoesGoogle } from "./google";
import Secao, { LINK, Titulo } from "./Secao";
import { TEXTOS } from "./textos";

/** Texto da avaliação exatamente como está no Google (data/depoimentos.ts). */
const textoDe = (nome: string) => depoimentos.find((d) => d.nome.toLowerCase() === nome.toLowerCase())?.texto;

const NOMES = ["Karine Santos", "Aline Lima", "Gustavo Allan"];

export default function Avaliacoes({ lang, alternada }: { lang: Locale; alternada?: boolean }) {
  const t = TEXTOS[lang].avaliacoes;

  return (
    <Secao alternada={alternada}>
      <div className="flex flex-col gap-1 md:flex-row md:items-end md:justify-between md:gap-8">
        <Titulo>{t.titulo}</Titulo>
        <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener" className={`${LINK} shrink-0 md:self-end`}>
          {t.todas(avaliacoesGoogle().total)}
        </a>
      </div>
      <div className="revela-lista grid gap-3 md:grid-cols-3 md:gap-5 lg:gap-6">
        {NOMES.map((nome) => (
          <figure key={nome} className="vivo flex flex-col justify-between gap-4 rounded-2xl border border-linha-1 bg-cartao-2 p-5 hover:border-agua">
            <blockquote lang="pt-BR" className="text-[17px] leading-[1.45]">
              <span className="text-agua">“</span>
              {textoDe(nome)}
              <span className="text-agua">”</span>
            </blockquote>
            <figcaption className="text-[14px] text-discreto">
              {nome}, {t.origem}
            </figcaption>
          </figure>
        ))}
      </div>
    </Secao>
  );
}
