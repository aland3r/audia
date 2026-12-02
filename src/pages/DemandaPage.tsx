import { useCallback, useState } from "react";
import { DemandaCabecalho } from "../components/DemandaCabecalho";
import { DemandaMenu } from "../components/DemandaMenu";
import { MenuLateral } from "../components/MenuLateral";
import { PromptDetalhe } from "../components/PromptDetalhe";
import logoTce from "../assets/logo-tce-pr.png";
import { demanda374, promptsDaDemanda, usuarioLogado } from "../mock/demanda-374";

const demandas = new Map([[demanda374.id, demanda374]]);

// Frame "audit-large" (Figma AUDIA v1.0, nó 86:141).
export function DemandaPage() {
  const [demanda, setDemanda] = useState(demanda374);
  const [selecionado, setSelecionado] = useState(promptsDaDemanda[0].id);
  const [menuAberto, setMenuAberto] = useState(false);
  const prompt = promptsDaDemanda.find((p) => p.id === selecionado)!;
  const fecharMenu = useCallback(() => setMenuAberto(false), []);

  function buscar(numero: number) {
    const encontrada = demandas.get(numero);
    if (encontrada) setDemanda(encontrada);
    return !!encontrada;
  }

  return (
    <div className="pagina">
      <div className="barra">
        <img className="logo" src={logoTce} alt="TCE-PR" width={160} height={61} />
        <span className="marca">AUDIA</span>
        <button
          className="botao-menu"
          aria-label="Abrir menu"
          aria-expanded={menuAberto}
          onClick={() => setMenuAberto(true)}
        >
          <svg width="40" height="18" viewBox="0 0 40 18" fill="none" aria-hidden="true">
            <path d="M0 1H40M0 17H40" stroke="#000" strokeWidth="2" />
          </svg>
        </button>
      </div>

      <DemandaCabecalho demanda={demanda} onBuscar={buscar} />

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

      <MenuLateral aberto={menuAberto} usuario={usuarioLogado} onFechar={fecharMenu} />
    </div>
  );
}
