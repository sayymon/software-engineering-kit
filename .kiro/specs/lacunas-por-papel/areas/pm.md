# Área PM

Escrita em 2026-12-04 pela PM, que avaliou o kit no lugar de uma pessoa de produto (registro em `docs/registros/reviews/avaliacao-holistica-por-papel.md`, linha "PM" de "Lacunas por área" e o erro do Amplitude em "Erros de conteúdo"). Segue a direção 9 do dono: quem achou a lacuna atua para saná-la.

## Diagnóstico

Medido no conteúdo em 2026-12-04:

| Achado | Evidência |
|---|---|
| Técnicas de discovery existem, mas nenhum fluxo as usa | `tec_rice`, `tec_story_mapping` e `tec_opportunity_solution_tree` estão em `content/guide/catalogos/tecnicas.yaml` e não aparecem em nenhum arquivo de `content/guide/demandas/` nem em `raias-comuns.yaml` |
| Não há técnica de entrevista nem de teste de usabilidade | Nenhum `tec_` de entrevista, pesquisa com usuário ou usabilidade; o mais próximo é `tec_prototipacao` |
| Entender e fatiar usam só parte das técnicas | `feat_ent_t3_st2` usa `tec_jobs_to_be_done` e `tec_x5_whys`; `feat_lev_t2_st1` e `feat_cls_t2_st1` usam `tec_invest` e `tec_slicing_vertical`; `feat_cls_t1_st2` usa MoSCoW, WSJF e Kano |
| PRD não é artefato | `content/guide/catalogos/artefatos.yaml` (169 itens) tem `caso_de_negocio`, `metricas_de_sucesso`, `roadmap`, `escopo_da_feature` e `requisitos_levantados`, mas nenhum PRD |
| A raia `com_mon` mede a meta e não decide nada com ela | `metas_atingidas` (variável booleana) entra em `com_mon_g2` e `com_mon_t3`, e a raia termina em `com_mon_e1` "Feature validada em produção" com meta atingida ou não |
| Fundamentos de produto com um item | `content/pt-BR/fundamentals/product/` tem só `metricas_de_produto.md` |
| Ferramentas de produto ausentes | Sem nota: Productboard, Dovetail, Maze, Jira Product Discovery, Pendo, Hotjar e Mixpanel (este só citado em texto em `amplitude.md`, `posthog.md`, `umami.md` e numa stack) |
| Sem categoria para elas | `ferramentas.yaml` tem `cf_analise_de_uso_do_produto`, `cf_sinalizadores_e_experimentos` e `cf_design_e_prototipacao`, mas nada para pesquisa com usuário, teste de usabilidade, gestão de produto e roadmap, ou adoção dentro do produto |
| Amplitude errado | `casosDeUso` com `gestao_de_redes_sociais`; categoria `analytics_de_produto` no front matter e `analytics_produto_web` no corpo; `plataformas` com `self-hosted`, que a página oficial não menciona (consultada em 2026-12-04); preço no corpo, que a regra agnóstica tira das notas; selos com critério "não verificado" |

Conferido nas páginas oficiais em 2026-12-04, só para categoria (preço segue o processo de preços):

| Produto | O que a página diz que é |
|---|---|
| Productboard | Software de gestão de produto: feedback de cliente, roadmap e agentes de IA |
| Dovetail | Repositório de pesquisa com usuário e análise de entrevistas |
| Maze | Pesquisa com usuário: teste de usabilidade, teste de protótipo, questionário e entrevista, com recrutamento |
| Jira Product Discovery | Captura de ideias, priorização com evidência e roadmap dentro do Jira; tem cadastro gratuito, limites não verificados |
| Pendo | Experiência de produto: analytics, guias dentro do produto e feedback |
| Hotjar | O endereço redireciona para uma página da Contentsquare (301); categoria (mapa de calor, gravação de sessão) não verificada nesta consulta |
| Mixpanel | Analytics de produto, com replay de sessão, experimentos e flags |

## Requisitos

