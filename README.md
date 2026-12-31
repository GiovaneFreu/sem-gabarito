# Sem Gabarito

**[Abrir o site](https://giovanefreu.github.io/sem-gabarito/)**

Site de testes de personalidade de brincadeira, feito em Angular. Tudo parece um cartão-resposta de prova, só que nenhuma resposta está errada.

Projeto feito para o desafio "Criando um Clone do BuzzFeed com Angular", do bootcamp Deal Spring Boot e Angular, da [DIO](https://www.dio.me/). Em vez de copiar o site original, criei nome, visual, perguntas e resultados próprios.

## O que tem no site

- Quatro testes, com seis perguntas e quatro resultados cada
- A primeira pergunta já pode ser respondida na página inicial
- Cartão-resposta ao lado das perguntas, para acompanhar e mudar qualquer resposta
- Página de resultado com endereço próprio, para compartilhar
- Desenhos feitos só com as bolinhas do cartão
- Botão para sortear um teste
- Layout para celular e computador, com navegação por teclado

## Como o resultado é calculado

Cada alternativa vale um ponto para um dos quatro resultados, e ganha o que tiver mais pontos. Se houver empate, vale o que foi marcado por último entre os empatados. A regra está em `src/app/modelos/apuracao.ts`.

## Como rodar

É preciso ter o Node.js instalado (versão 22.22.3 ou mais recente da linha 22, ou 24.15 em diante).

```bash
npm install
npm start
```

O site abre em `http://localhost:4200`.

```bash
npm test        # testes automatizados
npm run build   # versão de produção em dist/
```

## Como criar um teste

Acrescente um item em `public/dados/testes.json`. O primeiro da lista é o destaque da página inicial.

Cada resultado tem um `desenho` de 13 linhas com 13 caracteres: `#` é uma bolinha pintada, e `.` é uma vazia.

## Organização

```
src/app/
├── componentes/   alternativas, cartão-resposta, desenho em bolinhas, cabeçalho e rodapé
├── paginas/       início, teste, resultado e página não encontrada
├── servicos/      carrega os testes e guarda as respostas durante a visita
├── guards/        confere se o teste e o resultado existem antes de abrir a rota
└── modelos/       tipos do teste e cálculo do resultado
```

## Publicação

A cada envio para a `main`, o GitHub Actions roda os testes, gera a versão de produção e publica no GitHub Pages. O passo a passo está em `.github/workflows/pages.yml`.

## Tecnologias

Angular 22 com componentes standalone, signals, rotas sob demanda e os blocos `@if`, `@for` e `@switch`. TypeScript, CSS puro, SVG e Vitest. Fonte Archivo, servida pelo próprio projeto.
