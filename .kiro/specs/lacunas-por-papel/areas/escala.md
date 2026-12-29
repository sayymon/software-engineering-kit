# Escala (vários times)

Estado: concluída em 2026-12-29. O que mudou em relação ao desenho está em "Como ficou".

Escrita em 2026-12-04 pelo agente RTE. A entrada é a avaliação holística por papel (`docs/registros/reviews/avaliacao-holistica-por-papel.md`: linha "Escala" das lacunas e o defeito dos ritos de programa presos a nós). A área Tech Lead (TL7) tira os ritos de programa de dentro dos nós de feature e de bug. Esta área desenha o que fica no lugar.

## Problema

O kit tem sete ritos de programa e quatro artefatos de PI, mas não tem um modelo de escala. A dependência entre times aparece só como texto, dentro do quadro do programa ou do exemplo de um rito, sem dono, sem data de necessidade e sem estado. O ciclo do PI está preso a nós de uma feature e de um bug, e os objetivos do PI não chegam a nenhuma feature. Times em fluxo contínuo não têm rito de reposição nem de revisão da entrega, e os papéis de escala além do RTE não existem.

## Situação medida (2026-12-04, worktree de arquitetura)

- `content/guide/ritos.yaml` tem 7 ritos com `nivel: programa`, todos com `quando: atua_em_programa = sim`, `status: rascunho` e `publico: false`. O campo `seguinte` já fecha um laço: `rito_pre_pi`, `rito_pi_planning`, `rito_iteracoes_time`, `rito_art_sync`, `rito_solution_demo`, `rito_inspect_adapt`, `rito_pi_retro` e de volta a `rito_pre_pi`. O ciclo existe nos dados, mas não aparece em lugar nenhum.
- `rito_iteracoes_time` pede "Os ritos de time seguem a mesma cadência no programa" e manda evitar "Times em cadências diferentes dentro do mesmo programa". Isso exclui do programa o time com `cadencia_do_time: fluxo_continuo`.
- `rito_planning`, `rito_review_demo` e `rito_retrospectiva` têm `quando: cadencia_do_time = iteracoes`. O time em fluxo contínuo fica sem rito de reposição, de revisão e de melhoria.
- `rito_inspect_adapt` declara que avalia "métricas de fluxo", mas recebe `relatorio_de_monitoramento`, que é o relatório de uma feature (SLO, p95, recompra). Nenhum rito de programa usa `tec_metricas_dora_e_fluxo`.
- `objetivos_do_pi` é saída do PI Planning e entrada só de ritos de programa. Nenhum nó de demanda lê esse artefato. O gate `feat_ent_g2` ("Alinhada aos objetivos do demandante?") não olha os objetivos do PI.
- `mapa_de_dependencias` cobre a ordem entre tarefas do mesmo time ("Qual tarefa precisa sair antes de qual"). Não há artefato para dependência entre times. O papel `times_dependentes` tem `atuacao_de_agente: nao` e nenhum campo de dono ou data.
- `content/guide/catalogos/papeis.yaml`: de escala, só existe `rte` (`apoio`). Hoje quem aprova o PI Planning é `stakeholder`, e o arquiteto do time é consultado como se fosse o do programa.
- O tipo `Ligacao` (`schema/flows.schema.json`) aceita apenas `aciona` e `alimenta`. Há 16 ligações no guia. Estas passagens para outra demanda existem só como texto: `bug_tri_t2` ("Encaminhar como demanda de feature"), `descontinuacao.yaml` (condição "abrir demanda de feature para a alternativa" e o fim "Pausada: falta alternativa, abrir feature") e `teste_qa.yaml` (três pontos que abrem dívida técnica).
- Fontes lidas em 2026-12-04:
  - Kanban Guide da Kanban University, versão 2.1 segundo a própria página. Lista as cadências "Team replenishment meeting" e "Service Delivery Review".
  - Página do SAFe sobre o papel "Scrum Master/Team Coach".
  - Business Owner, System Architect e System Team: definições não verificadas nesta rodada.

## Requisitos

