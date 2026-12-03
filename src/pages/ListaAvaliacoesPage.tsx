import { CardAvaliacao } from "../components/CardAvaliacao";
import { Topo } from "../components/Topo";
import { avaliacoes } from "../mock/avaliacoes";

// Frame "assessment-list-large" (nó 191:2451).
export function ListaAvaliacoesPage() {
  return (
    <div className="pagina-lista">
      <Topo />
      <main className="avaliacoes-pagina">
        <h1 className="lista-titulo">Avaliações</h1>
        <ul className="avaliacoes-grade">
          {avaliacoes.map((a) => (
            <li key={a.id}><CardAvaliacao a={a} /></li>
          ))}
        </ul>
      </main>
    </div>
  );
}
