# Área: engenharia de IA

Estado: ativa. IA1 a IA7 prontas em 2026-12-29.

Papel: `engenheiro_de_ia` (atuação de agente: execução; o dono aprova pelo merge). Entrada: avaliação holística por papel (`docs/registros/reviews/avaliacao-holistica-por-papel.md`), linha "IA" das lacunas e o erro de conteúdo da stack RAG e do modelo Sonnet. Segue a direção 9 do dono: quem achou a lacuna atua para saná-la.

## Objetivo

Quem chega para escolher um modelo, montar um RAG ou um agente, ou aprovar uma feature com IA encontra preço com fonte e data, mas não consegue comparar modelos, não sabe quais números são do próprio fornecedor, recebe stacks que mandam a direção errada e evals sem tamanho de amostra. Esta área fecha seis lacunas, sem copiar conteúdo: o dado mora num lugar, e a página de comparação, o guia, a stack, o selo e a API leem dali.

## Situação medida (2026-12-04)

Contado com um script de leitura do front matter, com `grep` e com `npm run validate`.

### Modelos e benchmarks

| Achado | Evidência |
|---|---|
| Campos de modelo incompletos | 60 notas em `content/pt-BR/ai/models`. Preço de entrada em 40, de saída em 43, contexto em 51, saída máxima em 33. Todas têm `fontePreco` e `dataVerificacao` |
| Latência e TTFT não existem | O schema `Modelo` (`lib/catalog/schema/tools.ts`) não tem campo de latência, tempo até o primeiro token nem vazão. O guia `escolher_modelo_ia` filtra por "latência baixa" sem dado por trás (nenhum código em `lib/` ou `tools/` lê latência de modelo) |
| Nenhum número independente | 27 benchmarks, 102 resultados: 69 `autodeclarado-fornecedor`, 33 `não verificado`, 0 `terceiro-independente`, 0 `leaderboard-oficial`, 0 `tabela-oficial-benchmark`. Saturação: 5 alta, 10 média, 3 baixa, 9 não verificado |
| Benchmark ligado a pouco modelo | 21 dos 60 modelos citam algum benchmark |
| Sem comparação lado a lado | Não há página nem endpoint que ponha modelos em colunas. `comparacao_de_modelos` existe, mas é funcionalidade de ferramenta (`content/pt-BR/ai/features`) |
| Guia afirma o que o dado não sustenta | `escolher_modelo_ia` fala em "melhor pontuação verificada nos benchmarks", com 0 resultado independente |
| Casos de uso que o modelo não atende | 7 modelos só de texto e imagem declaram `assistente_de_voz_em_tempo_real` (`claude_haiku_5_5`, `claude_opus_5_5`, `claude_sonnet_5_5`, `gemma_4`, `gpt_6_1_terra`, `gpt_6_2_astra`, `qwen3_8_flash`) |
| Lista repetida | `claude_sonnet_5_5` declara `construcao_de_agentes` duas vezes; 2 notas do conteúdo têm item repetido em alguma lista de links. Nenhum check pega |

### Stacks de RAG e de agente

| Achado | Evidência |
|---|---|
| `preferir` na direção errada (RAG) | `app_rag_producao`: os eixos `time_maturidade`, `escala_volume`, `latencia` e `prazo_entrega` mandam preferir `agente_ferramentas_memoria`. Um agente pede mais maturidade, mais tempo de entrega e mais latência que um RAG. No eixo `escala_volume`, o "contra" é ter poucas dezenas de documentos que cabem no contexto: a saída é não indexar, não um agente |
| `preferir` que não resolve o eixo (agente) | `agente_ferramentas_memoria`: `compliance_dados` manda preferir `servidor_mcp`, que não trata dado sensível; `latencia` manda preferir `api_serverless_edge`, que é arquétipo de API, não de IA |
| `preferir` sem porquê | 88 eixos com `preferir` nas 17 stacks. O schema (`eixo` em `lib/catalog/schema/stacks.ts`) não tem campo para dizer por que a alternativa é melhor no eixo |
| Slot de reranking misturado | O slot `rag` ("Recuperação e reranking") lista um banco vetorial (`chromadb`, já coberto pelo slot `vetores`), dois frameworks (`llamaindex`, `langchain`), um reranker (`tabela:cohere-rerank`) e um modelo de embedding (`gemini_embedding_2`) |
| Sem categoria para embedding e reranking | As 34 categorias de `content/pt-BR/ai/categories` não têm modelo de embedding nem reranker. `gemini_embedding_2` está em `modelo_fundacional` e `rag_categoria`; o reranker está em "Ferramentas de RAG" |
| Slot com categoria errada (agente) | O slot `memoria` usa a categoria `framework_agentes` |
| Corpo vazio | O corpo das duas stacks é só cabeçalho gerado e linhas Dataview (`= this.descricao`), que o lote 0 da spec `sessao-editorial` remove. Depois disso, não sobra texto sobre como os estágios se ligam nem onde medir |
| Sem fonte | As duas têm `fontes: []` e `fonte_ids: []` (lista das 9 stacks sem fonte na spec `sessao-editorial`, design, seção 6) |

