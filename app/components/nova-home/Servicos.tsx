import type { Locale } from "@/app/i18n";
import { DemoBusca, DemoFunil, DemoSite } from "./Demonstracoes";
import Frentes from "./Frentes";
import Secao, { Titulo } from "./Secao";
import { TEXTOS } from "./textos";

export default function Servicos({ lang }: { lang: Locale }) {
  const { servicos: t, demos } = TEXTOS[lang];

  return (
    <Secao id="servicos" alternada>
      <Titulo>
        {t.titulo[0]}
        <br />
        {t.titulo[1]}
      </Titulo>
      <div className="revela">
      <Frentes
        lang={lang}
        rotulo={t.rotulo}
        frentes={t.frentes}
        demos={[
          <DemoBusca key="busca" textos={demos.busca} legenda={demos.legenda} />,
          <DemoSite key="site" textos={demos.site} legenda={demos.legenda} />,
          <DemoFunil key="funil" textos={demos.funil} legenda={demos.legenda} />,
        ]}
      />
      </div>
    </Secao>
  );
}
