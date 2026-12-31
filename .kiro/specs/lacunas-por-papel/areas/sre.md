# SRE e infraestrutura

Estado: rascunho.

Escrita em 2026-12-04 pelo agente SRE, a partir da avaliação holística por papel (`docs/registros/reviews/avaliacao-holistica-por-papel.md`: linha "SRE e infra" das lacunas, problemas 1, 2 e 4 e os dois erros de conteúdo marcados "SRE"). O modo de apresentação por papel (lente, "Meus passos", página do papel) fica na spec `experiencia-por-papel`. Os modelos de post-mortem, comunicado e linha do tempo, e o recipiente da matriz de severidade, ficam na `artefatos-utilizaveis`. Aqui fica o conteúdo do papel.

## O problema

Quem está de plantão abre o fluxo do incidente e encontra 85 nós em 11 raias, sem uma lista do que fazer agora. A matriz de severidade é uma ficha de três linhas, e os exemplos de SEV2 da técnica, do playbook e da subtarefa usam critérios diferentes. O fluxo de infraestrutura planeja bem a mudança, mas a aplicação e a verificação passam por raias escritas para feature ("Reverter ou desligar a feature"), sem critério de rollback, sem drift e sem change freeze próprio. SLO e orçamento de erro aparecem como técnica de consulta, não como política que muda o que o time faz. E o caso de uso `resposta_a_incidentes` pede funcionalidades de LLM no lugar das de operação.

## Situação medida (2026-12-04, `main` em 51a58e45)

- `content/guide/demandas/incidente.yaml`: orquestradora `inc_orq` com 10 chamadas (`inc_orq_c1` a `inc_orq_c10`) e 2 fins. A severidade é `sev1|sev2|sev3` em todo o fluxo. Nenhum nó fala em SEV4.
- Exemplos de SEV2 que divergem:
  - `tec_matriz_severidade` (`content/guide/catalogos/tecnicas.yaml`): "Erro em 2% de uma região: SEV2".
  - `pb_inc_cls_t1`: "Checkout com 12% de erros, mas com contorno por outro meio de pagamento: classificado como SEV2". O mesmo playbook diz, em `fazer`, "SEV3: impacto limitado, com contorno disponível". O exemplo contradiz a regra do próprio playbook.
  - `inc_cls_t1_st2`: "Indisponibilidade parcial do checkout com perda de receita relevante cai na linha de SEV2".
  - `inc_cls_t1_st3`: registra SEV2 com "há contorno por outro meio de pagamento".
- A definição dos níveis está copiada no `fazer` de `pb_inc_cls_t1`, e não na técnica. Fere "um conceito, uma nota".
- O que cada nível exige já está no fluxo, espalhado: comunicação `inc_com_t1` (SEV1, a cada 30 minutos), `inc_com_t2` (SEV2, a cada 60 minutos), `inc_com_t3` (SEV3, avisar o dono); contenção `inc_con_t1` a `inc_con_t3`; comando `inc_cmd_t1` (SEV3, ticket) e `inc_cmd_t2` a `inc_cmd_t5` por `estrutura_time`; post-mortem formal em `inc_pos_g1` ("SEV1 ou SEV2, ou orçamento de erro estourado"). Nada disso está na matriz. Não há prazo para a primeira comunicação.
- A técnica `tec_matriz_severidade` também é usada no bug (`bug.yaml`, 9 referências), onde a escala é outra ("severidade alta").
- `content/guide/demandas/infraestrutura.yaml`: raia própria só para o plano (`inf_pla`). Depois, `inf_orq` chama raias comuns: `com_pro`, `com_exe`, `com_seg`, `com_rev`, `com_etg` (implantação) e `com_mon` (validação). O desfecho de `com_mon` é `feature_validada`. Não há passo que aplique exatamente o plano revisado, nem critério de rollback escrito antes da janela. A palavra "drift" não aparece no guia fora de IA.
- `tec_code_freeze` existe com nome "Code freeze", mas a descrição fala em mudanças em produção. Aparece no bug, no incidente e em `com_etg`, nunca na infraestrutura.
- `tec_slo_sli` e `tec_error_budget`: fichas curtas, sem `como_aplicar`. O exemplo do orçamento suspende liberações com 70% consumido. Não existe política de orçamento de erro como artefato. O único passo que cria SLO é `bug.yaml` ("Criar alerta e SLO para detectar o problema mais cedo"). Quando `tem_slo` é não, o incidente não pede para definir um.
- `content/pt-BR/tools/use-cases/resposta_a_incidentes.md`: `funcionalidadesNecessarias` com `geracao_de_texto`, `raciocinio`, `tracing`, `avaliacao_de_qualidade` e `automacao_de_workflow`. `tracing` é definido como "registro de cada chamada de modelo e ferramenta". A variação de detecção pede `tracing` e `avaliacao_de_qualidade`. As 37 funcionalidades do kit vivem em `content/pt-BR/ai/features/` e todas são de IA: não existe funcionalidade de operação (alerta, escala de plantão, página de status).
- A `sessao-editorial` já marca o SEV2 e o caso de uso como erros com dono "papel `sre`" (`design.md`, linhas 116 e 117). A correção é desta área.

