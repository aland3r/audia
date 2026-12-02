import type { ReactNode } from "react";
import { MagnifyingGlass } from "@phosphor-icons/react";
import type { Demanda } from "../types";

function Campo({ rotulo, children, alinharTopo }: { rotulo: string; children: ReactNode; alinharTopo?: boolean }) {
  return (
    <div className={`campo${alinharTopo ? " campo-topo" : ""}`}>
      <dt>{rotulo}</dt>
      <dd>{children}</dd>
    </div>
  );
}

export function DemandaCabecalho({ demanda }: { demanda: Demanda }) {
  return (
    <header className="demanda">
      <div className="demanda-topo">
        <h1 className="demanda-titulo">
          <span className="demanda-id">
            <span className="eyebrow">DEMANDA</span>
            <span className="demanda-numero">{demanda.id}</span>
          </span>
          <span className="demanda-nome">{demanda.titulo}</span>
        </h1>
        <button className="botao-busca" aria-label="Buscar demanda">
          <MagnifyingGlass size={32} color="#343330" />
        </button>
      </div>

      <div className="demanda-meta">
        <dl className="meta-coluna">
          <Campo rotulo="Objetivo" alinharTopo>
            <span className="texto-objetivo">{demanda.objetivo}</span>
          </Campo>
          <Campo rotulo="Função">{demanda.funcao}</Campo>
          <Campo rotulo="Subfunção">{demanda.subfuncao}</Campo>
        </dl>
        <dl className="meta-coluna meta-coluna-direita">
          <Campo rotulo="Tipo"><span className="sem-quebra">{demanda.tipo}</span></Campo>
          <Campo rotulo="Equipe" alinharTopo>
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
