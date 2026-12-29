# Requirements: revisão dos mecanismos de preço

Estado: pausada. A fase exploratória terminou em 2026-12-29 (`docs/registros/reviews/precos-exploracao.md`) e espera a revisão do dono sobre a unidade, a completude e o custo à parte.

Nasce da avaliação holística por papel (`docs/registros/reviews/avaliacao-holistica-por-papel.md`, problema 4 e direção 6 do dono). Segue as specs `precos-e-planos`, `precos-refinados` e `precos-automatizados`, que criaram o dado, o preencheram e automatizaram a coleta. Esta spec não coleta preço novo: ela revisa como o preço é modelado, comparado e mostrado.

## Objetivo

O preço do kit não pode enganar. Hoje ele engana de três jeitos: compara unidades diferentes porque a unidade gravada é genérica, mostra um plano só quando a página oficial publica vários, e chama de "gratuito" o que tem camada paga. A spec começa por uma fase exploratória que mede o tamanho de cada problema e depois troca os mecanismos: unidade que diz o que se paga, comparação só entre iguais, "não comparável" explícito, gratuito separado de freemium, planos públicos completos e custos à parte declarados.

## Linha de base (medida em 2026-12-04, leitura sem gravar)

Medida na branch desta spec com scripts de leitura sobre `content/data/precos/**`, as notas de ferramenta e o build do site.

- Dado: 1241 arquivos de produto e 1536 planos. Cobrança: 1075 gratuitos, 282 assinaturas, 177 por uso e 2 pagamentos únicos.
- Unidade genérica: 170 planos usam `mes`. Desses, 56 não têm `observacao`, então nada diz o que é cobrado por mês. Em 22 a `observacao` revela outra unidade em 13 produtos: por DBU ou crédito (13), por evento ou requisição (4), por usuário (3), por host (2) e por recurso (2). Exemplos: `datadog` (por host), `hcp_terraform` (por recurso), `dynatrace` (`mes` sem observação).
- Plano único: 1133 dos 1241 produtos têm um plano só. 136 têm um único plano pago, 73 deles sem nome e 15 marcados "a partir de". Amostra da avaliação: `pulumi` (um plano de US$ 40 por mês, sem o gratuito), `hcp_terraform` (Standard e Premium, sem o Essentials), `spacelift` (um plano de US$ 399), `github_actions` (só o gratuito). A completude de cada um na página oficial está "não verificado" até a fase exploratória.
- Freemium como gratuito: 379 notas de ferramenta têm só plano gratuito. 35 delas declaram em `modeloContratacao` assinatura, uso pago ou contrato corporativo (por exemplo `github_actions`, `harness`, `new_relic`, `launchdarkly`, `neon`, `render`). Outras 21 notas sem plano algum viram "gratuito" na faceta de preço só porque declaram `free` ou `open-source` em `modeloContratacao` (`faixaDePreco` em `site/src/catalog/render/catalog-api.ts`). 881 dos 997 produtos só gratuitos têm a licença do GitHub ou do Hugging Face como fonte.
- Ranking entre unidades diferentes:
  - Página de categoria: 20 categorias têm o grupo "Pagas, por mês" com dois ou mais itens. Em `observabilidade_apm`, `dynatrace` (US$ 7) leva "menor preço" sobre `datadog` (US$ 15 por host). Em `infraestrutura_como_codigo`, `hcp_terraform` (US$ 0,47 por recurso) leva "menor preço" sobre `pulumi` (US$ 40) e `spacelift` (US$ 399). Em `seguranca_codigo`, `aws_waf` (US$ 5 por web ACL, com regras e requisições à parte) fica à frente de uma análise de código por mês.
  - Selo de grupo de um item: das 74 categorias com grupo pago, há 80 grupos de um item só, e cada um leva "menor preço" sem ter com quem comparar. Em `warehouse_lakehouse`, `databricks` (US$ 0,07 por DBU) e `snowflake` (US$ 2 por crédito) levam "menor preço" ao mesmo tempo, cada um no seu grupo.
  - Faceta `faixaPreco`: corta o menor valor pago em US$ 10 e US$ 50 sem olhar a unidade. Dos 247 produtos pagos, 51 caem numa faixa com unidade que não é período (por hora, por GB, por DBU, por crédito, por milhão de tokens, por minuto), e 9 com preço anual entram na mesma régua dos mensais. `databricks` e `snowflake` ficam os dois em "até US$ 10".
  - Faixa "mais barata" (`faixasDaCategoria` em `site/src/catalog/render/preco.ts`): põe os gratuitos com camada paga em ordem alfabética antes dos pagos, e os pagos só do grupo de unidade mais comum.
  - Menor plano do produto: 16 produtos têm planos pagos em mais de uma unidade. `classificar` (`lib/catalog/precos/classificacao-preco.ts`) fica com o primeiro da lista, então o "menor" depende da ordem do arquivo.
