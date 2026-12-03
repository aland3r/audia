import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { DemandaPage } from "./pages/DemandaPage";
import { PromptPage } from "./pages/PromptPage";
import { ListaPromptsPage } from "./pages/ListaPromptsPage";
import { ListaAuditoriasPage } from "./pages/ListaAuditoriasPage";
import { promptsDaDemanda } from "./mock/demanda-374";
import { promptsDoCatalogo } from "./mock/catalogo";
import "./styles.css";

// Rotas por hash (funciona no GitHub Pages): #/ = demanda, #/prompts = lista de prompts,
// #/prompt/:id = detalhamento do prompt, #/auditorias = lista de auditorias.
function rotaAtual() {
  const m = window.location.hash.match(/^#\/prompt\/(\d+)/);
  return m ? Number(m[1]) : null;
}
const naLista = () => /^#\/prompts\/?(\?|$)/.test(window.location.hash);
const nasAuditorias = () => /^#\/auditorias\/?$/.test(window.location.hash);

function App() {
  const [promptAberto, setPromptAberto] = useState(rotaAtual);
  const [lista, setLista] = useState(naLista);
  const [auditorias, setAuditorias] = useState(nasAuditorias);
  const [selecionado, setSelecionado] = useState(promptsDaDemanda[0].id);

  useEffect(() => {
    const mudou = () => {
      setPromptAberto(rotaAtual());
      setLista(naLista());
      setAuditorias(nasAuditorias());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", mudou);
    return () => window.removeEventListener("hashchange", mudou);
  }, []);

  const prompt = promptAberto != null ? promptsDoCatalogo.find((p) => p.id === promptAberto) : undefined;
  useEffect(() => {
    // Só os prompts da demanda podem ficar selecionados no menu da demanda.
    if (prompt && promptsDaDemanda.some((p) => p.id === prompt.id)) setSelecionado(prompt.id);
  }, [prompt]);

  if (auditorias) return <ListaAuditoriasPage />;
  if (lista) return <ListaPromptsPage />;
  return prompt ? <PromptPage prompt={prompt} /> : <DemandaPage selecionado={selecionado} onSelecionar={setSelecionado} />;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
