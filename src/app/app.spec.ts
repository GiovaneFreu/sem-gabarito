import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import dados from '../../public/dados/testes.json';
import { routes } from './app.routes';
import { Teste } from './modelos/teste';
import { RespostasService } from './servicos/respostas.service';
import { TestesService } from './servicos/testes.service';

const TESTES = dados as Teste[];
const [PRIMEIRO] = TESTES;

beforeEach(() => {
  TestBed.configureTestingModule({
    providers: [
      provideRouter(routes, withComponentInputBinding()),
      provideHttpClient(),
      provideHttpClientTesting(),
    ],
  });
});

async function carregarTestes() {
  const carga = TestBed.inject(TestesService).carregar();
  TestBed.inject(HttpTestingController).expectOne('dados/testes.json').flush(TESTES);
  await carga;
}

async function abrir(url: string) {
  await carregarTestes();
  const harness = await RouterTestingHarness.create(url);
  await harness.fixture.whenStable();
  return { harness, pagina: harness.routeNativeElement! };
}

describe('Fazer um teste', () => {
  it('passa pelas perguntas na ordem, sem pular nenhuma, até o resultado', async () => {
    const { harness, pagina } = await abrir(`/testes/${PRIMEIRO.slug}`);
    for (const pergunta of PRIMEIRO.perguntas) {
      await vi.waitFor(() =>
        expect(pagina.querySelector('#enunciado')?.textContent).toContain(pergunta.texto),
      );
      expect(pagina.querySelector('.acoes .botao')).toBeNull();
      const banco = pergunta.opcoes.findIndex(({ resultado }) => resultado === 'banco');
      pagina.querySelectorAll<HTMLButtonElement>('app-alternativas button')[banco].click();
      await harness.fixture.whenStable();
    }
    const link = pagina.querySelector('.acoes .botao');
    expect(link?.getAttribute('href')).toBe(`/testes/${PRIMEIRO.slug}/resultado/banco`);
  });

  it('continua da primeira pergunta em branco', async () => {
    const respostas = TestBed.inject(RespostasService);
    respostas.marcar(PRIMEIRO, 0, 1);
    respostas.marcar(PRIMEIRO, 2, 1);
    const { pagina } = await abrir(`/testes/${PRIMEIRO.slug}`);
    expect(pagina.querySelector('#enunciado')?.textContent).toContain(PRIMEIRO.perguntas[1].texto);
  });
});

describe('Resultado', () => {
  it('quem chega por link vê o perfil e o convite para fazer o teste', async () => {
    const { pagina } = await abrir(`/testes/${PRIMEIRO.slug}/resultado/pao`);
    expect(pagina.querySelector('h1')?.textContent).toContain('Fila do pão');
    expect(pagina.querySelector('.contagem')).toBeNull();
    expect(pagina.querySelector('.acoes')?.textContent).toContain('Fazer este teste');
  });

  it('quem respondeu vê a divisão das respostas', async () => {
    const respostas = TestBed.inject(RespostasService);
    PRIMEIRO.perguntas.forEach(({ opcoes }, i) =>
      respostas.marcar(
        PRIMEIRO,
        i,
        opcoes.findIndex(({ resultado }) => resultado === 'pao'),
      ),
    );
    const { pagina } = await abrir(`/testes/${PRIMEIRO.slug}/resultado/pao`);
    expect(pagina.querySelectorAll('.contagem li').length).toBe(4);
    expect(pagina.querySelectorAll('.contagem .cheia').length).toBe(6);
  });

  it.each(['/testes/nao-existe', `/testes/${PRIMEIRO.slug}/resultado/nao-existe`, '/outra'])(
    'mostra a página de erro em %s',
    async (url) => {
      const { pagina } = await abrir(url);
      expect(pagina.querySelector('h1')?.textContent).toContain('ficou em branco');
      expect(TestBed.inject(Router).url).toBe(url);
    },
  );
});

describe('testes.json', () => {
  it.each(TESTES)('$slug está completo', (teste) => {
    const ids = teste.resultados.map(({ id }) => id).sort();
    expect(ids).toContain(teste.capa);
    for (const { opcoes } of teste.perguntas) {
      expect(opcoes.map(({ resultado }) => resultado).sort()).toEqual(ids);
    }
    for (const { desenho } of teste.resultados) {
      expect(desenho.length).toBe(13);
      expect(desenho.every((linha) => /^[#.]{13}$/.test(linha))).toBe(true);
    }
  });

  it('sorteia sempre um teste diferente do atual', async () => {
    await carregarTestes();
    const testes = TestBed.inject(TestesService);
    for (let i = 0; i < 30; i++) {
      expect(testes.sortear(PRIMEIRO.slug)?.slug).not.toBe(PRIMEIRO.slug);
    }
  });
});