### PM-1. Discovery contínuo nas tarefas de entendimento e fatiamento
- THE catálogo de técnicas SHALL ganhar `tec_entrevista_com_usuario` e `tec_teste_de_usabilidade`, agnósticas, com `descricao`, `quando_usar`, `quando_evitar`, `exemplo`, `como_aplicar` (preparação, roteiro, execução, síntese) e `resultado_esperado`.
- THE subtarefa de entender o trabalho do usuário (`feat_ent_t3_st2` e `feat_lev_t1_st5`) SHALL citar `tec_entrevista_com_usuario` como recomendada e `tec_opportunity_solution_tree` como recomendada, com o `porque` de cada uma.
- THE subtarefas de fatiar (`feat_lev_t2_st1` e `feat_cls_t2_st1`) SHALL citar `tec_story_mapping` como recomendada quando a feature tem jornada com várias etapas.
- THE subtarefa de priorizar (`feat_cls_t1_st2`) SHALL citar `tec_rice` ao lado de MoSCoW, WSJF e Kano, com o `porque` que diz quando usar cada uma.
- WHEN a feature muda a interface (gate `feat_spc_g3` "A feature muda a interface que a pessoa usuária vê?") THE caminho do sim SHALL ter uma subtarefa de validar o protótipo com `tec_teste_de_usabilidade`, papel `designer` e apoio `pm`.
- THE técnicas `tec_rice`, `tec_story_mapping` e `tec_opportunity_solution_tree` SHALL passar pela sessão editorial (`sessao-editorial`) antes de ficarem públicas.
- THE cada técnica de discovery SHALL citar fontes do catálogo por `fonte_ids` (spec `referencias-e-concorrentes`): SVPG, Nielsen Norman Group e os livros de referência de cada uma, com edição.

### PM-2. PRD como artefato próprio
- THE catálogo de artefatos SHALL ter `prd` (documento de requisitos de produto), com descrição, quem produz (`pm`), quem consome (`tech_lead`, `designer`, `arquiteto`), seções esperadas (problema, público, métrica de sucesso, escopo e fora do escopo, hipóteses, riscos, perguntas abertas) e a diferença para `caso_de_negocio`, `escopo_da_feature` e `requisitos_levantados`.
- THE `prd` SHALL ser saída da raia de entendimento ou de levantamento da feature e entrada de `feat_spc` (especificação).
- THE template do PRD (o arquivo preenchível) SHALL ser da spec `artefatos-utilizaveis`. Esta área só cria o artefato e a ligação.

### PM-3. Gate de resultado na feature
- THE fluxo da feature (`feature.yaml`) SHALL ter um gate de resultado depois de `feat_orq_c18`, na fase de monitoramento: "As metas foram atingidas? Iterar, pivotar ou encerrar", papel `pm`, apoio `stakeholder` e `tech_lead`. Confere se OKRs, KPIs e critérios de aceitação foram atendidos (D31).
- THE raia `com_mon` SHALL ficar como está, só com `metas_atingidas`. Bug, incidente e demais demandas que passam por `com_mon` não ganham o gate (D31).
- THE gate SHALL ter quatro saídas:
  - **metas atingidas:** segue para `com_mon_e1`.
  - **iterar** (meta parcial, a hipótese se mantém): ligação `aciona` para uma nova demanda de feature (`feat_orq_s0`), com o resultado como entrada.
  - **pivotar** (a hipótese caiu, o problema continua): vira solicitação de mudança, aberta como demanda nova de evolução que começa no entendimento (`feat_ent_s0`), com o aprendizado (`decisao_de_produto`) como entrada. A primeira demanda fecha com o desfecho de pivotada, pelo campo único `desfecho_principal` (C5) (D30; o texto anterior, que voltava ao entendimento da mesma demanda, cedeu).
  - **encerrar** (o problema não vale o custo): abre a demanda `descontinuacao` (remover flag, código e comunicar), papel `pm` com `dev` e `suporte`, em vez de criar tarefa nova.
- THE gate SHALL usar a variável `metas_atingidas` e uma variável nova `decisao_pos_validacao` (`iterar`, `pivotar`, `encerrar`).
- THE decisão SHALL gerar o artefato `decisao_de_produto` com o dado que a sustenta, para ser auditável.
- THE técnica `tec_okrs` e uma técnica nova `tec_criterio_de_parada` (definir antes do lançamento o limiar que leva a cada saída) SHALL ser citadas no gate.
- THE `relatorio:fluxos` SHALL continuar sem perdas para `comum` depois da mudança, e só `feature.yaml` e seus snapshots de `guide:expected` mudam.

