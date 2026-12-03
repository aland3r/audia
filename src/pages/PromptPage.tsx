import { useEffect, useRef, useState } from "react";
import { Star } from "@phosphor-icons/react";
import { AcoesPrompt } from "../components/AcoesPrompt";
import { Topo } from "../components/Topo";
import { camposDoPrompt, textoDoPrompt } from "../lib/prompt";
import type { Prompt } from "../types";

// Frame "Desktop - 3" (seção "Detalhamento do Prompt", nó 180:1797).
export function PromptPage({ prompt }: { prompt: Prompt }) {
  const [rascunho, setRascunho] = useState(prompt);
  const primeiroCampo = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setRascunho(prompt);
    window.scrollTo(0, 0);
  }, [prompt]);

  return (
    <div className="pagina-prompt">
      <Topo />
      <main className="detalhe">
        <h1 className="detalhe-titulo">
          <span className="detalhe-id">
            <span className="label">Prompt</span>
            <span className="detalhe-num">{prompt.id}</span>
          </span>
          <span className="detalhe-nome">{prompt.nome}</span>
        </h1>

        <div className="estrelas" aria-label="Sem avaliação" role="img">
          {[1, 2, 3, 4, 5].map((n) => (
            <Star key={n} size={32} weight="fill" color="#d9d9d9" />
          ))}
        </div>

        <div className="detalhe-campos">
          {camposDoPrompt.map(({ chave, rotulo }, i) => (
            <section key={chave} className="bloco">
              <label className="label" htmlFor={`campo-${chave}`}>{rotulo}</label>
              <textarea
                ref={i === 0 ? primeiroCampo : undefined}
                id={`campo-${chave}`}
                className="campo-texto"
                value={rascunho[chave]}
                onChange={(e) => setRascunho({ ...rascunho, [chave]: e.target.value })}
              />
            </section>
          ))}
        </div>

        <section className="avaliacoes" aria-labelledby="titulo-avaliacoes">
          <h2 id="titulo-avaliacoes" className="avaliacoes-titulo">Avaliações</h2>
          <ul className="avaliacoes-lista">
            {[1, 2, 3, 4].map((n) => (
              <li key={n} className="avaliacao-card" />
            ))}
          </ul>
        </section>
      </main>

      <AcoesPrompt className="acoes-fixas" texto={textoDoPrompt(rascunho)} onEditar={() => primeiroCampo.current?.focus()} />
    </div>
  );
}