### E1. Ciclo do programa próprio
- THE os ritos de `nivel: programa` SHALL formar um ciclo próprio, lido do campo `seguinte`, sem uma demanda nova e sem nós de demanda (a remoção do `acontece_em` está em TL7).
- THE a página de ritos, no nível programa (página por nível de TL7), SHALL mostrar o ciclo em ordem, com cadência, duração, entradas e saídas de cada rito, e a duração do PI declarada uma vez.
- THE o ciclo SHALL declarar a borda com as demandas só por artefatos. Entra no ciclo: `card_do_epico`, `registro_da_necessidade`, `metricas_de_sucesso` e as métricas de fluxo (E4). Sai do ciclo para as demandas: `objetivos_do_pi`, `quadro_do_programa`, `riscos_do_pi` e os registros de dependência (E2).
- THE `rito_iteracoes_time` SHALL aceitar times nas duas cadências. A premissa passa a ser sincronia nas bordas do PI (planejamento e demo integrada), e o "evitar" deixa de proibir cadências diferentes.

### E2. Dependência entre times como elemento do modelo
- THE o catálogo de artefatos SHALL ter `dependencia_entre_times`: um registro por dependência. Os campos são: time que pede, time que entrega, o que é entregue, data de necessidade, dono no time que entrega, estado e risco ROAM ligado, quando houver.
- THE o estado SHALL ter um conjunto fechado: pedida, aceita, em andamento, entregue, em risco e recusada. Mudar a data ou recusar SHALL virar risco em `riscos_do_pi` quando `atua_em_programa = sim`.
- THE o catálogo de variáveis SHALL ter `depende_de_outro_time` (booleano, inicial `nao`). Assim a dependência existe também sem programa.
- WHEN `depende_de_outro_time = sim` THE a tarefa da feature "Decompor em tarefas, papéis e dependências" (raia `feat_alo`) SHALL ter uma subtarefa condicional que produz `dependencia_entre_times`, ao lado do `mapa_de_dependencias`, que continua tratando da ordem interna.
- THE `quadro_do_programa` SHALL listar os registros de dependência. `rito_pi_planning`, `rito_art_sync` e `rito_pre_pi` SHALL ter `dependencia_entre_times` nas entradas ou nas saídas.
- THE `times_dependentes` SHALL aparecer como responsável pela entrega e pela mudança de estado da dependência.

### E3. Objetivos do PI lidos pelas features
- WHEN `atua_em_programa = sim` THE o gate `feat_ent_g2` SHALL receber `objetivos_do_pi` e fazer a pergunta "A feature serve a qual objetivo do PI?".
- WHEN a feature não serve a nenhum objetivo do PI THE o fluxo SHALL mandá-la ao `backlog_do_programa` do próximo PI. A exceção é entrar no PI atual com a aprovação registrada de quem atribui valor aos objetivos (E6).
- THE o fechamento da feature SHALL registrar qual objetivo ela atendeu, para a Solution Demo e o Inspect & Adapt medirem o valor entregue contra o planejado.
- THE este requisito SHALL usar a ligação por artefato decidida em TL7, sem criar outro mecanismo.

### E4. Métricas de fluxo nos ritos de programa
- THE o catálogo de artefatos SHALL ter `metricas_de_fluxo`, com: lead time, throughput, trabalho em progresso, idade dos itens em andamento e previsibilidade (valor entregue sobre valor planejado dos objetivos do PI).
- THE `rito_inspect_adapt` SHALL receber `metricas_de_fluxo` no lugar de `relatorio_de_monitoramento`. `rito_art_sync`, `rito_pi_retro` e o rito de revisão da entrega (E5) SHALL usar o mesmo artefato.
- THE esses ritos SHALL listar `tec_metricas_dora_e_fluxo` em `tecnicas`.
- THE `tec_metricas_dora_e_fluxo` SHALL ganhar no `como_aplicar` a definição de cada métrica de fluxo, nos campos de TL1 (`checklist`, `recomendacao_padrao`), e manter o alerta contra ranking entre times.

### E5. Ritos para times em fluxo contínuo
- THE `ritos.yaml` SHALL ter dois ritos de `nivel: time` com `quando: cadencia_do_time = fluxo_continuo`:
  - reposição: escolhe os próximos itens pela capacidade livre e pela classe de serviço;
  - revisão da entrega do serviço: olha as métricas de fluxo, os itens envelhecendo e as políticas do quadro.
- THE os dois ritos SHALL ter objetivo, cadência, RACI, premissas, comportamentos, "evitar", entradas, saídas e perguntas, como os outros. As técnicas são `tec_wip_limits`, `tec_classes_de_servi_o` e `tec_metricas_dora_e_fluxo`.
- THE cada rito SHALL citar a fonte lida, com data.
- THE a melhoria contínua do time em fluxo contínuo SHALL ter um rito. A decisão E-3 escolhe entre abrir `rito_retrospectiva` às duas cadências ou deixar isso com a revisão da entrega.

