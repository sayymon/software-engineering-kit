# Lacunas de DevOps

Estado: rascunho.

Área de DevOps da spec `lacunas-por-papel`. Entrada: linha "DevOps" da tabela "Lacunas por área", o defeito "Drone duplicado; Kiro IDE em IaC" e o problema 4 (preço) de `docs/registros/reviews/avaliacao-holistica-por-papel.md` (2026-12-04). O preço tem spec própria, `precos-revisao-dos-mecanismos`; aqui ficam o catálogo, a stack e o fluxo de infraestrutura. Referências citadas pela persona: CNCF Landscape, StackShare e AlternativeTo.

## Situação medida (2026-12-04)

Contagens feitas com scripts de leitura sobre `content/pt-BR/tools`, `content/data/tabela`, `content/guide/demandas/infraestrutura.yaml` e o build do site.

- Registro de contêiner e de artefatos: nenhuma categoria. Harbor, Docker Hub, GHCR, Artifactory, Nexus e Quay não aparecem em nota nem em linha de tabela (busca por nome: 0 resultados). A categoria vizinha, "Gerenciadores de pacotes", tem 3 linhas (pnpm, Bun, Poetry).
- CI/CD: 10 notas declaram `ci_cd_deploy` (Jenkins, act, Argo CD, Woodpecker CI, Buildkite, Harness, GitHub Actions, CircleCI, Bitbucket, GitLab) e 13 linhas de tabela estão em "CI-CD e deploy". Faltam Azure Pipelines, Google Cloud Build, TeamCity e Semaphore. A linha `dagger` (`dagger.dev`, "Frameworks de backend") é o framework de injeção de dependência; o motor de pipeline Dagger não existe no catálogo.
- Duplicatas: `drone` ("Drone CI", `content/data/tabela/a.json`) e `drone-ci-cd-e-depl` ("Drone", `e.json`) apontam para o mesmo site. O check `duplicates` compara só o nome normalizado, por isso não pega. Uma varredura por URL normalizada acha 5 pares nas linhas de tabela (Drone, Qodo, Encore, OpenAI Agents SDK, Bedrock AgentCore); a conferência de cada par fica na tarefa D1. O id `flux-ci-cd-e-depl` carrega o sufixo da categoria, sinal de linha criada por geração automática.
- Item fora de lugar: `kiro_ide` declara só `ide_ia` e `agente_codigo`, mas aparece em "Infraestrutura como código" (inclusive no grupo de preço) porque o corpo da nota tem um link para a categoria. `itensDaCategoria` (`site/src/catalog/render/preco.ts`) usa todo link de entrada, não a declaração.
- Stacks: 17 em `content/pt-BR/stacks/`, nenhuma de entrega contínua ou GitOps. Em `content/ids.lock.json` existem `tec_blue_green` e `tec_canary_release`; não há id de GitOps, drift nem change freeze.
- Porte: 485 das 605 notas de ferramenta e 964 das 1068 linhas de tabela declaram os quatro portes (pessoa física, pequena, média, grande). No segmento `devops-infra`, 92 de 93 linhas. O campo não separa nada.
- "Quando NÃO utilizar": 591 das 605 notas têm a seção, com 191 textos distintos. As três linhas de modelo mais comuns aparecem 119, 119 e 114 vezes ("Quando suporte dedicado, SLA ou recursos corporativos forem requisito", "Quando o orçamento precisa ser zero ou o requisito é o máximo de recursos corporativos", "Quando o orçamento é restrito e as faixas mais baratas já resolvem o problema").
- Repositórios: 47 produtos no segmento `repositorios-github`. Nenhuma nota nem linha guarda atividade ou maturidade (último commit, release, mantenedores, estrelas), e não há critério escrito de entrada.
- Fluxo de infraestrutura (`infraestrutura.yaml`, 708 linhas): a raia `inf_pla` é forte (simulação com plano guardado, rollback exercitado, mudança destrutiva com restauração, custo mensal). Depois da implantação, `inf_orq_c7` chama a raia comum `com_mon`, cujo retorno é `feature_validada`. Não há verificação pós-aplicação própria de infraestrutura (nova simulação sem diferença, checagens do recurso), nem detecção recorrente de drift. Drift só aparece no `resumo` do playbook do gate `inf_pla_g1`, como motivo para revisar a simulação.