### Evals e requisito de IA na feature

| Achado | Evidência |
|---|---|
| Amostra sem intervalo | `tec_evals` (sem `como_aplicar`) e `feat_spc_t1_st1` usam "50 casos, aceite com 90%". Com 50 casos e 90% de acerto observado, o intervalo de 95% (Wilson) vai de 78,6% a 95,7%: o mesmo resultado é compatível com um sistema abaixo do limiar. O artefato `evals` usa 120 casos e 90%: intervalo de 83,3% a 94,2%. O guia `avaliar_modelo_ou_prompt` pede "ao menos cinquenta" |
| Tamanho para a precisão | Para ±5 pontos com acerto perto de 90%, são cerca de 139 casos; para ±3 pontos, cerca de 385 (aproximação normal, 95%) |
| Re-eval na troca de modelo só no guia | O exemplo do guia `avaliar_modelo_ou_prompt` descreve a troca de modelo com os dois rodando no mesmo conjunto. Nenhum fluxo tem passo, variável ou gate para isso |
| Bloco do requisito vazio | Na feature, o bloco `requisito: probabilistico_ia` tem `perguntas_chave`, `tecnicas`, `padroes` e `categorias_ferramenta` vazios |
| Artefato sem latência nem segurança | `requisitos_de_ia` cobre casos, limiar, custo, plano B, alucinação e fornecedor. Não cita latência (p95, TTFT) nem entradas não confiáveis |
| Injeção indireta ausente | `tec_teste_de_injecao_de_prompt` vale para "features com IA que recebem texto do usuário"; a subtarefa `com_seg_t2_st3` testa só a entrada direta. `grep` por "inje" em `feature.yaml`: 0. A nota `prompt_injection` mostra no diagrama a instrução escondida "em texto, página ou arquivo", mas não separa direta de indireta |
| Categoria de ferramenta do fluxo | Não há categoria de ferramenta do guia para evals de IA. `feat_spc_t1_st1` usa `cf_testes_automatizados`; a categoria de catálogo `evals_observabilidade` não é alcançada pelos fluxos |

### Legibilidade por agentes

- O ADR 0012 decidiu `llms.txt`, caminho-fonte na API e MCP. O `llms.txt` está no escopo da spec `servidor-mcp` (item 4).
- A API (`schema/api/*.v1.json`) não traz preço, contexto nem resultado de benchmark de modelo. Um agente que quer comparar modelos precisa ler o HTML ou o Markdown.

## Requisitos

### IA1. Comparação de modelos lado a lado
- THE site SHALL ter uma página de comparação de modelos, gerada no build, com uma linha por modelo e colunas para: preço de entrada, saída e cache por milhão de tokens (com fonte e data), contexto, saída máxima, modalidades, disponibilidade e licença, latência e TTFT medidos (IA2), resultados de benchmark por caso de uso e estado (`ativo`, `legado`, `preview`, `descontinuado`).
- THE página SHALL separar o resultado independente do autodeclarado em colunas ou marcas diferentes, e SHALL NOT ordenar nem destacar por resultado autodeclarado.
- THE página SHALL permitir filtrar por caso de uso, modalidade e disponibilidade, escolher até 4 modelos para ver em colunas, e guardar a escolha na URL (compartilhável).
- WHEN um valor faltar THE célula SHALL mostrar "não verificado", nunca vazio nem zero.
- THE custo por tarefa SHALL ser calculado (tokens de entrada e saída de um perfil declarado no caso de uso multiplicados pelo preço), nunca digitado.
- THE página SHALL ser acessível sem JavaScript na tabela completa; filtro e escolha são melhoria progressiva.

