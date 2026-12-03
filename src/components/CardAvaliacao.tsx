import { dataCurta, linkDaAvaliacao, vrDe, type Avaliacao } from "../mock/avaliacoes";

// Utilidade = documentos muito relevantes (VR) entre os que o Copilot trouxe.
function utilidade(a: Avaliacao) {
  return a.situacao === "concluida" ? `${vrDe(a.documentos)} de ${a.documentos.length} VR` : "Sem resposta";
}

// Barra da nota (1–5): a parte escura mostra a nota; sem nota, fica só o trilho.
function Barra({ nota }: { nota?: number }) {
  return (
    <span className="card-av-barra" role="img" aria-label={nota ? `${nota} de 5` : "Sem nota"}>
      {nota ? <span className="card-av-barra-nota" style={{ width: `${nota * 20}%` }} /> : null}
    </span>
  );
}

// Componente "PromptCard" (variantes concluded e due), frame 192:2615.
export function CardAvaliacao({ a }: { a: Avaliacao }) {
  const conteudo = (
    <>
      <div className="card-av-topo">
        <span>{a.situacao === "concluida" ? "Concluída" : "Agendada"}</span>
        <span className="card-av-data">{dataCurta(a.situacao === "concluida" ? a.dataHora : a.data)}</span>
      </div>
      <div className="card-av-corpo">
        <div className="card-av-prompt">
          <span className="card-av-num">{a.prompt.id}</span>
          <span className="card-av-nome">{a.prompt.nome}</span>
        </div>
        <dl className="card-av-medidas">
          <div>
            <dt>Utilidade</dt>
            <dd><span className="card-av-chip">{utilidade(a)}</span></dd>
          </div>
          <div>
            <dt>Corretude</dt>
            <dd><Barra nota={a.situacao === "concluida" ? a.corretude : undefined} /></dd>
          </div>
          <div>
            <dt>Restrições</dt>
            <dd><Barra nota={a.situacao === "concluida" ? a.restricoes : undefined} /></dd>
          </div>
        </dl>
        <div className="card-av-rodape">
          <div className="card-av-pessoa">
            <span>{a.auditor}</span>
            <span>{a.unidade}</span>
          </div>
          <div className="card-av-demanda">
            <span className="card-av-demanda-rotulo">Demanda</span>
            <span className="card-av-demanda-num">{a.demandaId}</span>
          </div>
        </div>
      </div>
    </>
  );
  // Abre o detalhamento da avaliação.
  return <a className="card-av" href={linkDaAvaliacao(a.id)}>{conteudo}</a>;
}
