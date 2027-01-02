# AGENTS.md

Guia para agentes de IA (Claude Code, OpenCode, Kiro e outros) que trabalham neste repositório.

## O que é o projeto

Software Engineering Kit (repositório `software-engineering-kit`) é o guia de trabalho de quem constrói software na era da IA: fluxos de demanda, catálogo de ferramentas, guias práticos, jornadas e decisão (construir, comprar ou assinar). Leia `.kiro/steering/product.md` (visão de produto) e `docs/produto/prd.md` antes de decidir algo de produto.

## Mapa do repositório

| Caminho | Conteúdo |
|---|---|
| `content/guide/comum.yaml`, `content/guide/catalogos/*.yaml` | `comum.yaml` guarda cabeçalho, `versao` e `ordem_das_demandas`. Os catálogos (papéis, artefatos, variáveis, técnicas, requisitos, ferramentas, fontes e decisor) vivem em `catalogos/` |
| `content/guide/demandas/*.yaml` | Fluxos por demanda (feature, bug, incidente e demais), em raias |
| `content/guide/variantes/*.yaml` | Eixos de variantes: cada opção declara só o que muda no fluxo da demanda |
| `content/pt-BR/**`, `content/en/**` | Conteúdo (pt-BR é a fonte, en é overlay) |
| `content/ids.lock.json` | Ids estáveis dos conceitos |
| `schema/`, `tools/` | Esquemas, validação, build e CLI do guia |
| `site/` | Site estático em Astro |
| `docs/` | Por finalidade, com índice em `docs/README.md`: `produto/`, `arquitetura/` (visão geral, componentes, ADRs, contratos), `operacao/` (como trabalhar no kit, guia de engenharia, publicação) e `registros/` (dívidas técnicas em `docs/registros/dividas-tecnicas.md`) |
| `.kiro/specs/` | Specs por entrega (requirements, design, tasks) |
| `mcp/` | Pacote `sek-mcp`: servidor MCP local que baixa o conteúdo da release (README em inglês em `mcp/README.md`; publicação em `docs/operacao/publicacao.md`) |

## Comandos

```bash
npm ci
npm run validate     # valida conteúdo e esquemas
npm run relatorio:nivel  # referências fora do nível e nomes sem link
npm run relatorio:catalogo # linha de base do catálogo: porte sem distinção, texto de modelo repetido, linhas com a mesma página e repositórios (-- --json)
npm run relatorio:destaques # destaques com e sem critério, por alvo, nível, dono e categoria mais usada nos fluxos (-- --json)
npm run relatorio:editorial # o que falta para cada nota sair de rascunho e o que revisar primeiro (-- --lote <n> ou --json)
npm run relatorio:fluxos # completude dos fluxos de demanda por demanda: objetivo, perguntas-chave, subtarefas, RACI, artefatos, categorias de ferramenta e gates (-- --json)
npm run relatorio:precos # cobertura de preço por segmento e prioridade de pesquisa (-- --ligar liga os permitidos; --seco só conta; -- --mecanismos mede unidade, comparação e completude, com --json)
npm run relatorio:i18n   # o que as páginas en mostram em português: notas sem overlay, textos do guia e chaves de interface (-- --json)
npm test             # Vitest (KIT_TEST_TIMEOUT=<ms> estende o limite de 30 s numa máquina lenta)
npm run build        # gera o site
npm run smoke        # smoke test do build
npm run preview      # serve o build em segundo plano (npm run preview:stop encerra)
npm run format       # formata o código com o Biome
npm run lint         # lint do Biome (a CI roda `biome ci`: formatação e lint, erro falha)
npm run deps         # fronteiras de import (dependency-cruiser), lista erros e avisos
npm run test:browser # Playwright (todas as áreas; medição só com KIT_MEDIR=1)
npm run test:area -- <área> [--unit | --browser]  # testes de uma área; sem área, lista as áreas
npm run guide        # CLI do guia
npm run guide:expected # regera tests/guide/expected/ depois de mudar o guia (formato estável) e mostra o diff
npm run specs        # regenera o índice das specs (.kiro/specs/README.md)
npm run ids:lock     # trava no content/ids.lock.json os ids de notas novas
npm run precos:importar   # lê as APIs oficiais da AWS, da Azure e da GCP (esta exige GCP_BILLING_API_KEY) pelo tools/precos/mapeamento.yaml e compara com os planos (-- --gravar cria só arquivo de produto sem plano; -- --explorar aws|azure|gcp <oferta> <termos separados por |> ajuda a achar a dimensão)
npm run precos:licencas  # licença livre lida no GitHub ou no Hugging Face vira plano gratuito marcado como apoio (tools/precos/licencas.yaml; -- --gravar cria o arquivo)
npm run precos:propor     # lê a página oficial de um SaaS e grava uma proposta em private/ (-- <id>[=<url>] --navegador)
npm run precos:sinais    # sinais de agregadores (PricePulse e VerifiedPricing) em private/sinais-precos.json; só indica onde ler
npm run precos:fila      # fila semanal de produtos para ler na página oficial (frescor, sinais, mais referenciados); `-- --limite N`
npm run precos:relatorio-auto  # junta importação, sinais, fila e propostas no Markdown do PR em private/
npm run precos:frescor    # relatório de idade dos planos por segmento
npm run precos:organizar  # move os arquivos de content/data/precos para o lugar que o layout manda
npm run fontes:links     # abre o link de cada referência de content/guide/catalogos/fontes.yaml e grava private/fontes-links.md (-- --gravar troca só o que mudou de endereço em definitivo)
npm run mcp:local    # prepara o sek-mcp para testar no cliente antes da publicação (cache local, sem rede) e mostra o comando claude mcp add
npm run mcp:variantes  # copia o cálculo das variantes (lib/flows/variantes.ts) para o sek-mcp; um teste falha se a cópia ficar velha
npm run mcp:eval     # eval das descrições do sek-mcp com um modelo Claude, só na máquina do dono (credencial do ambiente; -- --seco só conta tokens)
npm run plugin:eval  # eval das skills do plugin sek com o Claude Code, só na máquina do dono (casos em plugins/sek/evals)
npm run agents:sync  # regenera os agentes a partir de .agents/
npm run skills:update  # atualiza as skills externas do projeto
npm run skills:restore # restaura as versões fixadas no skills-lock.json
```

