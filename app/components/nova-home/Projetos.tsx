import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { localizePath, type Locale } from "@/app/i18n";
import { getCases } from "@/data/cases";
import Carrossel from "./Carrossel";
import Secao, { LINK, Titulo } from "./Secao";
import { TEXTOS } from "./textos";

export default function Projetos({ lang }: { lang: Locale }) {
  const t = TEXTOS[lang].projetos;
  const cases = getCases(lang);
  const todos = localizePath(lang, "/cases");

  const projetos = t.lista.flatMap((projeto) => {
    const dados = cases.find((c) => c.slug === projeto.slug);
    const imagem = dados?.imagens.desktop;
    return dados && imagem?.src ? [{ ...projeto, url: dados.url, imagem, src: imagem.src }] : [];
  });

  return (
    <Secao id="projetos">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between md:gap-8">
        <Titulo>{t.titulo}</Titulo>
        <Link href={todos} className={`${LINK} revela shrink-0 max-md:hidden md:self-end`}>
          {t.todos}
        </Link>
      </div>

      <div className="revela min-w-0">
      <Carrossel
        nomes={projetos.map((projeto) => projeto.nome)}
        anterior={t.anterior}
        proximo={t.proximo}
      >
        {projetos.map((projeto) => (
          // No celular: segmento, nome, texto e imagem dentro de um cartão. No computador, imagem primeiro.
          <article
            key={projeto.slug}
            className="flex w-full min-w-0 shrink-0 snap-start snap-always flex-col gap-1.5 rounded-3xl bg-cartao-2 p-5 md:rounded-none md:bg-transparent md:p-0"
          >
            <Image
              src={projeto.src}
              alt={projeto.alt}
              width={projeto.imagem.width ?? 1440}
              height={projeto.imagem.height ?? 900}
              sizes="(min-width: 1680px) 507px, (min-width: 768px) 33vw, calc(100vw - 80px)"
              className="vivo block aspect-[1024/700] w-full rounded-[14px] object-cover object-left max-md:order-4 max-md:mt-auto md:mb-2"
            />
            <h3 className="text-[24px] leading-[1.2] font-medium tracking-[-0.02em] max-md:order-2 md:text-[20px]">
              {projeto.nome}
            </h3>
            <p className="text-[14px] text-discreto max-md:order-1">{projeto.segmento}</p>
            <p className="text-[16px] leading-normal text-apoio max-md:order-3 max-md:mb-3">
              {projeto.texto}
            </p>
            <a
              href={projeto.url}
              target="_blank"
              rel="noopener"
              aria-label={`${t.verSite}: ${projeto.nome}`}
              className={`${LINK} max-md:order-5 max-md:mt-1.5 md:mt-auto`}
            >
              {t.verSite}
            </a>
          </article>
        ))}
      </Carrossel>
      </div>

      <Link
        href={todos}
        className="revela inline-flex min-h-[52px] items-center gap-3 self-center rounded-full bg-amarelo px-7 text-[16px] font-semibold text-black hover:bg-white md:hidden"
      >
        {t.todos}
        <ArrowRight size={18} aria-hidden="true" />
      </Link>
    </Secao>
  );
}
