<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/imagens/marca/sek-logo-escuro.svg">
  <img src="docs/imagens/marca/sek-logo-claro.svg" alt="SEK" width="320">
</picture>

# Software Engineering Kit

**O que usar, quando usar e como evoluir: um mapa aberto para decisões de engenharia de software e de IA.**
*What to use, when to use it and how to grow: an open map for software and AI engineering decisions.*

### [Abrir o site](https://sayymon.github.io/software-engineering-kit/pt-BR/) · [Open the site (English interface)](https://sayymon.github.io/software-engineering-kit/en/)

[![Ecossistema 3D do kit: ferramentas, técnicas e etapas de fluxo ligadas entre si](docs/imagens/ecossistema-3d.jpg)](https://sayymon.github.io/software-engineering-kit/pt-BR/ecossistema/)

## O que dá para fazer

- **Seguir uma demanda do pedido à entrega.** Vinte fluxos, como [feature](https://sayymon.github.io/software-engineering-kit/pt-BR/flows/feature/), [bug](https://sayymon.github.io/software-engineering-kit/pt-BR/flows/bug/) e [incidente](https://sayymon.github.io/software-engineering-kit/pt-BR/flows/incidente/), com papéis, artefatos e perguntas-chave.
- **Escolher uma ferramenta.** Mais de 600 no [catálogo](https://sayymon.github.io/software-engineering-kit/pt-BR/catalog/), com quando usar, quando evitar, alternativas e preço com fonte e data.
- **Estudar e planejar a carreira.** Fundamentos, [jornadas, competências](https://sayymon.github.io/software-engineering-kit/pt-BR/journeys/) e [certificações](https://sayymon.github.io/software-engineering-kit/pt-BR/certifications/).

![Uma feature percorre o fluxo do kit, do pedido à entrega, e para em três decisões de uma pessoa](docs/imagens/fluxo-feature.gif)

Tudo é ligado entre si: dá para ver as relações no [Ecossistema 3D](https://sayymon.github.io/software-engineering-kit/pt-BR/ecossistema/).

## Use no seu agente de IA

O [`sek-mcp`](mcp/README.md) leva o kit para o Claude Code, o Cursor, o Kiro e outros clientes MCP:

```sh
claude mcp add sek-mcp -- npx -y sek-mcp
```

Depois, peça: "me guie nesta feature pelo Software Engineering Kit".

## Como funciona por dentro

[![Contêineres do kit: o agente, o plugin e o sek-mcp na sua máquina; conteúdo, build, release e site no GitHub](docs/imagens/c4/conteineres.svg)](docs/arquitetura/diagramas-c4.md)

Os [quatro diagramas C4](docs/arquitetura/diagramas-c4.md) mostram o contexto, os contêineres, o `sek-mcp` por dentro e o plugin em uso.

## In English

An open reference kit: 20 demand flows, 600+ tools with trade-offs and sourced prices, fundamentals, stacks, journeys and certifications, all linked together. The interface is in English; most of the content is still in Brazilian Portuguese, and [translations are welcome](CONTRIBUTING.md). Read the [README in English](README.en.md).

## Saiba mais / Learn more

| | |
|---|---|
| Português (completo) | [README.pt-BR.md](README.pt-BR.md) |
| English (full) | [README.en.md](README.en.md) |
| Contribuir / Contributing | [CONTRIBUTING.md](CONTRIBUTING.md) |
| Segurança / Security | [SECURITY.md](SECURITY.md) |
| Licenças / Licenses | [LICENSE](LICENSE) (MIT, code), [LICENSE-CONTENT](LICENSE-CONTENT) (CC BY 4.0, content) |

Se o kit ajudou você, deixe uma estrela: ela ajuda outras pessoas a encontrar o projeto.
