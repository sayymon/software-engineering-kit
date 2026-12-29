# Lacunas do Tech Lead

Estado: rascunho.

Escrita em 2026-12-04 pelo agente Tech Lead, a partir da avaliação holística por papel (`docs/registros/reviews/avaliacao-holistica-por-papel.md`, linha "Tech Lead" das lacunas e problemas 1 a 3). Os modelos de artefato (Definition of Done, registro do review, post-mortem) ficam na spec `artefatos-utilizaveis`. A interface do caminho mínimo fica na spec `experiencia-por-papel`. Aqui fica o conteúdo.

## O que a pessoa sentiu

Quem lidera o time chega com perguntas de todo dia: abro hotfix ou não? Como reviso este PR? Branch curta ou longa? Esta história pode entrar? Isto vai para o agente? O kit tem as técnicas, mas em fichas de três linhas, sem passos e sem uma opinião padrão. E o fluxo da feature tem 78 nós, sem dizer quais são indispensáveis.

## Situação medida (2026-12-04, `main` em 51a58e45)

- `content/guide/catalogos/tecnicas.yaml` tem 164 técnicas. 66 não têm `como_aplicar` nem `resultado_esperado`. Nenhuma tem checklist nem recomendação padrão como campo. Todas com `publico: false`.
- Técnicas do dia a dia do papel e o estado de cada uma:

| Técnica | Estado |
|---|---|
| `tec_code_review` | 3 linhas, sem `como_aplicar` |
| `tec_revisao_de_pr` | rica: perspectivas, formato de comentário e boas práticas, mas sem `como_aplicar` |
| `tec_checklist_revisao` | 3 linhas, sem `como_aplicar` |
| `tec_hotfix` | 3 linhas, sem `como_aplicar` |
| `tec_estrategia_de_branches` | 3 linhas, sem `como_aplicar` |
| `tec_trunk_based_development` | completa (`como_aplicar` e resultado) |
| `tec_definition_of_ready` | completa, sem checklist |
| `tec_matriz_de_alocacao` | 3 linhas, sem `como_aplicar`, e é `obrigatoria` em `com_set_t3_st1` |
| `tec_blameless_postmortem` e `tec_acoes_corretivas` | 3 linhas, sem `como_aplicar` |

- Nas subtarefas em que o Tech Lead é responsável, as técnicas mais citadas sem `como_aplicar` são `tec_mapa_de_interessados` (5), `tec_acoes_corretivas` (4), `tec_checklist_revisao` (4), `tec_blameless_postmortem` (3), `tec_code_review`, `tec_rollback` e `tec_matriz_de_alocacao` (2 cada).
- Não há técnica de Definition of Done: ela é o artefato `definition_of_done` (modelo na spec `artefatos-utilizaveis`).
- O papel diz "Decidir hotfix", mas o gate `bug_tri_g5` ("Bloqueante ou de alto impacto?") tem `papel: pm` e o Tech Lead só como `apoio`.
- O desenho da estratégia de branch já existe, por demanda, no campo `estrategia_de_branch` (as 12 demandas têm). Falta a técnica dizer qual escolher.
- Ritos: os seis de `nivel: programa` em `content/guide/ritos.yaml` apontam `acontece_em` para nós de uma feature ou de um bug. Por exemplo, `rito_pi_planning` em `feat_orq_c6` e `com_set_t3`, `rito_art_sync` em `com_exe_g1`, `rito_inspect_adapt` em `com_mon_g2` e `bug_pre_t1`. Um PI não acontece dentro de uma feature.
- Nós por demanda: incidente 85, feature 78, bug 75, segurança 44. Nenhum campo marca o essencial.

## Requisitos

### TL1. Técnicas do dia a dia completas
- THE técnicas `tec_code_review`, `tec_revisao_de_pr`, `tec_checklist_revisao`, `tec_hotfix`, `tec_estrategia_de_branches`, `tec_definition_of_ready`, `tec_matriz_de_alocacao`, `tec_blameless_postmortem` e `tec_acoes_corretivas` SHALL ter `como_aplicar` (de 3 a 7 passos), `resultado_esperado`, `checklist` e `recomendacao_padrao`.
- THE esquema `Tecnica` (`lib/flows/schema/conceituais.ts`) SHALL aceitar `checklist` (lista de itens verificáveis, com resposta sim ou não) e `recomendacao_padrao` (uma frase: o que fazer quando não há motivo para outra coisa, e quando não seguir).
- THE página da técnica SHALL mostrar o checklist com `- [ ]` copiável e a recomendação padrão em destaque, antes de "Quando usar".
- THE cada técnica SHALL citar ao menos uma fonte lida, com data, ou dizer "não verificado".
- THE texto SHALL seguir a regra de conteúdo abstrato: sem ferramenta, empresa ou versão.

