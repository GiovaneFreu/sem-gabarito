import {
  Component,
  DestroyRef,
  ElementRef,
  Injector,
  afterNextRender,
  computed,
  inject,
  input,
  linkedSignal,
  untracked,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Alternativas } from '../componentes/alternativas';
import { Cartao } from '../componentes/cartao';
import { ErroCarga } from '../componentes/erro-carga';
import { apurar } from '../modelos/apuracao';
import { Teste } from '../modelos/teste';
import { RespostasService } from '../servicos/respostas.service';
import { TestesService } from '../servicos/testes.service';

/** Tempo para a pessoa ver a bolinha pintada antes de a próxima pergunta entrar. */
const PAUSA_MS = 350;

@Component({
  selector: 'app-pagina-teste',
  imports: [Alternativas, Cartao, ErroCarga, RouterLink],
  templateUrl: './pagina-teste.html',
  styleUrl: './pagina-teste.css',
})
export class PaginaTeste {
  private readonly testes = inject(TestesService);
  private readonly cartoes = inject(RespostasService);
  private readonly injector = inject(Injector);
  private readonly enunciado = viewChild<ElementRef<HTMLElement>>('enunciado');
  private espera?: ReturnType<typeof setTimeout>;

  /** Preenchido pelo roteador com o :slug da URL. */
  readonly slug = input.required<string>();

  protected readonly teste = computed(() => this.testes.porSlug(this.slug()));
  protected readonly respostas = computed(() => {
    const teste = this.teste();
    return teste ? this.cartoes.de(teste) : [];
  });
  protected readonly resultado = computed(() => {
    const teste = this.teste();
    return teste ? apurar(teste, this.respostas()) : null;
  });

  /** Ao abrir um teste, começa pela primeira pergunta em branco. */
  protected readonly atual = linkedSignal<Teste | undefined, number>({
    source: this.teste,
    // Sem untracked, cada resposta marcada refaria esta conta e pularia perguntas.
    computation: (teste) =>
      teste ? Math.max(0, untracked(() => this.cartoes.de(teste)).indexOf(null)) : 0,
  });
  protected readonly pergunta = computed(() => this.teste()?.perguntas[this.atual()]);

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.espera));
  }

  protected marcar(teste: Teste, opcao: number): void {
    this.cartoes.marcar(teste, this.atual(), opcao);
    clearTimeout(this.espera);
    const proxima = this.proximaEmBranco();
    if (proxima !== -1) this.espera = setTimeout(() => this.ir(proxima), PAUSA_MS);
  }

  protected ir(pergunta: number): void {
    clearTimeout(this.espera);
    this.atual.set(pergunta);
    // Leva o foco para a pergunta nova, para quem usa teclado ou leitor de tela.
    afterNextRender(() => this.enunciado()?.nativeElement.focus(), { injector: this.injector });
  }

  /** Procura a próxima pergunta sem resposta, voltando ao começo quando chega ao fim. */
  private proximaEmBranco(): number {
    const respostas = this.respostas();
    const depois = respostas.indexOf(null, this.atual() + 1);
    return depois !== -1 ? depois : respostas.indexOf(null);
  }
}
