import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Alternativas } from '../componentes/alternativas';
import { Bolinhas } from '../componentes/bolinhas';
import { ErroCarga } from '../componentes/erro-carga';
import { OutrosTestes } from '../componentes/outros-testes';
import { Teste } from '../modelos/teste';
import { RespostasService } from '../servicos/respostas.service';
import { TestesService } from '../servicos/testes.service';

@Component({
  selector: 'app-inicio',
  imports: [Alternativas, Bolinhas, ErroCarga, OutrosTestes, RouterLink],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio {
  protected readonly testes = inject(TestesService);
  protected readonly respostas = inject(RespostasService);
  private readonly router = inject(Router);

  protected readonly destaque = computed(() => this.testes.testes()[0]);
  protected readonly desenho = computed(() => {
    const { resultados, capa } = this.destaque();
    return (resultados.find(({ id }) => id === capa) ?? resultados[0]).desenho;
  });

  constructor() {
    // O estado de erro fica no service e aparece no template.
    this.testes.carregar().catch(() => undefined);
  }

  /** A primeira pergunta já vale: marcar aqui abre o teste na segunda. */
  protected comecar(teste: Teste, opcao: number): void {
    this.respostas.marcar(teste, 0, opcao);
    setTimeout(() => this.router.navigate(['/testes', teste.slug]), 300);
  }
}
