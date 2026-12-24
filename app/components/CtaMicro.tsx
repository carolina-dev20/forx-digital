import s from "./CtaMicro.module.css";

/** Texto pequeno, cinza claro e centralizado abaixo dos botões. */
export function CtaMicro({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`${s.micro} ${className}`}>{children}</p>;
}

export const CTA_MICRO_PT = "Respondo em até 1h · Diagnóstico grátis, sem compromisso";
