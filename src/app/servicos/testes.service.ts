import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { Teste } from '../modelos/teste';

export type EstadoCarga = 'carregando' | 'pronto' | 'erro';

@Injectable({ providedIn: 'root' })
export class TestesService {
  private readonly http = inject(HttpClient);
  private requisicao?: Promise<Teste[]>;

  private readonly _testes = signal<Teste[]>([]);
  private readonly _estado = signal<EstadoCarga>('carregando');

  readonly testes = this._testes.asReadonly();
  readonly estado = this._estado.asReadonly();

  /** Busca os testes uma única vez; as próximas chamadas reaproveitam a mesma resposta. */
  carregar(): Promise<Teste[]> {
    this.requisicao ??= this.buscar();
    return this.requisicao;
  }

  porSlug(slug: string): Teste | undefined {
    return this._testes().find((teste) => teste.slug === slug);
  }

  /** Sorteia um teste diferente do atual. */
  sortear(slugAtual?: string): Teste | undefined {
    const outros = this._testes().filter((teste) => teste.slug !== slugAtual);
    return outros[Math.floor(Math.random() * outros.length)];
  }

  private async buscar(): Promise<Teste[]> {
    this._estado.set('carregando');
    try {
      const testes = await firstValueFrom(this.http.get<Teste[]>('dados/testes.json'));
      this._testes.set(testes);
      this._estado.set('pronto');
      return testes;
    } catch (erro) {
      // Libera uma nova tentativa na próxima chamada de carregar().
      this.requisicao = undefined;
      this._estado.set('erro');
      throw erro;
    }
  }
}
