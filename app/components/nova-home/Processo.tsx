import type { Locale } from "@/app/i18n";
import Secao, { Titulo } from "./Secao";
import { TEXTOS } from "./textos";

export default function Processo({ lang }: { lang: Locale }) {
  const t = TEXTOS[lang].processo;

  return (
    <Secao>
      <Titulo>{t.titulo}</Titulo>
      <ol className="grid gap-6 lg:grid-cols-5 lg:gap-5">
        {t.etapas.map((etapa, i) => (
          <li
            key={etapa.nome}
            className={`flex min-w-0 flex-col gap-2 border-t-2 pt-[18px] ${i === 0 ? "border-amarelo" : "border-linha-3"}`}
          >
            <h3 className="text-[22px] font-medium tracking-[-0.015em] lg:text-[18px] xl:text-[22px]">
              {i + 1}. {etapa.nome}
            </h3>
            <p className="text-[17px] leading-[1.45] text-apoio">{etapa.texto}</p>
          </li>
        ))}
      </ol>
    </Secao>
  );
}