### PM-4. Fundamentos de produto
- THE `content/pt-BR/fundamentals/product/` SHALL ganhar notas agnósticas para: discovery contínuo, descoberta e entrega em duas trilhas, resultado contra entrega (outcome e output), hipótese de produto e experimento, métricas norte e de guardrail (ligada a `metricas_de_produto` e `tec_guardrail_metrics`), priorização (visão de conjunto que aponta para RICE, WSJF, Kano e MoSCoW), roadmap por resultado, e ciclo de vida da feature até a descontinuação.
- THE cada nota SHALL ter `quando_usar`, `quando_evitar`, exemplo e fontes do catálogo, e nenhuma SHALL citar ferramenta no texto.
- THE página de `metricas_de_produto` SHALL apontar para as notas novas e ser apontada por elas.

### PM-5. Ferramentas de produto
- THE catálogo SHALL ter categorias para as funções que faltam: pesquisa com usuário e repositório de insights, teste de usabilidade e protótipo, gestão de produto (ideias, priorização, roadmap) e adoção dentro do produto (guias e feedback). Mapa de calor e gravação de sessão SHALL entrar como funcionalidade de analytics de produto, sem categoria própria (Q3, lote aprovado em D19).
- THE `ferramentas.yaml` SHALL ter as categorias de ferramenta correspondentes (por exemplo `cf_pesquisa_com_usuario`, `cf_gestao_de_produto`) e elas SHALL ser citadas nas subtarefas de PM-1 e PM-3.
- THE catálogo SHALL ter notas de ferramenta para Productboard, Dovetail, Maze, Jira Product Discovery, Pendo, Hotjar e Mixpanel, cada uma com empresa, categoria, casos de uso, `dataVerificacao` e plano em `content/data/precos` ou o motivo em `tools/precos/sem-plano.json`.
- WHEN a página oficial redireciona para outra empresa (Hotjar) THE nota SHALL registrar a empresa atual com fonte e data, e a categoria SHALL ser conferida de novo antes de gravar.
- THE menções em texto a Mixpanel (`amplitude.md`, `posthog.md`, `umami.md` e a stack) SHALL virar link para a nota nova.

### PM-6. Correções do Amplitude
- THE `amplitude.md` SHALL sair de `gestao_de_redes_sociais` e ficar só com casos de uso de produto e marketing que a página oficial sustenta.
- THE categoria do corpo e a do front matter SHALL ser a mesma. Se `analytics_de_produto` e `analytics_produto_web` forem o mesmo conceito, a duplicação SHALL virar achado para `correcoes-da-avaliacao` (um conceito, uma nota).
- THE `plataformas` SHALL perder `self-hosted` ou ganhar fonte que o sustente.
- THE preço SHALL sair do corpo da nota e ficar só em `content/data/precos`, como manda a regra agnóstica.
- THE `funcionalidades` SHALL listar o que a página oficial mostra (analytics, experimentos, replay de sessão, guias e questionários), com data.
- THE selos com critério "não verificado" SHALL seguir a regra que a spec `criterios-de-recomendacao` definir.
- THE mesma revisão SHALL valer para PostHog e Umami, que dividem a categoria.

## Fora do escopo

- O template preenchível do PRD: `artefatos-utilizaveis`.
- A visão "o que eu faço agora" do PM no fluxo: `experiencia-por-papel`.
- Definir RACI, gate e raia no glossário: `glossario-de-engenharia`.
- Publicar as técnicas que hoje estão como rascunho: `sessao-editorial`.
- Roadmap como artefato já existe (`roadmap`). Uma raia de planejamento de roadmap fica para a área de escala e o RTE, se o dono quiser.

## Tarefas