- Custo à parte: 18 planos de 14 produtos dizem na `observacao` que armazenamento, tráfego ou retenção são cobrados à parte (por exemplo `snowflake`). Nenhum campo estruturado guarda isso.
- Lista de categorias que mostra a ferramenta: a página de categoria lista toda ferramenta com link de entrada para ela, não só as que a declaram em `categorias`. É assim que uma IDE com IA aparece em infraestrutura como código (ver `lacunas-por-papel/areas/devops.md`).

## Requisitos

### 1. Fase exploratória antes da mudança
- THE spec SHALL começar por uma medição reproduzível: um relatório de leitura (`npm run relatorio:precos -- --mecanismos`) que conta cada número da linha de base e lista os produtos de cada grupo.
- THE fase exploratória SHALL conferir na página oficial uma amostra de 30 produtos (os 13 com unidade escondida, os 4 da avaliação de DevOps, `dynatrace`, `datadog`, `databricks`, `snowflake` e os 9 mais referenciados dos 35 freemium), registrando para cada um a unidade real, os planos públicos e o que é cobrado à parte, com fonte e data.
- THE resultado SHALL virar um registro em `docs/registros/reviews/` e SHALL fechar as decisões 1 a 4 antes de qualquer mudança de schema.

### 2. Unidade que diz o que se paga
- THE plano pago SHALL declarar a medida cobrada (conta, usuário, host, recurso, nó, execução, GB, TB, token, DBU, crédito e as demais que a fase exploratória achar) e o período (mês, ano, hora, minuto, por uso), não um `mes` genérico. A unidade é uma lista fechada nomeada `<medida>-<periodo>` (por exemplo `conta-mes`, `usuario-ano`), decisão 1 em lote (D19), de modo que possa virar par depois sem perder dado. Mensal e anual seguem como unidades distintas (D29).
- THE valor fixo da conta por mês SHALL ter unidade própria, distinta de "por mês de alguma coisa".
- IF a medida não estiver na página oficial THEN o plano SHALL ficar com a medida "não verificado" e SHALL sair de toda comparação.
- THE observação SHALL deixar de carregar a unidade: o check `precos` SHALL falhar quando a observação de um plano descrever uma medida (por host, por recurso, por usuário, por DBU, por crédito) que a unidade não declara.

### 3. Comparação só entre iguais e "não comparável" explícito
- THE ranking de preço (grupo da página de categoria, faixa "mais barata", faceta `faixaPreco`, ordenação do catálogo e API) SHALL comparar só planos com a mesma medida e o mesmo período.
- THE grupo comparável SHALL ser ordenado por preço sem selo "menor preço" (decisão 5, adiada para a spec de selos, D28; a direção é ordenar sem selo). Qualquer selo de recomendação sai da tela por enquanto (D18).
- THE item sem par de mesma unidade SHALL aparecer como "não comparável", com a unidade dele, e SHALL NOT receber posição em ranking.
- THE faceta `faixaPreco` SHALL cortar valores só para unidades de assinatura (conta por mês e usuário por mês, com o anual mostrado como equivalente mensal e marcado como cobrança anual, D29). As outras unidades SHALL ir para "por uso", sem faixa de valor.
- THE menor plano de um produto com mais de uma unidade SHALL ser escolhido por regra declarada (plano principal ou unidade de referência), nunca pela ordem do arquivo.

