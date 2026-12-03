import { useState, type FormEvent } from "react";
import { LinhaAuditoria, linhasDeExemplo } from "../components/LinhaAuditoria";
import { Topo } from "../components/Topo";
import { abrirDemanda } from "../lib/rotas";
import { usuarioLogado } from "../mock/demanda-374";

// "Bom dia" / "Boa tarde" / "Boa noite" pela hora local; o nome é o primeiro do usuário logado.
function saudacao() {
  const h = new Date().getHours();
  const periodo = h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite";
  const nome = usuarioLogado.nome.split(" ")[0].toLowerCase();
  return `${periodo}, ${nome.charAt(0).toUpperCase()}${nome.slice(1)}.`;
}

// Frame "home-large" (nó 12:73).
export function HomePage() {
  const [valor, setValor] = useState("");
  const [erro, setErro] = useState("");

  function enviar(e: FormEvent) {
    e.preventDefault();
    if (!valor) return;
    if (!abrirDemanda(Number(valor))) setErro(`Demanda ${valor} não encontrada`);
  }

  return (
    <div className="pagina-lista">
      <Topo />
      <main className="home">
        <div className="home-topo">
          <div className="home-saudacao">
            <h1>{saudacao()}</h1>
            <p>Em qual auditoria você quer trabalhar hoje?</p>
          </div>
          <form className="home-busca" role="search" onSubmit={enviar}>
            <label htmlFor="home-numero">Número de Demanda</label>
            <input
              id="home-numero"
              inputMode="numeric"
              autoComplete="off"
              aria-describedby="home-dica"
              aria-invalid={!!erro}
              value={valor}
              onChange={(e) => {
                setValor(e.target.value.replace(/\D/g, ""));
                setErro("");
              }}
            />
            <p id="home-dica" className={erro ? "home-erro" : undefined} role={erro ? "alert" : undefined}>
              {erro || "Informe o número de demanda do INTEGRA"}
            </p>
          </form>
        </div>
        <section className="home-recentes" aria-labelledby="home-recentes-titulo">
          <h2 id="home-recentes-titulo">Auditorias Recentes</h2>
          <ul className="auditorias-lista home-recentes-lista">
            {linhasDeExemplo(4).map((l) => (
              <li key={l.chave}><LinhaAuditoria linha={l} /></li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
