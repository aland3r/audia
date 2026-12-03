import { CardAvaliacao } from "../components/CardAvaliacao";
import { Topo } from "../components/Topo";
import { avaliacoes } from "../mock/avaliacoes";

// Frame 163 (nó 192:2615): lista de avaliações em cards. Agendadas primeiro, depois as concluídas mais recentes.
export function ListaAvaliacoesPage() {
  return (
    <div className="pagina-lista">
      <Topo />
      <main className="avaliacoes-pagina">
        <h1 className="lista-titulo">Avaliações</h1>
        <p className="avaliacoes-filtro">Aqui é um campo onde devemos colocar um ou outro filtro de avaliações</p>
        <ul className="avaliacoes-grade">
          {avaliacoes.map((a) => (
            <li key={a.id}><CardAvaliacao a={a} /></li>
          ))}
        </ul>
      </main>
    </div>
  );
}
