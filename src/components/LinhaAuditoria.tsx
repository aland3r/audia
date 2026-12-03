import { linkDaDemanda } from "../lib/rotas";
import { demanda374 } from "../mock/demanda-374";

// O frame tem linhas de exemplo com textos de marcação; ficam assim até haver dados do Integra.
export const linhasDeExemplo = (n: number) =>
  Array.from({ length: n }, (_, i) => ({
    chave: i,
    numero: "0000",
    objeto: "<Objeto do planejamento>",
    unidade: "<Unidade>",
    situacao: "<Situação>",
  }));

type Linha = ReturnType<typeof linhasDeExemplo>[number];

// Componente "auditListView" (nó 187:2238). Toda linha leva ao detalhamento da demanda (o único mock é a 374).
export function LinhaAuditoria({ linha }: { linha: Linha }) {
  return (
    <a className="auditoria" href={linkDaDemanda(demanda374.id)}>
      <span className="auditoria-numero">{linha.numero}</span>
      <span className="auditoria-objeto">{linha.objeto}</span>
      <span>{linha.unidade}</span>
      <span>{linha.situacao}</span>
    </a>
  );
}
