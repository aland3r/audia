// Objetos do AUDIA (OOUX). Todo objeto tem um identificador fixo.

export interface Demanda {
  id: number; // número da demanda no Integra
  titulo: string;
  objetivo: string;
  tipo: string;
  funcao: string;
  subfuncao: string;
  equipe: string[];
}

export interface Prompt {
  id: number; // opcao_prompt_id: fixo, não editável
  nome: string; // verbo + o quê
  contexto: string;
  objetivo: string;
  fonte: string;
  expectativas: string;
}

export interface Usuario {
  nome: string;
  unidade: string;
  papel: string;
}

// Prompt como aparece no catálogo: com o caminho na hierarquia (só para filtrar).
export interface PromptCatalogo extends Prompt {
  unidade: string; // setor: CAUD, CAGE, COP, 1ª a 6ª ICE
  fase: string;
  etapa: string;
  atividade: string;
  subatividade: string;
}
