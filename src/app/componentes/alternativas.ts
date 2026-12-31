import { Component, input, output } from '@angular/core';
import { Opcao, letra } from '../modelos/teste';

/** Lista de alternativas. Clicar em uma pinta a bolinha dela. */
@Component({
  selector: 'app-alternativas',
  template: `
    <ul>
      @for (opcao of opcoes(); track $index) {
        <li>
          <button
            type="button"
            [attr.aria-pressed]="marcada() === $index"
            (click)="marcar.emit($index)"
          >
            <span class="bolinha" aria-hidden="true">{{ letra($index) }}</span>
            {{ opcao.texto }}
          </button>
        </li>
      }
    </ul>
  `,
  styleUrl: './alternativas.css',
})
export class Alternativas {
  readonly opcoes = input.required<Opcao[]>();
  readonly marcada = input<number | null>(null);
  readonly marcar = output<number>();
  protected readonly letra = letra;
}
