import type { Locale } from "@/app/i18n";
import Secao, { Titulo } from "./Secao";
import { TEXTOS } from "./textos";

export default function Processo({ lang, alternada }: { lang: Locale; alternada?: boolean }) {
  const t = TEXTOS[lang].processo;

  return (
    <Secao id="processo" alternada={alternada}>
      <Titulo>{t.titulo}</Titulo>
      <ol className="revela-lista grid gap-5 lg:grid-cols-5 lg:gap-5">
        {t.etapas.map((etapa, i) => (
          <li
            key={etapa.nome}
            className="flex min-w-0 flex-col gap-1.5"
          >
            <span aria-hidden="true" className={`traco mb-2 h-0.5 ${i === 0 ? "bg-amarelo" : "bg-linha-3"}`} />
            <h3 className="text-[18px] font-medium tracking-[-0.015em]">
              {i + 1}. {etapa.nome}
            </h3>
            <p className="text-[16px] leading-[1.45] lg:text-[15px] text-apoio">{etapa.texto}</p>
          </li>
        ))}
      </ol>
    </Secao>
  );
}