## Requisitos

### DO1. Registro de contêiner e de artefatos
- THE kit SHALL ter a categoria agnóstica `registro_de_artefatos` (imagens de contêiner, pacotes e binários versionados), com descrição sem citar ferramenta, e o caso de uso de publicar e promover artefatos entre ambientes.
- THE catálogo SHALL ter Harbor, Docker Hub, GitHub Container Registry, JFrog Artifactory, Sonatype Nexus Repository e Quay, cada um com plano em `content/data/precos` ou motivo em `tools/precos/sem-plano.json`, com fonte e data.
- THE categoria SHALL apontar para as técnicas de assinatura de artefato e de varredura de imagem que o catálogo de segurança já tiver, sem copiar o conteúdo.

### DO2. Lacunas de CI/CD
- THE catálogo SHALL ter Azure Pipelines, Google Cloud Build, TeamCity, Semaphore e o motor de pipeline Dagger, na categoria `ci_cd_deploy`, com plano ou motivo, fonte e data.
- THE novo Dagger SHALL ter id que não colida com a linha `dagger` (injeção de dependência), e as duas SHALL ter nome que as distinga na busca.

### DO3. Duplicatas e itens fora de lugar
- THE linhas `drone` e `drone-ci-cd-e-depl` SHALL virar uma só, com redirecionamento do id que sai.
- THE check `duplicates` SHALL comparar também a URL normalizada (host e caminho, sem `www` e sem barra final) entre notas e linhas, com uma lista de exceções justificadas para produtos distintos no mesmo site.
- THE página de categoria e os grupos de preço SHALL listar só o que declara a categoria (`categorias` da nota ou da linha). Link no corpo da nota SHALL continuar como relação, sem virar pertença.
- THE id com sufixo de categoria (`flux-ci-cd-e-depl` e semelhantes) SHALL ser renomeado com redirecionamento.

### DO4. Stack de entrega contínua e GitOps
- THE kit SHALL ter a stack `entrega_continua_gitops`: repositório como fonte de verdade do estado, pipeline de CI que gera e assina o artefato, registro de artefatos, controlador que reconcilia o cluster com o repositório, segredos fora do repositório, política como código e entrega progressiva.
- THE stack SHALL apontar para `tec_blue_green` e `tec_canary_release` e para as categorias de CI/CD, registro de artefatos, IaC, contêineres e segredos, sem repetir o conteúdo delas.
- THE kit SHALL ter as técnicas agnósticas `tec_gitops` e `tec_deteccao_de_drift`, com fonte.
- THE stack SHALL dizer quando NÃO usar GitOps (por exemplo, poucos serviços sem cluster, ou time sem quem opere o controlador), com critério concreto.

### DO5. Porte e "Quando NÃO utilizar" como dado
- THE vocabulário de porte SHALL seguir o registro de decisões (D3: freelance, startup, pequena, média e grande empresa), e não os quatro valores atuais (pessoa física, pequena, média, grande); a unificação do vocabulário é a pendência P6 do registro, a resolver na spec `experiencia-por-papel`. Até lá, o aviso de DO5 conta os valores no vocabulário que estiver vigente.
- THE porte de uma ferramenta SHALL refletir um critério escrito (custo de entrada, esforço de operação, recursos que só fazem sentido em escala) e SHALL NOT ser os quatro portes por padrão.
- THE seção "Quando NÃO utilizar" SHALL trazer pelo menos um motivo específico da ferramenta (limite técnico, custo que cresce com a escala, dependência de fornecedor, alternativa melhor num cenário nomeado).
- THE check `estilo` (ou um check novo) SHALL avisar quando a seção só tiver as linhas de modelo e quando o porte tiver os quatro valores sem justificativa. O aviso SHALL valer primeiro para as categorias de DevOps (CI/CD, IaC, contêineres, registro de artefatos, segredos) e depois crescer (decidido em 2026-12-05, lote D19, decisão 5).