### E6. Papéis de escala
- THE o catálogo de papéis SHALL ter quatro papéis novos, com descrição, responsabilidades e `atuacao_de_agente`:
  - Scrum Master (no lugar de "coach do time", por ser o nome comum no mercado de língua portuguesa, D24);
  - dono de negócio do programa;
  - arquiteto do programa;
  - time de sistema.
- THE os quatro papéis SHALL ter `atuacao_de_agente: nao` (D24), sem agente em `.agents/roles/`.
- THE o RACI dos ritos de programa SHALL usar os papéis novos:
  - o dono de negócio aprova o PI Planning e atribui valor aos objetivos;
  - o arquiteto do programa é consultado no Pre-PI e no PI Planning;
  - o time de sistema apoia a Solution Demo e a entrega integrada;
  - o Scrum Master apoia as iterações e as retrospectivas.
- THE o `stakeholder` SHALL continuar nos fluxos de time. O dono de negócio só entra quando `atua_em_programa = sim`.
- THE as responsabilidades do `rte` SHALL incluir: manter os registros de dependência (E2) e levar as métricas de fluxo (E4) aos ritos.
- THE o nome de framework SHALL aparecer só como sinônimo e fonte, nunca nome de empresa. A exceção, por D24, é "Scrum Master", que é o nome principal do papel; os outros três papéis têm nome neutro.

### E7. Ligações entre demandas tipadas
- THE o tipo `Ligacao` SHALL aceitar mais dois tipos:
  - `encaminha`: a demanda de origem termina e a de destino assume;
  - `depende_de`: o nó de origem espera uma saída da demanda de destino.
- THE as passagens em texto SHALL virar ligações tipadas: `bug_tri_t2` para feature, os dois pontos de `descontinuacao.yaml` para feature e os três de `teste_qa.yaml` para dívida técnica.
- THE o `relatorio:fluxos` SHALL avisar quando o rótulo ou a condição de um nó menciona abrir, encaminhar ou vincular outra demanda sem `ligacoes`.

### E8. Programa opcional
- WHEN `atua_em_programa = nao` e `depende_de_outro_time = nao` THE o fluxo de toda demanda SHALL ficar igual ao de hoje: nenhum nó, subtarefa, entrada ou rito novo aparece.
- THE os ritos de fluxo contínuo (E5) SHALL depender só de `cadencia_do_time`, não de programa.

## Desenho

| O quê | Arquivo |
|---|---|
| Premissa e "evitar" de `rito_iteracoes_time` (E1). Entradas, saídas, técnicas e RACI dos ritos de programa (E2, E4, E6). Ritos de reposição e de revisão da entrega do serviço (E5) | `content/guide/ritos.yaml` |
| `dependencia_entre_times` e `metricas_de_fluxo` novos. Descrição de `quadro_do_programa` cita os registros de dependência | `content/guide/catalogos/artefatos.yaml` |
| `depende_de_outro_time` | `content/guide/catalogos/variaveis.yaml` |
| Quatro papéis novos (Scrum Master, dono de negócio do programa, arquiteto do programa, time de sistema) e responsabilidades do `rte` | `content/guide/catalogos/papeis.yaml` |
| Conteúdo de `tec_metricas_dora_e_fluxo`, com os campos de TL1 | `content/guide/catalogos/tecnicas.yaml` |
| Subtarefa de dependência em `feat_alo` (E2). Entrada e pergunta em `feat_ent_g2` (E3). Registro do objetivo atendido no fechamento (E3) | `content/guide/demandas/feature.yaml` |
| Ligações tipadas (E7) | `bug.yaml`, `descontinuacao.yaml`, `teste_qa.yaml` em `content/guide/demandas/` |
| Enum de `Ligacao.tipo` com `encaminha` e `depende_de`, na leitura do grafo e no desenho da seta | `schema/flows.schema.json`, `lib/flows/graph/index.ts`, render do fluxo no `site/` |
| Aviso de passagem só em texto (E7) | `lib/flows/guide/validate/avisos.ts` e `relatorio:fluxos` |
| Ciclo do programa na página de ritos, nível programa (E1) | mesma página de TL7, no `site/` |
| Agentes dos papéis novos: nenhum (D24, `atuacao_de_agente: nao`). A tabela de agentes do `AGENTS.md` não muda | não se aplica |

