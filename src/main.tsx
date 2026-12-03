import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { DemandaPage } from "./pages/DemandaPage";
import { PromptPage } from "./pages/PromptPage";
import { promptsDaDemanda } from "./mock/demanda-374";
import "./styles.css";

// Rotas por hash (funciona no GitHub Pages): #/ = demanda, #/prompt/:id = detalhamento do prompt.
function rotaAtual() {
  const m = window.location.hash.match(/^#\/prompt\/(\d+)/);
  return m ? Number(m[1]) : null;
}

function App() {
  const [promptAberto, setPromptAberto] = useState(rotaAtual);
  const [selecionado, setSelecionado] = useState(promptsDaDemanda[0].id);

  useEffect(() => {
    const mudou = () => setPromptAberto(rotaAtual());
    window.addEventListener("hashchange", mudou);
    return () => window.removeEventListener("hashchange", mudou);
  }, []);

  const prompt = promptAberto != null ? promptsDaDemanda.find((p) => p.id === promptAberto) : undefined;
  useEffect(() => {
    if (prompt) setSelecionado(prompt.id);
  }, [prompt]);

  return prompt ? <PromptPage prompt={prompt} /> : <DemandaPage selecionado={selecionado} onSelecionar={setSelecionado} />;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
