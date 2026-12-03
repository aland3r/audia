import { linkDoPrompt } from "../lib/prompt";
import type { Avaliacao } from "../mock/avaliacoes";

// Componente "PromptCard" (variantes concluded e due), frame 192:2615.
export function CardAvaliacao({ a }: { a: Avaliacao }) {
  const conteudo = (
    <>
      <div className="card-av-topo">
        <span>{a.situacao === "concluida" ? "Concluída" : "Agendada"}</span>
        <span className="card-av-data">{a.data}</span>
      </div>
      <div className="card-av-corpo">
        <div className="card-av-prompt">
          <span className="card-av-num">{a.prompt?.id ?? "—"}</span>
          <span className="card-av-nome">{a.prompt?.nome ?? "Prompt a ser definido"}</span>
        </div>
        <dl className="card-av-medidas">
          <div>
            <dt>Utilidade</dt>
            <dd><span className="card-av-chip">{a.utilidade ?? "sem resposta"}</span></dd>
          </div>
          <div>
            <dt>Especificidade</dt>
            <dd><span className="card-av-barra" /></dd>
          </div>
          <div>
            <dt>Confiabilidade</dt>
            <dd><span className="card-av-barra" /></dd>
          </div>
        </dl>
        <div className="card-av-rodape">
          <div className="card-av-pessoa">
            <span>{a.auditor ?? "<Nome do Auditor>"}</span>
            <span>{a.unidade ?? "<Unidade>"}</span>
          </div>
          <div className="card-av-demanda">
            <span className="card-av-demanda-rotulo">Demanda</span>
            <span className="card-av-demanda-num">{a.demandaId ?? "—"}</span>
          </div>
        </div>
      </div>
    </>
  );
  // A concluída abre o prompt avaliado; a agendada ainda não tem prompt.
  return a.prompt ? (
    <a className="card-av" href={linkDoPrompt(a.prompt.id)}>{conteudo}</a>
  ) : (
    <div className="card-av">{conteudo}</div>
  );
}
