import { useState } from "react";
import { DemandaCabecalho } from "../components/DemandaCabecalho";
import { DemandaMenu } from "../components/DemandaMenu";
import { PromptDetalhe } from "../components/PromptDetalhe";
import { Topo } from "../components/Topo";
import { demanda374, promptsDaDemanda } from "../mock/demanda-374";

const demandas = new Map([[demanda374.id, demanda374]]);

interface Props {
  selecionado: number;
  onSelecionar: (id: number) => void;
}

// Frame "audit-large" (Figma AUDIA v1.0, nó 86:141).
export function DemandaPage({ selecionado, onSelecionar }: Props) {
  const [demanda, setDemanda] = useState(demanda374);
  const prompt = promptsDaDemanda.find((p) => p.id === selecionado) ?? promptsDaDemanda[0];

  function buscar(numero: number) {
    const encontrada = demandas.get(numero);
    if (encontrada) setDemanda(encontrada);
    return !!encontrada;
  }

  return (
    <div className="pagina">
      <Topo />
      <DemandaCabecalho demanda={demanda} onBuscar={buscar} />
      <div className="corpo">
        <div className="corpo-interno">
          <aside className="coluna-menu">
            <DemandaMenu prompts={promptsDaDemanda} selecionado={prompt.id} onSelecionar={onSelecionar} />
          </aside>
          <main className="coluna-conteudo">
            <PromptDetalhe prompt={prompt} />
          </main>
        </div>
      </div>
    </div>
  );
}
