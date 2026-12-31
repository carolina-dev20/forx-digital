import Image from "next/image";

import type { Locale } from "@/app/i18n";
import Secao, { Titulo } from "./Secao";
import { TEXTOS } from "./textos";

export default function Equipe({ lang }: { lang: Locale }) {
  const t = TEXTOS[lang].equipe;

  return (
    <Secao id="equipe">
      <div className="grid gap-6 md:grid-cols-2 md:gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div className="flex flex-col gap-3">
          <Titulo>{t.titulo}</Titulo>
          <figure className="revela my-2 flex max-w-[640px] flex-col gap-3 border-l-[3px] border-agua pl-5 lg:my-4 lg:gap-4 lg:pl-7">
            <blockquote className="text-[23px] leading-[1.25] font-medium tracking-[-0.02em] text-balance lg:text-[30px]">
              {t.frase}
            </blockquote>
            <figcaption className="text-[15px] text-agua lg:text-[16px]">{t.assinatura}</figcaption>
          </figure>
          <p className="max-w-[640px] text-[16px] leading-normal text-apoio lg:text-[17px]">{t.texto}</p>
        </div>
        <div className="revela-lista grid grid-cols-2 gap-4 lg:gap-6">
          {t.pessoas.map((pessoa) => (
            <article key={pessoa.nome} className="flex min-w-0 flex-col gap-3">
              <Image
                src={pessoa.foto}
                alt={pessoa.alt}
                width={960}
                height={1280}
                quality={90}
                sizes="(min-width: 1680px) 310px, (min-width: 768px) 25vw, 50vw"
                className="vivo block aspect-[4/5] w-full rounded-[14px] object-cover object-top"
              />
              <div className="flex flex-col gap-1">
                <h3 className="text-[19px] font-medium tracking-[-0.02em]">{pessoa.nome}</h3>
                <p className="text-[14px] text-agua">{pessoa.cargo}</p>
                <p className="text-[15px] leading-[1.45] text-apoio">{pessoa.texto}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Secao>
  );
}
