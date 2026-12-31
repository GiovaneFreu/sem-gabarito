import { inject } from '@angular/core';
import { ResolveFn, Routes } from '@angular/router';
import { existeGuard } from './guards/existe.guard';
import { TestesService } from './servicos/testes.service';

const NOME = 'Sem Gabarito';

const tituloDoTeste: ResolveFn<string> = ({ paramMap }) => {
  const teste = inject(TestesService).porSlug(paramMap.get('slug') ?? '');
  const resultado = teste?.resultados.find(({ id }) => id === paramMap.get('id'));
  return [resultado?.titulo, teste?.titulo, NOME].filter(Boolean).join(' | ');
};

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: `${NOME}: testes em que nenhuma resposta está errada`,
    loadComponent: () => import('./paginas/inicio').then((m) => m.Inicio),
  },
  {
    path: 'testes/:slug',
    pathMatch: 'full',
    canMatch: [existeGuard],
    title: tituloDoTeste,
    loadComponent: () => import('./paginas/pagina-teste').then((m) => m.PaginaTeste),
  },
  {
    path: 'testes/:slug/resultado/:id',
    canMatch: [existeGuard],
    title: tituloDoTeste,
    loadComponent: () => import('./paginas/pagina-resultado').then((m) => m.PaginaResultado),
  },
  {
    path: '**',
    title: `Página não encontrada | ${NOME}`,
    loadComponent: () => import('./paginas/nao-encontrada').then((m) => m.NaoEncontrada),
  },
];
