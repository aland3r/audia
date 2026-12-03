// Mock das avaliações, com os dados do frame 192:2615 (ordem: 3 concluídas, 1 agendada, 1 concluída, 3 agendadas).
export interface Avaliacao {
  id: number;
  situacao: "concluida" | "agendada";
  data: string; // dd/mm/aa
  prompt?: { id: number; nome: string }; // agendada: prompt a ser definido
  utilidade?: "sim" | "não"; // sem valor = "Sem resposta"
  auditor?: string;
  unidade?: string;
  demandaId?: number;
}

const concluida = (id: number): Avaliacao => ({
  id,
  situacao: "concluida",
  data: "25/11/26",
  prompt: { id: 1, nome: "Buscar cursos e materiais de capacitação" },
  utilidade: "sim",
  auditor: "Vitor Hugo Steinke",
  unidade: "CAUD",
  demandaId: 374,
});
const agendada = (id: number): Avaliacao => ({ id, situacao: "agendada", data: "25/11/26" });

export const avaliacoes: Avaliacao[] = [
  concluida(1), concluida(2), concluida(3), agendada(4),
  concluida(5), agendada(6), agendada(7), agendada(8),
];