### IA2. Medição estruturada com origem
- THE resultado de benchmark SHALL classificar a origem em `independente` ou `fornecedor`, a partir do enum que já existe: `terceiro-independente`, `leaderboard-oficial` e `tabela-oficial-benchmark` contam como independente quando quem mediu não vende o modelo avaliado; `autodeclarado-fornecedor` é fornecedor; `artigo` exige o campo `quemMediu`.
- THE latência e o TTFT SHALL ser dados medidos por modelo e por provedor, com data, fonte, método (tamanho do prompt, região quando houver, percentil) e quem mediu, no lugar decidido em IA-1.
- THE medição SHALL ter validade de 180 dias, igual à de preço; vencida, aparece como "vencida" na comparação e não serve a selo.
- THE kit SHALL NOT rodar medição própria com chave de API nesta área (custo e credencial). A fonte é medição pública com método publicado, com licença lida (decisão 6 da spec `criterios-de-recomendacao`).
- THE nota de benchmark SHALL ter `margem` (diferença abaixo da qual dois resultados empatam), com fonte, para servir ao critério de qualidade máxima de modelo.
- THE guia `escolher_modelo_ia` SHALL ler latência e benchmark deste dado, e SHALL dizer "verificado" só para resultado independente.

### IA3. Correções das stacks de RAG e de agente
- THE eixo de condição SHALL ganhar `porque` obrigatório quando `preferir` não estiver vazio: uma frase que diz por que a alternativa é melhor no "contra" daquele eixo.
- THE `app_rag_producao` SHALL corrigir os eixos:
  - `time_maturidade`, `latencia` e `prazo_entrega`: o agente sai. Sem arquétipo melhor no kit, `semAlternativa` com o que fazer (reduzir o escopo, cache, resposta em fluxo contínuo).
  - `escala_volume`: o "contra" de poucos documentos aponta para não indexar (contexto longo), em `semAlternativa`, até existir arquétipo para isso.
  - `orcamento` e `compliance_dados`: `inferencia_llm_autohospedada` fica, com o `porque` e a condição de volume em que a inferência própria fica mais barata, só com fonte; sem fonte, "não verificado".
- THE `agente_ferramentas_memoria` SHALL trocar `compliance_dados` (`servidor_mcp` não trata dado sensível) e `latencia` (`api_serverless_edge` não é arquétipo de IA) por alternativa que resolva o eixo ou por `semAlternativa`.
- THE slot `rag` do RAG SHALL virar três slots, cada um com uma categoria: modelo de embedding, reranker e framework de RAG. O banco vetorial fica só no slot `vetores`.
- THE kit SHALL ter as categorias `modelo_de_embedding` e `reranking` (agnósticas, em `content/pt-BR/ai/categories`), e os modelos e ferramentas que fazem isso SHALL declará-las. O padrão `busca_hibrida_reranking` SHALL ser ligado pelas duas.
- THE slot `memoria` do agente SHALL ter categoria própria de memória de agente, ou ficar sem preenchimento com `lacuna` escrita, até a categoria existir.
- THE corpo das duas stacks, depois do lote 0 da spec `sessao-editorial`, SHALL ter: o caminho dos dados de ponta a ponta (ingestão, indexação, consulta, geração; ou planejamento, ferramenta, memória, verificação), onde medir em cada estágio (recuperação, fidelidade, custo, latência), os riscos (injeção indireta pelo documento ou pela ferramenta) e as fontes do arquétipo, com data.
- THE preenchimento das faixas nos slots SHALL seguir a forma decidida na área de arquitetura (AQ4) e os critérios da spec `criterios-de-recomendacao`. Esta área só corrige o arquétipo.

