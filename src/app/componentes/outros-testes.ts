import { Component, computed, inject, input } from '@angular/core';
import { TestesService } from '../servicos/testes.service';
import { ChamadaTeste } from './chamada-teste';

@Component({
  selector: 'app-outros-testes',
  imports: [ChamadaTeste],
  template: `
    <section class="area" aria-labelledby="titulo-outros">
      <h2 id="titulo-outros">{{ titulo() }}</h2>
      <div class="grade">
        @for (teste of outros(); track teste.slug) {
          <app-chamada-teste [teste]="teste" />
        }
      </div>
    </section>
  `,
  styles: `
    section {
      padding-block: 3.5rem 0;
    }
    h2 {
      margin: 0 0 2rem;
      font: 800 clamp(1.5rem, 3vw, 2rem) / 1.1 var(--fonte);
      font-stretch: 112%;
    }
    .grade {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
      gap: 3rem 2.5rem;
    }
  `,
})
export class OutrosTestes {
  private readonly testes = inject(TestesService);

  readonly titulo = input('Outros testes');
  /** Teste que fica de fora da lista, por já estar na página. */
  readonly exceto = input.required<string>();

  protected readonly outros = computed(() =>
    this.testes.testes().filter((teste) => teste.slug !== this.exceto()),
  );
}
