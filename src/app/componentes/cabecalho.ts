import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TestesService } from '../servicos/testes.service';

@Component({
  selector: 'app-cabecalho',
  imports: [RouterLink],
  template: `
    <a class="pular" href="#conteudo" (click)="pularParaConteudo($event)">Pular para o conteúdo</a>
    <header class="area">
      <a class="marca" routerLink="/" aria-label="Sem Gabarito, página inicial">
        <svg viewBox="0 0 58 18" width="58" height="18" aria-hidden="true">
          <circle cx="9" cy="9" r="7.500" />
          <circle cx="29" cy="9" r="8.500" class="cheia" />
          <circle cx="49" cy="9" r="7.500" />
        </svg>
        Sem Gabarito
      </a>
      <button type="button" (click)="sortear()" [disabled]="testes.estado() !== 'pronto'">
        Sortear um teste
      </button>
    </header>
  `,
  styles: `
    header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0 1.5rem;
      padding-block: 0.75rem;
    }
    .marca {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      min-height: 2.75rem;
      font: 800 1.25rem/1 var(--fonte);
      font-stretch: 112%;
      text-decoration: none;
    }
    circle {
      fill: var(--papel);
      stroke: var(--rosa-forte);
      stroke-width: 1.5;
    }
    .cheia {
      fill: var(--caneta);
      stroke: none;
    }
    button {
      min-height: 2.75rem;
      padding: 0;
      font: 600 1rem/1 var(--fonte);
      color: inherit;
      background: none;
      border: 0;
      text-decoration: underline;
      text-decoration-thickness: 2px;
      text-underline-offset: 0.3em;
      cursor: pointer;
    }
    button:hover {
      color: var(--caneta);
    }
    .pular {
      position: absolute;
      left: 2rem;
      top: -4rem;
      z-index: 2;
      padding: 0.75rem 1rem;
      font-weight: 600;
      color: var(--papel);
      background: var(--tinta);
    }
    .pular:focus {
      top: 0.5rem;
    }
  `,
})
export class Cabecalho {
  protected readonly testes = inject(TestesService);
  private readonly router = inject(Router);

  protected sortear(): void {
    const slugAtual = this.router.url.split(/[/?#]/)[2];
    const teste = this.testes.sortear(slugAtual);
    if (teste) this.router.navigate(['/testes', teste.slug]);
  }

  /** O <base href> faria "#conteudo" sair da página atual, então o foco é movido aqui. */
  protected pularParaConteudo(evento: Event): void {
    evento.preventDefault();
    document.getElementById('conteudo')?.focus();
  }
}
