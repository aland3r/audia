import { demanda374, promptsDaDemanda } from "./demanda-374";

// Mock de avaliações (proposta de dados para a minificha). Notas em Likert 1–5, como no plano de avaliação.
export type Avaliacao =
  | {
      id: number;
      situacao: "feita";
      promptId: number;
      demandaId: number;
      avaliador: string;
      data: string; // dd/mm/aaaa
      especificidade: number;
      confiabilidade: number;
      usaria: boolean;
    }
  | {
      id: number;
      situacao: "agendada";
      promptId: number;
      demandaId: number;
      avaliador: string;
      data: string;
      hora: string;
    };

const [vitor, paulo, caroline, mayara] = demanda374.equipe;
const d = demanda374.id;

export const avaliacoes: Avaliacao[] = [
  { id: 1, situacao: "feita", promptId: 1, demandaId: d, avaliador: vitor, data: "25/11/2026", especificidade: 4, confiabilidade: 3, usaria: true },
  { id: 2, situacao: "feita", promptId: 5, demandaId: d, avaliador: paulo, data: "25/11/2026", especificidade: 3, confiabilidade: 4, usaria: true },
  { id: 3, situacao: "feita", promptId: 7, demandaId: d, avaliador: caroline, data: "26/11/2026", especificidade: 2, confiabilidade: 2, usaria: false },
  { id: 4, situacao: "feita", promptId: 11, demandaId: d, avaliador: mayara, data: "27/11/2026", especificidade: 5, confiabilidade: 4, usaria: true },
  { id: 5, situacao: "feita", promptId: 13, demandaId: d, avaliador: vitor, data: "28/11/2026", especificidade: 4, confiabilidade: 5, usaria: true },
  { id: 6, situacao: "agendada", promptId: 17, demandaId: d, avaliador: paulo, data: "09/12/2026", hora: "09:00" },
  { id: 7, situacao: "agendada", promptId: 19, demandaId: d, avaliador: caroline, data: "09/12/2026", hora: "09:00" },
  { id: 8, situacao: "agendada", promptId: 21, demandaId: d, avaliador: mayara, data: "09/12/2026", hora: "09:00" },
];

export const nomeDoPrompt = (id: number) => promptsDaDemanda.find((p) => p.id === id)?.nome ?? "";
