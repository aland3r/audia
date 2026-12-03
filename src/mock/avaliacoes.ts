import { demanda374, promptsDaDemanda } from "./demanda-374";

// Avaliações de exemplo da demanda 374 (mock: ainda não vêm do banco).
// Concluídas = rodada de novembro; agendadas = 2º Encontro CAUD, 09/12/26, só Estudos Preliminares.
export interface Avaliacao {
  id: number;
  situacao: "concluida" | "agendada";
  data: string; // dd/mm/aa
  prompt?: { id: number; nome: string }; // sem prompt = "Prompt a ser definido"
  utilidade?: "sim" | "não"; // sem valor = "Sem resposta"
  especificidade?: number; // 1–5
  confiabilidade?: number; // 1–5
  auditor?: string;
  unidade?: string;
  demandaId?: number;
}

const prompt = (id: number) => ({ id, nome: promptsDaDemanda.find((p) => p.id === id)!.nome });
const [vitor, paulo, caroline, mayara] = demanda374.equipe;
const base = { unidade: "CAUD", demandaId: demanda374.id };

const concluida = (id: number, data: string, p: number, auditor: string, utilidade: "sim" | "não", especificidade: number, confiabilidade: number): Avaliacao =>
  ({ id, situacao: "concluida", data, prompt: prompt(p), auditor, utilidade, especificidade, confiabilidade, ...base });
const agendada = (id: number, p: number, auditor: string): Avaliacao =>
  ({ id, situacao: "agendada", data: "09/12/26", prompt: prompt(p), auditor, ...base });

export const avaliacoes: Avaliacao[] = [
  agendada(1, 1, vitor),
  agendada(2, 7, paulo),
  agendada(3, 11, caroline),
  agendada(4, 13, mayara),
  agendada(5, 21, vitor),
  agendada(6, 25, paulo),
  concluida(7, "28/11/26", 13, mayara, "sim", 5, 4),
  concluida(8, "27/11/26", 11, caroline, "sim", 4, 5),
  concluida(9, "26/11/26", 23, paulo, "não", 2, 3),
  concluida(10, "26/11/26", 5, vitor, "sim", 3, 3),
  concluida(11, "25/11/26", 1, vitor, "sim", 4, 3),
  concluida(12, "25/11/26", 27, mayara, "não", 2, 2),
];