- O modelo (template) de `dependencia_entre_times` e de `metricas_de_fluxo` entra na fila da spec `artefatos-utilizaveis`. Aqui ficam só o artefato e os campos na descrição.
- Ids novos: conferir em `content/ids.lock.json` antes de criar. Depois, `npm run validate` e `npm run guide:expected`.
- O conteúdo segue em `status: rascunho` e `publico: false` até a sessão editorial (direção 5 do dono).

## Tarefas

- [x] E-a. Decisões E-1 a E-4 respondidas em 2026-12-05 (D19 e D24). _Requirements E5, E6, E7_ Pronto: decisões registradas nesta seção.
- [x] E-b. Artefatos `dependencia_entre_times` e `metricas_de_fluxo` e variável `depende_de_outro_time`. _Requirements E2, E4_ Pronto: `npm run validate` verde e os três ids no catálogo.
- [x] E-c. Subtarefa condicional em `feat_alo`, registros de dependência no RACI do PI Planning, do ART Sync e do Pre-PI. _Requirement E2_ Pronto: com `depende_de_outro_time = sim`, a CLI do guia mostra a subtarefa. Com `nao`, `npm run guide:expected` sem diff.
- [x] E-d. Entrada `objetivos_do_pi` e pergunta em `feat_ent_g2`, desvio ao backlog do programa e registro do objetivo atendido. _Requirement E3_ Pronto: com `atua_em_programa = sim`, a CLI do guia mostra entrada e pergunta. Com `nao`, sem diff.
- [x] E-e. Métricas de fluxo nos ritos de programa e conteúdo de `tec_metricas_dora_e_fluxo`. _Requirement E4_ Pronto: `rito_inspect_adapt` sem `relatorio_de_monitoramento`, os quatro ritos com `tec_metricas_dora_e_fluxo` e a técnica com fonte e data.
- [x] E-f. Ritos de reposição e de revisão da entrega do serviço, com fonte lida, e o ajuste de `rito_iteracoes_time`. _Requirements E1, E5_ Pronto: com `cadencia_do_time = fluxo_continuo`, os dois ritos aparecem e `rito_planning` não. `npm test` da área do guia verde.
- [x] E-g. Papéis de escala e RACI dos ritos de programa. _Requirement E6_ Pronto: quatro papéis no catálogo e `npm run validate` verde. Como D24 manda `atuacao_de_agente: nao`, nenhum agente novo nasce e `npm run agents:sync` não tem diff.
- [x] E-h. Tipos `encaminha` e `depende_de`, as seis passagens convertidas e o aviso no relatório. _Requirement E7_ Pronto: `relatorio:fluxos` sem aviso de passagem em texto e a seta tipada no fluxo do bug, com teste da área de fluxos.
- [x] E-i. Ciclo do programa na página de ritos. _Requirement E1_ Pronto: a página mostra os sete ritos em ordem, com a borda de artefatos, e o teste de browser da área confere a ordem.
- [x] E-j. Conferência do opcional. _Requirement E8_ Pronto: com as variáveis no inicial, `npm run guide:expected` sem diff em todas as demandas.

Ordem: E-b vem antes de E-c, E-d e E-e. E-g vem antes do RACI final de E-f. E-i depende de TL-i.

## Como ficou (2026-12-29)

- **O ciclo já tinha saído dos nós de time.** A demanda `programa` (spec `hierarquia-de-demandas`), criada depois desta área, passou a receber os ritos de programa em `acontece_em`. O ciclo continua nos ritos, como na decisão E-1, e agora abre a página de ritos, em ordem e com a borda de artefatos.
- **Quem não está em programa não vê nada novo no fluxo.** Por isso a pergunta "a qual objetivo do PI a feature serve?" é uma subtarefa condicional antes do gate `feat_ent_g2`, e não uma entrada do gate, que apareceria para todos. A regra `ENTRADA_SEM_PRODUTOR` passou a aceitar, numa subtarefa condicional, o artefato que sai de um rito com a mesma condição.
- **Registro do objetivo atendido:** subtarefa condicional `com_mon_t3_st3`, na raia comum de monitoramento.
- **Ligações:** `encaminha` no bug e na chore (esta o relatório achou, não estava na lista). `depende_de` nos dois pontos da descontinuação que esperam a alternativa, então o tipo fica. O teste abre a dívida técnica e segue, por isso a ligação é `aciona`. Os três pontos do texto dele são o mesmo passo, com uma ligação só.
- **Métricas de fluxo:** as definições entraram no `como_aplicar`, porque os campos `checklist` e `recomendacao_padrao` de TL1 ainda não existem.
- **Papel Scrum Master:** a nota tem o id `scrum_master_papel`, porque `scrum_master` já é um cargo.
- **Fontes:** guia e página de cadências da Kanban University, e o Kanban Guide de maio de 2025, lidos em 2026-12-29. As páginas do SAFe sobre os três papéis recusam leitura automática (403): as descrições são próprias do kit, e a correspondência com o SAFe fica não verificada.
- **Fora daqui:** o novo id `modelo_de_plantao` (D52) vai com a área de SRE, que mexe no `incidente.yaml`.

