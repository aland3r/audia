import { useEffect, useRef, useState, type FormEvent } from "react";
import { MagnifyingGlass } from "@phosphor-icons/react";

// Componente "Frame 71": botão redondo (Default) que abre em campo (Variant2).
export function BuscaDemanda({ onBuscar }: { onBuscar: (numero: number) => boolean }) {
  const [aberta, setAberta] = useState(false);
  const [valor, setValor] = useState("");
  const [erro, setErro] = useState("");
  const campo = useRef<HTMLInputElement>(null);
  const caixa = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (aberta) campo.current?.focus();
  }, [aberta]);

  // Fecha ao clicar fora, se o campo estiver vazio.
  useEffect(() => {
    if (!aberta) return;
    const fora = (e: MouseEvent) => {
      if (!caixa.current?.contains(e.target as Node) && !valor) fechar();
    };
    document.addEventListener("mousedown", fora);
    return () => document.removeEventListener("mousedown", fora);
  }, [aberta, valor]);

  function fechar() {
    setAberta(false);
    setValor("");
    setErro("");
  }

  function enviar(e: FormEvent) {
    e.preventDefault();
    if (!aberta) return setAberta(true);
    const numero = Number(valor);
    if (!valor || !Number.isInteger(numero)) return;
    if (onBuscar(numero)) fechar();
    else setErro(`Demanda ${numero} não encontrada`);
  }

  return (
    <form ref={caixa} className={`busca${aberta ? " aberta" : ""}`} role="search" onSubmit={enviar}>
      <button type="submit" className="busca-icone" aria-label={aberta ? "Buscar" : "Buscar demanda por número"}>
        <MagnifyingGlass size={32} color="#343330" />
      </button>
      <input
        ref={campo}
        className="busca-campo"
        inputMode="numeric"
        placeholder="Buscar demanda por número"
        aria-label="Número da demanda"
        aria-invalid={!!erro}
        aria-describedby="busca-erro"
        tabIndex={aberta ? 0 : -1}
        value={valor}
        onChange={(e) => {
          setValor(e.target.value.replace(/\D/g, ""));
          setErro("");
        }}
        onKeyDown={(e) => e.key === "Escape" && fechar()}
      />
      <span id="busca-erro" className="busca-erro" role="status">{erro}</span>
    </form>
  );
}
