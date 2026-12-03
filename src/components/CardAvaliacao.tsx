import { linkDoPrompt } from "../lib/prompt";
import { nomeDoPrompt, type Avaliacao } from "../mock/avaliacoes";

function Nota({ rotulo, valor }: { rotulo: string; valor: number }) {
  return (
    <div className="nota">
      <dt>{rotulo}</dt>
      <dd>
        <span className="nota-pontos" aria-hidden="true">
          {[1, 2, 3, 4, 5].map((n) => (
            <span key={n} className={n <= valor ? "cheio" : undefined} />
          ))}
        </span>
        <span className="nota-valor">{valor}/5</span>
      </dd>
    </div>
  );
}

// Card da lista de avaliações (frame 191:2451). Duas variantes: feita (minificha) e agendada (data).
export function CardAvaliacao({ a }: { a: Avaliacao }) {
  return (
    <a className={`card-avaliacao ${a.situacao}`} href={linkDoPrompt(a.promptId)}>
      <div className="card-avaliacao-topo">
        <span className="label">{a.situacao === "feita" ? "Avaliada" : "Agendada"}</span>
        <span className="card-avaliacao-demanda">Demanda {a.demandaId}</span>
      </div>

      <div className="card-avaliacao-prompt">
        <span className="card-avaliacao-num">{a.promptId}</span>
        <span className="card-avaliacao-nome">{nomeDoPrompt(a.promptId)}</span>
      </div>

      {a.situacao === "feita" ? (
        <dl className="card-avaliacao-notas">
          <Nota rotulo="Especificidade" valor={a.especificidade} />
          <Nota rotulo="Confiabilidade" valor={a.confiabilidade} />
          <div className="nota">
            <dt>Usaria</dt>
            <dd className="nota-valor">{a.usaria ? "Sim" : "Não"}</dd>
          </div>
        </dl>
      ) : (
        <p className="card-avaliacao-agenda">
          <span className="card-avaliacao-data">{a.data}</span>
          <span>{a.hora}</span>
        </p>
      )}

      <p className="card-avaliacao-rodape">
        <span>{a.avaliador}</span>
        {a.situacao === "feita" && <span>{a.data}</span>}
      </p>
    </a>
  );
}
