import { useEffect, useMemo, useState } from "react";
import { FiltroGrupo } from "../components/FiltroGrupo";
import { Topo } from "../components/Topo";
import { linkDoPrompt } from "../lib/prompt";
import { etapas, fases, promptsDoCatalogo, unidades } from "../mock/catalogo";
import { usuarioLogado } from "../mock/demanda-374";

const TODAS = "Todas";

// A unidade começa marcada pela do usuário logado; se ela não for uma unidade do catálogo, começa na CAUD.
const unidadeInicial = unidades.find((u) => u.nome === usuarioLogado.unidade)?.nome ?? "CAUD";

// Os filtros ficam na URL (#/prompts?unidade=…&fase=…&etapa=…): ao voltar de um prompt, continuam marcados.
function filtrosDaUrl() {
  const q = new URLSearchParams(window.location.hash.split("?")[1] ?? "");
  const unidade = unidades.find((u) => u.nome === q.get("unidade"))?.nome ?? unidadeInicial;
  const fase = fases.find((f) => f === q.get("fase")) ?? TODAS;
  const etapa = etapas.find((e) => e.nome === q.get("etapa") && (fase === TODAS || e.fase === fase))?.nome ?? null;
  return { unidade, fase, etapa };
}

// Frame 119 (seção "Tela de Lista de Prompts", nó 176:1788).
export function ListaPromptsPage() {
  const [inicial] = useState(filtrosDaUrl);
  const [unidade, setUnidade] = useState(inicial.unidade);
  const [fase, setFase] = useState<string>(inicial.fase);
  const [etapa, setEtapa] = useState<string | null>(inicial.etapa);

  useEffect(() => {
    const q = new URLSearchParams({ unidade, fase });
    if (etapa) q.set("etapa", etapa);
    history.replaceState(null, "", `#/prompts?${q}`);
  }, [unidade, fase, etapa]);

  // Etapa depende da fase: com "Todas", aparecem as oito.
  const etapasVisiveis = fase === TODAS ? etapas : etapas.filter((e) => e.fase === fase);

  function escolherFase(valor: string) {
    setFase(valor);
    if (etapa && valor !== TODAS && etapas.find((e) => e.nome === etapa)?.fase !== valor) setEtapa(null);
  }

  const lista = useMemo(
    () =>
      promptsDoCatalogo.filter(
        (p) => p.unidade === unidade && (fase === TODAS || p.fase === fase) && (!etapa || p.etapa === etapa),
      ),
    [unidade, fase, etapa],
  );

  return (
    <div className="pagina-lista">
      <Topo />
      <main className="lista">
        <h1 className="lista-titulo">Prompts</h1>

        <div className="lista-corpo">
          <section className="filtros" aria-labelledby="titulo-filtros">
            <h2 className="filtros-titulo" id="titulo-filtros">Filtros</h2>
            <div className="filtros-conteudo">
              <div className="filtros-grupos">
                <FiltroGrupo
                  titulo="Unidade"
                  opcoes={unidades.map((u) => ({ valor: u.nome, rotulo: u.rotulo }))}
                  selecionado={unidade}
                  onSelecionar={setUnidade}
                />
                <FiltroGrupo
                  titulo="Fase"
                  opcoes={[...fases, TODAS].map((f) => ({ valor: f, rotulo: f }))}
                  selecionado={fase}
                  onSelecionar={escolherFase}
                />
                <FiltroGrupo
                  titulo="Etapa"
                  opcoes={etapasVisiveis.map((e) => ({ valor: e.nome, rotulo: e.rotulo }))}
                  selecionado={etapa}
                  onSelecionar={(valor) => setEtapa(valor === etapa ? null : valor)}
                />
              </div>
              <button className="botao-contorno">Ver prompts excluídos</button>
            </div>
          </section>

          <section className="lista-prompts" aria-label="Prompts encontrados">
            <p className="sr-only" role="status">
              {lista.length === 1 ? "1 prompt" : `${lista.length} prompts`}
            </p>
            {lista.length ? (
              <ul className="prompt-lista lista-prompts-itens">
                {lista.map((p) => (
                  <li key={p.id}>
                    <a className="prompt" href={linkDoPrompt(p.id)}>
                      <span className="prompt-id">{p.id}</span>
                      <span className="prompt-nome">{p.nome}</span>
                      <span className="prompt-alca" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="lista-vazia">Nenhum prompt com esses filtros.</p>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
