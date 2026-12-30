import Image from "next/image";

import type { Locale } from "@/app/i18n";
import Secao, { Titulo } from "./Secao";
import { TEXTOS } from "./textos";

export default function Equipe({ lang }: { lang: Locale }) {
  const t = TEXTOS[lang].equipe;

  return (
    <Secao id="equipe" alternada>
      <div className="grid gap-[30px] lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <div className="flex flex-col gap-5">
          <Titulo>{t.titulo}</Titulo>
          <p className="text-[17px] leading-normal text-apoio lg:text-[19px]">{t.texto}</p>
        </div>
        <div className="grid grid-cols-2 gap-3.5 lg:gap-6">
          {t.pessoas.map((pessoa) => (
            <article key={pessoa.nome} className="flex min-w-0 flex-col gap-3.5 lg:gap-5">
              <Image
                src={pessoa.foto}
                alt={pessoa.alt}
                width={960}
                height={1280}
                quality={90}
                sizes="(min-width: 1280px) 345px, (min-width: 1024px) 28vw, 50vw"
                className="block aspect-[3/4] w-full rounded-[14px] object-cover object-top lg:aspect-[4/5] lg:rounded-[18px]"
              />
              <div className="flex flex-col gap-1.5">
                <h3 className="text-[22px] font-medium tracking-[-0.02em] lg:text-[28px]">{pessoa.nome}</h3>
                <p className="text-[16px] text-discreto lg:text-[17px]">{pessoa.cargo}</p>
                <p className="text-[16px] leading-[1.45] text-apoio lg:text-[18px]">{pessoa.texto}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Secao>
  );
}
