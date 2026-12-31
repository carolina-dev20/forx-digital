import type { Locale } from "@/app/i18n";
import Secao, { Titulo } from "./Secao";
import { TEXTOS } from "./textos";

export default function Duvidas({
  lang,
  faqs,
}: {
  lang: Locale;
  /** As mesmas perguntas do JSON-LD da página. */
  faqs: { question: string; answer: string }[];
}) {
  return (
    <Secao alternada>
      <div className="grid gap-4 lg:grid-cols-2 lg:gap-16">
        <Titulo>{TEXTOS[lang].duvidas.titulo}</Titulo>
        <div className="revela-lista">
          {faqs.map((faq, i) => (
            <details key={faq.question} open={i === 0} className="abre-suave border-t border-linha-2 py-1">
              <summary className="cursor-pointer py-3 text-[17px] leading-[1.3] font-medium lg:text-[18px]">
                {faq.question}
              </summary>
              <p className="max-w-[680px] pb-4 text-[16px] leading-normal text-apoio">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </Secao>
  );
}
