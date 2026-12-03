import { demanda374 } from "../mock/demanda-374";

// Demandas com mock (por enquanto só a 374).
export const demandasConhecidas = new Set([demanda374.id]);
export const linkDaDemanda = (id: number) => `#/demanda/${id}`;

// Busca por número: abre a demanda se existir; senão devolve false para a tela mostrar o erro.
export function abrirDemanda(numero: number) {
  if (!demandasConhecidas.has(numero)) return false;
  window.location.hash = linkDaDemanda(numero);
  return true;
}