### DO6. Critério de entrada para repositórios
- THE kit SHALL ter um critério escrito para entrar repositório no catálogo: licença declarada, atividade nos últimos 12 meses (commit ou release), e pelo menos um entre mais de um mantenedor, organização responsável ou uso citado por fonte independente. Exceção: repositório citado por fluxo, stack ou guia.
- THE linha de repositório SHALL guardar os fatos do critério (último commit ou release, licença, mantenedor) com fonte e data, ou "não verificado".
- THE 47 repositórios atuais SHALL ser conferidos contra o critério; quem não passar sai com redirecionamento ou fica marcado para revisão.

### DO7. Verificação pós-aplicação e drift no fluxo de infraestrutura
- THE fluxo `infraestrutura` SHALL ter, depois da implantação, uma tarefa de verificação pós-aplicação: nova simulação que não mostra diferença, checagem do recurso alterado (saúde, acesso, permissões) e comparação com o que o plano previu.
- THE fluxo SHALL ter um gate "a simulação depois da aplicação está vazia?", com o caminho de volta pelo rollback já exercitado quando não estiver.
- THE kit SHALL tratar drift como trabalho recorrente: simulação agendada contra o ambiente, alerta quando houver diferença, e a decisão entre trazer a mudança para o código ou desfazê-la, com dono e prazo. Isso entra como raia comum de operação, usada por DevOps e SRE (decidido em 2026-12-05, lote D19, decisão 3), e aponta para `tec_deteccao_de_drift`.
- THE retorno da validação em produção SHALL ter rótulo que sirva a infraestrutura (por exemplo "mudança validada"), sem `feature_validada` no fluxo de infraestrutura.
- THE artefato `plano_de_mudanca` SHALL ganhar o critério de verificação pós-aplicação (o que conferir e o resultado esperado).

## Decisões para o dono

Estado em 2026-12-05, segundo `docs/registros/decisoes-do-dono-2026-12-05.md` (seção 3.3, lote D19): as decisões 3 e 5 estão decididas. As decisões 1, 2 e 4 foram respondidas em 2026-12-30 (D58, D59 e D60). O histórico das opções fica abaixo.

1. Registro de artefatos: uma categoria só (imagens e pacotes) ou duas (registro de contêiner e repositório de artefatos).
   - **Decidido em 2026-12-30 (D58):** uma categoria só.
2. Dagger: id e nome do motor de pipeline (por exemplo `dagger-ci`) e renomear ou não a linha de injeção de dependência.
   - **Decidido em 2026-12-30 (D59):** `dagger-ci`, sem renomear a linha de injeção de dependência.
3. Drift: tarefa dentro do fluxo `infraestrutura` ou raia comum de operação usada também por SRE (modo plantão, change freeze).
   - **Decidido em 2026-12-05 (lote D19):** raia comum de operação, compartilhada por DevOps e SRE.
4. Limiares do critério de repositório: 12 meses de atividade e "mais de um mantenedor" bastam, ou entra número de estrelas.
   - **Decidido em 2026-12-30 (D60):** 12 meses de atividade e mais de um mantenedor, sem estrelas.
5. O aviso de porte e "Quando NÃO utilizar" vale para todo o catálogo de uma vez ou cresce por categoria.
   - **Decidido em 2026-12-05 (lote D19):** começar pelas categorias de DevOps e crescer depois.

## Tarefas

