import { Component, computed, input } from '@angular/core';

/** Desenho feito com as bolinhas de um cartão-resposta. */
@Component({
  selector: 'app-bolinhas',
  template: `
    <svg [attr.viewBox]="caixa()" aria-hidden="true" [class.pintando]="pintar()">
      @for (bolinha of bolinhas(); track $index) {
        <circle
          [attr.cx]="bolinha.x"
          [attr.cy]="bolinha.y"
          r="0.4"
          [class.cheia]="bolinha.cheia"
          [style.animation-delay.ms]="pintar() ? bolinha.atraso : null"
        />
      }
    </svg>
  `,
  styles: `
    :host {
      display: block;
    }
    svg {
      display: block;
      width: 100%;
      height: auto;
    }
    circle {
      fill: var(--papel);
      stroke: var(--rosa);
      stroke-width: 0.07;
    }
    .cheia {
      fill: var(--caneta);
      stroke: var(--caneta);
    }
    .pintando .cheia {
      animation: pintar 160ms ease-out backwards;
    }
    @keyframes pintar {
      from {
        fill: var(--papel);
        stroke: var(--rosa);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .pintando .cheia {
        animation: none;
      }
    }
  `,
})
export class Bolinhas {
  readonly desenho = input.required<string[]>();
  /** Pinta as bolinhas uma a uma, para revelar o resultado. */
  readonly pintar = input(false);

  protected readonly caixa = computed(
    () => `0 0 ${this.desenho()[0].length} ${this.desenho().length}`,
  );
  protected readonly bolinhas = computed(() => {
    let cheias = 0;
    return this.desenho().flatMap((linha, y) =>
      [...linha].map((marca, x) => {
        const cheia = marca === '#';
        return { x: x + 0.5, y: y + 0.5, cheia, atraso: cheia ? cheias++ * 9 : 0 };
      }),
    );
  });
}
