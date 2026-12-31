import { Bell, Check, MessageSquareText, Search } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

/** Ordem de entrada de cada peça do desenho (.demo-item em globals.css). */
const ordem = (i: number) => ({ "--i": i }) as CSSProperties;

/** Moldura das demonstrações: desenho em HTML e CSS, com a legenda "Exemplo ilustrativo". */
function Moldura({ descricao, legenda, children }: { descricao: string; legenda: string; children: ReactNode }) {
  return (
    <figure className="flex h-full flex-col gap-2.5">
      <div
        role="img"
        aria-label={descricao}
        className="flex min-h-[230px] grow flex-col justify-center gap-2.5 rounded-2xl bg-fundo p-4 lg:min-h-[290px] lg:p-6"
      >
        {children}
      </div>
      <figcaption className="text-[13px] text-discreto">{legenda}</figcaption>
    </figure>
  );
}

export type TextosBusca = {
  descricao: string;
  busca: string;
  destaque: string;
  outros: string;
  /** Resposta de um assistente de IA que cita a empresa. */
  ia: { rotulo: string; resposta: string };
};

const ASSISTENTES = "ChatGPT, Claude, Gemini, Perplexity";

export function DemoBusca({ textos: t, legenda }: { textos: TextosBusca; legenda: string }) {
  return (
    <Moldura descricao={t.descricao} legenda={legenda}>
      <div className="mb-1 flex min-h-11 items-center gap-3 rounded-full border border-linha-2 bg-cartao-2 px-4 text-[15px]">
        <Search size={17} className="shrink-0 text-discreto" />
        {t.busca}
      </div>
      {[t.destaque, t.outros].map((nome, i) => (
        <div
          key={i}
          style={ordem(i + 1)}
          className={`demo-item flex flex-col gap-2 rounded-xl border px-4 py-3 ${
            i === 0 ? "border-agua bg-cartao-2" : "border-linha-1 bg-cartao-1"
          }`}
        >
          <span className={i === 0 ? "text-[16px] font-semibold" : "text-[15px] text-discreto"}>{nome}</span>
          <span className={`h-1.5 rounded-full ${i === 0 ? "w-3/5 bg-linha-3" : "w-2/5 bg-linha-2"}`} />
        </div>
      ))}
      <div style={ordem(3)} className="demo-item flex flex-col gap-1.5 rounded-xl border border-agua bg-cartao-2 px-4 py-3">
        <span className="flex items-center gap-2 text-[13px] font-medium text-agua">
          <MessageSquareText size={15} className="shrink-0" />
          {t.ia.rotulo}
        </span>
        <span className="text-[15px] leading-[1.4]">
          {t.ia.resposta} <strong className="font-semibold">{t.destaque}</strong>.
        </span>
        <span className="text-[13px] text-discreto">{ASSISTENTES}</span>
      </div>
    </Moldura>
  );
}

export type TextosSite = { descricao: string; nome: string; titulo: string; texto: string; botao: string };

export function DemoSite({ textos: t, legenda }: { textos: TextosSite; legenda: string }) {
  return (
    <Moldura descricao={t.descricao} legenda={legenda}>
      <div className="demo-item overflow-hidden rounded-xl border border-linha-2 bg-cartao-2">
        <div className="flex items-center gap-1.5 border-b border-linha-2 px-4 py-3">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-2 rounded-full bg-linha-3" />
          ))}
          <span className="ml-2 text-[13px] text-discreto">{t.nome}</span>
        </div>
        <div className="flex flex-col items-start gap-3 px-5 py-6 lg:px-7 lg:py-8">
          <span className="text-[21px] leading-[1.2] font-medium tracking-[-0.02em] text-balance lg:text-[24px]">
            {t.titulo}
          </span>
          <span className="text-[15px] leading-normal text-apoio">{t.texto}</span>
          <span className="mt-1 rounded-full bg-amarelo px-5 py-2.5 text-[15px] font-semibold text-fundo">
            {t.botao}
          </span>
        </div>
      </div>
    </Moldura>
  );
}

export type TextosFunil = { descricao: string; colunas: { nome: string; contato: string }[] };

export function DemoFunil({ textos: t, legenda }: { textos: TextosFunil; legenda: string }) {
  return (
    <Moldura descricao={t.descricao} legenda={legenda}>
      <div className="grid grow grid-cols-3 gap-2 lg:gap-3">
        {t.colunas.map((coluna, i) => (
          <div key={coluna.nome} className="flex min-w-0 flex-col gap-2.5 rounded-xl bg-cartao-1 p-2 lg:p-3">
            <span className="text-[13px] font-medium text-apoio lg:text-[15px]">{coluna.nome}</span>
            <div
              style={ordem(i + 1)}
              className={`demo-item flex flex-col gap-2 rounded-lg border bg-cartao-3 p-2.5 lg:p-3.5 ${
                i === t.colunas.length - 1 ? "border-agua" : "border-linha-2"
              }`}
            >
              <span className="text-[13px] leading-[1.3] lg:text-[15px]">{coluna.contato}</span>
              <span className="h-1.5 w-3/4 rounded-full bg-linha-3" />
            </div>
          </div>
        ))}
      </div>
    </Moldura>
  );
}

export type TextosAgenda = {
  descricao: string;
  /** Uma coluna por profissional e sala; sem nomes de pacientes. */
  colunas: { profissional: string; sala: string; horarios: { hora: string; procedimento: string; estado: string; aviso?: "confirmado" | "lembrete" }[] }[];
};

export function DemoAgenda({ textos: t, legenda }: { textos: TextosAgenda; legenda: string }) {
  return (
    <Moldura descricao={t.descricao} legenda={legenda}>
      <div className="grid grid-cols-2 gap-2 lg:gap-3">
        {t.colunas.map((coluna, c) => (
          <div key={coluna.profissional} className="flex min-w-0 flex-col gap-2">
            <span className="flex flex-col pb-1 text-[14px] font-medium lg:text-[15px]">
              {coluna.profissional}
              <span className="text-[13px] font-normal text-discreto">{coluna.sala}</span>
            </span>
            {coluna.horarios.map((h, l) => (
              <span
                key={h.hora}
                style={ordem(l * 2 + c + 1)}
                className={`demo-item flex min-h-[72px] flex-col justify-center gap-1 rounded-lg border px-2.5 py-2 text-[13px] leading-[1.3] lg:px-3.5 lg:text-[14px] ${
                  h.aviso === "confirmado" ? "border-agua bg-cartao-2" : "border-linha-2 bg-cartao-1"
                }`}
              >
                <span>
                  <span className="text-discreto">{h.hora}</span> {h.procedimento}
                </span>
                <span className={`flex items-center gap-1.5 ${h.aviso === "confirmado" ? "text-agua" : "text-apoio"}`}>
                  {h.aviso === "confirmado" && <Check size={13} className="shrink-0" />}
                  {h.aviso === "lembrete" && <Bell size={13} className="shrink-0" />}
                  {h.estado}
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </Moldura>
  );
}
