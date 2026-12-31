# Dados

Estado: rascunho.

Papel: `engenheiro_de_dados` (atuação de agente: execução; o dono aprova pelo merge). Entrada: avaliação holística por papel (`docs/registros/reviews/avaliacao-holistica-por-papel.md`), linha "Dados" das lacunas e o erro de conteúdo das stacks de dados.

## Problema

Quem trabalha com dados chega ao kit e não acha a própria demanda: backfill, fonte nova, quebra de schema a montante e incidente de qualidade de dados não têm fluxo, e o papel some em infraestrutura, dívida técnica e teste. As duas stacks de dados põem ferramentas de transformação e de ingestão no slot de orquestração, um serviço de log de eventos no slot de processamento com estado, e dizem em `compliance_dados` que o dado pessoal é um problema e, na mesma linha, que a stack cobre o cenário sozinha. A categoria `pipelines_orquestracao_dados` junta orquestrador, motor de processamento, validação de qualidade e catálogo de metadados, e por isso nenhuma faixa de preço compara coisas iguais. Faltam os fundamentos de modelagem dimensional e de privacidade no ciclo de vida do dado, e a única técnica de mascaramento fala só de bug.

## Situação medida (2026-12-04)

- Demandas: 12 em `content/guide/demandas/`, nenhuma de dados. `ordem_das_demandas` em `comum.yaml` não tem `dados`. O id `dados` e a sigla `dad` estão livres (`content/ids.lock.json` e campo `sigla` das 12 demandas).
- O que já existe e será reaproveitado, sem cópia: `relatorio_de_reconciliacao` (migração), `plano_de_reparo_de_dados` e `plano_de_restauracao_de_dados` (bug e incidente), `avaliacao_de_dados_pessoais` (segurança), técnicas `tec_contrato_de_dados`, `tec_data_lineage` e `tec_mascaramento_de_dados`, padrão `tokenizacao_pii`, abordagem `contratos_de_dados_e_lakehouse`. Não há artefato de contrato de dados, de backfill nem de registro de tratamento.
- Papel `engenheiro_de_dados` por demanda (contagem de ocorrências): feature 2, bug 4, incidente 3, migração 3, descontinuação 2, segurança 1, e zero em `infraestrutura`, `divida_tecnica` e `teste_qa`. A bifurcação `inf_pla_g2` ("A mudança apaga ou substitui recurso, dado, rede ou identidade?") não consulta o papel.
- `pipeline_dados_batch`: slot `orquestracao` (papel "Orquestração e transformação") com a ferramenta de transformação em SQL e a de ingestão por conectores em `custoBeneficio`; slot `storage` na categoria de objetos e CDN, com a lacuna dizendo que CDN não se aplica; `categorias` lista CDN e event store, que nenhum slot usa; slot `obs` só com APM; checklist com `dados.testes_de_qualidade` e `dados.linhagem_documentada`, sem frescor, volume, schema nem distribuição.
- `pipeline_dados_streaming`: `fonte_ids: []` e `fontes: []`; slot `processamento` ("Processamento com estado") na categoria `mensageria_streaming`, com um serviço gerenciado de ingestão de streams em `custoBeneficio` (a linha da tabela o descreve como ingestão, na categoria de mensageria) e uma plataforma de log gerenciado em `qualidadeMaxima`; slot `cdc` obrigatório mesmo quando a fonte são eventos da aplicação; sem slot de destino analítico nem de registro de schema, embora o checklist exija `dados.contratos_de_schema`; `instancias: []`.
- `compliance_dados` nas duas stacks: `contra` traz dado pessoal que exige mascaramento e retenção (batch) ou que não pode ficar retido (streaming), e `semAlternativa` diz "a stack cobre o cenário sozinha". A contradição já está registrada no lote 1 da spec `sessao-editorial`, com o papel `engenheiro_de_dados` como revisor.
- Categoria `pipelines_orquestracao_dados`: nota de 3 linhas. Na tabela (`content/data/tabela/*.json`) e nas notas, 16 itens misturam 5 funções: orquestração (3), ingestão por conectores (3), transformação (1), processamento distribuído e unificado (3), qualidade de dados (2), catálogo, metadados e linhagem (3), além de uma plataforma de lakehouse. A linha `pyspark` tem nome do motor, só `python` em `linguagens` (o motor tem APIs em outras linguagens, não verificado na fonte nesta leitura) e não tem nota própria; o campo `nota` da linha da plataforma de lakehouse cita o motor só em texto, sem link.
- `content/pt-BR/fundamentals/data/` tem uma nota (`contratos_de_dados_e_lakehouse`). Não há nota de modelagem dimensional, de observabilidade de dados nem de privacidade. A nota de contratos cita "classificação e retenção" numa linha, sem desenvolver.
- `tec_mascaramento_de_dados`: nome "Mascaramento de dados pessoais", `quando_usar` só com bug ("Anexar estado da base a um bug"), sem distinguir mascaramento, pseudonimização, tokenização e anonimização.

