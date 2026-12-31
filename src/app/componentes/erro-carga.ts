import { Component, inject } from '@angular/core';
import { TestesService } from '../servicos/testes.service';

@Component({
  selector: 'app-erro-carga',
  template: `
    <div class="area" role="alert">
      <h1>Os testes não carregaram</h1>
      <p>Confira a conexão e tente de novo.</p>
      <button type="button" class="botao" (click)="tentar()">Tentar de novo</button>
    </div>
  `,
  styles: `
    div {
      padding-block: 4rem;
    }
  `,
})
export class ErroCarga {
  private readonly testes = inject(TestesService);

  protected tentar(): void {
    this.testes.carregar().catch(() => undefined);
  }
}
