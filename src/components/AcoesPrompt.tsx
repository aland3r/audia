import { useState } from "react";
import { Copy, PencilSimpleLine, Play } from "@phosphor-icons/react";

interface Props {
  texto: string; // o que o Copiar põe na área de transferência
  editarHref?: string; // o lápis leva ao Detalhamento do Prompt
  onEditar?: () => void;
  className?: string;
}

// Frame 91: Copiar, Executar e Editar.
export function AcoesPrompt({ texto, editarHref, onEditar, className = "" }: Props) {
  const [aviso, setAviso] = useState("");

  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto);
      setAviso("Prompt copiado");
    } catch {
      setAviso("Não foi possível copiar");
    }
    setTimeout(() => setAviso(""), 2000);
  }

  const lapis = <PencilSimpleLine size={32} color="#343330" />;
  return (
    <div className={`acoes ${className}`} role="toolbar" aria-label="Ações do prompt">
      <button className="acao" aria-label="Copiar prompt" onClick={copiar}>
        <Copy size={32} color="#343330" />
      </button>
      <button className="acao" aria-label="Executar prompt">
        <Play size={32} color="#343330" />
      </button>
      {editarHref ? (
        <a className="acao" href={editarHref} aria-label="Editar prompt">{lapis}</a>
      ) : (
        <button className="acao" aria-label="Editar prompt" onClick={onEditar}>{lapis}</button>
      )}
      <span className="sr-only" role="status">{aviso}</span>
    </div>
  );
}