## Requisitos

### D1. Demanda de dados
- THE guia SHALL ter a demanda `dados` (sigla `dad`) em `content/guide/demandas/dados.yaml`, no formato das demandas existentes: `demandas`, `artefatos`, `raias`, `decisoes`, `playbooks`, `celulas` e `perguntas`, todos com `status: rascunho` e `publico: false` até a revisão.
- THE demanda SHALL ter uma raia orquestradora e raias com uma responsabilidade cada, seguindo o padrão de raias do cabeçalho de `comum.yaml` (chamada entre raias, retornos nomeados, grafo de chamadas acíclico, cores daltônico-amigáveis).
- THE demanda SHALL cobrir quatro situações de entrada, escolhidas num gateway de triagem: backfill ou reprocessamento, fonte nova ou ingestão nova, quebra de schema a montante e incidente de qualidade de dados.
- THE demanda SHALL reaproveitar as raias comuns (`com_pro`, execução, review humano, implantação e monitoramento) como as demandas de infraestrutura e dívida técnica já fazem, sem copiar nós.
- THE demanda SHALL entrar em `ordem_das_demandas`, depois de `migracao`.

### D2. Gates de privacidade (lei de proteção de dados aplicável)
- WHEN a demanda toca dado pessoal THE fluxo SHALL passar por três gates antes de carregar ou reprocessar: base legal e finalidade registradas, prazo de retenção definido e regra de descarte definida e testável.
- THE gate SHALL ter `papel: engenheiro_de_dados`, `consultado: [seguranca]` e um aprovador humano, a PM com base em dados, apoiada pelo papel de privacidade (DPO) quando o `porte` é média ou grande (DD2, decidida em 2026-12-05 por D11, D15 e D32), e SHALL bloquear: sem os três registros o fluxo volta à tarefa de registro, não segue.
- THE registro SHALL ser um artefato novo da demanda (`registro_de_tratamento`), e o gate SHALL aceitar a `avaliacao_de_dados_pessoais` da demanda de segurança como entrada, sem duplicá-la.
- THE texto dos gates SHALL ser agnóstico: cita a lei e a autoridade pelo nome oficial e por fonte com data, sem ferramenta. Prazo legal ou número só com fonte; sem fonte, "não verificado".
- THE kit SHALL NOT afirmar "a lei exige" sem fonte primária com data (D11). THE jurisdição do projeto SHALL ser variável de contexto (`jurisdicao`, D12 e D14) que decide quais leis o gate cita (Brasil, internacional, país a país). Dados pessoais não é variável do diagrama: é descoberto no ciclo de refinamento (D14).
- WHEN o `porte` é freelance, startup, pequena ou a demanda é direta de cliente THE engenheiro SHALL assumir as tarefas do papel de privacidade: classificar o dado sensível, armazenar com proteção e garantir o apagamento (D15). O insight de agente não é parecer jurídico (D11).

### D3. Ligações da demanda
- WHEN o incidente de qualidade afeta cliente, cobrança ou relatório externo THE demanda SHALL acionar o incidente (`inc_orq_s0`) por `ligacoes`, como o bug já faz.
- WHEN há exposição de dado pessoal THE demanda SHALL acionar a demanda de segurança.
- WHEN a quebra de schema exige mudar a estrutura do banco de origem THE demanda SHALL acionar a migração, e não repetir o expandir e contrair.
- THE reconciliação depois de backfill SHALL usar o artefato `relatorio_de_reconciliacao`, e o reparo SHALL usar `plano_de_reparo_de_dados`.