### TL2. Fronteira entre as técnicas de review
- THE `tec_code_review` SHALL descrever a prática: quem revisa, tamanho do PR, prazo de resposta, quando pedir segunda revisão e quem aprova.
- THE `tec_revisao_de_pr` SHALL ser o roteiro de leitura (as perspectivas), e o `como_aplicar` dela SHALL dizer a ordem: antes do diff, depois uma perspectiva por vez, por último a validação dos bloqueantes.
- THE `tec_checklist_revisao` SHALL ser a lista curta do time que cresce com cada escape (saída `regra_de_revisao` da análise de escape), e não repetir as perspectivas.
- THE as três SHALL apontar umas para as outras pelo texto de `como_aplicar`, sem copiar o conteúdo.

### TL3. Recomendações padrão
- THE estratégia de branch SHALL recomendar desenvolvimento em tronco (branch de até um dia, linha principal sempre integrável, trabalho incompleto atrás de sinalizador) e dizer quando não seguir: versões suportadas em paralelo ou integração sem teste confiável, quando cabe branch de release.
- THE hotfix SHALL recomendar: só para defeito bloqueante, perda ou corrupção de dados, ou falha de segurança. Escopo mínimo, teste que reproduz o defeito, revisão por uma pessoa e a mesma correção integrada à linha principal. O resto vai para o backlog.
- THE code review SHALL recomendar PR pequeno, primeira resposta no mesmo dia útil e no máximo um ciclo de idas e vindas antes de conversar ao vivo. Os números SHALL vir de fonte lida ou ficar marcados "não verificado".
- THE Definition of Ready SHALL recomendar um checklist curto (critério de aceite com exemplo, dependência confirmada, cabe numa iteração, risco conhecido) e alertar contra virar portão burocrático.

### TL4. Quem decide o hotfix
- THE gate `bug_tri_g5` SHALL ter o RACI coerente com o papel: responde o tech lead ou a pessoa desenvolvedora que atua no ticket de origem (incidente ou bug), para subir em produção com urgência (decisão TL-1, D27). O PM continua consultado sobre o impacto no negócio e deixa de ser o responsável pelo gate.
- THE mesma regra SHALL valer no gate de hotfix de `incidente.yaml`.
- THE playbook do gate SHALL citar o critério de TL3 e a técnica `tec_hotfix`.

### TL5. Critério de tarefa delegável a agente
- THE `tec_matriz_de_alocacao` SHALL ter o critério escrito, aplicado tarefa a tarefa, com três saídas (agente, híbrida, pessoa):
  - verificável: há teste automático ou checagem objetiva do resultado;
  - contexto escrito: spec, critério de aceite e regras do repositório bastam;
  - escopo pequeno e reversível: cabe num PR e volta atrás sem dano;
  - sem decisão de negócio, de contrato com outro time, de arquitetura difícil de reverter;
  - sem toque em segredo, dinheiro, dado pessoal ou produção;
  - erro detectável no review.
- THE recomendação padrão SHALL ser: todos os itens sim, agente; algum item não, mas a parte mecânica separável, híbrida (a pessoa decide, o agente executa); na dúvida, pessoa.
- THE `tec_agente_de_codigo` SHALL apontar para o critério em vez de repetir os seus próprios "quando usar".
- THE modelo do artefato `plano_de_alocacao` SHALL entrar na fila da spec `artefatos-utilizaveis` com a coluna "por que" por tarefa.

