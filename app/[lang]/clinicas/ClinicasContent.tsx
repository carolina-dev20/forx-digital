import { CalendarCheck, CalendarX, Globe, MessageCircle, Search } from "lucide-react";

import MegaMenu from "@/app/components/MegaMenu";
import SiteFooter from "@/app/components/SiteFooter";
import WhatsAppFloat from "@/app/components/WhatsAppFloat";
import Avaliacoes from "@/app/components/nova-home/Avaliacoes";
import Calculadora from "@/app/components/nova-home/Calculadora";
import ChamadaFinal from "@/app/components/nova-home/ChamadaFinal";
import { DemoAgenda, DemoBusca, DemoSite } from "@/app/components/nova-home/Demonstracoes";
import Duvidas from "@/app/components/nova-home/Duvidas";
import Equipe from "@/app/components/nova-home/Equipe";
import Frentes from "@/app/components/nova-home/Frentes";
import Processo from "@/app/components/nova-home/Processo";
import Secao, { Titulo } from "@/app/components/nova-home/Secao";
import Topo from "@/app/components/nova-home/Topo";
import { CALCULADORA, DEMOS, FAQS, FINAL, FRENTES, PERDAS, TOPO } from "./content";

const ICONES_PERDAS = [Search, MessageCircle, CalendarX];

/** Página para clínicas e consultórios: seções da home com textos próprios (content.ts). */
export default function ClinicasContent() {
  return (
    <div className="bg-fundo text-white">
      <MegaMenu larguraHome />

      <main className="overflow-x-clip [--foco:var(--color-agua)] [&_:focus-visible]:outline-[var(--foco)]!">
        <Topo
          lang="pt"
          textos={TOPO}
          icones={[Search, Globe, MessageCircle, CalendarCheck]}
          ancora="#processo"
          origem="clinicas_topo_diagnostico"
          contexto="clinicas"
        />

        <Secao alternada>
          <Titulo>{PERDAS.titulo}</Titulo>
          <ul className="revela-lista grid gap-3 md:grid-cols-3 md:gap-5 lg:gap-6">
            {PERDAS.itens.map((item, i) => {
              const Icone = ICONES_PERDAS[i];
              return (
                <li key={item} className="vivo flex items-center gap-4 rounded-2xl border border-linha-1 bg-cartao-2 p-5 hover:border-agua md:flex-col md:items-start lg:p-6">
                  <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-agua text-fundo">
                    <Icone size={22} strokeWidth={2} />
                  </span>
                  <p className="text-[18px] leading-[1.35] font-medium tracking-[-0.015em] text-balance lg:text-[20px]">{item}</p>
                </li>
              );
            })}
          </ul>
        </Secao>

        <Secao id="servicos">
          <Titulo>{FRENTES.titulo}</Titulo>
          <div className="revela">
          <Frentes
            lang="pt"
            rotulo={FRENTES.rotulo}
            frentes={FRENTES.lista}
            demos={[
              <DemoBusca key="busca" textos={DEMOS.busca} legenda={DEMOS.legenda} />,
              <DemoSite key="site" textos={DEMOS.site} legenda={DEMOS.legenda} />,
              <DemoAgenda key="agenda" textos={DEMOS.agenda} legenda={DEMOS.legenda} />,
            ]}
          />
          </div>
        </Secao>

        <Secao alternada>
          <Titulo>{CALCULADORA.titulo}</Titulo>
          <div className="revela">
            <Calculadora textos={CALCULADORA} />
          </div>
          <p className="text-[14px] leading-[1.45] text-discreto">{CALCULADORA.aviso}</p>
        </Secao>

        <Processo lang="pt" />
        <Avaliacoes lang="pt" alternada />
        <Equipe lang="pt" />
        <Duvidas lang="pt" faqs={FAQS} />
        <ChamadaFinal lang="pt" textos={FINAL} origem="clinicas_final_diagnostico" contexto="clinicas" />
      </main>

      <SiteFooter larguraHome />
      <WhatsAppFloat />
    </div>
  );
}