### D4. Stacks de dados corrigidas
- THE slot de orquestração SHALL conter só orquestradores; transformação, ingestão por conectores, processamento, qualidade e catálogo SHALL ir para slots próprios, cada um na categoria nova de D5.
- THE slot de armazenamento bruto SHALL apontar para a categoria de armazenamento de objetos sem CDN, e THE `categorias` SHALL listar só o que algum slot usa.
- THE `pipeline_dados_streaming` SHALL ter o slot de processamento com estado na categoria de processamento, preenchido só por motores de processamento de stream; o serviço de log ou ingestão sai desse slot; SHALL ganhar slot de destino analítico e slot de registro de schema; o slot `cdc` SHALL deixar de ser obrigatório quando a fonte são eventos da aplicação (forma do slot condicional definida na área de arquitetura, requisito A5).
- THE eixo `compliance_dados` SHALL deixar de se contradizer: o `contra` descreve o que a stack não resolve sozinha, e o texto aponta os controles de privacidade da nota de D6; `semAlternativa` só fica se for verdade.
- THE checklist SHALL ter itens de observabilidade de dados: frescor por tabela ou tópico com limite combinado, volume fora da faixa esperada, mudança de schema detectada, drift de distribuição nas colunas críticas e retenção e descarte aplicados. Cada item com `slots` e `nivel`.
- THE `pipeline_dados_streaming` SHALL ter fontes do arquétipo (livro ou guia de engenharia de dados), e THE `pipeline_dados_batch` SHALL trocar a fonte de fornecedor por fonte do arquétipo, mantendo a atual como apoio, se fizer sentido.

### D5. Categoria dividida e nota do motor distribuído
- THE categoria `pipelines_orquestracao_dados` SHALL ser dividida em categorias com um assunto cada: orquestração de pipelines, ingestão e integração de dados, transformação de dados, processamento distribuído de dados, qualidade e observabilidade de dados, e catálogo, metadados e linhagem.
- THE id `pipelines_orquestracao_dados` SHALL continuar resolvendo (redirecionamento ou categoria mãe, decisão DD3), para não quebrar links nem o `ids.lock`.
- THE cada item hoje na categoria SHALL ser reclassificado com o motivo, e a nota de cada categoria nova SHALL dizer o que a separa da vizinha, como pede o cabeçalho de `ferramentas.yaml`.
- THE `ferramentas.yaml` SHALL ganhar as categorias de ferramenta (`cf_`) que a demanda `dados` usa, com `categoria_catalogo` apontando para as categorias novas.
- THE motor de processamento distribuído SHALL ter nota própria em `content/pt-BR/tools/catalog/`, com as linguagens conferidas na documentação oficial e data, e a linha `pyspark` SHALL ser renomeada ou ligada à nota (decisão DD4); a linha ou nota da plataforma de lakehouse SHALL ligar o motor.
- THE reclassificação SHALL respeitar a regra de preço: cada item continua com plano ou motivo em `tools/precos/sem-plano.json`, e as faixas só comparam itens da mesma categoria e da mesma unidade.

### D6. Fundamentos de dados
- THE kit SHALL ter em `content/pt-BR/fundamentals/data/` a nota de modelagem dimensional: grão, fato e dimensão, esquema estrela e floco de neve, dimensão conformada, chave substituta e dimensões de mudança lenta (tipos 1, 2 e 3, com quando usar cada um).
- THE kit SHALL ter a nota de privacidade no ciclo de vida do dado: classificação, minimização, base legal e finalidade, mascaramento, pseudonimização, tokenização, anonimização (e por que pseudonimizado ainda é dado pessoal), retenção, descarte e o pedido do titular que chega ao pipeline. A tokenização SHALL apontar para o padrão `tokenizacao_pii`, sem repetir o conteúdo.
- THE kit SHALL ter a nota de observabilidade de dados: frescor, volume, schema, distribuição e linhagem como sinais, com a diferença para observabilidade de aplicação.
- THE notas SHALL ser abstratas (sem ferramenta, empresa nem versão), com fonte e data; as ferramentas apontam para elas, nunca o contrário. A nota de contratos SHALL ligar a de privacidade onde fala de classificação e retenção.

