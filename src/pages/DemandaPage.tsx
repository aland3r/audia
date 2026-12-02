import { useState } from "react";
import { DemandaCabecalho } from "../components/DemandaCabecalho";
import { DemandaMenu } from "../components/DemandaMenu";
import { PromptDetalhe } from "../components/PromptDetalhe";
import { demanda374, promptsDaDemanda } from "../mock/demanda-374";

// Frame "audit-large" (Figma AUDIA v1.0, nó 86:141).
export function DemandaPage() {
  const [selecionado, setSelecionado] = useState(promptsDaDemanda[0].id);
  const prompt = promptsDaDemanda.find((p) => p.id === selecionado)!;

  return (
    <div className="pagina">
      <div className="barra">
        <span className="marca">AUDIA</span>
        <button className="botao-menu" aria-label="Abrir menu">
          <svg width="40" height="18" viewBox="0 0 40 18" fill="none" aria-hidden="true">
            <path d="M0 1H40M0 17H40" stroke="#000" strokeWidth="2" />
          </svg>
        </button>
      </div>

      <DemandaCabecalho demanda={demanda374} />

      <div className="corpo">
        <div className="corpo-interno">
          <aside className="coluna-menu">
            <DemandaMenu prompts={promptsDaDemanda} selecionado={selecionado} onSelecionar={setSelecionado} />
          </aside>
          <main className="coluna-conteudo">
            <PromptDetalhe prompt={prompt} />
          </main>
        </div>
      </div>
    </div>
  );
}
