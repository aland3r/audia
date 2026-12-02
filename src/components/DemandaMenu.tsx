import { useState } from "react";
import type { Prompt } from "../types";
import { IconeArtefatos, IconeChevron, IconeMateriais, IconeQuestoes, IconeRiscos } from "./Icones";

const secoes = [
  { nome: "Materiais", Icone: IconeMateriais },
  { nome: "Riscos", Icone: IconeRiscos },
  { nome: "Questões", Icone: IconeQuestoes },
  { nome: "Artefatos", Icone: IconeArtefatos },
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
            <a href="#" onClick={(e) => e.preventDefault()}>
              <Icone />
              <span>{nome}</span>
            </a>
          </li>
        ))}
      </ul>

      <button className="menu-prompts-toggle" aria-expanded={aberto} aria-controls="lista-prompts" onClick={() => setAberto(!aberto)}>
        Prompts para esta demanda
        <IconeChevron />
      </button>

      {aberto && (
        <ul id="lista-prompts" className="prompts">
          {prompts.map((p) => (
            <li key={p.id}>
              <button
                className="prompt-card"
                aria-current={p.id === selecionado ? "true" : undefined}
                onClick={() => onSelecionar(p.id)}
              >
                <span className="prompt-id">{p.id}</span>
                <span className="prompt-nome">{p.nome}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
