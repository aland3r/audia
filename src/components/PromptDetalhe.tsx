import type { Prompt } from "../types";
import { camposDoPrompt, linkDoPrompt, textoDoPrompt } from "../lib/prompt";
import { AcoesPrompt } from "./AcoesPrompt";

// Frame 90: faixa com o prompt escolhido (Frame 92), blocos que rolam e barra de ações fixa (Frame 91).
export function PromptDetalhe({ prompt }: { prompt: Prompt }) {
  return (
    <>
      <h2 className="prompt-titulo">
        <span className="prompt-titulo-num">{prompt.id}</span>
        <span className="prompt-titulo-nome">{prompt.nome}</span>
      </h2>
      <div className="conteudo-rolagem">
        <article className="prompt-detalhe" aria-label={prompt.nome}>
          {camposDoPrompt.map(({ chave, rotulo }) => (
            <section key={chave} className="bloco">
              <h3 className="label">{rotulo}</h3>
              <p>{prompt[chave]}</p>
            </section>
          ))}
        </article>
      </div>
      <AcoesPrompt texto={textoDoPrompt(prompt)} editarHref={linkDoPrompt(prompt.id)} />
    </>
  );
}
