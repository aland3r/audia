import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { HomePage } from "./pages/HomePage";
import { DemandaPage } from "./pages/DemandaPage";
import { PromptPage } from "./pages/PromptPage";
import { ListaPromptsPage } from "./pages/ListaPromptsPage";
import { ListaAuditoriasPage } from "./pages/ListaAuditoriasPage";
import { ListaAvaliacoesPage } from "./pages/ListaAvaliacoesPage";
import { AvaliacaoPage } from "./pages/AvaliacaoPage";
import { avaliacoes } from "./mock/avaliacoes";
import { promptsDaDemanda } from "./mock/demanda-374";
import { promptsDoCatalogo } from "./mock/catalogo";
import "./styles.css";

// Rotas por hash (funciona no GitHub Pages):
// #/ = home, #/demanda/:id = detalhamento da demanda, #/auditorias = lista de auditorias,
// #/prompts = lista de prompts, #/avaliacoes = lista de avaliações, #/avaliacao/:id = detalhamento da avaliação, #/prompt/:id = detalhamento do prompt.
const hash = () => window.location.hash;

function App() {
  const [rota, setRota] = useState(hash);
  const [selecionado, setSelecionado] = useState(promptsDaDemanda[0].id);

  useEffect(() => {
    const mudou = () => {
      setRota(hash());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", mudou);
    return () => window.removeEventListener("hashchange", mudou);
  }, []);

  const idPrompt = rota.match(/^#\/prompt\/(\d+)/)?.[1];
  const prompt = idPrompt ? promptsDoCatalogo.find((p) => p.id === Number(idPrompt)) : undefined;
  useEffect(() => {
    // Só os prompts da demanda podem ficar selecionados no menu da demanda.
    if (prompt && promptsDaDemanda.some((p) => p.id === prompt.id)) setSelecionado(prompt.id);
  }, [prompt]);

  const idAvaliacao = rota.match(/^#\/avaliacao\/(\d+)/)?.[1];
  const avaliacao = idAvaliacao ? avaliacoes.find((a) => a.id === Number(idAvaliacao)) : undefined;
  if (avaliacao) return <AvaliacaoPage key={avaliacao.id} avaliacao={avaliacao} />;
  if (prompt) return <PromptPage prompt={prompt} />;
  if (/^#\/prompts\/?(\?|$)/.test(rota)) return <ListaPromptsPage />;
  if (/^#\/auditorias\/?$/.test(rota)) return <ListaAuditoriasPage />;
  if (/^#\/avaliacoes\/?$/.test(rota)) return <ListaAvaliacoesPage />;
  if (/^#\/demanda\/\d+/.test(rota)) return <DemandaPage selecionado={selecionado} onSelecionar={setSelecionado} />;
  return <HomePage />;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
