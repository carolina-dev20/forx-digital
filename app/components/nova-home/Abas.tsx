"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

/**
 * Abas acessíveis (setas, Home e End), sem troca automática.
 * Todos os painéis ficam no HTML. No computador eles dividem o mesmo espaço,
 * por isso a altura não muda ao trocar de aba.
 */
export default function Abas({
  rotulo,
  abas,
  paineis,
}: {
  /** Nome do grupo de abas para leitores de tela. */
  rotulo: string;
  /** curto: rótulo usado em telas estreitas. */
  abas: { nome: string; curto: string }[];
  /** Um painel por aba, na mesma ordem. */
  paineis: ReactNode[];
}) {
  const id = useId();
  const [ativa, setAtiva] = useState(0);
  /** As demonstrações só se remontam depois da primeira troca, para não piscar ao abrir a página. */
  const [trocou, setTrocou] = useState(false);
  const botoes = useRef<(HTMLButtonElement | null)[]>([]);

  function mostrar(indice: number) {
    if (indice === ativa) return;
    setAtiva(indice);
    setTrocou(true);
  }

  function aoTeclar(event: KeyboardEvent) {
    const destino = {
      ArrowRight: (ativa + 1) % abas.length,
      ArrowLeft: (ativa - 1 + abas.length) % abas.length,
      Home: 0,
      End: abas.length - 1,
    }[event.key];
    if (destino === undefined) return;
    event.preventDefault();
    mostrar(destino);
    botoes.current[destino]?.focus();
  }

  return (
    <div className="flex min-w-0 flex-col gap-4 lg:gap-5">
      <div
        role="tablist"
        aria-label={rotulo}
        onKeyDown={aoTeclar}
        className="grid w-full grid-cols-3 gap-1 rounded-full border border-linha-1 bg-cartao-2 p-1 sm:w-fit"
      >
        {abas.map((aba, i) => (
          <button
            key={aba.nome}
            ref={(el) => {
              botoes.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${id}-aba-${i}`}
            aria-controls={`${id}-painel-${i}`}
            aria-selected={i === ativa}
            tabIndex={i === ativa ? 0 : -1}
            onClick={() => mostrar(i)}
            className={`min-h-11 cursor-pointer rounded-full px-2 text-[15px] font-medium whitespace-nowrap transition-colors duration-200 sm:px-5 lg:text-[16px] ${
              i === ativa ? "bg-white text-black" : "text-apoio hover:text-white"
            }`}
          >
            <span className="sm:hidden">{aba.curto}</span>
            <span className="max-sm:hidden">{aba.nome}</span>
          </button>
        ))}
      </div>

      <div className="grid">
        {paineis.map((painel, i) => (
          <div
            key={abas[i].nome}
            role="tabpanel"
            id={`${id}-painel-${i}`}
            aria-labelledby={`${id}-aba-${i}`}
            tabIndex={0}
            data-animar={trocou && i === ativa ? "" : undefined}
            className={`min-w-0 rounded-3xl lg:col-start-1 lg:row-start-1 ${
              i === ativa
                ? "opacity-100 transition-opacity duration-200 motion-reduce:transition-none"
                : "invisible opacity-0 max-lg:hidden"
            }`}
          >
            {painel}
          </div>
        ))}
      </div>
    </div>
  );
}
