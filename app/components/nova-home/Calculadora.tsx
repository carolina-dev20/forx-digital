"use client";

import { useId, useState } from "react";

import type { TextosCalculadora } from "./textos";

const SEMANAS_POR_MES = 4;

/** Sempre no formato brasileiro, sem centavos e sem quebra depois do R$. */
const reais = (valor: number) => `R$\u00a0${valor.toLocaleString("pt-BR")}`;

function Controle({
  rotulo,
  valor,
  texto,
  min,
  max,
  passo,
  onChange,
}: {
  rotulo: string;
  valor: number;
  texto: string;
  min: number;
  max: number;
  passo: number;
  onChange: (valor: number) => void;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-[17px] leading-[1.35] lg:text-[19px]">
          {rotulo}
        </label>
        <span aria-hidden="true" className="shrink-0 text-[22px] font-medium lg:text-[26px]">
          {texto}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={passo}
        value={valor}
        aria-valuetext={texto}
        onChange={(event) => onChange(Number(event.target.value))}
        className="m-0 h-11 w-full cursor-pointer accent-amarelo"
      />
    </div>
  );
}

/** Simulação de vendas perdidas: valor da venda × vendas perdidas × 4 semanas. */
export default function Calculadora({ textos: t }: { textos: TextosCalculadora }) {
  const [ticket, setTicket] = useState(1500);
  const [perdas, setPerdas] = useState(2);
  const mes = ticket * perdas * SEMANAS_POR_MES;

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-[72px]">
      <div className="flex flex-col gap-[26px] lg:gap-9">
        <Controle rotulo={t.ticket} valor={ticket} texto={reais(ticket)} min={100} max={10000} passo={100} onChange={setTicket} />
        <Controle rotulo={t.perdas} valor={perdas} texto={String(perdas)} min={1} max={20} passo={1} onChange={setPerdas} />
      </div>
      <div aria-live="polite" aria-atomic="true" className="flex flex-col gap-2.5 text-[17px] leading-normal text-apoio lg:text-[19px]">
        <p>{t.porMes}</p>
        <p className="text-[clamp(44px,15vw,58px)] leading-none font-medium tracking-[-0.045em] whitespace-nowrap text-amarelo lg:text-[clamp(64px,6.7vw,96px)]">
          {reais(mes)}
        </p>
        <p>{t.porAno.replace("{valor}", reais(mes * 12))}</p>
      </div>
    </div>
  );
}
