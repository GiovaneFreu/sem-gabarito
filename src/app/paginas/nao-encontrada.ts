import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-nao-encontrada',
  imports: [RouterLink],
  template: `
    <div class="area">
      <h1>Esta página ficou em branco</h1>
      <p>O teste pode ter mudado de nome, ou o endereço foi digitado com algum erro.</p>
      <a class="botao" routerLink="/">Ver os testes</a>
    </div>
  `,
  styles: `
    div {
      padding-block: 4rem;
    }
    p {
      margin: 1rem 0 2rem;
      font-size: 1.125rem;
    }
  `,
})
export class NaoEncontrada {}
