import { useState } from "react";
import { Topo } from "../components/Topo";
import { camposDoPrompt, linkDoPrompt } from "../lib/prompt";
import { linkDaDemanda } from "../lib/rotas";
import { demanda374, promptsDaDemanda } from "../mock/demanda-374";
import {
  dataCurta, perguntasPadrao, rotuloDoTipo, vrDe,
  type Agendada, type Avaliacao, type Concluida, type Pergunta, type TipoPergunta,
} from "../mock/avaliacoes";

// Detalhamento da avaliação (sem frame no Figma ainda): mesmo estilo wireframe das outras telas.
export function AvaliacaoPage({ avaliacao }: { avaliacao: Avaliacao }) {
  const a = avaliacao;
  return (
    <div className="pagina-lista">
      <Topo />
      <main className="detalhe av-detalhe">
        <a className="av-voltar" href="#/avaliacoes">← Avaliações</a>
        <h1 className="detalhe-titulo av-titulo">
          <span className="detalhe-id">
            <span className="label">Avaliação</span>
            <span className="detalhe-num">{a.prompt.id}</span>
          </span>
          <span className="detalhe-nome">{a.prompt.nome}</span>
        </h1>
        <dl className="av-meta">
          <div><dt className="label">Situação</dt><dd><span className={`av-situacao ${a.situacao}`}>{a.situacao === "concluida" ? "Concluída" : "Agendada"}</span></dd></div>
          <div><dt className="label">Demanda</dt><dd><a href={linkDaDemanda(a.demandaId)}>{a.demandaId} · {demanda374.titulo}</a></dd></div>
          <div><dt className="label">Auditor</dt><dd>{a.auditor}</dd></div>
          <div><dt className="label">Unidade</dt><dd>{a.unidade}</dd></div>
          <div><dt className="label">Data</dt><dd>{a.situacao === "concluida" ? `${dataCurta(a.dataHora)} às ${a.dataHora.slice(11)}` : `${dataCurta(a.data)} às ${a.hora}`}</dd></div>
        </dl>
        {a.situacao === "concluida" ? <DetalheConcluida a={a} /> : <DetalheAgendada a={a} />}
      </main>
    </div>
  );
}

function Nota({ rotulo, valor }: { rotulo: string; valor: number }) {
  return (
    <div className="av-nota">
      <dt>{rotulo}</dt>
      <dd>
        <span className="card-av-barra" aria-hidden="true"><span className="card-av-barra-nota" style={{ width: `${valor * 20}%` }} /></span>
        <strong>{valor}/5</strong>
      </dd>
    </div>
  );
}

