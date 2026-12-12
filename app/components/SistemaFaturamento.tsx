"use client";

import {
  ArrowUpRight,
  BarChart3,
  CalendarClock,
  CalendarX2,
  Filter,
  RefreshCcw,
  Wallet,
  Star,
  type LucideIcon,
} from "lucide-react";

import { BlockHead, d } from "./scenes/blocks";
import s from "./scenes/scenes.module.css";
import { useLang } from "./LangProvider";
import WhatsAppLink from "./WhatsAppLink";
import type { Dict } from "../i18n";

/**
 * /sistema-forx: como o Sistema FORX (Pro e Clínica) ajuda a aumentar o faturamento.
 * Cada item corresponde a um recurso que existe na plataforma (forx-platform):
 * lembretes, agendamento online, Recuperação de Clientes, funil de vendas,
 * Reputação & Feedback, pagamentos pelo Asaas e Financeiro/Relatórios. Sem números ou promessas de resultado.
 */

const ICONS: LucideIcon[] = [CalendarX2, CalendarClock, RefreshCcw, Filter, Star, Wallet, BarChart3];

type Item = { title: string; problem: string; solution: string };

const TEXT: Dict<{
  label: string;
  title: [string, string];
  lead: string;
  problemLabel: string;
  solutionLabel: string;
  items: Item[];
  note: string;
  cta: string;
  ctaMsg: string;
}> = {
  pt: {
    label: "MAIS FATURAMENTO",
    title: ["Como o Sistema FORX ajuda", "a aumentar o seu faturamento."],
    lead: "O faturamento não cresce só com clientes novos. Ele também cresce quando você perde menos horários, traz de volta quem sumiu e enxerga onde está o dinheiro. É nisso que o sistema trabalha todos os dias.",
    problemLabel: "Onde o dinheiro escapa",
    solutionLabel: "Como o sistema ajuda",
    items: [
      {
        title: "Menos faltas e horários vagos",
        problem: "Cada cliente que esquece o horário é um atendimento que não vira receita.",
        solution: "Lembretes automáticos no WhatsApp e confirmação do horário. No FORX Clínica, o financeiro ainda registra a taxa de falta.",
      },
      {
        title: "Agenda aberta 24 horas",
        problem: "Quem quer marcar fora do horário, ou enquanto você está atendendo, pode desistir.",
        solution: "O cliente pede o horário pelo link do seu negócio a qualquer hora, e você só aprova.",
      },
      {
        title: "Clientes que voltam",
        problem: "Muitos clientes simplesmente param de voltar, e ninguém percebe a tempo.",
        solution: "A Recuperação de Clientes identifica quem parou de voltar, separa por risco e por valor, chama de volta com campanhas no WhatsApp e mostra quantos voltaram e quanta receita foi recuperada.",
      },
      {
        title: "Nenhum orçamento esquecido",
        problem: "Contatos e orçamentos sem acompanhamento viram vendas perdidas.",
        solution: "No FORX Pro, clientes e oportunidades ficam num funil de vendas, para acompanhar cada negociação até o fechamento.",
      },
      {
        title: "Mais avaliações no Google",
        problem: "Boas avaliações atraem clientes novos, mas quase ninguém lembra de avaliar.",
        solution: "Depois do atendimento, o cliente recebe uma pesquisa de satisfação e o convite para avaliar no Google. Quem ficou insatisfeito vira uma tarefa de recuperação para a sua equipe.",
      },
      {
        title: "Pagamentos sem atraso",
        problem: "Cobrar cliente por mensagem toma tempo, e pagamento esquecido é dinheiro que não entra.",
        solution: "O CRM é integrado ao Asaas: você gera a cobrança por Pix, boleto ou cartão na ficha do cliente, o link chega pelo WhatsApp com lembrete de vencimento, e o pagamento fica registrado no financeiro.",
      },
      {
        title: "Decisões com números reais",
        problem: "Sem saber o que dá lucro, fica difícil decidir onde investir.",
        solution: "Financeiro com fluxo de caixa, DRE e relatórios para ver quais serviços e clientes trazem mais receita.",
      },
    ],
    note: "Os resultados dependem do seu negócio e de como a equipe usa o sistema. A FORX implanta e acompanha com você.",
    cta: "Quero ver o sistema funcionando",
    ctaMsg: "Oi! Vim pela página do Sistema FORX e quero ver como ele pode aumentar o meu faturamento.",
  },
  en: {
    label: "MORE REVENUE",
    title: ["How the FORX System helps", "increase your revenue."],
    lead: "Revenue doesn't grow only with new customers. It also grows when you lose fewer appointments, bring back customers who stopped coming and see where the money is. That is what the system works on every day.",
    problemLabel: "Where money slips away",
    solutionLabel: "How the system helps",
    items: [
      {
        title: "Fewer no-shows and empty slots",
        problem: "Every customer who forgets an appointment is service that never becomes revenue.",
        solution: "Automatic WhatsApp reminders and appointment confirmation. In FORX Clinic, finances also record the no-show fee.",
      },
      {
        title: "Booking open 24 hours",
        problem: "People who want to book after hours, or while you are busy, may give up.",
        solution: "Customers request a time through your business link at any hour, and you just approve it.",
      },
      {
        title: "Customers who come back",
        problem: "Many customers simply stop coming back, and nobody notices in time.",
        solution: "Customer Recovery finds who stopped coming, sorts them by risk and value, brings them back with WhatsApp campaigns and shows how many returned and how much revenue was recovered.",
      },
      {
        title: "No forgotten quotes",
        problem: "Contacts and quotes without follow-up turn into lost sales.",
        solution: "In FORX Pro, customers and opportunities sit in a sales pipeline so you can follow each deal until it closes.",
      },
      {
        title: "More Google reviews",
        problem: "Good reviews attract new customers, but almost nobody remembers to leave one.",
        solution: "After the service, customers get a satisfaction survey and an invitation to review you on Google. Unhappy customers become a recovery task for your team.",
      },
      {
        title: "Payments on time",
        problem: "Chasing customers by message takes time, and a forgotten payment is money that never comes in.",
        solution: "The CRM is integrated with Asaas: you create a Pix, boleto or card charge from the customer's record, the link arrives on WhatsApp with a due date reminder, and the payment is recorded in your finances.",
      },
      {
        title: "Decisions based on real numbers",
        problem: "Without knowing what is profitable, it is hard to decide where to invest.",
        solution: "Finances with cash flow, income statement and reports to see which services and customers bring in the most revenue.",
      },
    ],
    note: "Results depend on your business and on how your team uses the system. FORX sets it up and supports you along the way.",
    cta: "I want to see the system in action",
    ctaMsg: "Hi! I came from the FORX System page and I want to see how it can increase my revenue.",
  },
  es: {
    label: "MÁS FACTURACIÓN",
    title: ["Cómo el Sistema FORX ayuda", "a aumentar tu facturación."],
    lead: "La facturación no crece solo con clientes nuevos. También crece cuando pierdes menos citas, recuperas a quien dejó de venir y ves dónde está el dinero. En eso trabaja el sistema todos los días.",
    problemLabel: "Dónde se escapa el dinero",
    solutionLabel: "Cómo ayuda el sistema",
    items: [
      {
        title: "Menos inasistencias y horarios vacíos",
        problem: "Cada cliente que olvida su cita es una atención que no se convierte en ingreso.",
        solution: "Recordatorios automáticos por WhatsApp y confirmación del horario. En FORX Clínica, las finanzas también registran la tarifa por inasistencia.",
      },
      {
        title: "Agenda abierta las 24 horas",
        problem: "Quien quiere reservar fuera de horario, o mientras estás atendiendo, puede desistir.",
        solution: "El cliente pide la cita por el enlace de tu negocio a cualquier hora, y tú solo la apruebas.",
      },
      {
        title: "Clientes que vuelven",
        problem: "Muchos clientes simplemente dejan de volver, y nadie lo nota a tiempo.",
        solution: "La Recuperación de Clientes identifica a quien dejó de volver, lo clasifica por riesgo y valor, lo llama de vuelta con campañas por WhatsApp y muestra cuántos volvieron y cuántos ingresos se recuperaron.",
      },
      {
        title: "Ningún presupuesto olvidado",
        problem: "Contactos y presupuestos sin seguimiento se convierten en ventas perdidas.",
        solution: "En FORX Pro, clientes y oportunidades quedan en un embudo de ventas para seguir cada negociación hasta el cierre.",
      },
      {
        title: "Más reseñas en Google",
        problem: "Las buenas reseñas atraen clientes nuevos, pero casi nadie recuerda dejarlas.",
        solution: "Después de la atención, el cliente recibe una encuesta de satisfacción y la invitación a reseñar en Google. Quien quedó insatisfecho se convierte en una tarea de recuperación para tu equipo.",
      },
      {
        title: "Pagos sin atrasos",
        problem: "Cobrar a los clientes por mensaje lleva tiempo, y un pago olvidado es dinero que no entra.",
        solution: "El CRM está integrado con Asaas: generas el cobro por Pix, boleto o tarjeta en la ficha del cliente, el enlace llega por WhatsApp con recordatorio de vencimiento, y el pago queda registrado en tus finanzas.",
      },
      {
        title: "Decisiones con números reales",
        problem: "Sin saber qué da ganancia, es difícil decidir dónde invertir.",
        solution: "Finanzas con flujo de caja, estado de resultados e informes para ver qué servicios y clientes traen más ingresos.",
      },
    ],
    note: "Los resultados dependen de tu negocio y de cómo tu equipo usa el sistema. FORX lo implementa y te acompaña.",
    cta: "Quiero ver el sistema funcionando",
    ctaMsg: "¡Hola! Vengo de la página del Sistema FORX y quiero ver cómo puede aumentar mi facturación.",
  },
};