## Requisitos

### R1. Modo plantão do incidente

- THE incidente SHALL ter um modo plantão: uma lista linear, por fase, do que fazer do alerta ao encerramento, para quem está com o incidente nas mãos, seja qual for o papel (SRE, Tech Lead de time pequeno, dono do serviço).
- THE fases SHALL ser as chamadas da orquestradora `inc_orq_c1` a `inc_orq_c10`, na ordem, com o rótulo delas como título.
- THE cada fase SHALL listar os passos como itens marcáveis (`- [ ]` na versão texto, caixa na versão HTML). Cada item é o rótulo de um nó do guia. Bifurcação vira pergunta com o destino de cada resposta ("Não há impacto real: registre o alarme falso e encerre").
- THE os nós que dependem da severidade (`inc_cmd_t1` a `inc_cmd_t5`, `inc_com_t1` a `inc_com_t3`, `inc_con_t1` a `inc_con_t3`) SHALL aparecer como uma linha por nível dentro da fase, não como passos em sequência.
- THE o modo plantão SHALL usar do guia só: rótulo das chamadas da orquestradora, rótulo das tarefas e bifurcações escolhidas, `condicao` das saídas das bifurcações, o limite de 3 tentativas da raia `inc_mit` (`inc_mit_e2`), o primeiro item de `evitar` do playbook de cada chamada (`pb_inc_orq_c1` a `pb_inc_orq_c10`) como "não faça", os artefatos que a fase entrega (por exemplo, `linha_do_tempo_do_incidente`, `comunicado_do_incidente`) e a matriz de R2 no topo.
- THE o modo plantão SHALL deixar de fora: subtarefas, técnicas, ferramentas, RACI completo, exemplos e diagrama. Cada item leva o link para o nó no fluxo, para quem quiser o detalhe depois.
- THE o modo plantão SHALL ter no máximo 35 itens e caber em 2 folhas A4 na impressão.
- THE página SHALL funcionar com o JavaScript desligado, imprimir em uma coluna, em preto e branco, sem perder informação (nada só por cor), e cumprir a WCAG 2.2 AA.
- THE a lista de nós do modo plantão SHALL ser declarada no guia, por id, e o texto SHALL vir dos nós. O check do `validate` SHALL falhar se um id não existir no incidente ou se o total passar de 35.
- WHEN a spec `experiencia-por-papel` entregar o caminho mínimo (`desfecho_principal`) THE o modo plantão SHALL conter todos os nós do caminho mínimo do incidente. O check confere.

### R2. Matriz de severidade de verdade

- THE `tec_matriz_severidade` SHALL ser a única definição dos níveis. O playbook `pb_inc_cls_t1` e as subtarefas `inc_cls_t1_st2` e `inc_cls_t1_st3` SHALL apontar para ela e deixar de repetir a definição.
- THE a matriz SHALL ter, por nível: critério de impacto, um exemplo, quem é acionado (e se acorda fora do horário), prazo da primeira comunicação, cadência de atualização, contenção esperada e aprendizado exigido. Proposta:

