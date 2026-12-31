import { Respostas, Resultado, Teste } from './teste';

export interface Contagem {
  resultado: Resultado;
  pontos: number;
}

/** Quantas respostas cada perfil recebeu, na ordem em que os perfis estão no teste. */
export function contar(teste: Teste, respostas: Respostas): Contagem[] {
  const marcadas = teste.perguntas.map(
    (pergunta, i) => pergunta.opcoes[respostas[i] ?? -1]?.resultado,
  );
  return teste.resultados.map((resultado) => ({
    resultado,
    pontos: marcadas.filter((id) => id === resultado.id).length,
  }));
}

/**
 * Perfil com mais respostas. Se houver empate, vale o que foi marcado por último
 * entre os empatados. Devolve null enquanto houver pergunta em branco.
 */
export function apurar(teste: Teste, respostas: Respostas): Resultado | null {
  if (teste.perguntas.some((_, i) => respostas[i] == null)) return null;

  const contagem = contar(teste, respostas);
  const maximo = Math.max(...contagem.map(({ pontos }) => pontos));
  const empatados = new Set(
    contagem.filter(({ pontos }) => pontos === maximo).map(({ resultado }) => resultado.id),
  );

  for (let i = teste.perguntas.length - 1; i >= 0; i--) {
    const id = teste.perguntas[i].opcoes[respostas[i]!].resultado;
    if (empatados.has(id)) return teste.resultados.find((resultado) => resultado.id === id)!;
  }
  return null;
}