### D7. Técnica de mascaramento generalizada
- THE `tec_mascaramento_de_dados` SHALL valer para qualquer uso fora de produção (bug, ambiente de teste, análise, cópia para homologação, dado de treino), com `como_aplicar` que escolhe entre mascarar, pseudonimizar, tokenizar e gerar dado sintético, e com o link para a nota de privacidade.
- THE id SHALL ficar igual; as subtarefas que já usam a técnica continuam válidas. O `quando_evitar` atual (não mascarar o campo que causa o bug) SHALL ficar.

### D8. Papel de dados onde falta
- THE `infraestrutura` SHALL consultar `engenheiro_de_dados` quando a mudança apaga ou substitui dado (`inf_pla_g2` e a tarefa de restauração que ela chama).
- THE `divida_tecnica` SHALL ter o papel no mapa e no custo da dívida quando a dívida é de dados (modelo sem grão definido, pipeline sem teste, tabela sem dono), com exemplo.
- THE `teste_qa` SHALL ter o papel nas subtarefas de dados de teste e de cobertura de pipeline, usando `tec_mascaramento_de_dados` para massa de teste.
- THE mudança SHALL acrescentar apoio ou consulta em subtarefas existentes antes de criar nó novo.

### D9. Regras comuns
- THE conteúdo novo SHALL nascer no critério de publicação da spec `sessao-editorial` e passar por `npm run validate`, `npm run ids:lock`, `npm run relatorio:fluxos`, `npm run guide:expected` (quando o guia mudar) e a área tocada.
- THE dado sensível de exemplo SHALL ser fictício e de formato evidente; nenhum dado real entra no repositório.

## Desenho

### D1, D2 e D3: demanda `dados`

Raias propostas (siglas com prefixo `dad_`):

| Raia | Responsabilidade | Retornos |
|---|---|---|
| `dad_orq` | Conduzir a demanda de dados de ponta a ponta | |
| `dad_tri` | Entender a demanda, classificar a situação e medir o impacto pela linhagem | `backfill`, `fonte_nova`, `quebra_de_schema`, `incidente_de_qualidade` |
| `dad_pri` | Gates de privacidade: há dado pessoal, base legal e finalidade, retenção, descarte | `privacidade_ok`, `sem_dado_pessoal`, `bloqueado` |
| `dad_ing` | Fonte nova: contrato de dados, schema, carga inicial, frescor combinado, dono | `fonte_pronta` |
| `dad_bkf` | Backfill: janela, partição, idempotência, custo estimado, execução em lotes e reconciliação | `backfill_reconciliado`, `diferenca_nao_explicada` |
| `dad_sch` | Quebra de schema a montante: conter (quarentena ou pausa da publicação), avisar consumidores, combinar com o produtor, decidir se precisa de backfill | `schema_acomodado`, `precisa_backfill` |
| `dad_qld` | Incidente de qualidade: detectar pelo sinal, medir o alcance, conter, corrigir, avisar e prevenir com teste | `qualidade_restaurada`, `afeta_cliente` |

Orquestradora: triagem, depois privacidade, depois a raia da situação. `quebra_de_schema` e `incidente_de_qualidade` com retorno `precisa_backfill` chamam `dad_bkf`. Depois, as raias comuns de execução, review, implantação e monitoramento.

Gates (nós `bifurcacao` em `dad_pri`): "A demanda toca dado pessoal?", "A base legal e a finalidade estão registradas?", "O prazo de retenção está definido?", "O descarte está definido e tem teste?". O "não" volta à tarefa de registro. O gate da quebra de schema pergunta se a mudança é compatível pelo contrato; o do backfill pergunta se a reconciliação explica toda diferença.

Artefatos novos (conferir colisão no `ids.lock` antes): `registro_de_tratamento` (finalidade, base legal, categorias de dado, retenção, descarte, dono), `contrato_de_dados` (schema, semântica, qualidade, dono e evolução, apontando para `tec_contrato_de_dados`), `plano_de_backfill` (janela, partições, idempotência, custo estimado, critério de parada, rollback), `aviso_aos_consumidores_de_dados` e `registro_do_incidente_de_dados` (sinal, alcance, contenção, causa, teste novo). Reaproveitados: `relatorio_de_reconciliacao`, `plano_de_reparo_de_dados`, `avaliacao_de_dados_pessoais`.

Técnicas usadas: `tec_contrato_de_dados`, `tec_data_lineage`, `tec_mascaramento_de_dados` e, se não existirem, técnicas de backfill idempotente e de quarentena de registros (a conferir no catálogo de técnicas antes de criar).

