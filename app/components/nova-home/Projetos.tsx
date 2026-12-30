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

      <div className="grid gap-9 md:grid-cols-2 md:gap-x-6 md:gap-y-10">
        {t.lista.map((projeto, i) => {
          const dados = cases.find((c) => c.slug === projeto.slug);
          const imagem = dados?.imagens.desktop;
          if (!dados || !imagem?.src) return null;
          const destaque = i === 0;

          return (
            <article
              key={projeto.slug}
              className={`flex min-w-0 flex-col gap-4 md:gap-5 ${
                destaque ? "md:col-span-2 lg:mb-4 lg:grid lg:grid-cols-[1.75fr_1fr] lg:items-end lg:gap-10" : ""
              }`}
            >
              <Image
                src={imagem.src}
                alt={projeto.alt}
                width={imagem.width ?? 1440}
                height={imagem.height ?? 900}
                sizes={
                  destaque
                    ? "(min-width: 1280px) 760px, (min-width: 1024px) 60vw, 100vw"
                    : "(min-width: 1280px) 604px, (min-width: 768px) 50vw, 100vw"
                }
                className="block aspect-[1024/700] w-full rounded-[14px] object-cover object-left lg:rounded-[18px]"
              />
              <div className="flex flex-col gap-2 lg:gap-3">
                <h3 className="text-[25px] leading-[1.15] font-medium tracking-[-0.02em] lg:text-[30px]">
                  {projeto.nome}
                </h3>
                <p className="text-[16px] text-discreto">{projeto.segmento}</p>
                <p className="text-[17px] leading-normal text-apoio lg:text-[19px]">{projeto.texto}</p>
                <a
                  href={dados.url}
                  target="_blank"
                  rel="noopener"
                  aria-label={`${t.verSite}: ${projeto.nome}`}
                  className={LINK}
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