| Nível | Impacto | Exemplo | Quem é acionado | Comunicação | Contenção | Aprendizado |
|---|---|---|---|---|---|---|
| SEV1 | Funcionalidade central fora do ar para todos ou quase todos; perda ou corrupção de dados; dado pessoal exposto; SLA contratual sendo violado | Ninguém consegue concluir uma compra | Plantão primário a qualquer hora, incident commander e plantão secundário; liderança avisada | Primeira em até 15 minutos; atualização a cada 30 minutos; página de status pública | Agressiva: rollback, flag, isolamento | Post-mortem formal |
| SEV2 | Funcionalidade central degradada ou fora para parte dos clientes, sem contorno razoável; ou consumo do orçamento de erro que o esgota antes do fim do período | 12% das compras falham no único meio de pagamento aceito numa região | Plantão primário a qualquer hora; incident commander quando houver mais de um time | Primeira em até 30 minutos; atualização a cada 60 minutos para os afetados | Seletiva: flag e degradação controlada | Post-mortem formal |
| SEV3 | Impacto limitado, com contorno disponível, ou funcionalidade não central; sem risco a dados | 12% das compras falham num meio de pagamento, e os outros funcionam | Dono do serviço no horário de trabalho; ninguém acorda | Aviso ao dono e ticket | Só se houver risco de escalar | Registro leve |

