import type { Prompt } from "../types";

const campos: { chave: keyof Prompt; rotulo: string }[] = [
  { chave: "contexto", rotulo: "Contexto" },
  { chave: "objetivo", rotulo: "Objetivo" },
  { chave: "fonte", rotulo: "Fonte" },
  { chave: "expectativas", rotulo: "Expectativas" },
];

export function PromptDetalhe({ prompt }: { prompt: Prompt }) {
  return (
    <article className="prompt-detalhe" aria-label={prompt.nome}>
      {campos.map(({ chave, rotulo }) => (
        <section key={chave} className="bloco">
          <h2>{rotulo}</h2>
          <p>{prompt[chave]}</p>
        </section>
      ))}
    </article>
  );
}
