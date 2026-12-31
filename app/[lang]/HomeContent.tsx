import MegaMenu from "@/app/components/MegaMenu";
import SiteFooter from "@/app/components/SiteFooter";
import WhatsAppFloat from "@/app/components/WhatsAppFloat";
import Avaliacoes from "@/app/components/nova-home/Avaliacoes";
import Calculadora from "@/app/components/nova-home/Calculadora";
import ChamadaFinal from "@/app/components/nova-home/ChamadaFinal";
import Comparacao from "@/app/components/nova-home/Comparacao";
import Duvidas from "@/app/components/nova-home/Duvidas";
import Equipe from "@/app/components/nova-home/Equipe";
import Processo from "@/app/components/nova-home/Processo";
import Projetos from "@/app/components/nova-home/Projetos";
import Revelar from "@/app/components/nova-home/Revelar";
import Secao, { Titulo } from "@/app/components/nova-home/Secao";
import Servicos from "@/app/components/nova-home/Servicos";
import Topo from "@/app/components/nova-home/Topo";
import { TEXTOS } from "@/app/components/nova-home/textos";
import type { Locale } from "@/app/i18n";
import { homeFaqs } from "./home-faqs";

/** Página inicial. Textos em app/components/nova-home/textos.ts. */
export default function HomeContent({ lang }: { lang: Locale }) {
  const calculadora = TEXTOS[lang].calculadora;

  return (
    <div className="bg-fundo text-white">
      <MegaMenu larguraHome />

      <main className="overflow-x-clip [--foco:var(--color-agua)] [&_:focus-visible]:outline-[var(--foco)]!">
        <Topo lang={lang} />
        <Projetos lang={lang} />
        <Servicos lang={lang} />
        <Comparacao lang={lang} />
        <Processo lang={lang} alternada />
        <Secao>
          <Titulo>{calculadora.titulo}</Titulo>
          <div className="revela">
            <Calculadora textos={calculadora} />
          </div>
          <p className="revela text-[14px] leading-[1.45] text-discreto">{calculadora.aviso}</p>
        </Secao>
        <Avaliacoes lang={lang} alternada />
        <Equipe lang={lang} />
        <Duvidas lang={lang} faqs={homeFaqs[lang]} />
        <ChamadaFinal lang={lang} />
      </main>

      <SiteFooter larguraHome />
      <WhatsAppFloat />
      <Revelar />
    </div>
  );
}
