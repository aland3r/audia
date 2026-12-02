import type { Prompt } from "../types";

// Ordem do Figma: Contexto, Objetivo, Expectativas, Fonte.
const campos: { chave: "contexto" | "objetivo" | "expectativas" | "fonte"; rotulo: string }[] = [
  { chave: "contexto", rotulo: "CONTEXTO" },
  { chave: "objetivo", rotulo: "OBJETIVO" },
  { chave: "expectativas", rotulo: "EXPECTATIVAS" },
  { chave: "fonte", rotulo: "FONTE" },
];

export function PromptDetalhe({ prompt }: { prompt: Prompt }) {
  return (
    <article className="prompt-detalhe" aria-label={prompt.nome}>
      {campos.map(({ chave, rotulo }) => (
        <section key={chave} className="bloco">
          <h2 className="label">{rotulo}</h2>
          <p>{prompt[chave]}</p>
        </section>
      ))}
    </article>
  );
}