function DetalheConcluida({ a }: { a: Concluida }) {
  const contagem = (["VR", "VI", "I", "F"] as const).map((n) => [n, a.documentos.filter((d) => d.notaResumo === n).length] as const);
  return (
    <>
      <section className="bloco">
        <h2 className="label">Notas</h2>
        <dl className="av-notas">
          <Nota rotulo="Restrições do prompt" valor={a.restricoes} />
          <Nota rotulo="Corretude das informações" valor={a.corretude} />
          <Nota rotulo="Legibilidade" valor={a.legibilidade} />
        </dl>
      </section>

      <section className="bloco">
        <h2 className="label">Comentários gerais</h2>
        <p>{a.comentario || "Sem comentário."}</p>
      </section>

      <section className="bloco">
        <h2 className="label">Documentos retornados ({a.documentos.length})</h2>
        <p className="av-contagem">
          {vrDe(a.documentos)} de {a.documentos.length} marcados VR ·{" "}
          {contagem.filter(([, q]) => q > 0).map(([n, q]) => `${q} ${n}`).join(", ")}
        </p>
        <p className="av-legenda">VR = válido e relevante · VI = válido, mas irrelevante · I = irrelevante</p>
        <ol className="av-docs">
          {a.documentos.map((d, i) => (
            <li key={i} className="av-doc">
              <span className="av-doc-nota" title="Nota do documento">{d.notaResumo}</span>
              <div className="av-doc-texto">
                <p>{d.resumo}</p>
                {d.url && <a href={d.url} target="_blank" rel="noreferrer">{d.url}</a>}
                {d.notaLink !== d.notaResumo && <p className="av-doc-obs">Nota do link: {d.notaLink}</p>}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="bloco">
        <h2 className="label">Contexto da execução</h2>
        <dl className="av-contexto">
          {Object.entries(a.metadados).map(([k, v]) => (
            <div key={k}><dt>[{k}]</dt><dd>{v}</dd></div>
          ))}
          <div><dt>Metadados preenchidos pela IA</dt><dd>{a.preenchidoViaIa ? "Sim" : "Não"}</dd></div>
          <div><dt>Documentos anexados</dt><dd>{a.anexos.length ? a.anexos.join(", ") : "Nenhum"}</dd></div>
        </dl>
      </section>

      <section className="av-prompt-avaliado">
        <div className="av-secao-topo">
          <h2 className="avaliacoes-titulo">Prompt avaliado</h2>
          <a href={linkDoPrompt(a.prompt.id)}>Ver versão atual do prompt</a>
        </div>
        <p className="av-nota-versao">Texto como estava em {dataCurta(a.dataHora)}.</p>
        <div className="detalhe-campos">
          {camposDoPrompt.map(({ chave, rotulo }) => (
            <section key={chave} className="bloco">
              <h3 className="label">{rotulo}</h3>
              <p>{a.promptAvaliado[chave]}</p>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}

function DetalheAgendada({ a }: { a: Agendada }) {
  const [promptId, setPromptId] = useState(a.prompt.id);
  const [auditor, setAuditor] = useState(a.auditor);
  const [data, setData] = useState(a.data);
  const [hora, setHora] = useState(a.hora);
  const [perguntas, setPerguntas] = useState<Pergunta[]>(perguntasPadrao);
  const mudar = (id: string, campo: Partial<Pergunta>) => setPerguntas(perguntas.map((p) => (p.id === id ? { ...p, ...campo } : p)));
  const mover = (i: number, passo: number) => {
    const j = i + passo;
    if (j < 0 || j >= perguntas.length) return;
    const nova = [...perguntas];
    [nova[i], nova[j]] = [nova[j], nova[i]];
    setPerguntas(nova);
  };

  return (
    <>
      <section className="bloco">
        <h2 className="label">O que será avaliado</h2>
        <div className="av-form">
          <label>Prompt
            <select value={promptId} onChange={(e) => setPromptId(Number(e.target.value))}>
              {promptsDaDemanda.map((p) => <option key={p.id} value={p.id}>{p.id} · {p.nome}</option>)}
            </select>
          </label>
          <label>Auditor
            <select value={auditor} onChange={(e) => setAuditor(e.target.value)}>
              {demanda374.equipe.map((n) => <option key={n}>{n}</option>)}
            </select>
          </label>
          <label>Data<input type="date" value={data} onChange={(e) => setData(e.target.value)} /></label>
          <label>Hora<input type="time" value={hora} onChange={(e) => setHora(e.target.value)} /></label>
        </div>
        <a className="av-link" href={linkDoPrompt(promptId)}>Ver o prompt {promptId}</a>
      </section>

      <section className="av-perguntas">
        <div className="av-secao-topo">
          <h2 className="avaliacoes-titulo">Perguntas</h2>
          <button className="av-botao-texto" onClick={() => setPerguntas(perguntasPadrao)}>Restaurar padrão</button>
        </div>
        <p className="av-nota-versao">Por padrão, as mesmas perguntas do formulário de avaliação do AUDIA hoje.</p>
        <ol className="av-lista-perguntas">
          {perguntas.map((p, i) => (
            <li key={p.id} className="bloco av-pergunta">
              <span className="av-pergunta-num">{i + 1}</span>
              <div className="av-pergunta-campos">
                <label className="sr-only" htmlFor={`pq-${p.id}`}>Texto da pergunta {i + 1}</label>
                <input id={`pq-${p.id}`} className="av-pergunta-texto" value={p.texto} onChange={(e) => mudar(p.id, { texto: e.target.value })} />
                <label className="av-pergunta-tipo">Resposta
                  <select value={p.tipo} onChange={(e) => mudar(p.id, { tipo: e.target.value as TipoPergunta })}>
                    {(Object.keys(rotuloDoTipo) as TipoPergunta[]).map((t) => <option key={t} value={t}>{rotuloDoTipo[t]}</option>)}
                  </select>
                </label>
              </div>
              <div className="av-pergunta-acoes">
                <button aria-label={`Subir pergunta ${i + 1}`} onClick={() => mover(i, -1)} disabled={i === 0}>↑</button>
                <button aria-label={`Descer pergunta ${i + 1}`} onClick={() => mover(i, 1)} disabled={i === perguntas.length - 1}>↓</button>
                <button aria-label={`Remover pergunta ${i + 1}`} onClick={() => setPerguntas(perguntas.filter((x) => x.id !== p.id))}>Remover</button>
              </div>
            </li>
          ))}
        </ol>
        <button
          className="av-botao"
          onClick={() => setPerguntas([...perguntas, { id: `nova-${Date.now()}`, texto: "Nova pergunta", tipo: "simnao" }])}
        >
          Adicionar pergunta
        </button>
      </section>
    </>
  );
}
