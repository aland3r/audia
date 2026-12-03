import type { PromptCatalogo } from "../types";
import { promptsDaDemanda } from "./demanda-374";
import catalogo from "./catalogo-prompts.json";

// Catálogo exportado em 24/11/2026: 180 prompts da biblioteca (sem os 10 da cadeia
// "Acervo da Auditoria", que não aparecem na biblioteca). Os 12 prompts da Demanda 374
// usam o nome e os textos do mock da demanda, para as duas telas mostrarem o mesmo prompt.
const daDemanda = new Map(promptsDaDemanda.map((p) => [p.id, p]));

export const promptsDoCatalogo: PromptCatalogo[] = (catalogo as PromptCatalogo[]).map((p) => ({
  ...p,
  ...daDemanda.get(p.id),
}));

// Rótulos do Figma (Tela de Lista de Prompts) para os nomes do banco.
export const unidades: { nome: string; rotulo: string }[] = [
  { nome: "CAUD", rotulo: "CAUD" },
  { nome: "CAGE", rotulo: "CAGE" },
  { nome: "COP", rotulo: "COP" },
  { nome: "1ª ICE", rotulo: "1ICE" },
  { nome: "2ª ICE", rotulo: "2ICE" },
  { nome: "3ª ICE", rotulo: "3ICE" },
  { nome: "4ª ICE", rotulo: "4ICE" },
  { nome: "5ª ICE", rotulo: "5ICE" },
  { nome: "6ª ICE", rotulo: "6ICE" },
];

export const fases = ["Planejamento", "Controle de Qualidade"] as const;

export const etapas: { nome: string; rotulo: string; fase: (typeof fases)[number] }[] = [
  { nome: "Estudo Preliminar", rotulo: "Estudo Preliminar", fase: "Planejamento" },
  { nome: "Abordagem da Auditoria", rotulo: "Definição de Abordagem", fase: "Planejamento" },
  { nome: "Análise de Riscos e Outras Técnicas", rotulo: "Análise de Riscos", fase: "Planejamento" },
  { nome: "Matriz de Planejamento", rotulo: "Matriz de Planejamento", fase: "Planejamento" },
  { nome: "Formulário de Fiscalização", rotulo: "Formulário de Fiscalização", fase: "Planejamento" },
  { nome: "Auditorias - Planejamento", rotulo: "Controle de Planejamento", fase: "Controle de Qualidade" },
  { nome: "Auditorias - Execução e Relatoria", rotulo: "Controle de Execução e Relatoria", fase: "Controle de Qualidade" },
  { nome: "Monitoramento", rotulo: "Monitoramento", fase: "Controle de Qualidade" },
];
