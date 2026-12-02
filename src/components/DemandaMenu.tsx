import { useState } from "react";
import { Books, LightbulbFilament, Lightning, TreeStructure } from "@phosphor-icons/react";
import type { Prompt } from "../types";

const secoes = [
  { nome: "Materiais", Icone: Books },
  { nome: "Riscos", Icone: LightbulbFilament },
  { nome: "Questões", Icone: Lightning },
  { nome: "Artefatos", Icone: TreeStructure },
];

interface Props {
  prompts: Prompt[];
  selecionado: number;
  onSelecionar: (id: number) => void;
}

export function DemandaMenu({ prompts, selecionado, onSelecionar }: Props) {
  const [aberto, setAberto] = useState(true);
  return (
    <nav className="menu" aria-label="Seções da demanda">
      <ul className="menu-secoes">
        {secoes.map(({ nome, Icone }) => (
          <li key={nome}>
            <button className="menu-item">
              <Icone size={32} color="#343330" />
              <span>{nome}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="menu-prompts">
        <button
          className="menu-prompts-toggle"
          aria-expanded={aberto}
          aria-controls="lista-prompts"
          onClick={() => setAberto(!aberto)}
        >
          Prompts para esta demanda
          <svg width="18" height="9" viewBox="0 0 18 9" fill="none" aria-hidden="true">
            <path d="M0.5 0.5L9 8L17.5 0.5" stroke="#000" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {aberto && (
          <ul id="lista-prompts" className="prompt-lista">
            {prompts.map((p) => (
              <li key={p.id}>
                <button
                  className="prompt"
                  aria-current={p.id === selecionado ? "true" : undefined}
                  onClick={() => onSelecionar(p.id)}
                >
                  <span className="prompt-id">{p.id}</span>
                  <span className="prompt-nome">{p.nome}</span>
                  <span className="prompt-alca" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </nav>
  );
}
