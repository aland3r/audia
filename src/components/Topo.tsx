import { useCallback, useState } from "react";
import logoTce from "../assets/logo-tce-pr.png";
import { usuarioLogado } from "../mock/demanda-374";
import { MenuLateral } from "./MenuLateral";

// Componente "Header topnav": logo TCE-PR, marca e menu sanduíche (abre o sideMenu).
export function Topo() {
  const [menuAberto, setMenuAberto] = useState(false);
  const fecharMenu = useCallback(() => setMenuAberto(false), []);
  return (
    <>
      <div className="barra">
        <img className="logo" src={logoTce} alt="TCE-PR" width={160} height={61} />
        <a className="marca" href="#/" aria-label="AUDIA, página inicial">AUDIA</a>
        <button className="botao-menu" aria-label="Abrir menu" aria-expanded={menuAberto} onClick={() => setMenuAberto(true)}>
          <svg width="40" height="18" viewBox="0 0 40 18" fill="none" aria-hidden="true">
            <path d="M0 1H40M0 17H40" stroke="#000" strokeWidth="2" />
          </svg>
        </button>
      </div>
      <MenuLateral aberto={menuAberto} usuario={usuarioLogado} onFechar={fecharMenu} />
    </>
  );
}
