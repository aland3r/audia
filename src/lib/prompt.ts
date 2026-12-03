import type { Prompt } from "../types";

// Ordem do Figma: Contexto, Objetivo, Expectativas, Fonte.
export const camposDoPrompt: { chave: "contexto" | "objetivo" | "expectativas" | "fonte"; rotulo: string }[] = [
  { chave: "contexto", rotulo: "CONTEXTO" },
  { chave: "objetivo", rotulo: "OBJETIVO" },
  { chave: "expectativas", rotulo: "EXPECTATIVAS" },
  { chave: "fonte", rotulo: "FONTE" },
];

export const textoDoPrompt = (p: Prompt) =>
  camposDoPrompt.map(({ chave, rotulo }) => `${rotulo}\n${p[chave]}`).join("\n\n");

export const linkDoPrompt = (id: number) => `#/prompt/${id}`;