### TL6. Caminho mínimo no conteúdo
- THE cada demanda SHALL declarar o caminho mínimo no formato que a spec `experiencia-por-papel` decidir (decisão 3 dela). Se for o desfecho principal, o Tech Lead escolhe o `fim` de cada demanda.
- WHEN o trajeto até o desfecho passa por uma bifurcação com mais de uma saída que chega lá (por exemplo, hotfix ou backlog no bug) THE demanda SHALL declarar a saída do caminho mínimo nessa bifurcação, para a derivação não escolher ao acaso.
- THE caminho mínimo SHALL manter os passos de segurança do fluxo: teste que prova a mudança, review, verificação em produção e, onde existir, o gate de segurança.
- THE meta SHALL ser até 15 tarefas por demanda. Acima disso, a demanda vai para revisão de conteúdo, não para corte silencioso.
- THE ordem SHALL ser: bug, feature e incidente (mais nós e mais tarefas do Tech Lead), depois as outras nove. No incidente, o caminho mínimo é a base do modo plantão do SRE.

### TL7. Ritos de escala fora dos nós de time
- THE ritos de `nivel: programa` SHALL deixar de usar `acontece_em` com nós de demanda. O vínculo com as demandas SHALL passar pelos artefatos: o PI Planning produz `objetivos_do_pi`, que entram na feature como entrada; o I&A recebe as métricas do programa.
- THE página de ritos SHALL mostrar os ritos por nível (time, programa, operação), e o fluxo de uma demanda SHALL mostrar só os ritos de time e de operação.
- WHEN o modelo de trabalho declara `atua_em_programa: sim` THE fluxo da feature SHALL mostrar, na entrada, uma nota que aponta para o ciclo do programa.
- THE desenho do ciclo do programa (sequência, cadência, métricas de fluxo) SHALL ficar com a área do RTE nesta spec. Esta área só tira os ritos de dentro dos nós e garante que o fluxo de time não quebre.

## Design

- Campos novos da técnica: `checklist: z.array(text).optional()` e `recomendacao_padrao: text.optional()` em `Tecnica`. Entram em `x-translatable` do esquema JSON e em `site/src/common/render/entity.ts`, perto de `como_aplicar`.
- Exemplo do formato:

```yaml
- id: tec_hotfix
  recomendacao_padrao: "Hotfix só para defeito bloqueante, perda de dados ou falha de segurança. O resto entra no backlog com a prioridade da matriz de severidade."
  checklist:
  - "O defeito é bloqueante, perde dados ou abre falha de segurança?"
  - "Há teste que reproduz o defeito?"
  - "O escopo tem só a correção?"
  - "Uma pessoa revisou?"
  - "A correção também entrou na linha principal?"
```

- Os checks `nivel` e `estilo` já cobrem `tecnicas.yaml`. Nenhum check novo para TL1.
- TL7: `acontece_em` vira opcional para `nivel: programa` e proibido com id de nó de demanda nesse nível (regra nova em `lib/flows/guide/validate/rules.ts`). Os artefatos `objetivos_do_pi` e afins passam a ser entrada dos nós da feature que hoje recebem o rito.
- TL6 depende do campo da spec `experiencia-por-papel`. Se for o desfecho principal, a saída padrão das bifurcações entra como lista no cabeçalho da demanda (`caminho_minimo: { fim, via: [{ de, para }] }`), conferida pelo `validate`.

## Tarefas

- [x] TL-a. Decisões TL-1 a TL-3 respondidas pelo dono. TL-1 respondida em 2026-12-05 (D27); TL-2 e TL-3 seguem abertas, porque o levantamento de 2026-12-05 não as lista e o registro não as decide. _Requirements TL4, TL5, TL6_
- [x] TL-b. Campos `checklist` e `recomendacao_padrao` no esquema, no JSON Schema e na página da técnica, com teste da área do guia. _Requirement TL1_
- [x] TL-c. Conteúdo das três técnicas de review, com a fronteira de TL2 e fonte lida. _Requirements TL1, TL2, TL3_
- [x] TL-d. Conteúdo de `tec_hotfix`, `tec_estrategia_de_branches` (com `tec_trunk_based_development` como recomendação) e `tec_definition_of_ready`. _Requirements TL1, TL3_
- [x] TL-e. RACI e playbook do gate `bug_tri_g5` (e o gate de hotfix do incidente) com a resposta de D27. _Requirement TL4_
- [x] TL-f. Critério de delegação em `tec_matriz_de_alocacao`, `tec_agente_de_codigo` apontando para ele, e `plano_de_alocacao` na fila de modelos. _Requirement TL5_
- [x] TL-g. Conteúdo de `tec_blameless_postmortem` e `tec_acoes_corretivas`, acertado com o agente SRE e com o modelo de `post_mortem`. _Requirement TL1_
- [x] TL-h. Caminho mínimo de bug, feature e incidente, depois das outras nove demandas, quando o campo da `experiencia-por-papel` existir. _Requirement TL6_
- [x] TL-i. Ritos de programa sem `acontece_em` em nós de demanda, regra no `validate`, ligação por artefatos, junto com a área do RTE. _Requirement TL7_

