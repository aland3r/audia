import type { ReactNode } from "react";
import type { Demanda } from "../types";
import { IconeBusca } from "./Icones";

function Campo({ rotulo, children }: { rotulo: string; children: ReactNode }) {
  return (
    <div className="campo">
      <dt>{rotulo}</dt>
      <dd>{children}</dd>
    </div>
  );
}

export function DemandaCabecalho({ demanda }: { demanda: Demanda }) {
  return (
    <header className="demanda">
      <div className="demanda-topo">
        <div>
          <span className="eyebrow">Demanda</span>
          <h1>
            <span className="demanda-numero">{demanda.id}</span>
            <span className="demanda-nome">{demanda.titulo}</span>
          </h1>
        </div>
        <button className="botao-busca" aria-label="Buscar demanda">
          <IconeBusca />
        </button>
      </div>

      <div className="demanda-meta">
        <dl>
          <Campo rotulo="Objetivo">{demanda.objetivo}</Campo>
          <Campo rotulo="Função">{demanda.funcao}</Campo>
          <Campo rotulo="Subfunção">{demanda.subfuncao}</Campo>
        </dl>
        <dl>
          <Campo rotulo="Tipo">{demanda.tipo}</Campo>
          <Campo rotulo="Equipe">
            <ul className="chips">
              {demanda.equipe.map((nome) => (
                <li key={nome} className="chip">{nome}</li>
              ))}
            </ul>
          </Campo>
        </dl>
      </div>
    </header>
  );
}