## Regras do repositório

- Um conceito, uma nota, um tipo. Fluxos, stacks e guias apontam para a nota e nunca copiam o conteúdo.
- Conteúdo abstrato (padrões, fundamentos, técnicas, artefatos, requisitos, categorias, casos de uso) é agnóstico: não cita ferramenta, empresa nem versão. A nota concreta aponta para a abstrata, nunca o contrário, e o check `nivel` do `npm run validate` falha se isso for quebrado. Regra completa em `.kiro/steering/conteudo-agnostico.md`.
- Ferramenta ou linha de tabela nova nasce com plano em `content/data/precos` ou com o motivo em `tools/precos/sem-plano.json`; o `npm run validate` falha sem um dos dois.
- Nota ou técnica nova de Fundamentos entra num grupo de tema em `content/data/temas-fundamentos.json`; o check `temas` do `npm run validate` falha sem isso.
- Dados com fonte e data. O que não foi confirmado fica como "não verificado".
- Texto de `content/` sem travessões e sem emojis (check `estilo` do `npm run validate`).
- Conteúdo nasce em pt-BR. Ids e campos estruturais ficam fora do overlay `en`.
- Arquivos de código levam o cabeçalho SPDX com a licença MIT. Conteúdo é CC BY 4.0.
- Nada de dados pessoais, caminhos absolutos locais, e-mails ou segredos (o check `public-terms` bloqueia).
- Commits e título de PR em Conventional Commits. Merge por squash para `main`.
- Segurança: siga `.kiro/steering/appsec-rules.md` (espelhado em `.claude/rules/`). O gate `.appsec/` roda a cada escrita.
- Testes: rode a área que você mudou (`npm run test:area -- <área>`, mapa em `tests/areas.ts`). Teste novo entra numa área do mapa, senão `tests/areas.test.ts` falha. A suíte completa roda antes do PR.
- Dívida técnica encontrada e não paga vai para `docs/registros/dividas-tecnicas.md`, com data e evidência.
- Trabalho novo segue spec primeiro: `.kiro/specs/<nome>/` com requirements, design e tasks revisados antes do código. Cada spec declara a linha `Estado:` no `requirements.md`, e o índice `.kiro/specs/README.md` é gerado por `npm run specs`.

## Agentes por papel

Cada papel de `papeis` em `content/guide/catalogos/papeis.yaml` com `atuacao_de_agente` diferente de `nao` tem um agente. Stakeholder, times dependentes, gerente de engenharia e pessoa mentorada seguem humanos.

| Papel | Agente | Autonomia | MCPs |
|---|---|---|---|
| PM | `pm` | execução | github, context7 |
| Tech Lead | `tech-lead` | execução | github, context7 |
| Arquiteto | `arquiteto` | execução | context7, github |
| Dev | `dev` | execução | context7, github |
| QA | `qa` | execução | playwright, github, context7 |
| Segurança | `seguranca` | execução | github, context7 |
| SRE | `sre` | execução | github, context7 |
| Engenharia de dados | `engenheiro-de-dados` | execução | context7 |
| Designer | `designer` | execução | playwright |
| Suporte | `suporte` | apoio | github |
| DevOps | `devops` | execução | github, context7 |
| Engenharia de IA | `engenheiro-de-ia` | execução | context7, github |
| RTE | `rte` | apoio | github |
| Mentor | `mentor` | apoio | nenhum |

- **apoio**: somente leitura. Propõe, a pessoa decide e aplica.
- **execução**: edita arquivos e roda comandos (pede confirmação no OpenCode). O resultado passa por review humano.

Definições: fonte em `.agents/roles/*.md`. Geradas em `.claude/agents/`, `.opencode/agents/` e `.kiro/agents/`. Edite só a fonte e rode `npm run agents:sync`. Detalhes em `.agents/README.md`.

## Token do GitHub

O MCP `github` lê `GITHUB_PERSONAL_ACCESS_TOKEN` do ambiente. Mantenha o token fora do repositório.
