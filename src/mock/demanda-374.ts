import type { Demanda, Prompt, Usuario } from "../types";
import textos from "./textos-prompts.json";

// Dados mockados. Textos dos prompts: base CAUD de estudos preliminares
// e, para os que faltam nela, a versão usada na 1ª rodada de testes.

export const demanda374: Demanda = {
  id: 374,
  titulo: "População em situação de rua",
  objetivo:
    "Avaliar a gestão municipal no planejamento e na execução de políticas públicas para a população em situação de rua",
  tipo: "Auditoria Operacional: Orientada a Problemas",
  funcao: "244 – Assistência Comunitária",
  subfuncao: "Auditoria Operacional",
  equipe: ["Vitor Hugo Steinke", "Paulo Costa Carvalho", "Caroline Patricia Lago", "Mayara do Amaral Carpes"],
};

const nomes: [number, string][] = [
  [1, "Buscar cursos e materiais de capacitação"],
  [5, "Buscar estudos de caso e relatos de seminários (ATRICON, IRB)"],
  [7, "Buscar guias e cartilhas apresentados em eventos técnicos"],
  [11, "Buscar jurisprudência e consultas do TCE-PR"],
  [13, "Levantar legislação federal e estadual"],
  [17, "Buscar relatórios de visitas técnicas e inspeções"],
  [19, "Buscar atas de conselhos e colegiados"],
  [21, "Buscar relatórios de fiscalizações anteriores"],
  [23, "Resumir documento anexado"],
  [25, "Buscar revisões de literatura sobre a política"],
  [27, "Buscar estudos sobre eficiência da gestão"],
  [31, "Buscar boas práticas e padrões de referência (NBASP, OCDE, ISO)"],
];

type Textos = Record<string, Omit<Prompt, "id" | "nome">>;

export const promptsDaDemanda: Prompt[] = nomes.map(([id, nome]) => ({
  id,
  nome,
  ...(textos as Textos)[String(id)],
}));

export const usuarioLogado: Usuario = {
  nome: "ALANDER MENEZES ARANTES DE ÁVILA",
  unidade: "Estúdio de Inovação",
  papel: "Administrador",
};