export default function SistemaFaturamento() {
  const lang = useLang();
  const t = TEXT[lang];

  return (
    <section id="faturamento" className={`${s.block} scroll-mt-20`} data-tone="light">
      <BlockHead
        label={t.label}
        title={[{ text: t.title[0] }, { br: true }, { text: t.title[1], hl: true }]}
        lead={t.lead}
      />

      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {t.items.map((item, index) => {
          const Icon = ICONS[index] ?? BarChart3;
          return (
            <article
              key={item.title}
              className={`${s.fade} ${index === t.items.length - 1 && t.items.length % 3 === 1 ? "xl:col-start-2" : ""} flex flex-col rounded-[20px] border border-[var(--panel-line)] bg-[var(--card)] p-6`}
              data-fade
              style={d(0.06 * (index % 3))}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#3b0764] text-white">
                <Icon size={20} aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-[20px] font-medium tracking-[-0.02em] text-[var(--fg)]">{item.title}</h3>

              <p className="mt-4 text-xs font-semibold tracking-[0.12em] text-[var(--fg-3)] uppercase">
                {t.problemLabel}
              </p>
              <p className="mt-1 text-[15px] leading-6 text-[var(--fg-2)]">{item.problem}</p>

              <p className="mt-4 text-xs font-semibold tracking-[0.12em] text-[var(--hl)] uppercase">
                {t.solutionLabel}
              </p>
              <p className="mt-1 text-[15px] leading-6 text-[var(--fg)]">{item.solution}</p>
            </article>
          );
        })}
      </div>

      <div className={`${s.fade} mt-10 flex flex-col items-start gap-5`} data-fade>
        <p className="max-w-2xl text-sm leading-6 text-[var(--fg-2)]">{t.note}</p>
        <WhatsAppLink
          source="sistema_faturamento"
          message={t.ctaMsg}
          className="inline-flex items-center gap-2 rounded-full bg-[#59168b] px-6 py-3.5 text-sm font-semibold text-white! transition-colors hover:bg-[#6e11b0]"
        >
          {t.cta}
          <ArrowUpRight size={16} aria-hidden="true" />
        </WhatsAppLink>
      </div>
    </section>
  );
}
