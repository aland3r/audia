import { useState } from "react";
import { Copy, PencilSimpleLine, Play } from "@phosphor-icons/react";
import type { Prompt } from "../types";

// Ordem do Figma: Contexto, Objetivo, Expectativas, Fonte.
const campos: { chave: "contexto" | "objetivo" | "expectativas" | "fonte"; rotulo: string }[] = [
  { chave: "contexto", rotulo: "CONTEXTO" },
  { chave: "objetivo", rotulo: "OBJETIVO" },
  { chave: "expectativas", rotulo: "EXPECTATIVAS" },
  { chave: "fonte", rotulo: "FONTE" },
];

// Frame 160:1363: faixa com o prompt escolhido (160:1591), blocos que rolam e barra de ações fixa (160:1371).
export function PromptDetalhe({ prompt }: { prompt: Prompt }) {
  const [aviso, setAviso] = useState("");

  async function copiar() {
    const texto = campos.map(({ chave, rotulo }) => `${rotulo}\n${prompt[chave]}`).join("\n\n");
    try {
      await navigator.clipboard.writeText(texto);
      setAviso("Prompt copiado");
    } catch {
      setAviso("Não foi possível copiar");
    }
    setTimeout(() => setAviso(""), 2000);
  }

  return (
    <>
      <h2 className="prompt-titulo">
        <span className="prompt-titulo-num">{prompt.id}</span>
        <span className="prompt-titulo-nome">{prompt.nome}</span>
      </h2>
      <div className="conteudo-rolagem">
        <article className="prompt-detalhe" aria-label={prompt.nome}>
          {campos.map(({ chave, rotulo }) => (
            <section key={chave} className="bloco">
              <h3 className="label">{rotulo}</h3>
              <p>{prompt[chave]}</p>
            </section>
          ))}
        </article>
      </div>
      <div className="acoes" role="toolbar" aria-label="Ações do prompt">
        <button className="acao" aria-label="Copiar prompt" onClick={copiar}>
          <Copy size={32} color="#343330" />
        </button>
        <button className="acao" aria-label="Executar prompt">
          <Play size={32} color="#343330" />
        </button>
        <button className="acao" aria-label="Editar prompt">
          <PencilSimpleLine size={32} color="#343330" />
        </button>
        <span className="sr-only" role="status">{aviso}</span>
      </div>
    </>
  );
}
