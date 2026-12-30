import type { Locale } from "@/app/i18n";
import Secao, { Titulo } from "./Secao";
import { TEXTOS } from "./textos";

export default function Duvidas({
  lang,
  faqs,
}: {
  lang: Locale;
  /** As mesmas perguntas do JSON-LD (home-faqs.ts). */
  faqs: { question: string; answer: string }[];
}) {
  return (
    <Secao>
      <div className="grid gap-6 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <Titulo>{TEXTOS[lang].duvidas.titulo}</Titulo>
        <div>
          {faqs.map((faq, i) => (
            <details key={faq.question} open={i === 0} className="border-t border-linha-2 py-2">
              <summary className="cursor-pointer py-4 text-[19px] leading-[1.3] font-medium lg:text-[23px]">
                {faq.question}
              </summary>
              <p className="max-w-[680px] pb-5 text-[17px] leading-normal text-apoio lg:text-[19px]">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </Secao>
  );
}