Perguntas-chave por raia no bloco `perguntas`, como nas demais (por exemplo: "Quem consome esta tabela e o que quebra se ela atrasar?", "Qual é o prazo de retenção e quem o definiu?").

Ligações: `dad_qld` com `afeta_cliente` aciona `inc_orq_s0`; `dad_pri` com exposição aciona a demanda de segurança; `dad_sch` aciona a migração quando a origem muda de estrutura.

### D4: stacks

| Stack | Mudança |
|---|---|
| `pipeline_dados_batch` | Slots: `orquestracao` (só orquestrador), `ingestao` (conectores), `transformacao` (SQL versionado), `warehouse`, `storage` (objetos), `qualidade` (testes e observabilidade de dados), `catalogo` (opcional), `analise`, `bi`, `cdc` (opcional), `obs`, `iac`. Tirar CDN e event store de `categorias`. Checklist ganha os itens de frescor, volume, schema, drift e retenção. |
| `pipeline_dados_streaming` | Slots: `log`, `processamento` (categoria de processamento, só motores de stream), `schema` (registro de schema), `cdc` (condicional), `destino` (warehouse ou lakehouse), `serie`, `busca`, `obs`, `containers`. Fontes do arquétipo. Uma instância nomeada, com fonte. |
| As duas | `compliance_dados` reescrito: `favorece` com o que a stack dá (retenção por tópico ou partição, linhagem), `contra` com o que exige controle extra (dado pessoal sem pseudonimização ou sem descarte testado), texto apontando a nota de privacidade. |

A troca de ferramenta em cada faixa segue a decisão AQ4 da área de arquitetura (preenchimento calculado ou à mão). Enquanto a AQ4 não estiver decidida, a correção mínima do lote 1 da `sessao-editorial` (tirar a ferramenta do slot errado, resolver a contradição, pôr fonte) vale sozinha.

### D5: categorias

| Categoria nova (id proposto) | Assunto | O que a separa da vizinha |
|---|---|---|
| `orquestracao_pipelines_dados` | Agenda, dependência entre tarefas, nova tentativa | Não transforma o dado; chama quem transforma |
| `ingestao_integracao_dados` | Conectores que extraem e carregam | Move o dado sem modelar |
| `transformacao_dados` | Modelagem e transformação versionada | Roda dentro do armazém, não agenda |
| `processamento_distribuido_dados` | Motores de lote e stream em cluster | Executa o cálculo; não é o log de eventos |
| `qualidade_observabilidade_dados` | Testes de dado, frescor, volume, schema, drift | Mede o dado, não o serviço |
| `catalogo_metadados_linhagem` | Catálogo, glossário, linhagem | Descreve o dado, não o valida |

Ids conferidos como livres no `ids.lock` antes de gravar. A plataforma de lakehouse fica em `warehouse_lakehouse` e em processamento distribuído. Cada item reclassificado ganha a linha no PR com o motivo.

### D6 e D7: fundamentos e técnica

- `content/pt-BR/fundamentals/data/modelagem_dimensional.md`, `privacidade_no_ciclo_de_vida_do_dado.md` e `observabilidade_de_dados.md`, tipo `abordagem`, como `contratos_de_dados_e_lakehouse`. Fontes candidatas: o livro de referência de modelagem dimensional, um livro de fundamentos de engenharia de dados, o texto oficial da lei de proteção de dados e os guias da autoridade nacional, e a folha de privacidade da OWASP que `tokenizacao_pii` já cita. Todas a reler com data; até lá, "não verificado".
- `tec_mascaramento_de_dados`: nome "Mascaramento e pseudonimização de dados", `descricao` geral, `quando_usar` com bug, ambiente de teste, análise e cópia para homologação, `como_aplicar` com a escolha da forma, `exemplo` mantido.

### D8: papel nos fluxos

| Demanda | Onde | Como |
|---|---|---|
| `infraestrutura` | `inf_pla_g2` e a tarefa de restauração que ela chama | `consultado` e `apoio` com `engenheiro_de_dados` |
| `divida_tecnica` | Mapear a dívida e estimar o custo | `apoio` quando a dívida é de dados, com exemplo de dados |
| `teste_qa` | Mapear lacunas e dados de teste | `apoio` com `tec_mascaramento_de_dados` para massa de teste e cobertura de pipeline |

