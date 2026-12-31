import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Cabecalho } from './componentes/cabecalho';
import { Rodape } from './componentes/rodape';
import { TestesService } from './servicos/testes.service';

@Component({
  selector: 'app-root',
  imports: [Cabecalho, Rodape, RouterOutlet],
  template: `
    <app-cabecalho />
    <main id="conteudo" tabindex="-1"><router-outlet /></main>
    <app-rodape />
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      min-height: 100dvh;
    }
    main {
      flex: 1;
      outline: none;
    }
  `,
})
export class App {
  constructor() {
    // O botão de sortear fica em todas as páginas, então os testes carregam já aqui.
    inject(TestesService)
      .carregar()
      .catch(() => undefined);
  }
}