TL-b vem antes de TL-c, TL-d, TL-f e TL-g. TL-h espera a `experiencia-por-papel`. TL-i espera a área do RTE.

## Notas da execução (2026-12-29)

- **TL-b:** entrou só o campo `checklist`. O `recomendacao_padrao` nasce na spec `recomendacao-e-selos`, com fonte e data, como decidido em D50. Até lá, a recomendação está escrita nos passos de cada técnica.
- **TL-c:** os números de revisão vêm de fonte lida em 2026-12-29: resposta em até um dia útil, cerca de 100 linhas como tamanho razoável e 1.000 como demais.
- **TL-e:** o `incidente.yaml` não tem gate de hotfix. A correção segue como bug e passa pelo `bug_tri_g5`, então a regra de D27 mora num lugar só.
- **TL-f:** a coluna "por que" do modelo de `plano_de_alocacao` fica para a spec `artefatos-utilizaveis`, que espera o dono.
- **TL-h e TL-i:** já estavam prontas. O caminho mínimo foi revisado pelo dono em 2026-12-25, e os ritos de programa só acontecem em passos da demanda `programa`.

## Decisões para o dono

- **TL-1. Quem decide o hotfix.** Decidido em 2026-12-05: D27, resposta própria, que difere da recomendação do agente. Responde o tech lead ou a pessoa desenvolvedora do ticket de origem (incidente ou bug). A opção A (tech lead responde) é a mais próxima; a recomendação B (PM responde, tech lead aprova) não foi a escolhida.
  - A. Tech Lead responde (`papel: tech_lead`), PM consultado sobre o impacto no negócio.
  - B. PM responde pela prioridade e o Tech Lead aprova (`aprova: tech_lead`), porque o critério é técnico.
  - C. Manter PM e tirar "Decidir hotfix" da descrição do papel.
  - Recomendação: B. A prioridade é do produto, mas o critério de hotfix (bloqueante, dados, segurança) é técnico, e quem aprova precisa entender o risco da mudança fora do ciclo.
- **TL-2. Recomendação padrão como opinião do kit.** Em aberto. D28 mantém a opinião negativa do kit como visão, mas não decide este campo; não entrou no lote nem no registro.
  - **Decidido em 2026-12-05 (D50): A, com a exigência de critério.** A `recomendacao_padrao` leva fonte e data, como todo selo (D28, D40), e nasce dentro da spec `recomendacao-e-selos`, não como campo solto do tech lead.
  - A. Campo `recomendacao_padrao` com uma opinião clara, como um radar de tecnologia faz, e o "quando não seguir" junto.
  - B. Sem opinião: só quando usar e quando evitar, como hoje.
  - Recomendação: A. A avaliação cobrou opinião clara, e quem está perdido precisa de um padrão para começar.
- **TL-3. Critério de delegação no fluxo.** Em aberto, fora do levantamento do lote. Se virar o campo por subtarefa (opção B), a variação manual ou com IA de D17 mora na mesma subtarefa.
  - **Decidido em 2026-12-05 (D50): A agora e B depois.** Só na técnica por enquanto. O campo por subtarefa volta depois de testar o critério na raia de execução da feature.
  - A. Só na técnica, aplicado na tarefa `com_set_t3` como hoje.
  - B. Também um campo opcional por subtarefa com a delegação sugerida (agente, híbrida, pessoa) e o porquê, mostrado no painel.
  - Recomendação: A agora e B depois de testar o critério na raia de execução da feature. Marcar 317 subtarefas antes de o critério ser validado gera retrabalho.