## Decisões para o dono

- **DD1. Uma demanda ou quatro.** A: uma demanda `dados` com quatro situações na triagem (proposta). B: quatro demandas. Recomendação: A. As quatro dividem triagem, privacidade e backfill; separar repetiria raias.
- **DD2. Quem aprova os gates de privacidade.** A: novo papel humano de encarregado de dados (DPO), sem agente, como stakeholder. B: `seguranca` aprova e `stakeholder` é consultado. Recomendação: A. A lei pede um encarregado, e a decisão de base legal não é técnica; o papel novo segue humano (`atuacao_de_agente: nao`).
  - **Decidido em 2026-12-05 (D11 e D15, nome da raia em D26, seletor em D32):** a opção A, refinada. O DPO é papel de apoio à decisão, humano ou agente de apoio, que traz insights; o decisor é a PM, com base em dados. O papel é condicionado ao contexto: recomendado em média e grande empresa (e só aparece no seletor nesses portes); nos demais portes o engenheiro assume as tarefas. A frase "a lei pede um encarregado" da recomendação original fica sem fonte no kit: não afirmar até a pesquisa jurídica (`docs/registros/reviews/privacidade-encarregado-e-jurisdicoes.md`) trazer fonte. A raia de privacidade usa o nome ligado a privacidade (id sugerido `com_privacidade`).
- **DD3. Destino do id antigo da categoria.** A: `pipelines_orquestracao_dados` vira categoria mãe que agrupa as seis. B: vira redirecionamento para `orquestracao_pipelines_dados`. Recomendação: A, se o esquema de categoria aceitar mãe e filhas; senão B.
  - **Decidido em 2026-12-05 (lote D19, seção 3.3 do registro):** a recomendação, categoria mãe se o esquema aceitar mãe e filhas, senão redirecionamento.
- **DD4. Linha `pyspark`.** A: renomear o id para o nome do motor, com redirecionamento. B: manter o id e criar a nota com alias. Recomendação: B, para não mexer em preço e referências; o nome exibido já é o do motor.
- **DD5. Ordem.** Recomendação: D7 e D8 primeiro (pequenos e sem dependência), depois D6, D5, D4 e por fim D1 a D3, que usam tudo isso.

## Tarefas

