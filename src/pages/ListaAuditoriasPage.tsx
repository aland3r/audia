import { BuscaDemanda } from "../components/BuscaDemanda";
import { LinhaAuditoria, linhasDeExemplo } from "../components/LinhaAuditoria";
import { Topo } from "../components/Topo";
import { abrirDemanda } from "../lib/rotas";

// Frame "audit-list-large" (nó 187:2113).
export function ListaAuditoriasPage() {
  return (
    <div className="pagina-lista">
      <Topo />
      <main className="auditorias">
        <div className="auditorias-topo">
          <h1 className="lista-titulo">Auditorias</h1>
          <BuscaDemanda onBuscar={abrirDemanda} />
        </div>
        <ul className="auditorias-lista">
          {linhasDeExemplo(8).map((l) => (
            <li key={l.chave}><LinhaAuditoria linha={l} /></li>
          ))}
        </ul>
      </main>
    </div>
  );
}
