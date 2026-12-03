import { BuscaDemanda } from "../components/BuscaDemanda";
import { Topo } from "../components/Topo";
import { demanda374 } from "../mock/demanda-374";

// O frame tem 8 linhas de exemplo com textos de marcação; ficam assim até haver dados do Integra.
const linhas = Array.from({ length: 8 }, (_, i) => ({
  chave: i,
  numero: "0000",
  objeto: "<Objeto do planejamento>",
  unidade: "<Unidade>",
  situacao: "<Situação>",
}));

// Toda linha leva ao detalhamento da demanda (o único mock é a 374).
const demandas = new Set([demanda374.id]);
function buscar(numero: number) {
  if (!demandas.has(numero)) return false;
  window.location.hash = "#/";
  return true;
}

// Frame "audit-list-large" (nó 187:2113).
export function ListaAuditoriasPage() {
  return (
    <div className="pagina-lista">
      <Topo />
      <main className="auditorias">
        <div className="auditorias-topo">
          <h1 className="lista-titulo">Auditorias</h1>
          <BuscaDemanda onBuscar={buscar} />
        </div>
        <ul className="auditorias-lista">
          {linhas.map((l) => (
            <li key={l.chave}>
              <a className="auditoria" href="#/">
                <span className="auditoria-numero">{l.numero}</span>
                <span className="auditoria-objeto">{l.objeto}</span>
                <span>{l.unidade}</span>
                <span>{l.situacao}</span>
              </a>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
