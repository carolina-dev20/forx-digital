import type { Locale } from "@/app/i18n";
import { GOOGLE_REVIEWS_URL, depoimentos } from "@/data/depoimentos";
import { avaliacoesGoogle } from "./google";
import Secao, { LINK, Titulo } from "./Secao";
import { TEXTOS } from "./textos";

/** Texto da avaliação exatamente como está no Google (data/depoimentos.ts). */
const textoDe = (nome: string) => depoimentos.find((d) => d.nome.toLowerCase() === nome.toLowerCase())?.texto;

const DESTAQUE = "Karine Santos";
const MENORES = ["Aline Lima", "Gustavo Allan"];

export default function Avaliacoes({ lang }: { lang: Locale }) {
  const t = TEXTOS[lang].avaliacoes;

  return (
    <Secao>
      <Titulo>{t.titulo}</Titulo>
      <div className="grid gap-8 lg:grid-cols-[1.7fr_1fr] lg:gap-[72px]">
        <figure className="flex flex-col justify-between gap-6">
          <blockquote lang="pt-BR" className="text-[28px] leading-[1.18] tracking-[-0.025em] lg:text-[36px] xl:text-[44px]">
            “{textoDe(DESTAQUE)}”
          </blockquote>
          <figcaption className="text-[17px] text-apoio">
            {DESTAQUE}, {t.origem}
          </figcaption>
        </figure>
        <div className="flex flex-col gap-7">
          {MENORES.map((nome) => (
            <figure key={nome} className="flex flex-col gap-2.5">
              <blockquote lang="pt-BR" className="text-[19px] leading-[1.45]">
                “{textoDe(nome)}”
              </blockquote>
              <figcaption className="text-[16px] text-apoio">{nome}</figcaption>
            </figure>
          ))}
          <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener" className={LINK}>
            {t.todas(avaliacoesGoogle().total)}
          </a>
        </div>
      </div>
    </Secao>
  );
}
