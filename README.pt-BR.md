# Software Engineering Kit (português)

English: [README.en.md](README.en.md). Visão geral: [README.md](README.md). Site: [sayymon.github.io/software-engineering-kit](https://sayymon.github.io/software-engineering-kit/pt-BR/).

## O que é o kit
Um lugar para consultar e usar como guia nas decisões de engenharia de software e de IA. Reúne ferramentas, fundamentos (padrões, estruturas de dados, algoritmos e licenças), stacks, guias práticos, jornadas, competências e certificações, com navegação entre os termos relacionados. O conteúdo é escrito em português (pt-BR) e recebe uma camada em inglês (`content/en`) ao longo do tempo. O site é estático (Astro, com busca Pagefind).

## Como rodar localmente
Requisito: Node 22.23.4 ou superior.
```bash
npm ci
npm run build:pt-BR                                      # gera o site em português (uns 15 segundos)
KIT_OUT_DIR=./dist-pt-BR npm run preview -- --port 4321   # abre em http://localhost:4321/pt-BR/
npm run preview:stop                                     # para o preview
```
Antes do pull request: `npm run validate`, `npm test`, `npm run build` e `npm run smoke`.

**Para o dia a dia** (adicionar uma nota ou ferramenta, traduzir, testar a geração): [docs/operacao/como-trabalhar-no-kit.md](docs/operacao/como-trabalhar-no-kit.md). **Para editar um fluxo de demanda:** [docs/operacao/guia-de-engenharia.md](docs/operacao/guia-de-engenharia.md).

## Comando do guia
`npm run guide -- <comando>` valida, rastreia e decide a partir do guia em `content/guide/`.
```bash
npm run guide -- validar                      # erros e avisos (--estrito falha também nos avisos)
npm run guide -- rastrear                     # produtores, consumidores e lacunas de cada dado
npm run guide -- rastrear <id>                # só o item pedido
npm run guide -- decidir --objetivo <id> --notas notas.yaml
```
`--yaml` aponta outro guia, `--json` troca o texto por JSON. Códigos de saída: 0 sucesso, 1 problemas encontrados, 2 erro de entrada.

## Estrutura
| Pasta | Conteúdo |
|---|---|
| `content/` | Notas em Markdown (`pt-BR` é a fonte, `en` a tradução), o guia em YAML e os planos de preço |
| `lib/` | O domínio, usado pelo site e pelas ferramentas |
| `site/` | O site em Astro |
| `tools/` | Validação, build, preview, smoke e scripts de manutenção |
| `schema/` | JSON Schemas gerados do código e a semente de ids |
| `docs/` | Produto, arquitetura, operação e registros ([índice](docs/README.md)) |

O código é dividido pelas mesmas áreas do site: `flows` (fluxos de demanda), `catalog` (catálogo), `journeys` (jornadas), `experience` (Home e Ecossistema 3D) e `common` (o que todas usam). Cada área tem uma pasta em `lib/` e outra em `site/src/`, e outra área só usa o que ela publica no `index.ts`. O `npm run validate` confere essas regras. Mais em [visão geral](docs/arquitetura/visao-geral.md) e [mapa de componentes](docs/arquitetura/componentes.md).

## Licenças: o que vale para o quê
| Parte | Licença | Arquivo |
|---|---|---|
| Código (`lib/`, `tools/`, `site/`, testes, workflows) | MIT | `LICENSE` |
| Conteúdo (notas em `content/`, documentação em `docs/` e arquivos de comunidade) | CC BY 4.0 | `LICENSE-CONTENT` |
| Mermaid empacotado em `site/public/vendor/mermaid/` | MIT, com copyright próprio | `site/public/vendor/mermaid/LICENSE` e `THIRD-PARTY-NOTICES.md` |

- **MIT (código):** use, copie, modifique e redistribua, inclusive em produtos comerciais. Mantenha o aviso de copyright e o texto da licença.
- **CC BY 4.0 (conteúdo):** compartilhe e adapte o texto, inclusive para fins comerciais. Dê crédito ao autor, indique o link da licença e informe se houve mudanças.

Atribuição sugerida para o conteúdo: "Software Engineering Kit, de Saymon Silva, licença CC BY 4.0".
O mapeamento por pasta fica em `REUSE.toml`. Arquivos de código novos levam o cabeçalho `SPDX-License-Identifier` com o valor `MIT`. Este texto é informativo e não substitui aconselhamento jurídico.

## Como colaborar
1. Faça um fork ou crie uma branch a partir de `main`.
2. Faça a mudança e rode `npm run validate`, `npm test`, `npm run build` e `npm run smoke`.
3. Abra um Pull Request para `main`, com título no padrão Conventional Commits.
4. Os checks obrigatórios rodam sozinhos: `build-test`, `dependency-review`, `npm-audit`, `codeql`, `secret-scan`, `public-terms`, `reuse` e `actionlint`.
5. O PR precisa da revisão do responsável pelo código (CODEOWNERS: @sayymon). O merge é por squash.

`main` não aceita push direto. Traduções entram como arquivos em `content/en`, como descrito em [CONTRIBUTING.md](CONTRIBUTING.md) e `docs/arquitetura/i18n.md`. Regras de conduta: [CODE_OF_CONDUCT.pt-BR.md](CODE_OF_CONDUCT.pt-BR.md). Vulnerabilidades: [SECURITY.md](SECURITY.md).

## Fluxo de release
Somente o responsável cria releases, com tags SemVer (`vX.Y.Z`) em commits que já estão em `main`. O push da tag dispara o workflow `release`, que confere o autor e a tag, roda validação, testes, build e smoke, cria o GitHub Release com notas geradas e o zip do site, e publica o GitHub Pages a partir da release. Um merge em `main` não publica o site. Detalhes em `docs/operacao/github-pages.md` e `docs/operacao/governanca.md`.
