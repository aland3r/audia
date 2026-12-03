import { useId } from "react";

interface Opcao {
  valor: string;
  rotulo: string;
}

interface Props {
  titulo: string;
  opcoes: Opcao[];
  selecionado: string | null;
  onSelecionar: (valor: string) => void;
}

// Grupo de filtro: label + chips (componente "Frame 95"). Um chip marcado por vez.
export function FiltroGrupo({ titulo, opcoes, selecionado, onSelecionar }: Props) {
  const id = useId();
  return (
    <div className="filtro-grupo" role="group" aria-labelledby={id}>
      <p className="label filtro-titulo" id={id}>{titulo}</p>
      <ul className="filtro-chips">
        {opcoes.map(({ valor, rotulo }) => (
          <li key={valor}>
            <button className="filtro-chip" aria-pressed={valor === selecionado} onClick={() => onSelecionar(valor)}>
              {rotulo}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
