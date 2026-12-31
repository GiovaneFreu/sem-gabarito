import { Component, computed, input, output } from '@angular/core';
import { Respostas, Teste, letra } from '../modelos/teste';

/** Cartão-resposta: mostra o que já foi marcado e permite voltar a qualquer pergunta. */
@Component({
  selector: 'app-cartao',
  template: `
    <section aria-label="Cartão-resposta">
      <p class="titulo">Cartão-resposta</p>
      <ol>
        @for (linha of linhas(); track $index) {
          <li>
            <button
              type="button"
              [attr.aria-current]="atual() === $index ? 'step' : null"
              [attr.aria-label]="linha.descricao"
              (click)="ir.emit($index)"
            >
              <span class="numero">{{ $index + 1 }}</span>
              @for (opcao of linha.opcoes; track $index) {
                <span class="bolinha" [class.cheia]="opcao.cheia">{{ opcao.letra }}</span>
              }
            </button>
          </li>
        }
      </ol>
      <p class="resumo">{{ marcadas() }} de {{ linhas().length }} respondidas</p>
    </section>
  `,
  styleUrl: './cartao.css',
})
export class Cartao {
  readonly teste = input.required<Teste>();
  readonly respostas = input.required<Respostas>();
  readonly atual = input<number>();
  readonly ir = output<number>();

  protected readonly marcadas = computed(
    () => this.respostas().filter((resposta) => resposta !== null).length,
  );
  protected readonly linhas = computed(() =>
    this.teste().perguntas.map((pergunta, i) => {
      const marcada = this.respostas()[i];
      return {
        descricao: `Pergunta ${i + 1}, ${marcada === null ? 'em branco' : `marcada ${letra(marcada)}`}`,
        opcoes: pergunta.opcoes.map((_, j) => ({ letra: letra(j), cheia: marcada === j })),
      };
    }),
  );
}
