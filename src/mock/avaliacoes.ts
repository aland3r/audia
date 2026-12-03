import { demanda374, promptsDaDemanda } from "./demanda-374";
import rodada1 from "./avaliacoes-1a-rodada.json";

// Concluídas: as 16 avaliações reais da 1ª rodada (17/04/26) sobre "População em situação de rua",
// tiradas da planilha avaliacoes_CAUD_17-04-26.xlsx (abas Geral e Documentos).
// Agendadas: exemplo para o 2º Encontro CAUD (09/12/26), só Estudos Preliminares.

export type NotaDocumento = "VR" | "VI" | "I" | "F";
export interface DocumentoAvaliado { resumo: string; url: string; notaResumo: NotaDocumento; notaLink: NotaDocumento }
export interface TextoDoPrompt { contexto: string; objetivo: string; fonte: string; expectativas: string }

interface Comum { id: number; prompt: { id: number; nome: string }; auditor: string; unidade: string; demandaId: number }
export interface Concluida extends Comum {
  situacao: "concluida";
  dataHora: string; // aaaa-mm-dd hh:mm
  metadados: Record<string, string>;
  corretude: number;
  legibilidade: number;
  restricoes: number;
  comentario: string;
  preenchidoViaIa: boolean;
  anexos: string[];
  promptAvaliado: TextoDoPrompt; // texto do prompt como estava no dia da avaliação
  documentos: DocumentoAvaliado[];
}
export interface Agendada extends Comum {
  situacao: "agendada";
  data: string; // aaaa-mm-dd
  hora: string;
}
export type Avaliacao = Concluida | Agendada;

const prompt = (id: number) => ({ id, nome: promptsDaDemanda.find((p) => p.id === id)!.nome });
const base = { unidade: "CAUD", demandaId: demanda374.id };
const [vitor, paulo, caroline, mayara] = demanda374.equipe;

const agendada = (id: number, p: number, auditor: string): Agendada =>
  ({ id, situacao: "agendada", data: "2026-12-09", hora: "09:00", prompt: prompt(p), auditor, ...base });

const concluidas: Concluida[] = rodada1.map((r) => ({
  ...r,
  situacao: "concluida",
  prompt: prompt(r.prompt),
  documentos: r.documentos as DocumentoAvaliado[],
  ...base,
}));

export const avaliacoes: Avaliacao[] = [
  agendada(901, 1, vitor),
  agendada(902, 7, paulo),
  agendada(903, 11, caroline),
  agendada(904, 13, mayara),
  agendada(905, 21, vitor),
  agendada(906, 25, paulo),
  ...concluidas,
];

export const linkDaAvaliacao = (id: number) => `#/avaliacao/${id}`;
export const dataCurta = (iso: string) => {
  const [a, m, d] = iso.slice(0, 10).split("-");
  return `${d}/${m}/${a.slice(2)}`;
};
export const vrDe = (docs: DocumentoAvaliado[]) => docs.filter((d) => d.notaResumo === "VR").length;

// Perguntas padrão = o formulário de avaliação que o AUDIA usa hoje nos Estudos Preliminares
// (tb_avaliacao: restricoes_prompt, corretude_informacoes, legibilidade, comentarios_gerais + nota por documento).
export type TipoPergunta = "documentos" | "nota" | "texto" | "simnao";
export interface Pergunta { id: string; texto: string; tipo: TipoPergunta }
export const perguntasPadrao: Pergunta[] = [
  { id: "documentos", texto: "Nota de cada documento retornado (VR, VI, I ou F)", tipo: "documentos" },
  { id: "restricoes", texto: "Restrições do prompt", tipo: "nota" },
  { id: "corretude", texto: "Corretude das informações", tipo: "nota" },
  { id: "legibilidade", texto: "Legibilidade", tipo: "nota" },
  { id: "comentarios", texto: "Comentários gerais", tipo: "texto" },
];
export const rotuloDoTipo: Record<TipoPergunta, string> = {
  documentos: "Por documento (VR, VI, I, F)",
  nota: "Nota de 1 a 5",
  texto: "Texto livre",
  simnao: "Sim ou não",
};
