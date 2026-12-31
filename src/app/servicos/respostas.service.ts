import { Injectable, signal } from '@angular/core';
import { Respostas, Teste } from '../modelos/teste';

/** Guarda o cartão de cada teste durante a visita, para dar para voltar e mudar uma resposta. */
@Injectable({ providedIn: 'root' })
export class RespostasService {
  private readonly cartoes = signal<Record<string, Respostas>>({});

  de(teste: Teste): Respostas {
    return this.cartoes()[teste.slug] ?? teste.perguntas.map(() => null);
  }

  marcar(teste: Teste, pergunta: number, opcao: number): void {
    const respostas = [...this.de(teste)];
    respostas[pergunta] = opcao;
    this.cartoes.update((cartoes) => ({ ...cartoes, [teste.slug]: respostas }));
  }

  limpar(teste: Teste): void {
    this.cartoes.update((cartoes) => ({
      ...cartoes,
      [teste.slug]: teste.perguntas.map(() => null),
    }));
  }
}
