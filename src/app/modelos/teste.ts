export interface Opcao {
  texto: string;
  /** Perfil que ganha um ponto quando esta alternativa é marcada. */
  resultado: string;
}

export interface Pergunta {
  texto: string;
  opcoes: Opcao[];
}

export interface Resultado {
  id: string;
  titulo: string;
  texto: string;
  combina: string;
  evite: string;
  /** Desenho em linhas de texto: "#" é uma bolinha pintada e "." é uma vazia. */
  desenho: string[];
}

export interface Teste {
  slug: string;
  titulo: string;
  chamada: string;
  /** Id do resultado cujo desenho representa o teste na página inicial. */
  capa: string;
  perguntas: Pergunta[];
  resultados: Resultado[];
}

/** Para cada pergunta, o índice da alternativa marcada, ou null se ainda está em branco. */
export type Respostas = (number | null)[];

export function letra(indice: number): string {
  return String.fromCharCode(65 + indice);
}