- THE os exemplos de SEV2 e SEV3 SHALL usar o mesmo número com e sem contorno, para mostrar que o contorno decide. O exemplo atual do playbook (12% com contorno como SEV2) SHALL mudar para SEV3.
- THE as cadências SHALL ser as do fluxo (`inc_com_t1`: 30 minutos; `inc_com_t2`: 60 minutos). Os prazos da primeira comunicação (15 e 30 minutos) são proposta do kit, marcada "não verificado" até haver fonte lida que os sustente.
- THE "quem é acionado" SHALL ser escrito por função (plantão primário, secundário, incident commander, dono do serviço), e o modo plantão SHALL traduzir pela `estrutura_time` (no catálogo o nome de exibição passou a "Modelo de plantão", com o mesmo id, segundo o PR #152 ainda não verificado; pendência P8 do registro de decisões, e a variável de contexto `estrutura_do_time` de D14 é outra coisa) (on-call, you-build-you-run, time pequeno, follow-the-sun), como fazem `inc_cmd_t2` a `inc_cmd_t5`. No follow-the-sun, quem está no turno atende e ninguém acorda.
- THE a matriz SHALL trazer três regras: em dúvida entre dois níveis, adote o mais alto e reveja no post-mortem; janela crítica ativa sobe no mínimo um nível (como `inc_cls_t2` já faz); rebaixar exige justificativa na linha do tempo.
- THE a matriz SHALL dizer como o bug se liga a ela: bug que atinge o critério de SEV1 ou SEV2 é um incidente (saída `potencial_incidente` da triagem do bug). Abaixo de SEV3, segue como bug.
- THE a matriz SHALL ter exatamente três níveis, SEV1 a SEV3 (decidido em 2026-12-05, D8). Não existe SEV4: o "sem impacto ao cliente" é um bug no modelo do kit e segue o fluxo de bug. A `artefatos-utilizaveis` (requisito 6 e tarefa 6) ajusta de quatro para três níveis.
- THE aprovação do comunicado no incidente SHALL ser da PM só no SEV1, inclusive na indisponibilidade geral; nos demais níveis o comunicado sai sem aprovação da PM. No freelance, com uma ou duas pessoas, quem comunica é o dono do produto (papel PM), sem aprovação de terceiros (D10). A coluna "Comunicação" da matriz reflete isso.
- THE a técnica SHALL ganhar `como_aplicar` (de 3 a 5 passos: medir o raio de impacto, achar a linha, aplicar as regras, registrar a justificativa) e `resultado_esperado`, com fonte lida e data.

### R3. Infraestrutura: execução na janela e verificação pós-mudança

- THE a demanda de infraestrutura SHALL ter uma raia de aplicação na janela, no lugar da chamada a `com_etg`, com estes passos:
  1. confirmar que a janela está aberta, que não há freeze (R5) nem orçamento esgotado (R6), e quem executa e quem acompanha;
  2. conferir drift antes de aplicar (R4);
  3. aplicar exatamente o plano revisado no PR; se o plano gerado agora diferir do revisado, parar e voltar ao plano;
  4. registrar início, fim e cada passo na linha do tempo da mudança;
  5. gate: a aplicação terminou sem erro dentro da janela? Não: executar o rollback do plano.
- THE a demanda SHALL ter uma raia de verificação pós-mudança, no lugar da chamada a `com_mon`, com:
  1. verificar os indicadores dos serviços afetados listados no plano, durante uma janela de observação declarada no plano;
  2. gate com o critério de rollback escrito antes da janela (por exemplo, taxa de erro acima do limiar por 5 minutos, ou janela de execução estourada). Critério atingido: rollback, sem nova discussão;
  3. conferir que o estado real voltou a bater com o código (drift zero depois da mudança);
  4. desfecho "mudança aplicada e estável" ou "mudança revertida", e "incidente acionado" quando o rollback não restaura o serviço.
- THE o artefato `plano_de_mudanca` SHALL passar a incluir o critério de rollback, a janela de observação e os indicadores a olhar. O modelo copiável fica com a `artefatos-utilizaveis`.
- THE as raias novas SHALL ter subtarefas com papel, técnicas (`tec_rollback`, `tec_canary_release` quando couber, `tec_status_de_janela`, `tec_code_freeze`, `tec_slo_sli`), categorias de ferramenta, perguntas-chave e playbook, para o `npm run relatorio:fluxos` mostrar a demanda completa.

### R4. Drift

- THE o guia SHALL ter uma técnica de detecção de drift: comparar o estado real da infraestrutura com o código, de forma periódica e antes de cada aplicação, e decidir caso a caso entre trazer a mudança para o código ou desfazê-la.
- THE a demanda de infraestrutura SHALL aceitar o drift detectado como entrada: o início da orquestradora diz se a demanda nasceu de uma necessidade ou de um drift, e o drift passa por um gate "a mudança manual foi intencional?" antes do plano.
- THE mudança manual feita durante um incidente SHALL gerar ação corretiva para virar código ou ser desfeita (ligação com `inc_pos_t2`).

### R5. Change freeze

- THE `tec_code_freeze` SHALL ser renomeada para "Congelamento de mudanças (change freeze)", com o mesmo id, e dizer o que conta como mudança: código, infraestrutura, configuração, flags e dados.
- THE a técnica SHALL ganhar `como_aplicar`: quem declara o freeze, onde ele fica visível (`tec_status_de_janela`), como se pede exceção e quem aprova, e como as mudanças voltam depois do freeze em lotes pequenos.
- THE a aplicação na janela (R3) SHALL checar o freeze num gate. Freeze ativo: adiar, ou seguir com exceção aprovada e registrada.

### R6. SLO e política de orçamento de erro

- THE `tec_slo_sli` SHALL ganhar `como_aplicar`: escolher o indicador pelo que o cliente percebe, medir antes de prometer, fixar o objetivo e a janela de medição, e revisar.
- THE `tec_error_budget` SHALL descrever a política, não só o conceito: o orçamento é 1 menos o SLO; o que acontece quando ele acaba (mudanças param, exceto correções urgentes e de segurança, e o time passa a trabalhar em confiabilidade); quando o congelamento acaba (o serviço volta ao SLO); quem decide disputas; e que um único incidente que consome mais de 20% do orçamento exige post-mortem. Fonte: Google SRE Workbook, "Example Error Budget Policy", lida em 2026-12-04.
- THE o exemplo de 70% da técnica SHALL ser explicado como escolha do time (suspender antes de esgotar), ou trocado pelo esgotamento, conforme a decisão SRE-3.
- THE o guia SHALL ter o artefato `politica_de_orcamento_de_erro`, que o time escreve e mantém, entrada dos gates que decidem se uma mudança entra em produção. O modelo copiável fica com a `artefatos-utilizaveis`.
- THE a implantação (`com_etg_g1`, ou um gate novo ao lado) e a aplicação na janela (R3) SHALL perguntar se o orçamento de erro está esgotado. Esgotado: só entra correção urgente ou de segurança.
- THE o gate `inc_pos_g1` SHALL usar o limiar da política ("consumiu mais do que a política permite") no lugar de "orçamento de erro estourado".
- WHEN o incidente termina com `tem_slo` igual a não THE as ações corretivas (`inc_pos_t2` ou `inc_pos_t4`) SHALL incluir definir o SLO do serviço.

### R7. Caso de uso `resposta_a_incidentes`

- THE as funcionalidades do caso SHALL ser de operação: alertas ligados a SLO, escala e acionamento de plantão, página de status, linha do tempo do incidente e automação de workflow.
- THE as funcionalidades de LLM (`geracao_de_texto`, `raciocinio`, `contexto_longo`) SHALL ficar só nas variações que usam IA (`inc-investigacao-agente` e, se o dono quiser, `inc-pos-mortem` e `inc-comunicacao-status`, marcadas como "assistida por IA").
- THE `tracing` e `avaliacao_de_qualidade` SHALL sair da variação `inc-deteccao-alertas`. Ali vale rastreamento distribuído de requisições, que é outra funcionalidade.
- THE `agente_codigo` SHALL sair das categorias do caso e ficar só na variação de investigação assistida.
- THE o texto SHALL seguir a regra de conteúdo abstrato: sem ferramenta nem empresa.

### R8. Fontes e regras

- THE cada técnica tocada SHALL citar ao menos uma fonte lida, com data, ou dizer "não verificado".
- THE o conteúdo SHALL ser agnóstico, sem nome de empresa, ferramenta ou versão, e sem travessões nem emojis.
- THE ids novos SHALL ser travados com `npm run ids:lock`.

Fontes lidas em 2026-12-04:

- PagerDuty Incident Response, "Severity Levels" (docs.pagerduty.com, guia de operações). Cinco níveis; SEV1 e SEV2 são incidentes maiores; "em dúvida, trate como o mais alto e reveja no post-mortem". Serve de referência para a regra de dúvida e para a separação entre incidente e bug. A fonte é de uma empresa: entra como fonte da técnica, não como nome no texto.
- Google SRE Workbook, "Example Error Budget Policy" (sre.google). Congelamento ao esgotar, exceções, fim do congelamento, limiar de 20% para post-mortem.
- Ainda não lidas, a ler antes de escrever: Google SRE Book, "Managing Incidents" (já citada como `sre_managing_incidents` no guia `responder_incidente`); Google SRE Workbook, "Alerting on SLOs" (alerta por taxa de consumo); um manual público de incidentes com cadência de comunicação, para sustentar os prazos de primeira comunicação. Até lá, esses pontos ficam "não verificado".

## Desenho

### Dado do modo plantão

Campo novo na demanda, em `content/guide/demandas/incidente.yaml`, com entrada no `schema/flows.schema.json`:

```yaml
modo_plantao:
  - fase: inc_orq_c1
    itens: [inc_tri_t1, inc_tri_g1, inc_tri_g2]
  - fase: inc_orq_c2
    itens: [inc_cls_t1, inc_cls_g1]
  - fase: inc_orq_c3
    itens: [inc_cmd_g1, inc_cmd_g2, inc_cmd_g3]
    por_severidade: [inc_cmd_t1, inc_cmd_t2, inc_cmd_t3, inc_cmd_t4, inc_cmd_t5]
  - fase: inc_orq_c4
    por_severidade: [inc_com_t1, inc_com_t2, inc_com_t3]
    itens: [inc_com_g2]
  # e assim até inc_orq_c10
```

- O campo só guarda ids. O texto vem do `rotulo` do nó, a pergunta e os destinos vêm da bifurcação, o "não faça" vem do `evitar[0]` do playbook da fase. Nada é copiado.
- Check novo `plantao` no `validate` (com caso plantado no `--self-test`): ids existem no incidente; cada `fase` é chamada de `inc_orq`, na ordem; total de itens de 35 no máximo; quando houver `desfecho_principal`, o caminho mínimo está contido.
- A API do fluxo carrega o campo como os outros campos da demanda.

### Página do modo plantão

- Rota estática `/<locale>/flows/incidente/plantao/`, gerada no build a partir da API do fluxo. HTML puro: `<h1>`, a matriz como `<table>`, uma `<section>` por fase com `<h2>` e `<ol>` de itens. Caixa de marcar é `<input type="checkbox">` com `<label>`, que funciona sem script.
- Folha de impressão: uma coluna, sem cabeçalho global, sem menu, links impressos com o caminho curto, quebra de página evitada dentro de uma fase.
- O fluxo do incidente ganha o link "Modo plantão" na barra, visível também sem JavaScript.
- A versão texto (`- [ ]`) sai do mesmo dado, para copiar no canal do incidente. Formato de download e de skill ficam com a `artefatos-utilizaveis` e a `servidor-mcp`.
- Diferença para a "Meus passos" da `experiencia-por-papel`: lá a lista é por papel e cobre todos os passos dele; aqui é por fase, curta e para quem está com o incidente, qualquer que seja o papel.

### Infraestrutura

- Raias novas em `content/guide/demandas/infraestrutura.yaml`: `inf_apl` (Aplicação na janela) e `inf_ver` (Verificação pós-mudança). `inf_orq_c6` passa a chamar `inf_apl` e `inf_orq_c7`, `inf_ver`. `com_etg` e `com_mon` continuam para feature e bug.
- `inf_orq_s0` ganha a origem (`origem_da_mudanca: necessidade|drift`). Drift entra por um gate antes de `inf_orq_c1`.
- Variáveis novas, se o dono aprovar: `freeze_ativo`, `orcamento_esgotado`. A janela usa `janela_critica` e `tipo_janela`, que já existem.
- Técnica nova: `tec_deteccao_de_drift`. Artefatos novos: `politica_de_orcamento_de_erro` e `registro_da_execucao_da_mudanca` (se o dono não preferir a `linha_do_tempo` genérica).

### Caso de uso

- Funcionalidades novas de operação, uma nota cada: alertas por SLO, escala e acionamento de plantão, página de status, linha do tempo do incidente, rastreamento distribuído. O lugar das notas depende da decisão SRE-4.

## Tarefas

- [x] SRE-a. Decisões SRE-1 a SRE-5 respondidas pelo dono. Respondidas em 2026-12-05: SRE-1 (D8) e SRE-2 (lote D19). Respondidas em 2026-12-30: SRE-3 (D55), SRE-4 (D56) e SRE-5 (D57), as três na opção A. _Requirements R1, R2, R3, R6, R7_. Pronto: decisões registradas nesta seção.
- [x] SRE-b. Ler as fontes pendentes de R8 e registrar título, endereço e data em `content/guide/catalogos/fontes.yaml`, junto com as duas já lidas. _Requirement R8_. Pronto: cada número da matriz e da política com fonte ou "não verificado". **Feito em** 2026-12-29. Lidas "Example Error Budget Policy", "Alerting on SLOs", "Severity Levels" e "During an Incident". Só a cadência de 30 minutos tem fonte; os prazos do primeiro aviso e a cadência de 60 minutos ficaram como "não verificado".
- [x] SRE-c. Matriz de severidade: conteúdo de `tec_matriz_severidade` com a tabela de R2, `como_aplicar` e regras; `pb_inc_cls_t1` aponta para ela e perde a definição copiada; exemplos de `inc_cls_t1_st2`, `inc_cls_t1_st3` e do playbook alinhados (12% com contorno vira SEV3). Feito junto com a tarefa 6 da `artefatos-utilizaveis`, que dá o recipiente. _Requirement R2_. Pronto: `rg "SEV2:" content/guide` acha a definição só na matriz; `npm run validate` passa; `npm run guide:expected` mostra só os textos esperados. **Feito em** 2026-12-29. A tabela fica no campo `matriz` da técnica e é a mesma mostrada no modo plantão.
- [x] SRE-d. Campo `modo_plantao` no esquema e no incidente, e check `plantao` com caso plantado. _Requirement R1_. Pronto: `npm run validate -- --self-test` falha com id inexistente e com 36 itens; `npm run test:area -- flows` passa. **Feito em** 2026-12-29. A lista usa `itens` e `um_de` (só uma linha vale). São 11 fases, porque a avaliação de privacidade (`inc_orq_c11`) entrou depois do desenho. Os casos plantados estão em `tests/flows/plantao.test.ts`, como nos outros checks do guia.
- [x] SRE-e. Página do modo plantão, link no fluxo, folha de impressão e versão texto. _Requirement R1_. Pronto: teste Playwright na área `flows` com JavaScript desligado mostra as 10 fases e a matriz; a impressão em A4 (PDF gerado no teste) tem no máximo 2 páginas; verificação de acessibilidade sem violação AA. **Feito em** 2026-12-29. Página em `/<locale>/flows/incidente/plantao/`, com teste sem JavaScript, de impressão, de celular e de acessibilidade.
- [x] SRE-f. Change freeze: `tec_code_freeze` renomeada e com `como_aplicar`. _Requirement R5_. Pronto: `npm run validate` passa; o nome novo aparece nas páginas que já usam a técnica. **Feito em** 2026-12-29. O nome antigo segue como alias.
- [x] SRE-g. SLO e orçamento de erro: `tec_slo_sli` e `tec_error_budget` com `como_aplicar` e política; artefato `politica_de_orcamento_de_erro` com id travado; gate de orçamento na implantação; `inc_pos_g1` com o limiar da política; ação "definir SLO" quando `tem_slo` é não. _Requirement R6_. Pronto: `npm run relatorio:fluxos` mostra o gate novo com papel e playbook; `npm run validate` passa. **Feito em** 2026-12-29. O artefato nasce em `bug_pre_t5` e é lido por `inc_pos_g1`; a pergunta do orçamento entrou em `com_etg_g1`. O exemplo de 70% ficou, até a decisão SRE-3.
- [x] SRE-h. Drift: `tec_deteccao_de_drift` e a entrada por drift na infraestrutura. _Requirement R4_. Pronto: `npm run validate` passa; a orquestradora tem as duas origens. **Feito em** 2026-12-29. A entrada por drift ficou no início de `inf_pla`, e não em `inf_orq`, porque a orquestradora só chama raias. O id `estrutura_time` virou `modelo_de_plantao` (D52), com redirecionamento.
- [ ] SRE-i. Infraestrutura: raias `inf_apl` e `inf_ver` com subtarefas, RACI, técnicas, categorias de ferramenta, perguntas-chave e playbooks; `plano_de_mudanca` com critério de rollback e janela de observação. Revisão do agente DevOps. _Requirement R3_. Pronto: `npm run relatorio:fluxos` sem lacuna nas raias novas; nenhum nó da infraestrutura chama `com_etg` nem `com_mon`; `npm run test:area -- flows` passa.
- [ ] SRE-j. Caso de uso `resposta_a_incidentes`: funcionalidades de operação no caso, as de LLM só nas variações assistidas, `tracing` e `avaliacao_de_qualidade` fora da detecção. _Requirement R7_. Pronto: `npm run validate` passa (inclusive `nivel`); a página do caso não lista funcionalidade de IA fora das variações marcadas.
- [ ] SRE-k. Entregar à `sessao-editorial` os itens SEV2 e `resposta_a_incidentes` como corrigidos, para ela promover o status. _Requirements R2, R7_. Pronto: os dois itens saem da lista de rebaixados da `sessao-editorial`.

Ordem: SRE-a e SRE-b primeiro. SRE-c antes de SRE-e (a página mostra a matriz). SRE-d antes de SRE-e. SRE-f e SRE-g antes de SRE-i (os gates da aplicação usam freeze e orçamento). SRE-h antes de SRE-i. SRE-j é independente e pode ir logo depois de SRE-a.

## Decisões para o dono

- **SRE-1. Quantos níveis.**
  - A. Três (SEV1 a SEV3), como o fluxo inteiro já usa. O que fica abaixo de SEV3 é bug.
  - B. Quatro (SEV1 a SEV4), como pede a `artefatos-utilizaveis` (requisito 6), com SEV4 sem impacto ao cliente.
  - Recomendação: A. Todos os nós do incidente bifurcam em três níveis, e um SEV4 sem impacto ao cliente já tem fluxo, o de bug. B obriga a mexer em dezenas de nós e no estado `severidade`. Se o dono escolher A, a `artefatos-utilizaveis` ajusta o requisito 6.
  - **Decidido em 2026-12-05 (D8):** opção A, três níveis (SEV1 a SEV3). SEV4 sai, e o requisito 6 e a tarefa 6 da `artefatos-utilizaveis` precisam ser ajustados.
- **SRE-2. De onde vem a lista do modo plantão.**
  - A. Lista curada de ids no guia (`modo_plantao`), conferida pelo `validate`.
  - B. Derivada do caminho mínimo da `experiencia-por-papel`, mais os nós por severidade, sem campo novo.
  - Recomendação: A, com o check exigindo que o caminho mínimo esteja contido. Só a derivação não escolhe o que cabe em 2 folhas nem agrupa por severidade.
  - **Decidido em 2026-12-05 (lote D19, seção 3.3 do registro):** opção A, lista curada em `modo_plantao`.
- **SRE-3. Quando o orçamento de erro congela mudanças.**
  - A. Ao esgotar (100%), como na política de exemplo da fonte.
  - B. Antes de esgotar, num limiar que o time escolhe (o exemplo atual usa 70%).
  - Recomendação: A como padrão do kit, com B citado como variação. Congelar antes reduz entrega sem que o SLO tenha sido violado.
- **SRE-4. Funcionalidades de operação.**
  - A. Notas novas de funcionalidade (alertas por SLO, escala de plantão, página de status, linha do tempo, rastreamento distribuído) num lugar fora de `ai/features`, por exemplo `content/pt-BR/tools/features/`.
  - B. Notas novas em `ai/features`, com tag `operacao`.
  - C. Sem notas novas: o caso fica só com `automacao_de_workflow` e `human_in_the_loop_funcionalidade`, e as categorias fazem o resto.
  - Recomendação: A. A mesma falta deve aparecer em outros casos de operação. C deixa o caso sem dizer o que a ferramenta precisa ter. Decidir junto com a proposta 3 de `fluxos-e-casos-de-uso/reclassificacao.md`.
- **SRE-5. Raias próprias ou raias comuns na infraestrutura.**
  - A. Raias próprias `inf_apl` e `inf_ver`, só para infraestrutura.
  - B. Generalizar `com_etg` e `com_mon` para qualquer mudança, com subtarefas condicionais por demanda.
  - Recomendação: A agora. As raias comuns servem a feature e bug e falam de "feature validada". Generalizar mexe em três demandas de uma vez; pode vir depois, se `inf_apl` e `com_etg` ficarem parecidas.

## Dependências

- `experiencia-por-papel`: modo de apresentação por papel, folha de impressão da página do papel e `desfecho_principal` (caminho mínimo). O modo plantão usa o caminho mínimo no check, quando existir. A medição "SRE no incidente" (tarefa 1 de lá) serve de antes e depois para esta área.
- `artefatos-utilizaveis`: modelos de `post_mortem`, `comunicado_do_incidente`, `comunicado_de_resolucao` e `linha_do_tempo_do_incidente` (tarefa 7, escritos pelo agente SRE); recipiente da matriz de severidade (decisão 2 e tarefa 6, que depende de SRE-1); modelos de `plano_de_mudanca` e `politica_de_orcamento_de_erro`.
- `precos-revisao-dos-mecanismos`: preço comparável das ferramentas de observabilidade, plantão e infraestrutura como código (unidades por recurso e por host, planos incompletos, freemium como gratuito). Esta área não mexe em preço.
- `sessao-editorial`: promove de rascunho o que esta área corrigir (SEV2 e `resposta_a_incidentes`).
- `fluxos-e-casos-de-uso`: proposta 3 de funcionalidades, para a decisão SRE-4.
- Área Tech Lead desta spec: TL-g (`tec_blameless_postmortem` e `tec_acoes_corretivas`, acertados com o agente SRE) e TL6 (caminho mínimo do incidente como base do modo plantão).
- Área Suporte desta spec: comunicados por fase e abertura de incidente a partir de relatos; a matriz de R2 diz o prazo e a cadência que esses comunicados seguem.
- Agente DevOps: revisão das raias `inf_apl` e `inf_ver` e da técnica de drift.