### 4. Gratuito separado de freemium
- THE produto com plano gratuito e oferta paga (freemium, créditos, recursos avançados, inclusive licença livre com nuvem paga do mesmo autor) SHALL manter os dois planos no mesmo produto (D29, decisão 3, opção A); `precos:licencas` SHALL NOT sobrescrever plano pago já gravado.
- THE classificação SHALL distinguir: gratuito (sem camada paga conhecida), gratuito com camada paga de preço publicado, gratuito com camada paga sob consulta, pago e não verificado.
- THE produto com camada paga sem preço público SHALL declarar isso em dado estruturado (por exemplo cobrança `sob-consulta`), não só na observação.
- THE faceta `faixaPreco` SHALL NOT marcar "gratuito" a partir de `modeloContratacao`: sem plano, o item é "não verificado".
- THE check `precos` SHALL avisar quando um produto só tem plano gratuito e a nota declara contratação paga (assinatura, uso pago, corporativo, por assento).

### 5. Todos os planos públicos
- THE arquivo de preço de um produto pago ou freemium SHALL listar todos os planos com preço publicado na página oficial, cada um com nome.
- THE arquivo SHALL declarar se a lista está completa ou parcial, com a data da conferência. A página da ferramenta SHALL dizer "lista parcial" quando for o caso.
- THE check `precos` SHALL avisar sobre plano pago sem nome e sobre produto pago de plano único sem a declaração de completude.

### 6. Custo de operação e armazenamento quando pesar
- THE plano SHALL poder declarar componentes cobrados à parte (armazenamento, transferência, retenção, computação ociosa), cada um com valor, unidade, fonte e data, ou "não verificado".
- THE página da ferramenta SHALL mostrar esses componentes junto do plano, e a comparação SHALL usar só o componente principal, avisando que há custo à parte.
- THE componente SHALL ser obrigatório só nas categorias em que pesa (por exemplo armazém de dados, observabilidade, armazenamento de objetos), definidas numa lista única.

### 7. Checks e migração
- THE mudança de schema SHALL vir com migração dos 1536 planos e o `npm run validate` verde, sem perder fonte nem data.
- THE plano que a migração não souber classificar SHALL ficar "não verificado" e entrar na fila de `precos:fila`, nunca receber unidade por palpite.
- THE contrato da API do catálogo (`schema/api/`) SHALL ganhar versão nova se o formato do preço mudar, seguindo o ADR 0005.

## Decisões para o dono

Estado em 2026-12-05: 1 em lote (D19) e D29; 2 e 3 decididas em D29; 4 e 6 em lote (D19), com a resposta vinda da amostra de 30 produtos; 5 adiada para a spec de selos (D28). As opções originais ficam abaixo como histórico.

1. Direção aceita em lote (D19) e D29: lista fechada nomeada `<medida>-<periodo>` (opção B), podendo virar par depois. Opções: formato da unidade: um par `medida` e `periodo` (mais expressivo, mais migração) ou a lista fechada atual crescendo com `host-mes`, `recurso-mes`, `conta-mes` e afins (menos migração, lista longa).
2. Decidido em 2026-12-05 (D29): manter a divisão mensal e anual (em algumas ferramentas o anual sai mais barato); na faceta, equivalente mensal com marcação de cobrança anual. Opções: preço anual na faceta: converter para mensal e marcar, ou separar numa faixa própria.
3. Decidido em 2026-12-05 (D29): o produto freemium mantém os dois planos no mesmo produto (opção A, um produto com dois planos). Opções: gratuito sob licença livre com oferta paga hospedada (por exemplo bibliotecas com nuvem do mesmo autor): um produto com dois planos ou dois produtos.
4. Direção aceita em lote (D19): a regra sai da amostra de 30 produtos (tarefa 3), sem recomendação prévia do agente. Opções: completude: exigir todos os planos públicos só para produtos pagos e freemium referenciados por fluxo ou stack, ou para todos.
5. Adiado para a spec de selos (D28), com a direção de ordenar sem selo "menor preço" (D18). Opções: selo "menor preço": manter só com dois ou mais comparáveis, ou trocar por ordenação sem selo.
6. Direção aceita em lote (D19): lista interna citada no relatório, proposta pela amostra de 30 produtos. Opções: lista de categorias em que o custo à parte é obrigatório.

## Fora do escopo

- Coletar preço de produto sem plano (segue em `precos-automatizados`).
- Preço em outra moeda, impostos e série histórica.
- Custo total de propriedade estimado por cenário de uso. Pode vir depois, sobre as unidades desta spec.
- Critério dos selos "qualidade máxima" e "custo-benefício" (spec própria, direção 7 do dono).
