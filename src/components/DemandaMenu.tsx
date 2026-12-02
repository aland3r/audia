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
        <p className="menu-prompts-titulo" id="titulo-prompts">Prompts para este planejamento:</p>

        <ul className="prompt-lista" aria-labelledby="titulo-prompts">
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
      </div>
    </nav>
  );
}
