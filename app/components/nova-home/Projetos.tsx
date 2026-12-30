import Image from "next/image";
import Link from "next/link";

import { localizePath, type Locale } from "@/app/i18n";
import { getCases } from "@/data/cases";
import Secao, { LINK, Titulo } from "./Secao";
import { TEXTOS } from "./textos";

export default function Projetos({ lang }: { lang: Locale }) {
  const t = TEXTOS[lang].projetos;
  const cases = getCases(lang);

  return (
    <Secao id="projetos">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between md:gap-8">
        <Titulo>{t.titulo}</Titulo>
        <Link href={localizePath(lang, "/cases")} className={`${LINK} shrink-0 md:self-end`}>
          {t.todos}
        </Link>
      </div>

      <div className="grid gap-8 md:grid-cols-3 md:gap-5 lg:gap-6">
        {t.lista.map((projeto) => {
          const dados = cases.find((c) => c.slug === projeto.slug);
          const imagem = dados?.imagens.desktop;
          if (!dados || !imagem?.src) return null;

          return (
            <article
              key={projeto.slug}
              className="flex min-w-0 flex-col gap-3.5"
            >
              <Image
                src={imagem.src}
                alt={projeto.alt}
                width={imagem.width ?? 1440}
                height={imagem.height ?? 900}
                sizes="(min-width: 1120px) 341px, (min-width: 768px) 33vw, 100vw"
                className="block aspect-[1024/700] w-full rounded-[14px] object-cover object-left"
              />
              <div className="flex grow flex-col gap-1.5">
                <h3 className="text-[20px] leading-[1.2] font-medium tracking-[-0.02em]">
                  {projeto.nome}
                </h3>
                <p className="text-[14px] text-discreto">{projeto.segmento}</p>
                <p className="text-[16px] leading-normal text-apoio">{projeto.texto}</p>
                <a
                  href={dados.url}
                  target="_blank"
                  rel="noopener"
                  aria-label={`${t.verSite}: ${projeto.nome}`}
                  className={`${LINK} mt-auto`}
                >
                  {t.verSite}
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </Secao>
  );
}