### IA4. Evals com amostra, intervalo e re-eval
- THE técnica `tec_evals` SHALL ganhar `como_aplicar` e `resultado_esperado` com: conjunto por tipo de caso, parte reservada, tamanho de amostra pela precisão desejada (tabela com 50, 140 e 385 casos e a largura do intervalo de cada um), intervalo de confiança de 95% (Wilson para proporção; reamostragem para métrica contínua) e aceite pelo limite inferior do intervalo, não pela taxa observada (decisão IA-5).
- THE artefatos `evals`, `resultado_dos_evals` e `requisitos_de_ia` SHALL pedir: número de casos, taxa observada, intervalo, limiar, versão fixada do modelo e do prompt, data e custo da rodada. Os exemplos com "50 casos, 90%" SHALL mostrar o intervalo ou passar para um tamanho que sustente o limiar.
- THE fluxos SHALL ter re-eval na troca de modelo, de versão do modelo, de prompt ou de índice: variável de evento da demanda `muda_modelo_ou_prompt` (decisão IA-4, D33) e uma subtarefa que roda o conjunto reservado nos dois lados e compara par a par, no mesmo caso. A subtarefa só aparece quando a demanda declara a mudança. A troca passa quando a perda fica abaixo da tolerância escrita na spec, medida pelo intervalo da diferença.
- THE variável `muda_modelo_ou_prompt` SHALL ser independente de `usa_ia` e SHALL ficar fora do conjunto de variáveis de contexto (`porte`, `ponto_de_partida`, `jurisdicao`, `estrutura_do_time`, D14 e D33): descreve um evento do trabalho, não o contexto nem a aplicabilidade de IA. Se a revisão de D14 e D17 tirar `usa_ia`, esta variável não muda.
- THE spec da feature com IA SHALL fixar a versão do modelo (id com data quando o provedor oferece) e dizer o que acontece quando o provedor aposenta a versão.
- THE guia `avaliar_modelo_ou_prompt` SHALL apontar para a técnica e trocar "ao menos cinquenta" pela regra de tamanho.

### IA5. Requisito de IA com injeção indireta
- THE bloco `probabilistico_ia` da feature SHALL ter:
  - perguntas-chave: que conteúdo o modelo lê que vem de fora do controle do time (página, documento indexado, e-mail, resultado de ferramenta, memória); que ações o modelo dispara e quais pedem aprovação humana; qual o limiar de qualidade, alucinação, custo e latência (p95 e TTFT); como saber que a troca de modelo não piorou;
  - técnicas: `tec_evals`, `tec_teste_de_injecao_de_prompt`, `tec_observabilidade_de_llm`;
  - padrões: `prompt_injection`, `least_privilege`, `input_validation`;
  - categoria de ferramenta: uma categoria de evals de IA do guia, ligada a `evals_observabilidade` no catálogo.
- THE técnica `tec_teste_de_injecao_de_prompt` SHALL cobrir a injeção direta (entrada do usuário) e a indireta (instrução escondida em conteúdo que o modelo lê), com um exemplo de cada, e `quando_usar` incluindo IA que lê conteúdo externo ou chama ferramentas.
- THE subtarefa `com_seg_t2_st3` SHALL testar as duas formas, e o conjunto de evals SHALL ter casos adversariais indiretos (documento ou resposta de ferramenta com instrução plantada).
- THE nota `prompt_injection` SHALL separar direta e indireta, com fonte e data (a lista de riscos de LLM da OWASP é a fonte já citada; a ordem da edição passa pelo lote 1 da spec `sessao-editorial`).
- THE artefato `requisitos_de_ia` SHALL listar as entradas não confiáveis e as ações que exigem aprovação.

### IA6. Legível por agentes
- THE API SHALL ter um endpoint de modelos (`api/ai/modelos.json`, schema `schema/api/modelos.v1.json`, ADR 0005) com, por modelo: preço (com fonte e data), contexto, saída máxima, modalidades, disponibilidade, estado, resultados de benchmark com origem e data, e latência medida (IA2).
- THE página de comparação e o endpoint SHALL sair do mesmo construtor, para não divergirem.
- THE `llms.txt` SHALL citar a página de comparação e o endpoint. O `llms.txt` e o MCP são da spec `servidor-mcp`; esta área só entrega o endpoint e pede a linha no `llms.txt`.

### IA7. Coerência das notas de modelo
- THE caso de uso SHALL poder declarar as modalidades que exige (por exemplo, áudio de entrada e de saída para assistente de voz), e o `validate` SHALL falhar quando um modelo declara o caso de uso sem as modalidades.
- THE `validate` SHALL falhar com item repetido em lista de links do front matter.
- THE 7 modelos com voz sem áudio e a repetição em `claude_sonnet_5_5` SHALL ser corrigidos no mesmo PR dos checks.

