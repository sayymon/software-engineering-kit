# Specs

Índice gerado por `npm run specs` a partir da linha `Estado:` de cada `requirements.md`. Não edite à mão: o `npm run validate` falha quando este arquivo não bate com as specs. O progresso das tarefas aparece no terminal ao rodar `npm run specs`.

Estados: `ativa`, `rascunho`, `pausada`, `concluída`, `superada`, `abandonada`.

## Ativa (9)

| Spec | Detalhe |
|---|---|
| [autoavaliacao-com-ia-local](autoavaliacao-com-ia-local/) | ; em 2026-12-08, depois de quatro protótipos, a direção passou a ser conversa guiada com classificador por similaridade, sem modelo gerativo. |
| [catalogo-data-center-3d](catalogo-data-center-3d/) | desde 2026-12-30. A visita em primeira pessoa foi aprovada pelo dono e publicada na 2.21.0, em 2027-01-01. Faltam a chamada do SEK AI Bot para as salas (3.1 a 3.2b), a medição num celular real, a trava de peso no build e o fechamento (fase 5). |
| [formacao-e-certificacoes](formacao-e-certificacoes/) | desde 2026-12-08, aprovada pelo dono. Levantamento em `docs/registros/pesquisas/formacao-e-certificacoes.md`. |
| [identidade-visual](identidade-visual/) | desde 2026-12-29, a pedido do dono, para a divulgação do kit. |
| [plugin-para-agentes](plugin-para-agentes/) | desde 2026-12-26, aprovada pelo dono. As skills `clarify-demand` e `run-demand` existem e passaram num ensaio de uma execução por caso (18 de 18, em 2026-12-27); faltam a rodada completa dos evals pelo dono (tarefas 3 e 11) e a publicação. |
| [recomendacao-e-selos](recomendacao-e-selos/) | A fase 1 (selos fora da tela) saiu em 2026-12-07; o relatório, os critérios, a lista de revisores e a licença do radar, em 2026-12-29. As tarefas 2.3, 2.4, 3.2, 3.4 e 4.x voltam ao dono. |
| [seo-e-indexacao](seo-e-indexacao/) | desde 2026-12-25, a pedido do dono. Separa o item "SEO" da spec `monetizacao-e-divulgacao`, porque a indexação demora e não depende do patrocínio. |
| [sessao-editorial](sessao-editorial/) | desde 2026-12-29. O relatório, o critério, a trava e o selo existem. A limpeza de `publico` saiu em 2026-12-30. O lote 1, com os fundamentos e as técnicas da jornada Primeiros passos, e o lote 2, com os guias e a demanda Bug da mesma jornada, foram revisados em 2027-01-01, assim como o lote 3, com os erros do registro. Faltam os demais lotes. |
| [simulador-de-demandas](simulador-de-demandas/) | desde 2026-12-29, por ideia do dono, com o design aprovado no mesmo dia (decisões 1 a 12). O registro de feedback é a primeira entrega. A segunda parte de `variantes-e-fluxos-3d`, que vinha antes, já está na `main`. |

## Rascunho (12)