- [x] PM.1 Técnicas `tec_entrevista_com_usuario` e `tec_teste_de_usabilidade` no catálogo, agnósticas, com fontes do catálogo. _Requirement PM-1_
- [x] PM.2 Ligar `tec_opportunity_solution_tree`, `tec_entrevista_com_usuario`, `tec_story_mapping` e `tec_rice` às subtarefas `feat_ent_t3_st2`, `feat_lev_t1_st5`, `feat_lev_t2_st1`, `feat_cls_t2_st1` e `feat_cls_t1_st2`, com `porque`. `relatorio:fluxos` sem perda. _Requirement PM-1_
- [x] PM.3 Subtarefa de validar protótipo com `tec_teste_de_usabilidade` no caminho "muda a interface". _Requirement PM-1_
- [x] PM.4 Artefato `prd` em `artefatos.yaml`, saída do entendimento ou levantamento e entrada de `feat_spc`; ligação ao template quando `artefatos-utilizaveis` o entregar. _Requirement PM-2_
- [x] PM.5 Gate de resultado só na feature, depois de `feat_orq_c18` (D31), com as quatro saídas, variável `decisao_pos_validacao`, artefato `decisao_de_produto`, técnica `tec_criterio_de_parada`, ligações para `feat_orq_s0` (iterar) e para demanda nova de evolução começando em `feat_ent_s0` (pivotar, D30), e ligação para `descontinuacao` (encerrar). `npm run guide:expected` revisado só em `feature`. _Requirement PM-3_
- [x] PM.6 Notas de fundamentos de produto (oito) com `npm run ids:lock`, ligadas a `metricas_de_produto`. _Requirement PM-4_
- [x] PM.7 Categorias de ferramenta de produto e as `cf_` correspondentes, citadas nas subtarefas de PM.2, PM.3 e PM.5. _Requirement PM-5_
- [x] PM.8 Notas de Productboard, Dovetail, Maze, Jira Product Discovery, Pendo, Hotjar e Mixpanel, com empresa, plano ou motivo em `sem-plano.json`, e links nas menções de Mixpanel. _Requirement PM-5_
- [x] PM.9 Correções do Amplitude, revisão de PostHog e Umami, achado de categoria duplicada repassado a `correcoes-da-avaliacao`. _Requirement PM-6_
- [x] PM.10 `npm run validate`, `npm run test:area -- flows`, `-- catalog` e `-- conteudo`, e a suíte completa antes do PR. _Requirements PM-1 a PM-6_

PM.1 vem antes de PM.2 e PM.3. PM.7 vem antes de PM.8. PM.9 é independente e pode ir primeiro, porque corrige erro publicado.

## Notas da execução (2026-12-29)

- "Iterar" e "pivotar" fecham a demanda em fins próprios (`feat_orq_e6` e `feat_orq_e7`), sem `ligacoes`: o validador não aceita ligação para a própria demanda. O playbook diz onde a demanda nova começa. "Encerrar" tem a ligação `aciona` para `descontinuacao`.
- O gate é o `feat_orq_g1`. Com a meta atingida, segue para o `feat_orq_e1`, que já existia.
- Pesquisa com usuário e teste de usabilidade ficaram numa categoria só, porque as ferramentas lidas fazem as duas coisas.
- As seis ferramentas novas entraram como linha da tabela, sem nota longa. O Mixpanel já tinha linha. O Hotjar está com a Contentsquare, para onde o site leva. O Productboard não mostra o valor no texto da página: motivo em `sem-plano.json`.
- `analytics_de_produto` e `analytics_produto_web` são categorias diferentes (dentro do produto e audiência de site). O erro era o link no corpo das notas, com o nome antigo. Não há duplicação para repassar.
- Amplitude, PostHog, Umami e Mixpanel saíram de `gestao_de_redes_sociais`.

## Perguntas para o dono

1. O gate de resultado entra em `com_mon` (vale para toda demanda que valida em produção) ou só na feature? Decidido em 2026-12-05: D31, só na feature, depois de `feat_orq_c18`. Opção histórica: em `com_mon`, nas sete demandas que a chamam (descartada: iterar e pivotar não fazem sentido em bug, segurança, migração e infraestrutura).
2. "Pivotar" volta ao entendimento da mesma demanda ou abre uma demanda nova? Decidido em 2026-12-05: D30, abre demanda nova de evolução, com o aprendizado como entrada. O requisito PM-3 cedeu e foi reescrito. Opção histórica: voltar à mesma demanda.
3. Mapa de calor e gravação de sessão: categoria própria ou funcionalidade de analytics de produto? Decidido em 2026-12-05: funcionalidade de analytics de produto (lote, D19, recomendação do PM). Opção histórica: categoria própria.
4. As ferramentas de produto entram nesta área ou na spec `expandir-catalogo-ferramentas`? Em aberto: o levantamento classifica como lote, mas não traz recomendação escrita, e o registro de decisões não a decide. Por enquanto os requisitos PM-5 e as tarefas PM.7 e PM.8 seguem nesta área, como já estavam escritos.
   - **Decidido em 2026-12-05 (D50): A.** Ficam nesta área (PM-5, PM.7, PM.8). A spec `expandir-catalogo-ferramentas` está concluída (PR #10, v1.0.0) e não é reaberta.
