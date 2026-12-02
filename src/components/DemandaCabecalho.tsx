import { useId, useState, type ReactNode } from "react";
import { CaretLineDown } from "@phosphor-icons/react";
import { inerte } from "./inerte";
import type { Demanda } from "../types";
import { BuscaDemanda } from "./BuscaDemanda";

function Campo({ rotulo, children, alinharTopo }: { rotulo: string; children: ReactNode; alinharTopo?: boolean }) {
  return (
    <div className={`campo${alinharTopo ? " campo-topo" : ""}`}>
      <dt>{rotulo}</dt>
      <dd>{children}</dd>
    </div>
  );
}

interface Props {
  demanda: Demanda;
  onBuscar: (numero: number) => boolean;
}

// Componente "Frame 48": fechado (Default), hover (Variant3) e aberto (Variant2).
export function DemandaCabecalho({ demanda, onBuscar }: Props) {
  const [aberto, setAberto] = useState(false);
  const idDetalhes = useId();

  return (
    <header className={`demanda${aberto ? " aberta" : ""}`}>
      <div className="demanda-topo">
        <h1 className="demanda-titulo">
          <span className="demanda-id">
            <span className="eyebrow">DEMANDA</span>
            <span className="demanda-numero">{demanda.id}</span>
          </span>
          <span className="demanda-nome">{demanda.titulo}</span>
        </h1>
        <BuscaDemanda onBuscar={onBuscar} />
      </div>

      {/* Máscara: a altura abre e fecha; o conteúdo fica parado e é revelado. */}
      <div className="demanda-mascara" id={idDetalhes} aria-hidden={!aberto} {...inerte(!aberto)}>
        <div className="demanda-mascara-interno">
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
        </div>
      </div>

      <button
        className="demanda-alternar"
        aria-expanded={aberto}
        aria-controls={idDetalhes}
        aria-label={aberto ? "Recolher dados da demanda" : "Mostrar dados da demanda"}
        onClick={() => setAberto(!aberto)}
      >
        <CaretLineDown size={24} color="#343330" className="demanda-seta" />
      </button>
    </header>
  );
}
