import { Component, computed, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Bolinhas } from '../componentes/bolinhas';
import { ErroCarga } from '../componentes/erro-carga';
import { OutrosTestes } from '../componentes/outros-testes';
import { apurar, contar } from '../modelos/apuracao';
import { Teste } from '../modelos/teste';
import { RespostasService } from '../servicos/respostas.service';
import { TestesService } from '../servicos/testes.service';

@Component({
  selector: 'app-pagina-resultado',
  imports: [Bolinhas, ErroCarga, OutrosTestes, RouterLink],
  templateUrl: './pagina-resultado.html',
  styleUrl: './pagina-resultado.css',
})
export class PaginaResultado {
  private readonly testes = inject(TestesService);
  private readonly respostas = inject(RespostasService);
  private readonly router = inject(Router);

  /** Preenchidos pelo roteador com /testes/:slug/resultado/:id */
  readonly slug = input.required<string>();
  readonly id = input.required<string>();

  protected readonly teste = computed(() => this.testes.porSlug(this.slug()));
  protected readonly resultado = computed(() =>
    this.teste()?.resultados.find(({ id }) => id === this.id()),
  );

  /** O caractere invisível depois do hífen evita quebrar "roda-gigante" em duas linhas. */
  protected readonly titulo = computed(() => this.resultado()?.titulo.replaceAll('-', '-\u2060'));

  /** Só existe para quem respondeu. Quem chega por um link vê apenas o resultado. */
  protected readonly contagem = computed(() => {
    const teste = this.teste();
    if (!teste) return null;
    const respostas = this.respostas.de(teste);
    if (apurar(teste, respostas)?.id !== this.id()) return null;
    return contar(teste, respostas)
      .sort((a, b) => b.pontos - a.pontos)
      .map(({ resultado, pontos }) => ({
        resultado,
        pontos,
        bolinhas: teste.perguntas.map((_, i) => i < pontos),
      }));
  });

  protected readonly copia = signal<'parada' | 'copiada' | 'falhou'>('parada');
  protected readonly rotuloCopia = computed(
    () =>
      ({
        parada: 'Copiar link do resultado',
        copiada: 'Link copiado',
        falhou: 'Não foi possível copiar',
      })[this.copia()],
  );

  protected async copiarLink(): Promise<void> {
    try {
      await navigator.clipboard.writeText(location.href);
      this.copia.set('copiada');
    } catch {
      this.copia.set('falhou');
    }
  }

  protected refazer(teste: Teste): void {
    this.respostas.limpar(teste);
    this.router.navigate(['/testes', teste.slug]);
  }
}
