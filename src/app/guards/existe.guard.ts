import { inject } from '@angular/core';
import { CanMatchFn } from '@angular/router';
import { TestesService } from '../servicos/testes.service';

/**
 * Confere o teste (/testes/<slug>) e, quando houver, o resultado
 * (/testes/<slug>/resultado/<id>). Se algum não existe, a rota não combina e o
 * roteador segue para a página "**".
 */
export const existeGuard: CanMatchFn = async (_rota, segmentos) => {
  const testes = inject(TestesService);
  const [, slug, , idResultado] = segmentos.map((segmento) => segmento.path);
  try {
    await testes.carregar();
  } catch {
    // Falha de rede não é "teste inexistente": a página mostra o erro e o botão de tentar de novo.
    return true;
  }
  const teste = testes.porSlug(slug);
  if (!teste) return false;
  return !idResultado || teste.resultados.some(({ id }) => id === idResultado);
};
