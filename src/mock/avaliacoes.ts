import { demanda374, promptsDaDemanda } from "./demanda-374";
import rodada1 from "./avaliacoes-1a-rodada.json";

// Concluídas: as 16 avaliações reais da 1ª rodada (17/04/26) sobre "População em situação de rua",
// tiradas da planilha avaliacoes_CAUD_17-04-26.xlsx. Notas 1–5 do formulário antigo
// (corretude, legibilidade, restrições) e a nota de cada documento (VR, VI, I, F).
// Agendadas: exemplo para o 2º Encontro CAUD (09/12/26), só Estudos Preliminares.
export interface Avaliacao {
  id: number;
  situacao: "concluida" | "agendada";
  data: string; // dd/mm/aa
  prompt?: { id: number; nome: string };
  documentos?: string[]; // nota de cada documento retornado
  corretude?: number;
  restricoes?: number;
  auditor?: string;
  unidade?: string;
  demandaId?: number;
}

const prompt = (id: number) => ({ id, nome: promptsDaDemanda.find((p) => p.id === id)!.nome });
const base = { unidade: "CAUD", demandaId: demanda374.id };
const [vitor, paulo, caroline, mayara] = demanda374.equipe;

const agendada = (id: number, p: number, auditor: string): Avaliacao =>
  ({ id, situacao: "agendada", data: "09/12/26", prompt: prompt(p), auditor, ...base });

const concluidas: Avaliacao[] = rodada1.map((r) => {
  const [a, m, d] = r.data.split("-");
  return {
    id: r.id,
    situacao: "concluida",
    data: `${d}/${m}/${a.slice(2)}`,
    prompt: prompt(r.prompt),
    documentos: r.documentos,
    corretude: r.corretude,
    restricoes: r.restricoes,
    auditor: r.auditor,
    ...base,
  };
});

export const avaliacoes: Avaliacao[] = [
  agendada(-1, 1, vitor),
  agendada(-2, 7, paulo),
  agendada(-3, 11, caroline),
  agendada(-4, 13, mayara),
  agendada(-5, 21, vitor),
  agendada(-6, 25, paulo),
  ...concluidas,
];
