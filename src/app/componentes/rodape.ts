import { Component } from '@angular/core';

@Component({
  selector: 'app-rodape',
  template: `
    <footer class="area">
      <p>
        Os testes são de brincadeira: não medem nada e não guardam as suas respostas. Feito em
        Angular por <a href="https://github.com/GiovaneFreu">Giovane Fréu</a>, como projeto do
        bootcamp Deal Spring Boot e Angular, da DIO.
      </p>
    </footer>
  `,
  styles: `
    footer {
      padding-block: 4.5rem 2.5rem;
    }
    p {
      margin: 0;
      max-width: 44rem;
    }
  `,
})
export class Rodape {}
