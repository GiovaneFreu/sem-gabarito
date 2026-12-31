import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Teste } from '../modelos/teste';
import { Bolinhas } from './bolinhas';

@Component({
  selector: 'app-chamada-teste',
  imports: [Bolinhas, RouterLink],
  template: `
    <article>
      <app-bolinhas [desenho]="desenho()" />
      <h3>
        <a [routerLink]="['/testes', teste().slug]">{{ teste().titulo }}</a>
      </h3>
      <p>{{ teste().chamada }}</p>
    </article>
  `,
  styles: `
    article {
      position: relative;
    }
    app-bolinhas {
      max-width: 13rem;
    }
    h3 {
      margin: 1.25rem 0 0;
      font: 800 1.5rem/1.1 var(--fonte);
      font-stretch: 112%;
      text-wrap: balance;
    }
    h3 a {
      text-decoration: none;
    }
    h3 a::after {
      content: '';
      position: absolute;
      inset: 0;
    }
    article:hover h3 a {
      text-decoration: underline;
      text-decoration-thickness: 3px;
      text-underline-offset: 0.15em;
    }
    p {
      margin: 0.5rem 0 0;
    }
  `,
})
export class ChamadaTeste {
  readonly teste = input.required<Teste>();
  protected readonly desenho = computed(() => {
    const { resultados, capa } = this.teste();
    return (resultados.find(({ id }) => id === capa) ?? resultados[0]).desenho;
  });
}