## Decisões para o dono

- **E-1. Onde vive o ciclo do programa.** Decidido em 2026-12-05: opção A (lote aprovado, D19). Segue com a revisão conjunta com tech-lead (C4, confirmado pelo dono).
  - A. Só nos ritos, pelo `seguinte`, mostrado na página de ritos.
  - B. Uma demanda nova "ciclo do programa", com raias e gates.
  - Recomendação: A. O laço já está nos dados, um PI não é uma demanda, e uma demanda nova pesa no Catálogo e nas Jornadas sem ganho.
- **E-2. Papéis de escala: nome e agente.** Decidido em 2026-12-05: D24, opção A com um ajuste. "Scrum Master" no lugar de "coach do time"; dono de negócio do programa, arquiteto do programa e time de sistema com nomes neutros; os quatro sem agente. A opção C (agente de apoio para o arquiteto do programa) não vale. A exceção ao "nome de framework só como sinônimo" vale para o Scrum Master (E6). Texto original das opções abaixo, mantido como histórico (a opção A cita "coach do time", que saiu).
  - A. Nomes neutros em português (coach do time, dono de negócio do programa, arquiteto do programa, time de sistema), com o termo do framework como sinônimo, todos com `atuacao_de_agente: nao`.
  - B. Nomes do framework como nome principal.
  - C. Como A, com o arquiteto do programa em `apoio`, com agente.
  - Recomendação: A. Segue o kit agnóstico e não abre quatro agentes antes de o modelo ser usado. O agente `arquiteto` já cobre o apoio técnico.
- **E-3. Melhoria contínua em fluxo contínuo.** Decidido em 2026-12-05: opção A (lote aprovado, D19).
  - A. Abrir `rito_retrospectiva` às duas cadências.
  - B. Deixar a melhoria na revisão da entrega do serviço.
  - Recomendação: A. O Kanban Guide lido também lista uma retrospectiva de time, e a revisão da entrega fica focada em dados.
- **E-4. Tipos novos de ligação.** Decidido em 2026-12-05: opção A, aceita como direção (D19, grupo com recomendação e sem conflito). Muda o esquema de ligações: sinalizar no PR. Vale a condição já escrita: se nenhum fluxo usar `depende_de` na execução, ele sai antes do merge.
  - A. `encaminha` e `depende_de`.
  - B. Só `encaminha` agora.
  - Recomendação: A. `depende_de` é o que dá à dependência entre demandas a mesma forma da dependência entre times. Se nenhum fluxo usar `depende_de` na execução, ele sai antes do merge.

## Dependências

- **Área Tech Lead, TL7 e TL-i.** Tira o `acontece_em` dos nós, cria a página de ritos por nível e a nota na entrada da feature. E1 e E-i dependem dela. E3 usa a mesma ligação por artefato. As duas áreas precisam ser revisadas juntas.
- **Área Tech Lead, TL1.** Campos `checklist` e `recomendacao_padrao` da técnica, usados em E4.
- **Spec `artefatos-utilizaveis`.** Modelos de `dependencia_entre_times` e `metricas_de_fluxo`.
- **Spec `experiencia-por-papel`.** O filtro por papel precisa conhecer os papéis novos de E6. O seletor lê os papéis dos dados, sem total fixo (D32).
- **Variável de plantão (P8).** A variável `estrutura_time` do incidente passou a ter o nome de exibição "Modelo de plantão", com o mesmo id; conferir se algum texto desta área a cita pelo nome antigo. Não confundir com `estrutura_do_time` (D14). **Decidido em 2026-12-05 (D52): renomear o id para `modelo_de_plantao`**, no próximo PR que tocar o `incidente.yaml` (onda 2 do C7), com as specs de SRE e de escala atualizadas junto.
- **Sessão editorial (direção 5).** Decide quando os ritos de programa e os novos saem de `publico: false`.
- **Agente RTE (apoio).** Propõe o conteúdo. A gravação fica com quem tem execução, depois da revisão do dono.