- [x] D1. Linha de base: script de leitura que reproduz as contagens desta seção (categorias, duplicatas por URL, porte, linhas de modelo, repositórios) e conferência dos 5 pares de URL. _DO3, DO5, DO6_ **Feito em** 2026-12-31, com `npm run relatorio:catalogo`. São 612 notas e 1.095 linhas; declaram todos os portes 533 notas e 967 linhas; 596 notas têm "Quando NÃO utilizar", com 210 textos distintos, e as três linhas de modelo mais comuns aparecem 135, 115 e 110 vezes; 51 produtos em repositórios. Dos 5 pares de página repetida restam 2, os dois de propósito.
- [x] D2. Categoria `registro_de_artefatos` e as seis ferramentas, com plano ou motivo, fonte e data; ids travados. _DO1_ **Feito em** 2026-12-30, com preço lido no dia. O caso de uso ficou como variação de `pipelines_de_ci_e_cd`. A página de planos do Quay hospedado abriu sem conteúdo, então só o código aberto tem plano. O guia não tem técnica de assinatura de artefato nem de varredura de imagem para a categoria apontar.
- [x] D3. Azure Pipelines, Google Cloud Build, TeamCity, Semaphore e Dagger em `ci_cd_deploy`, com plano ou motivo, fonte e data. _DO2_ Em 2026-12-29 entraram Azure Pipelines, Google Cloud Build, TeamCity e Semaphore, com preço lido no dia. O Dagger entrou em 2026-12-30 como `dagger-ci` (D59).
- [x] D4. Fundir as duas linhas do Drone, renomear `flux-ci-cd-e-depl`, redirecionamentos; check `duplicates` por URL com lista de exceções e caso plantado no `--self-test`. _DO3_
- [x] D5. Página de categoria e grupos de preço só com quem declara a categoria; conferir no build que `kiro_ide` sai de IaC e que nenhuma categoria perde item declarado. _DO3_
- [x] D6. Técnicas `tec_gitops` e `tec_deteccao_de_drift` e a stack `entrega_continua_gitops`, com "Quando NÃO usar" concreto. _DO4_ **Feito em** 2026-12-30. As técnicas já existiam desde a tarefa D7; a stack tem nove escolhas, e o Argo Rollouts entrou para cobrir a entrega progressiva.
- [x] D7. Verificação pós-aplicação, gate de simulação vazia e tarefa de drift na raia comum de operação (decisão 3, lote D19; a infraestrutura e o SRE a chamam), com RACI (DevOps responsável, SRE consultado), entradas, saídas, perguntas e playbook; retorno da validação renomeado; `plano_de_mudanca` com o critério. `npm run guide:expected` e `relatorio:fluxos` conferidos. _DO7_
- [ ] D8. Critério de repositório escrito no contrato de conteúdo, campos na linha de tabela e conferência dos 47. _DO6_
- [x] D9. Aviso de porte e "Quando NÃO utilizar" de modelo; reescrita das notas de CI/CD, IaC, contêineres, registro e segredos. _DO5_ Em 2026-12-29: 14 notas ganharam motivos próprios e o check `estilo` recusa a volta do texto de modelo nas cinco categorias. O aviso de porte entrou em 2026-12-31, porque o vocabulário único (P6) já estava pronto: o check `estilo` conta as ferramentas de DevOps com todos os portes (17 nesta data) e não falha. As categorias de registro de artefatos entram com a D2.
- [ ] D10. `npm run validate`, `npm run test:area -- conteudo` e `npm run test:area -- flows` verdes; painel do fluxo de infraestrutura conferido no navegador. _todos_

D4 e D5 independem das outras. D7 usa a técnica de D6. D9 espera a decisão 5, já respondida em 2026-12-05 (começa pelas categorias de DevOps). Os planos de preço das ferramentas novas seguem as unidades da spec `precos-revisao-dos-mecanismos` se ela entrar antes.

## Notas da execução (2026-12-29)

- **D4:** o Drone já era uma linha só e o check `duplicates` já comparava a URL (`correcoes-da-avaliacao`, D24). Faltava o id do Flux, que virou `flux-cd` (`flux` já é outro id travado). Linha de tabela não tem página própria, então não há redirecionamento.
- **D5:** só quem declara a categoria aparece na página e nos grupos de preço. Conferido antes: toda nota de ferramenta declara ao menos uma categoria, e nenhuma página fica vazia.
- **D6:** as técnicas `tec_gitops` e `tec_deteccao_de_drift` estão prontas. A stack `entrega_continua_gitops` espera a decisão 1, porque um dos seus lugares é o registro de artefatos.
- **D7:** a conferência é a raia `inf_ver`, entre a implantação e o monitoramento. O drift é a raia comum `com_drf`, chamada pela infraestrutura e pela sustentação de produto, que é onde o SRE opera.
- **Retorno renomeado:** `com_mon` devolve `mudanca_validada` para todas as demandas. O retorno `feature_validada` continua só no fim da própria feature.

## Fora do escopo

- Unidade, comparação e completude de preço: `precos-revisao-dos-mecanismos`.
- Modo plantão, matriz de severidade e change freeze: área de SRE desta spec.
- Varredura de imagem e assinatura de artefato como técnica de segurança: área de segurança desta spec.