### IA8. Regras comuns
- THE nota nova SHALL nascer cumprindo o critério de publicação da spec `sessao-editorial` e passar por `npm run validate`, `npm run ids:lock` e a área tocada. Dado novo segue "dados com fonte e data" (`AGENTS.md`).

## Design

### IA1 e IA6
- Construtor único `lib/catalog/modelos.ts` (puro, sem `node:*`): recebe o `SiteIndex` e as medições, devolve as linhas da comparação. A página (`site/src/pages/[locale]/ai/models/compare.astro` ou rota equivalente decidida em IA-2) e o endpoint (`site/src/pages/[locale]/api/ai/modelos.json.ts`) usam o mesmo resultado.
- A tabela sai completa no HTML. O cliente só filtra e fixa colunas; o estado vai para a URL como já faz o painel da tarefa (`no=`).
- Perfil de tarefa para custo: o caso de uso ganha `perfilDeTokens` opcional (`entrada`, `saida`), agnóstico. Sem perfil, a coluna de custo por tarefa não aparece para aquele filtro.

### IA2
- Origem: função `origemDoResultado(resultado)` em `lib/catalog/modelos.ts` com a regra do requisito. O enum atual não muda; `quemMediu` entra como campo opcional do resultado.
- Latência, opção A da decisão IA-1: `content/data/medicoes/<modelo>.yaml`, uma entrada por provedor e data:

```yaml
modelo: claude_sonnet_5_5
medicoes:
  - provedor: api_oficial          # id de empresa ou de ferramenta do catálogo
    ttftMs: não verificado
    tokensPorSegundo: não verificado
    percentil: p50
    metodo: "prompt de 1.000 tokens, saída de 500"
    quemMediu: não verificado
    fonte: não verificado
    data: não verificado
```

- O check novo `medicoes` confere modelo e provedor existentes, data e fonte quando o valor é número, e validade.

### IA3
- `eixo` em `lib/catalog/schema/stacks.ts` ganha `porque: text` (obrigatório quando `preferir` tem item). As 88 condições com `preferir` ganham o texto no mesmo PR; as das 6 stacks de domínio `ia` são revistas pelo papel `engenheiro_de_ia`, as demais pelo dono do domínio (tabela de papéis da spec `sessao-editorial`, design, seção 5).
- Categorias novas `modelo_de_embedding` e `reranking`: ids livres no `content/ids.lock.json` (conferido em 2026-12-04). A tarefa confere de novo antes de criar.
- Correções do RAG e do agente entram como lote da spec `sessao-editorial` (lote 1 já lista `app_rag_producao` para este papel), com o arquivo do lote registrando o que mudou.

### IA4
- Tabela de tamanho para `como_aplicar` (Wilson, 95%, acerto observado de 90%):

| Casos | Intervalo |
|---|---|
| 50 | 78,6% a 95,7% |
| 120 | 83,3% a 94,2% |
| 140 | cerca de ±5 pontos |
| 385 | cerca de ±3 pontos |

- Os números da tabela vêm da fórmula, não de fonte externa; a técnica cita a fonte da fórmula (livro ou artigo de estatística), a escolher na tarefa.
- Variável de evento `muda_modelo_ou_prompt` em `content/guide/catalogos/variaveis.yaml` (D33: independente de `usa_ia`, fora das variáveis de contexto), usada em `feature.yaml` (raia de especificação) e no `chore`. Subtarefa nova com papel `engenheiro_de_ia`, apoio `qa`, saída `resultado_dos_evals`, visível só quando a demanda declara a mudança. O texto da subtarefa traz a forma manual e a forma com IA, como as demais (D14, D17).

### IA5
- Categoria de ferramenta do guia `cf_evals_de_ia`, com `categoria_catalogo: evals_observabilidade`. `feat_spc_t1_st1` passa a usá-la no lugar de `cf_testes_automatizados`.
- Bloco `probabilistico_ia` preenchido na feature. As outras 8 demandas que têm o bloco (bug, chore, dívida técnica, descontinuação, documentação, incidente, infraestrutura, teste) ficam como estão até a demanda ter um passo com IA.

### IA7
- Caso de uso ganha `modalidadesExigidas` (opcional, vocabulário de `modalidadesEntrada` e `modalidadesSaida`). Check `elos` ou novo check `modalidades`.
- Lista repetida: regra no carregador do índice para todo campo `wikilinks`, com caso no self-test.