- [x] D0. Dono responde DD1 a DD5. Respondidas em 2026-12-05: DD2 (D11, D15) e DD3 (lote D19). Respondidas em 2026-12-30: DD1 (D53, uma demanda) e DD4 (D54, manter o id). DD5 é a ordem sugerida, seguida na execução. _Requisitos D1, D2, D5_
- [x] D1. Generalizar `tec_mascaramento_de_dados` (nome, descrição, `quando_usar`, `como_aplicar`, link para a nota de privacidade quando existir). Pronto: `npm run validate` verde e as subtarefas que já usam a técnica sem alteração. _Requisito D7_ **Feito em** 2026-12-29. A forma é escolhida pelo que o uso precisa: tirar, sintetizar, mascarar, pseudonimizar ou tokenizar.
- [x] D2. Papel de dados em `infraestrutura`, `divida_tecnica` e `teste_qa`. Pronto: `engenheiro_de_dados` aparece nas três (contagem maior que zero), `npm run relatorio:fluxos` sem perda de completude, `npm run guide:expected` revisado. _Requisito D8_ **Feito em** 2026-12-29. Só apoio e consulta em passos que já existiam; nenhum nó novo.
- [x] D3. Notas de modelagem dimensional, privacidade no ciclo de vida e observabilidade de dados, com fonte relida e data; contratos e `tokenizacao_pii` ligados. Pronto: check `nivel` verde, `npm run ids:lock` com os ids novos, nenhuma ferramenta citada nas notas. _Requisito D6_ **Feito em** 2026-12-29. Fontes lidas: as páginas do Kimball Group, o texto original da Lei 13.709 na Câmara dos Deputados, "Data Processing Pipelines" (Google) e a folha de privacidade da OWASP. As perguntas de partida continuam em `protecao_de_dados_pessoais`; a nota nova cuida das etapas e das cópias.
- [x] D4. Categorias novas, reclassificação dos 16 itens com motivo, `cf_` novas em `ferramentas.yaml`, id antigo resolvendo pela DD3. Pronto: zero link quebrado no smoke, cada item com plano ou motivo em `sem-plano.json`, `npm run relatorio:precos` sem item sem categoria. _Requisito D5_ **Feito em** 2026-12-29. O esquema de categoria não tem mãe e filhas, então o id antigo redireciona para `orquestracao_pipelines_dados` (DD3). Motivos: orquestram e não transformam (Airflow, Prefect, Dagster, Kestra); movem com conectores (Airbyte, Fivetran, Meltano); transformam no armazém (dbt Core); executam cálculo distribuído (PySpark, Beam, Databricks e Flink, que saiu de mensageria porque não guarda eventos); testam o dado (Great Expectations, Soda); descrevem o dado (OpenMetadata, DataHub, OpenLineage). As `cf_` novas nascem com a demanda (D7), porque sem uso viram aviso.
- [ ] D5. Nota do motor de processamento distribuído com linguagens conferidas na documentação oficial e data; linha `pyspark` pela DD4; plataforma de lakehouse ligada ao motor. Pronto: nota publicada no catálogo e "Referenciado por" mostrando a plataforma. _Requisito D5_
- [x] D6. Stacks de dados: slots, `categorias`, `compliance_dados`, checklist de observabilidade e fontes. Pronto: nenhum slot com ferramenta de outra função (conferido contra as categorias de D4), `fontes` não vazio nas duas, nenhum eixo com `contra` e `semAlternativa` contraditórios, itens de frescor, volume, schema, drift e retenção no checklist. _Requisito D4_ Quase pronta em 2026-12-29: slots, categorias, `compliance_dados`, fontes e os cinco itens de checklist. Faltam: o slot de registro de schema (o kit não tem ferramenta dessa função), a forma do slot condicional (A5) e uma instância nomeada para streaming. **Em 2026-12-29:** entrou o registro de schema (categoria, três ferramentas e o slot no streaming). O slot condicional de captura de mudanças entrou em 2026-12-30, com a A6a de arquitetura. A composição de exemplo do streaming entrou na mesma data: a arquitetura Kappa e um fluxo em SQL com fonte oficial, lidos em 2026-12-30.
- [ ] D7. Demanda `dados`: artefatos, raias, nós, playbooks, células e perguntas; gates de privacidade; ligações para incidente, segurança e migração; entrada em `ordem_das_demandas`. Pronto: `npm run validate` e `npm run relatorio:fluxos` sem pendência de objetivo, perguntas, subtarefas, RACI, artefatos, categorias de ferramenta e gates; `npm run guide:expected` revisado; diagrama legível no build. _Requisitos D1, D2, D3_
- [ ] D8. Cada tarefa com `npm run validate`, a área tocada e o smoke verdes. _Requisito D9_

D1 e D2 não dependem de nada. D5 depende de D4. D6 depende de D4 e, para as faixas, da AQ4 da área de arquitetura. D7 depende de D1, D3 e D4 (categorias `cf_`) e da DD2.

## Dependências

- `sessao-editorial`: o lote 1 já registra o erro das stacks de dados com o papel `engenheiro_de_dados` como revisor. D6 executa esse item; a stack só muda de estado pelo critério de publicação de lá. As notas novas nascem nesse critério.
- `precos-revisao-dos-mecanismos`: a divisão da categoria (D4) muda quem é comparado com quem nas faixas. A unidade de preço por categoria (por crédito de computação, por linha sincronizada, por assento) segue a revisão dos mecanismos, e a reclassificação não grava preço novo sem fonte.
- `criterios-de-recomendacao`: os selos dos slots das stacks e das categorias novas seguem os critérios dessa spec; até lá, a seleção por faixa fica como está, marcada "não verificado" onde já estiver.
- `experiencia-por-papel`: a visão por papel mostra a demanda `dados` e destaca os nós de `engenheiro_de_dados` nas demandas de D8; a demanda nova precisa estar no filtro por papel quando ele existir.
- Área de arquitetura desta spec (`areas/arquitetura.md`): forma do slot condicional e preenchimento por catálogo (A5 e AQ4).
- Área de segurança desta spec, quando escrita: a avaliação de dados pessoais em paralelo à triagem de segurança usa o mesmo `registro_de_tratamento` e a mesma nota de privacidade.
