import { useEffect, useRef } from "react";
import { X } from "@phosphor-icons/react";
import { inerte } from "./inerte";
import type { Usuario } from "../types";

// Avaliações ainda não tem tela.
const opcoes = [
  { nome: "Demandas", href: "#/auditorias" },
  { nome: "Prompts", href: "#/prompts" },
  { nome: "Avaliações", href: undefined },
];

interface Props {
  aberto: boolean;
  usuario: Usuario;
  onFechar: () => void;
}

// Frame "overlay" > "sideMenu": painel de 280px que desliza da direita.
export function MenuLateral({ aberto, usuario, onFechar }: Props) {
  const botaoFechar = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!aberto) return;
    botaoFechar.current?.focus();
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && onFechar();
    document.addEventListener("keydown", tecla);
    return () => document.removeEventListener("keydown", tecla);
  }, [aberto, onFechar]);

  return (
    <div className={`overlay${aberto ? " aberto" : ""}`} onClick={onFechar} {...inerte(!aberto)}>
      <nav
        className="menu-lateral"
        aria-label="Menu principal"
        aria-hidden={!aberto}
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={botaoFechar} className="menu-lateral-fechar" aria-label="Fechar menu" onClick={onFechar}>
          <X size={24} color="#ffffff" />
        </button>
        <ul className="menu-lateral-opcoes">
          {opcoes.map(({ nome, href }) => (
            <li key={nome}>
              <a href={href ?? "#"} onClick={(e) => (href ? onFechar() : e.preventDefault())}>{nome}</a>
            </li>
          ))}
        </ul>
        <div className="menu-lateral-usuario">
          <div className="usuario-dados">
            <div className="usuario-identidade">
              <p className="usuario-nome">{usuario.nome}</p>
              <p>{usuario.unidade}</p>
            </div>
            <p className="label">{usuario.papel}</p>
          </div>
          <button className="usuario-sair">Sair</button>
        </div>
      </nav>
    </div>
  );
}