## Decisões para o dono

- **IA-1. Onde mora a latência medida.** Decidido em 2026-12-05: opção A, aceita como direção (D19, grupo com recomendação e sem conflito). Novo conjunto de dados e check `medicoes`: sinalizar no PR.
  - A. Dado estruturado em `content/data/medicoes/`, por modelo e provedor, como os planos de preço.
  - B. Campos no próprio modelo.
  - Recomendação: A. Latência depende do provedor e da data, e um modelo tem vários provedores; no front matter viraria lista dentro de lista, e o `precos:fila` já sabe tratar dado com data e validade.
- **IA-2. Forma da comparação.** Decidido em 2026-12-05: opção A, aceita como direção (D19). Página nova visível; o desenho segue o catálogo mais limpo e os menus laterais de D20. Sinalizar no PR.
  - A. Página própria de comparação de modelos.
  - B. Visão em tabela dentro do catálogo, filtrada pelo tipo modelo.
  - C. Só o endpoint, sem página.
  - Recomendação: A. O catálogo é por categoria e mostra cards; a comparação precisa de colunas fixas e de 60 linhas, e é a entrada que a persona procurou primeiro.
- **IA-3. Onde ler a medição independente.** Decidido em 2026-12-05: opção A (lote aprovado, D19), com a licença lida antes de republicar (decisão 6 de `criterios-de-recomendacao`).
  - A. Fontes públicas de medição com método publicado, uma por métrica, com licença lida antes de republicar números.
  - B. O kit mede com chave própria.
  - Recomendação: A. B exige credencial, orçamento e um processo de medição que o kit não tem, e fica fora desta área.
- **IA-4. Onde entra o re-eval na troca de modelo.** Decidido em 2026-12-05: D33, opção A ajustada. Variável de evento da demanda (nome sugerido `muda_modelo_ou_prompt`), independente de `usa_ia` e fora do conjunto de variáveis de contexto, em `feature.yaml` e `chore`; a subtarefa de re-eval só aparece quando a demanda declara a mudança. A opção B (demanda própria) segue descartada.
  - A. Variável nova nas demandas feature e chore.
  - B. Demanda própria "troca de modelo".
  - Recomendação: A. A troca costuma ser parte de uma feature ou de uma manutenção, e a demanda nova repetiria raias. Se a spec `novas-demandas` abrir espaço, B pode ser revista.
- **IA-5. Regra de aceite dos evals.** Decidido em 2026-12-05: opção A (lote aprovado, D19).
  - A. Aceite pelo limite inferior do intervalo de 95%.
  - B. Aceite pela taxa observada, com o intervalo só informado.
  - Recomendação: A. Com B, o exemplo atual (50 casos, 90%) aceita um sistema que pode estar em 79%.

## Tarefas

