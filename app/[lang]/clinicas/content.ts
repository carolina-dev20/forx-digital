import type { TextosAgenda, TextosBusca, TextosSite } from "@/app/components/nova-home/Demonstracoes";
import {
  TEXTOS,
  type Frente,
  type TextosCalculadora,
  type TextosFinal,
  type TextosTopo,
} from "@/app/components/nova-home/textos";
import { homeFaqs } from "../home-faqs";

/**
 * Textos de /clinicas (só em português).
 *
 * Cuidados da área da saúde: sem antes e depois, sem promessa de resultado de tratamento,
 * sem superlativos e sem dados de pacientes, nem como exemplo.
 * Funções do sistema: só as que aparecem no FORX Clínica (app/components/SistemaProdutos.tsx).
 */

const home = TEXTOS.pt;
const [encontrado, escolhido] = home.servicos.frentes;

/** Resposta da home, para as duas páginas dizerem sempre o mesmo. */
function respostaDaHome(pergunta: string): string {
  const faq = homeFaqs.pt.find((f) => f.question === pergunta);
  if (!faq) throw new Error(`Pergunta não encontrada em home-faqs.ts: ${pergunta}`);
  return faq.answer;
}

export const META = {
  title: "Marketing e sistema para clínicas | FORX Digital",
  description:
    "Site, Google, anúncios e agenda para clínicas odontológicas, de estética e consultórios, conduzidos por uma só equipe. Agende um diagnóstico.",
};

export const TOPO: TextosTopo = {
  titulo: "Mais pacientes particulares para a sua clínica.",
  apoio: "Site, Google, anúncios e agenda conduzidos por uma só equipe, do clique à consulta marcada.",
  secundario: "Como funciona",
  nota: home.topo.nota,
  avaliacoes: home.topo.avaliacoes,
  legenda: "Exemplo ilustrativo do caminho do paciente.",
  passos: [
    { nome: "Busca", texto: "Encontra a sua clínica." },
    { nome: "Site", texto: "Entende e confia." },
    { nome: "Conversa", texto: "Fala com a sua equipe." },
    { nome: "Consulta marcada", texto: "Horário na agenda." },
  ],
};

export const PERDAS = {
  titulo: "Onde a sua clínica perde pacientes hoje?",
  itens: [
    "O paciente pesquisa e encontra outra clínica.",
    "A mensagem demora a ser respondida.",
    "O horário fica vazio porque alguém faltou.",
  ],
};

export const FRENTES: { titulo: string; rotulo: string; lista: Frente[] } = {
  titulo: "Do Google à agenda.",
  rotulo: "O que fazemos para clínicas",
  lista: [
    {
      ...encontrado,
      texto: "Sua clínica aparece quando alguém procura o que você oferece, no Google, no mapa, nos anúncios e nas pesquisas feitas em IA.",
    },
    {
      ...escolhido,
      texto: "Um site que explica o seu atendimento em segundos e leva o paciente a falar com a sua equipe.",
    },
    {
      nome: "Encher a agenda",
      curto: "Agenda",
      texto: "Com o FORX Clínica, pacientes, horários e financeiro ficam no mesmo lugar.",
      itens: [
        { texto: "Cadastro de pacientes e histórico" },
        { texto: "Agenda por profissional e sala" },
        { texto: "Confirmação e lembrete pelo WhatsApp" },
        { texto: "Procedimentos com valor e duração" },
        { texto: "Financeiro" },
      ],
    },
  ],
};

export const DEMOS: { legenda: string; busca: TextosBusca; site: TextosSite; agenda: TextosAgenda } = {
  legenda: home.demos.legenda,
  busca: {
    ...home.demos.busca,
    descricao: "Busca por clínica perto de mim, com a sua clínica em destaque nos resultados e citada na resposta de uma IA",
    destaque: "Sua clínica",
    outros: "Outra clínica",
  },
  site: {
    ...home.demos.site,
    nome: "Sua clínica",
    titulo: "O seu atendimento, claro logo na primeira tela.",
    texto: "Tratamentos, equipe e contato, sem precisar procurar.",
  },
  agenda: {
    descricao: "Agenda da clínica com dois profissionais em duas salas, com horários confirmados, um lembrete enviado e um horário livre",
    colunas: [
      {
        profissional: "Profissional 1",
        sala: "Sala 1",
        horarios: [
          { hora: "9h", procedimento: "Avaliação", estado: "Confirmado", aviso: "confirmado" },
          { hora: "10h", procedimento: "Retorno", estado: "Lembrete enviado", aviso: "lembrete" },
        ],
      },
      {
        profissional: "Profissional 2",
        sala: "Sala 2",
        horarios: [
          { hora: "9h", procedimento: "Horário", estado: "Livre" },
          { hora: "10h", procedimento: "Limpeza", estado: "Confirmado", aviso: "confirmado" },
        ],
      },
    ],
  },
};

export const CALCULADORA: TextosCalculadora = {
  ...home.calculadora,
  titulo: "Quanto custa deixar um paciente sem resposta?",
  ticket: "Valor médio de um tratamento",
  perdas: "Pacientes perdidos por semana",
  porMes: "Sua clínica deixa de receber por mês",
};

export const FAQS = [
  {
    question: "Vocês atendem clínicas de todo o Brasil?",
    answer: "Sim. O atendimento é 100% online.",
  },
  {
    question: "Preciso trocar o sistema que já uso?",
    answer: "Não necessariamente. No diagnóstico, avaliamos o que vale manter.",
  },
  {
    question: "A verba dos anúncios está inclusa?",
    answer: respostaDaHome("A verba dos anúncios está inclusa?"),
  },
  {
    question: "Quanto tempo leva?",
    answer: respostaDaHome("Quanto tempo leva o projeto?"),
  },
];

export const FINAL: TextosFinal = {
  titulo: ["Sua clínica já atende bem.", "Agora é hora de crescer."],
};