| Spec | Detalhe |
|---|---|
| [acessibilidade-wcag](acessibilidade-wcag/) | proposta de 2026-12-07 pedida pelo dono depois da conversa sobre técnicas e ferramentas para pessoas cegas e surdas (D06 da `correcoes-da-avaliacao`). |
| [afericao-enriquece-kit](afericao-enriquece-kit/) | Aberta em 2026-12-08 pelo dono, depois do teste da ferramenta `assess` do sek-mcp no Claude Code (spec `servidor-mcp`, tarefa 12, PR #232). |
| [artefatos-utilizaveis](artefatos-utilizaveis/) | Aberta em 2026-12-04 a partir da avaliação holística por papel (`docs/registros/reviews/avaliacao-holistica-por-papel.md`, problema 2 e direção 4 do dono). |
| [catalogo-tela-inicial-por-grupos](catalogo-tela-inicial-por-grupos/) |  |
| [competencias-e-cargos](competencias-e-cargos/) | Aberta em 2027-01-01, por ideia do dono, depois da 2.21.0. Espera as decisões 1 a 8 e não começa antes delas. |
| [decisor-no-site](decisor-no-site/) | em 2026-12-01, vindo do backlog (checkpoint 3.12 do guia). Já feito: `content/data/matriz.json` saiu e `lib/decisor.ts` lê o bloco do guia; falta a revisão dos pesos e a decisão sobre o HTML. |
| [estimativa-por-pontos-de-funcao](estimativa-por-pontos-de-funcao/) |  |
| [guia-juridico](guia-juridico/) |  |
| [lacunas-por-papel](lacunas-por-papel/) | Aberta em 2026-12-04 a partir da avaliação por papel (`docs/registros/reviews/avaliacao-holistica-por-papel.md`), para revisão do dono. |
| [monetizacao-e-divulgacao](monetizacao-e-divulgacao/) | planejada para entrar entre as últimas specs, depois de fechadas as demais (decisão do dono em 2026-12-07). Antes, pausada em 2026-12-01: links patrocinados, sistema de patrocínio, SEO, anúncios e o post de divulgação começam depois do sistema de links e patrocínio (decisão do dono). |
| [notificacoes-do-site](notificacoes-do-site/) | ; ideia do dono registrada em 2026-12-08, ainda sem decisões nem design. |
| [renderizador-de-diagramas](renderizador-de-diagramas/) | em 2026-12-02, decidido pelo dono como direção no ADR 0004. Nenhum código foi escrito. |

## Pausada (1)

| Spec | Detalhe |
|---|---|
| [precos-revisao-dos-mecanismos](precos-revisao-dos-mecanismos/) | A fase exploratória terminou em 2026-12-29 (`docs/registros/reviews/precos-exploracao.md`) e espera a revisão do dono sobre a unidade, a completude e o custo à parte. |

## Concluída (43)

| Spec | Detalhe |
|---|---|
| [arquitetura-e-organizacao](arquitetura-e-organizacao/) | em 2026-12-04 (fases 1 a 5, PRs #92 a #131). Aprovada em 2026-12-01 com as quatro decisões do dono. |
| [arrumacao-pos-arquitetura](arrumacao-pos-arquitetura/) | em 2026-12-04 (PRs #137 a #142). Planejada e aprovada em 2026-12-04 a partir da análise final da spec `arquitetura-e-organizacao`, com duas decisões do dono. |
| [atalhos-do-catalogo](atalhos-do-catalogo/) | em 2026-12-10 (aberta em 2026-12-08, aprovada pelo dono); as seis tarefas entraram na #219. |
| [atributos-e-filtros](atributos-e-filtros/) | em 2026-11-29 (PRs #13, #14 e #17). |
| [authorization-techniques](authorization-techniques/) | em 2026-11-28 (PR #12, v2.0.0). |
| [cache-de-conteudo](cache-de-conteudo/) | em 2026-12-10 (ativa desde 2026-12-09, aprovada pelo dono com as quatro recomendações). Aberta em 2026-12-09 pelo dono, depois do PR #244 (kit rodando no Windows), quando a suíte levou cerca de 7 minutos numa máquina com CPU antiga. |
| [cargos-e-carreira](cargos-e-carreira/) | em 2026-12-05 (PRs #155 a #159 e o PR de fechamento). Spec, catálogo de 85 cargos em 11 trilhas, empresas com escada e processo seletivo públicos, roteiro de carreira por trilha e as dez etapas de seleção. Ficam para outras specs: a `jornada_primeiros_passos` (D21, a página da trilha aponta para ela quando existir), o overlay `en` do conteúdo e a revisão das transições de carreira e das etapas por cargo pelo dono, trilha a trilha. Seis decisões do dono tomadas em 2026-12-05 (spec própria, cargo com níveis, empresa declara o cargo, ordem catálogo, empresas, carreira e seleção, cargo como conteúdo de jornadas, competência sem nível novo acima de avançado). Substitui a tarefa 6 da spec `novas-demandas` e recebe os pontos que o registro de decisões de 2026-12-05 da sessão de arquitetura deixou para a "spec de cargos e papéis" (D7, D15, D21 com P3, N1). |
| [catalogo-visual](catalogo-visual/) | em 2026-11-28 (PR #12, v2.0.0). |
| [categorias-de-gestao-e-pessoas](categorias-de-gestao-e-pessoas/) | em 2026-12-07 (PRs #172 a #176 e o de fechamento). Ativa desde 2026-12-07, com as decisões C1 a C4 do dono no design. Nasce da tarefa 11 da spec `novas-demandas` (D7): o dono aprovou as quatro famílias de categorias candidatas (apresentações e propostas, projeto e portfólio, pessoas e times, privacidade) e pediu uma spec própria, porque `expandir-catalogo-ferramentas` está concluída. |
| [certificacoes-jornadas-competencias](certificacoes-jornadas-competencias/) | em 2026-12-29. O desenho mudou num ponto: a ligação usa o campo `certificacoes`, que jornada e competência já tinham, em vez de dois campos novos na certificação (seção "Como foi entregue" do `tasks.md`). |
| [correcoes-da-avaliacao](correcoes-da-avaliacao/) | em 2026-12-08. 23 defeitos corrigidos (#187 a #215) e o D11 fechado sem PR; o lote catálogo não foi feito: D19, D20, D25 e D26 na dívida DT-30, D27 e D28 na `precos-revisao-dos-mecanismos`. Antes: ativa desde 2026-12-07, revisada com o dono (tarefa 1): ordem dos lotes com fluxos primeiro, ritos de programa na demanda `programa` (D29), lote 0 da `sessao-editorial` feito aqui (D01, D02), D11 fechado e D27 reduzido. Reconferência no `defeitos.md`. |
| [engenharia-reversa](engenharia-reversa/) | em 2026-11-30 (PR #18). |
| [estudo-e-projeto-impossivel](estudo-e-projeto-impossivel/) | em 2026-12-10, com as três recomendações do design aprovadas pelo dono. Rascunho do mesmo dia, pedido pelo dono depois de assistir a "Como estudar programação e arquitetura sem esquecer tudo depois!" (canal Renato Augusto, 15/08/2026, 25 min); para revisão do dono. |
| [expandir-catalogo-ferramentas](expandir-catalogo-ferramentas/) | em 2026-11-28 (PR #10, v1.0.0). |
| [experiencia-ecossistema-3d](experiencia-ecossistema-3d/) | em 2026-11-27 (PR #9). Pendências movidas para as dívidas DT-16 (orçamento e quadros) e DT-19 (atalho "Ver no ecossistema" nas notas). |
| [experiencia-fluxos-catalogo](experiencia-fluxos-catalogo/) | em 2026-11-30 (PRs #9 a #20); catálogo da demanda e matriz RACI superados por `fluxo-de-demanda`. Pendências movidas para as dívidas DT-15 (navegador no CI), DT-16 (desempenho) e DT-17 (i18n e arestas). |
| [experiencia-home-imersiva](experiencia-home-imersiva/) | em 2026-11-27 (PR #9) e refeita por `home-cenas-e-mapas`. O orçamento no CI foi para a dívida DT-16. |
| [experiencia-por-papel](experiencia-por-papel/) | em 2026-12-26. Aprovada pelo dono em 2026-12-07 (ver "Decisões do dono em 2026-12-07"). Os filtros por contexto (tarefa 15) seguiram para a spec `passos-por-contexto`. |
| [fluxo-de-demanda](fluxo-de-demanda/) | em 2026-11-30 (PR #20, v2.1.0). Aprovada em 2026-11-29 com todos os diagramas do Requisito 4 e a revisão dos elos das 12 demandas. |
| [fluxos-e-casos-de-uso](fluxos-e-casos-de-uso/) | em 2026-12-04 (PRs #114 a #145), aprovada pelo dono (objetivo no `resumo`, sem campo novo). Substitui o escopo de `conteudo-das-demandas` (as 9 demandas novas passam a ser a Frente A daqui) e entra no lugar do esforço de cobertura de preços, congelada em 76,0% por decisão do dono em 2026-12-03. |
| [glossario-de-engenharia](glossario-de-engenharia/) | em 2026-12-29. Página, API, notas, busca, rótulos com link, dica do painel, primeira menção no texto e catraca de siglas. |
| [hierarquia-de-demandas](hierarquia-de-demandas/) | em 2026-12-07 (PRs #162 a #164), com as decisões do dono (P1 a P5 no design): ligação `orquestra` no nó do pai, programa orquestra projetos e algumas demandas de execução, chips com link no site e entrega junto com a demanda `projeto`. Nasce da tarefa 8 da spec `novas-demandas` (R3C.4); as demandas `projeto` e `programa` (tarefa 9 de lá) já usam o modelo. Ficam fora: o mapa da hierarquia numa página própria (P4, opção B) e o diagrama aninhado, ambos com decisão do dono. |
| [home-cenas-e-mapas](home-cenas-e-mapas/) | em 2026-11-29 (PR #17). |
| [ia-e-carreira-por-papel](ia-e-carreira-por-papel/) | em 2026-12-13 (ativa desde 2026-12-08, pedida e aprovada pelo dono; PR #262). As fontes que não foram lidas ficam na dívida DT-37. |
| [lacunas-do-catalogo-e-fundamentos](lacunas-do-catalogo-e-fundamentos/) | em 2026-12-05 (PR #70). Junta o plano P0 com o mapa P1; Lotes B e C aceitos pelo dono depois da entrega. As referências `tabela:` restantes seguem na dívida DT-27. |
| [novas-demandas](novas-demandas/) | em 2026-12-07 (demandas de proposta a criação de unidade, jornada de freelance e spec filha `categorias-de-gestao-e-pessoas`). Ativa desde 2026-12-05, quando o dono aprovou as candidatas `formacao_de_time`, `criacao_de_unidade` e `sustentacao_de_produto` e a tabela de gates de projeto e programa. Rascunho de 2026-12-04, revisado com o dono no mesmo dia (papéis mentor e mentorado aprovados, conceito de cargo, projeto e programa como demandas orquestradoras). Nenhum conteúdo do guia foi escrito. Nasce da pergunta do dono sobre incluir no kit freelance, startup, consultoria, mentoria e apresentação de projeto ou tecnologia, depois de fechada a spec `fluxos-e-casos-de-uso` (as 12 demandas hoje têm o mesmo molde). |
| [nucleo-do-engenheiro](nucleo-do-engenheiro/) | em 2026-11-28 (PR #12, v2.0.0). |
| [palco-nas-paginas](palco-nas-paginas/) | em 2026-11-29 (PR #17). |
| [passos-por-contexto](passos-por-contexto/) | em 2026-12-29 (regras em todas as demandas, medição final e vocabulário único de porte). O checklist por nível foi para `certificacoes-jornadas-competencias` e o selo de curadoria para `sessao-editorial`. Aberta em 2026-12-09 pelo dono, depois da `guide_demand` do sek-mcp (spec `servidor-mcp`, tarefa 10, PR #234). |
| [porte-guia-typescript](porte-guia-typescript/) | em 2026-11-25 (PR #8). |
| [precos-automatizados](precos-automatizados/) | em 2026-12-13 (ativa desde 2026-12-02, aprovada pelo dono, decisões no design). Nasce da dívida DT-21 e do fecho da spec `precos-refinados`. |
| [precos-refinados](precos-refinados/) | em 2026-12-02 (PRs #50 a #65). Segue na spec precos-automatizados. |
| [rbac](rbac/) | em 2026-11-28 (PR #12, v2.0.0). |
| [referencias-e-concorrentes](referencias-e-concorrentes/) |  |
| [renomeacao-software-engineering-kit](renomeacao-software-engineering-kit/) | em 2026-12-10 (PRs #248 a #253, releases `v2.7.0` e `v2.7.1`, `sek-mcp` no npm). Ativa desde 2026-12-09, quando o dono mandou seguir as etapas 1 e 2 e renomear o repositório no mesmo dia, para publicar o sek-mcp em seguida. |
| [revisao-editorial-agnostica](revisao-editorial-agnostica/) | em 2026-12-07 (tarefas 0 a 11; entre os PRs, #28, #30 a #34, #36 e #38). A exibição dos destaques (requisito 3.6) saiu da tela pela decisão D18 (PR #167), com os dados mantidos; a volta é assunto da spec `recomendacao-e-selos`. A definição dos critérios segue fora do escopo (DT-13). |
| [security-context-catalog](security-context-catalog/) | em 2026-11-28 (PR #12, v2.0.0). Testes estruturais e revisão humana movidos para a dívida DT-18. |
| [seguranca-ofensiva-e-confiavel](seguranca-ofensiva-e-confiavel/) | em 2026-11-30 (PR #19). |
| [servidor-mcp](servidor-mcp/) | em 2026-12-13 a pedido do dono, com a primeira rodada dos evals com modelo na dívida DT-38. Ativa desde 2026-12-08, aprovada pelo dono (pacote `sek-mcp`). Rascunho em 2026-12-03, decidido pelo dono como direção no ADR 0012. Em 2026-12-08 o dono decidiu distribuição (npm, pela release) e idiomas (pt-BR e en), e depois trocou a leitura pela tag por uma cópia local baixada sob demanda, com ferramenta de sincronização, nomes em inglês, uma ferramenta para sugerir enriquecer o kit por issue ou PR e convite para dar estrela no repositório; design e tarefas para revisão. Em 2026-12-08, depois das tarefas 1 a 6, o dono ampliou o escopo: o servidor guia qualquer demanda pelo perfil de quem usa, com dicas de economia, assume papéis para simular ritos, conversas e entrevistas, afere proficiência de forma interativa e ganha uma página no site, ao lado do Ecossistema 3D (escopos 9 a 13). |
| [telas-largas](telas-largas/) | em 2026-12-01 (PR #25, v2.2.0). Aprovada em 2026-11-30 com tipografia fluida, som gerado + rádio e as três melhorias visuais. |
| [temas-de-fundamentos](temas-de-fundamentos/) | em 2027-01-02. Os 11 temas estão na tela e as notas novas entraram nos dois idiomas, nos lotes editoriais até o 18. |
| [testes-por-area](testes-por-area/) | em 2026-11-29 (PR #17). |
| [variantes-e-fluxos-3d](variantes-e-fluxos-3d/) | em 2026-12-30 (ativa desde 2026-12-27, por ideia do dono, decisões 1 a 26). A primeira parte (menu lateral e link compartilhável) está na main desde 2026-12-28; a segunda (variantes por deltas na feature) foi entregue em 2026-12-29. No mesmo dia, bug e mais seis demandas ganharam variantes. A visão 3D saiu na 2.19.0, em 2026-12-30, e virou o padrão das demandas por decisão do dono. As variantes das outras 12 demandas foram analisadas em 2026-12-29. A medição do 3D num celular real fica na dívida DT-46. |

## Superada (3)

| Spec | Detalhe |
|---|---|
| [conteudo-das-demandas](conteudo-das-demandas/) | em 2026-12-03 por `fluxos-e-casos-de-uso` (as 9 demandas novas são a Frente A de lá). |
| [criterios-de-recomendacao](criterios-de-recomendacao/) | em 2026-12-29 por `recomendacao-e-selos`, que assumiu o escopo (D18, D28). As medições e as opções daqui ficam como insumo. |
| [precos-e-planos](precos-e-planos/) | em 2026-12-29 por `precos-refinados` e `precos-automatizados`, que entregaram os planos por produto e o relatório de frescor. O que falta segue em `precos-revisao-dos-mecanismos`. |