- [x] IA0. Dono respondeu IA-1 a IA-5 em 2026-12-05 (D19 e D33). _Requirements IA1, IA2, IA4_
- [x] IA1. Checks de coerência: lista de links sem repetição e `modalidadesExigidas` no caso de uso; correção dos 7 modelos de voz sem áudio e da repetição no Sonnet. Self-test por regra. _Requirement IA7_ **Feito em 2026-12-29.** Check `coerencia`, que também cobre os destaques: 4 dos 7 modelos ainda tinham destaque para voz, retirado junto. O caso de uso de voz exige áudio só na entrada, porque um modelo que ouve e responde em texto ainda serve com uma voz sintética à parte.
- [x] IA2. Origem do resultado (`origemDoResultado`, `quemMediu`), `margem` na nota de benchmark, medições de latência na forma de IA-1 com o check `medicoes`, e a primeira leva de resultados independentes com licença lida, começando pelos benchmarks dos casos de uso mais usados nos fluxos. _Requirement IA2_ **Feito em 2026-12-29.** 141 resultados independentes da Epoch AI (eram 0), em quatro benchmarks, e latência de 18 modelos pela Requesty. As duas fontes são CC BY 4.0, conferida em 2026-12-29. A latência é a mediana do tráfego real de um gateway: mistura provedores e tamanhos de pedido, e a página diz isso.
- [x] IA3. Construtor `lib/catalog/modelos.ts`, página de comparação (forma de IA-2) e endpoint `api/ai/modelos.json` com schema v1; teste de navegador da tabela sem JavaScript, do filtro e da URL compartilhável; teste do schema gerado. Pedido da linha no `llms.txt` à spec `servidor-mcp`. _Requirements IA1, IA6_ **Feito em 2026-12-29.** A página é `ai/models/compare`. O custo por tarefa sai dos tokens que a pessoa informa, em vez de um `perfilDeTokens` no caso de uso: nenhuma fonte sustenta um perfil por caso de uso, e o número seria inventado.
- [x] IA4. Guia `escolher_modelo_ia` lendo latência e benchmark do dado estruturado, "verificado" só para resultado independente. _Requirement IA2_ **Feito em 2026-12-29.** O guia passa a falar em resultado independente e aponta para a separação que a comparação faz.
- [x] IA5. `porque` no eixo de condição das stacks; categorias `modelo_de_embedding` e `reranking`; RAG com os três slots e os eixos corrigidos; agente com `compliance_dados`, `latencia` e `memoria` corrigidos; corpo e fontes das duas stacks. Entra como lote da spec `sessao-editorial`. _Requirement IA3_ **Feito em 2026-12-29.** Os 88 eixos têm o porquê, exigido pelo esquema. Além dos eixos citados aqui, outros cinco tiveram a alternativa trocada ou retirada, porque ela não resolvia o "contra". O slot de memória ganhou a categoria `memoria_de_agente`. O volume a partir do qual a inferência própria compensa ficou "não verificado".
- [x] IA6. `tec_evals` com `como_aplicar`, tabela de tamanho e regra de aceite; artefatos `evals`, `resultado_dos_evals` e `requisitos_de_ia` com os campos novos e exemplos corrigidos; variável de evento `muda_modelo_ou_prompt` (D33) e subtarefa de re-eval condicional na feature e no chore; guia `avaliar_modelo_ou_prompt` apontando para a técnica. `npm run guide:expected` depois de mudar o guia. _Requirement IA4_ **Feito em 2026-12-29.** Os números da tabela foram recalculados pelo método de Wilson e a fonte da fórmula é o manual de estatística do NIST. A subtarefa de re-eval ficou em `com_evl_t2`, onde os evals da feature rodam, e em `cho_ent_t1`, no chore.
- [x] IA7. Bloco `probabilistico_ia` da feature preenchido; `cf_evals_de_ia`; `tec_teste_de_injecao_de_prompt` com direta e indireta; `com_seg_t2_st3` e o conjunto de evals com casos indiretos; nota `prompt_injection` separando as duas formas. _Requirement IA5_ **Feito em 2026-12-29.** `prompt_injection`, `least_privilege` e `input_validation` são notas do catálogo, e o campo `padroes` do bloco só aceita padrão declarado no guia: a ligação fica pela técnica e pela nota.
- [ ] IA8. Cada tarefa com `npm run validate`, área tocada e smoke verdes. _Requirement IA8_

IA1 não depende de nada. IA3 depende de IA2. IA4 depende de IA2. IA5 depende do lote 0 da spec `sessao-editorial` e, para o preenchimento dos slots, da AQ4 e da spec `criterios-de-recomendacao`. IA6 e IA7 são independentes entre si e das demais. O lote de modelos da spec `criterios-de-recomendacao` (tarefa 8) depende de IA2.

## Fora do escopo

- Trilha ou jornada própria de IA: a IA aparece dentro das subtarefas de cada demanda, com a variação manual e com IA, e nenhuma etapa é cortada (D5 e D17).

- O `llms.txt`, o caminho-fonte na API e o servidor MCP: spec `servidor-mcp` (ADR 0012). Esta área só entrega o endpoint de modelos e pede a linha no `llms.txt`.
- Critério dos selos de modelo (custo-benefício e qualidade máxima) e "a evitar": spec `criterios-de-recomendacao`. Esta área entrega o dado que os critérios leem.
- Medição própria com chave de API (decisão IA-3, opção B).
- Ordem dos itens da lista de riscos de LLM e demais erros de conteúdo de segurança: lote 1 da spec `sessao-editorial`.
- As outras 15 stacks: área de arquitetura (A5) e lotes da spec `sessao-editorial`. Só o campo `porque` vale para todas.
