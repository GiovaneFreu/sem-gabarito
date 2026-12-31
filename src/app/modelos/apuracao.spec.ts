import { apurar, contar } from './apuracao';
import { Resultado, Teste } from './teste';

const perfil = (id: string) => ({ id, titulo: id }) as Resultado;
const opcoes = ['a', 'b', 'c'].map((resultado) => ({ texto: resultado, resultado }));
const TESTE = {
  slug: 'exemplo',
  perguntas: Array.from({ length: 4 }, () => ({ texto: '', opcoes })),
  resultados: [perfil('a'), perfil('b'), perfil('c')],
} as unknown as Teste;

describe('apurar', () => {
  it('espera o cartão ficar completo', () => {
    expect(apurar(TESTE, [0, 0, null, 0])).toBeNull();
    expect(apurar(TESTE, [])).toBeNull();
  });

  it('escolhe o perfil com mais respostas', () => {
    expect(apurar(TESTE, [1, 1, 0, 2])?.id).toBe('b');
  });

  it('no empate, vale o que foi marcado por último entre os empatados', () => {
    expect(apurar(TESTE, [0, 1, 0, 1])?.id).toBe('b');
    expect(apurar(TESTE, [1, 0, 1, 0])?.id).toBe('a');
    expect(apurar(TESTE, [0, 0, 1, 1])?.id).toBe('b');
  });

  it('conta as respostas de cada perfil', () => {
    expect(contar(TESTE, [0, 0, 2, null]).map(({ pontos }) => pontos)).toEqual([2, 0, 1]);
  });
});
