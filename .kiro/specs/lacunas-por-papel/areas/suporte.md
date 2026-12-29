# Suporte e atendimento

Escrita em 2026-12-04 pela analista de suporte que avaliou o kit (registro em `docs/registros/reviews/avaliacao-holistica-por-papel.md`: linha "Suporte" de "Lacunas por área", defeito do `bug.yaml` em "Defeitos concretos" e problemas 1, 2 e 6). Segue a direção do dono: quem achou a lacuna atua para fechá-la. O papel `suporte` tem `atuacao_de_agente: apoio`. Por isso o agente de suporte propõe o texto e uma pessoa, ou um agente de execução, aplica.

## Problema

O suporte costuma ser o primeiro a saber que algo quebrou, porque os clientes ligam antes do alerta disparar. Mesmo assim, o fluxo do incidente só começa por alerta técnico, e nenhum passo da triagem é do suporte. Na comunicação com o cliente, o suporte aparece só como apoio da PM. Não há fases de comunicado, e as técnicas de comunicação e de página de status seguem em rascunho. No bug, quem reportou só tem notícia no fim. Não recebe aviso de que o relato chegou, de que foi priorizado ou de que não deu para reproduzir. E a subtarefa que fecha o ciclo manda o suporte avisar a si mesmo. Falta ainda um roteiro de coleta que o atendente consiga usar com o cliente sem termos técnicos, e um jeito simples de saber se o relato é bug, incidente ou pedido de melhoria.

## Diagnóstico

Conferido no conteúdo em 2026-12-04:

| Achado | Evidência |
|---|---|
| O incidente aceita relato só no rótulo | `inc_orq_s0` tem o rótulo "Alerta ou relato de falha em produção", mas `inc_tri_s0` diz "Alerta recebido para triagem". `inc_tri_t1` recebe só `alerta_de_falha` e as três subtarefas (`inc_tri_t1_st1` a `st3`) são do `sre` e olham painéis, logs e runbook |
| Relatos em volume podem ser descartados | `inc_tri_g1` ("Impacto real no cliente?") tem o suporte só como `consultado`, e a saída "não, alarme falso ou sem impacto" é decidida pelos sinais técnicos |
| O bug só vira incidente depois de reproduzido | A ligação `aciona` para `inc_orq_s0` está em `bug_tri_t3`, depois da raia de reprodução (`bug_orq_c1`) e da triagem (`bug_tri_g2`) |
| O suporte não é responsável por nenhum comunicado do incidente | `inc_com_t1_st2`, `inc_com_t2_st1`, `inc_com_t4_st2` e `inc_enc_t2_st1` têm `papel: pm` e `apoio: [suporte]`. No incidente, o suporte só é responsável em `inc_com_t4_st3` (guardar a prova do envio) e `inc_mit_t4_st3` (avisar quem teve dados restaurados) |
| Não existem fases de comunicado | Não há variável de fase. Os comunicados saem em `inc_com` (por severidade) e em `inc_enc_t2`. Mitigação (`inc_mit_t1`) e verificação (`inc_mit_t2`, `inc_mit_g2`) não avisam o cliente |
| Técnicas de comunicação em rascunho e rasas | `tec_comunicacao_incidente` e `tec_status_page` em `content/guide/catalogos/tecnicas.yaml` estão com `status: rascunho` e `publico: false` e não têm `como_aplicar` nem `resultado_esperado`. `tec_comunicacao_incidente` tem um item só em `quando_usar`. As duas somam 35 citações nos fluxos (22 no incidente, 11 na segurança e 2 no bug) |
| Quem reportou não recebe aviso durante o bug | Avisos existem só em `bug_tri_t1` (comportamento esperado), `bug_tri_t2_st2` (virou feature), `bug_tri_t8_st3` (duplicado) e `bug_ent_t6_st2` (corrigido). Não há aviso de recebimento, de prioridade ou falta de previsão (`bug_tri_t4`) nem de não reprodução (`bug_rep_g2` "não" leva direto a `bug_rep_e2` e a `bug_orq_e1`) |
| Suporte avisa o suporte | `bug_ent_t6_st2` tem o rótulo "Avisar quem reportou e o suporte" com `papel: suporte`. O playbook `pb_bug_ent_t6` repete "Avise o reporter e o suporte". Esse é o defeito D30 de `correcoes-da-avaliacao` (tarefa 7.4), que pede a confirmação do agente de suporte |
| Contato com cliente marcado como conversa interna | `bug_rep_t2_st2` (pedir gravação ao relator) e `bug_ent_t6_st2` usam `cf_comunicacao_da_equipe`. A categoria certa, `cf_suporte_e_atendimento`, existe em `ferramentas.yaml` e já é usada em `bug_tri_t8_st3`, `bug_cor_t3_st3`, `inc_com_t4_st3` e `inc_mit_t4_st3` |
| Coleta com dado que o cliente não sabe dar | A `descricao` de `bug_rep_t1_st1` (papel `suporte`) pede "flags ativas", que só o time vê |
| `resposta_ao_relator` estreita | Em `artefatos.yaml`, a descrição fala só de "referência ao requisito", mas o artefato já é usado também para "já é conhecido" (`bug_tri_t8_st3`) e para o aviso de nova demanda (`bug_tri_t2_st2`) |
| Não há tabela de "bug, incidente ou melhoria" | Os critérios estão espalhados em `bug_tri_g1` (defeito, comportamento esperado, feature), em `bug_tri_g2` (seis critérios de potencial incidente) e em `bug_tri_g7` (exposição de dados), todos em linguagem de engenharia |

## Requisitos

### U1. Abrir o incidente a partir de relatos de clientes
- THE variável nova `origem_da_deteccao` (`alerta|relatos|ambos`) SHALL ser gravada no `estado` de `inc_orq_s0` e declarada em `content/guide/catalogos/variaveis.yaml`.
- THE artefato novo `relatos_agrupados` (tipo `sinal`) SHALL registrar quantos clientes relataram, desde quando, o que dizem com as palavras deles, por quais canais e dois ou três exemplos com os dados pessoais mascarados.
- THE `inc_tri_t1` SHALL ganhar, como primeira da lista, a subtarefa "Juntar os relatos parecidos e acionar o plantão", com `papel: suporte`, `quando` em `origem_da_deteccao` diferente de `alerta`, saída `relatos_agrupados` e categoria `cf_suporte_e_atendimento`.
- THE `inc_tri_t1` SHALL ter `relatos_agrupados` nas `entradas`, e `inc_tri_t1_st2` SHALL usar o horário do primeiro relato para delimitar a busca nos sinais.
- THE `inc_tri_s0` SHALL ter o rótulo "Alerta ou relatos recebidos para triagem".
- THE `inc_tri_g1` SHALL receber `relatos_agrupados` como entrada. WHEN há relatos agrupados e os painéis não mostram falha, THE saída "não" SHALL exigir que o SRE devolva ao suporte o motivo, e o playbook `pb_inc_tri_g1` SHALL ter em `evitar`: "Descartar relatos em volume porque o painel está verde".
- THE `bug_rep_t1` SHALL ganhar uma ligação `aciona` para `inc_orq_s0` (demanda `incidente`), com a condição "vários clientes relatam o mesmo problema ao mesmo tempo". Assim o suporte não espera a reprodução para abrir o incidente.
- THE limiar de "vários" SHALL aparecer como valor que cada time calibra, igual ao prazo antecipado do playbook da janela crítica. O kit não fixa número.

### U2. Suporte como dono da comunicação com o cliente
- THE comunicação SHALL separar dois públicos: o interno (liderança, stakeholders, times dependentes), que segue com a PM, e o cliente, que passa ao suporte.
- THE `inc_com_t1` (SEV1) e `inc_com_t2` (SEV2) SHALL ganhar a subtarefa "Publicar o comunicado ao cliente na página de status e responder os chamados abertos", com `papel: suporte`, `consultado: [sre]` (o IC confirma os fatos), `tecnicas` `tec_comunicacao_incidente` (obrigatória) e `tec_status_page` (obrigatória no SEV1, recomendada no SEV2), e categoria `cf_suporte_e_atendimento`.
- THE `inc_com_t3` (SEV3) SHALL ganhar a subtarefa "Responder os clientes que relataram", com `papel: suporte`, sem página de status.
- THE `inc_com_t1_st2` SHALL ter o rótulo "Publicar o comunicado interno a cada 30 minutos". A troca de `tec_status_page` para a subtarefa nova SHALL constar no `porque`.
- THE `inc_com_t4_st2` (comunicado formal) SHALL continuar com a PM, que responde por contrato e lei, e o suporte SHALL continuar como apoio.
- THE `inc_enc_t2` SHALL separar o comunicado de resolução interno (PM) do comunicado de resolução ao cliente (suporte), em duas subtarefas.
- THE aprovação do comunicado ao cliente SHALL ser da PM só no SEV1, inclusive na indisponibilidade geral (`aprova: pm` na subtarefa do SEV1); no SEV2 e no SEV3 o suporte publica sem aprovação da PM, com o IC como `consultado` (decidido em 2026-12-05, D10). No freelance, com uma ou duas pessoas, quem comunica é o dono do produto (papel PM), sem aprovação de terceiros. Os níveis são SEV1 a SEV3 (D8).
- THE cadência ao cliente SHALL ser a mesma da severidade (30 minutos no SEV1, 60 no SEV2), e cada atualização SHALL dizer a hora da próxima.

### U3. Fases do comunicado ao cliente
- THE variável nova `fase_do_comunicado` (`investigando|identificado|monitorando|resolvido`) SHALL marcar em que fase está cada comunicado ao cliente.
- THE fluxo SHALL emitir cada fase neste lugar:

| Fase | Quando | Nó |
|---|---|---|
| investigando | impacto confirmado, causa desconhecida | subtarefas novas de `inc_com_t1`, `inc_com_t2` e `inc_com_t3` (U2) |
| identificado | a ação de mitigação foi escolhida | subtarefa nova em `inc_mit_t1`, também quando `inc_mit_t3` acha nova mitigação |
| monitorando | a mitigação foi aplicada e o serviço está em observação | subtarefa nova em `inc_mit_t2` |
| resolvido | o serviço está estável e o incidente foi encerrado | subtarefa nova de `inc_enc_t2` (U2) |

- WHEN `inc_mit_g2` volta para a mitigação porque o serviço não ficou estável, THE comunicado SHALL voltar para "identificado" e dizer isso ao cliente.
- THE subtarefas de fase SHALL ter `papel: suporte` e valer para SEV1 e SEV2. No SEV3, só o "resolvido" é enviado a quem relatou.
- THE texto de cada fase SHALL vir dos modelos da spec `artefatos-utilizaveis` (blocos investigando, identificado e monitorando de `comunicado_do_incidente` e modelo de `comunicado_de_resolucao`). Esta área não escreve modelo.

### U4. Técnicas de comunicação prontas para publicar
- THE `tec_comunicacao_incidente` SHALL ganhar `como_aplicar` com as quatro fases, a cadência por severidade, quem escreve cada público, a linguagem do cliente (efeito, não componente) e o que não dizer (causa especulativa, culpado, detalhe de infraestrutura, dado pessoal), além de `resultado_esperado`, no mínimo dois `quando_usar` e fontes do catálogo por `fonte_ids`.
- THE `tec_status_page` SHALL ganhar `como_aplicar` com os componentes que o cliente reconhece, os estados por componente, a assinatura de avisos, a página hospedada fora da infraestrutura que ela monitora e a mesma fase e cadência do comunicado, além de `resultado_esperado` e fontes.
- THE duas técnicas SHALL ficar agnósticas: sem nome de ferramenta nem de empresa.
- THE duas técnicas SHALL entrar num lote da spec `sessao-editorial` e só mudar de `rascunho` quando cumprirem as regras automáticas dela.

### U5. Avisos a quem reportou durante o bug
- THE `resposta_ao_relator` SHALL passar a ser "mensagem a quem reportou sobre o andamento do relato", com `variantes`: recebido, comportamento esperado, já conhecido, virou pedido de melhoria, priorizado, sem previsão e não reproduzido. O aviso de corrigido continua sendo `aviso_de_correcao`.
- THE `bug_rep_t1` SHALL ganhar, como primeira da lista, a subtarefa "Confirmar a quem reportou que o relato chegou", com `papel: suporte`, saída `resposta_ao_relator` e categoria `cf_suporte_e_atendimento`.
- THE `bug_tri_t4` SHALL ganhar a subtarefa "Avisar quem reportou da prioridade ou de que não há previsão, com o contorno quando houver", com `papel: suporte`, entradas `prioridade`, `severidade_bug` e `avaliacao_de_impacto` e saída `resposta_ao_relator`.
- THE raia `bug_rep` SHALL ganhar a tarefa `bug_rep_t3` "Avisar quem reportou que não foi possível reproduzir", entre a saída "não" de `bug_rep_g2` e `bug_rep_e2`, com `papel: suporte`. Ela SHALL dizer o que foi tentado e como reabrir, e pedir aviso se o problema voltar.
- THE aviso SHALL chegar também a todos os relatos ligados ao bug como duplicados (`bug_tri_t8`).

### U6. Fechar o ciclo do bug com o responsável certo
- THE `bug_ent_t6_st2` SHALL passar a "Passar ao suporte o que foi corrigido e o que dizer ao cliente", com `papel: dev`, `informado: [suporte]` e saída `aviso_de_correcao` (causa em linguagem simples, versão, como o cliente confirma, se precisa de alguma ação dele).
- THE `bug_ent_t6` SHALL ganhar a subtarefa "Avisar quem reportou que foi corrigido", com `papel: suporte`, entrada `aviso_de_correcao`, saída `resposta_ao_relator` e categoria `cf_suporte_e_atendimento`. Ela inclui os relatos duplicados.
- THE `aviso_de_correcao` SHALL ter a descrição ajustada para "nota ao suporte" e `destinatarios: [suporte]`.
- THE playbook `pb_bug_ent_t6` SHALL trocar "Avise o reporter e o suporte" por dois itens, um por subtarefa, e SHALL tirar a palavra "reporter".
- Esta é a resposta do agente de suporte à consulta de D30 (`correcoes-da-avaliacao`, tarefa 7.4): o suporte deve ser **responsável** pelo aviso ao cliente e **informado** pela nota do time. Com só "suporte informado", o cliente fica sem dono.

### U7. Checklist de coleta sem termos técnicos
- THE catálogo de técnicas SHALL ganhar `tec_coleta_de_relato`, agnóstica, com `como_aplicar` em forma de perguntas ao cliente:
  1. O que você estava tentando fazer?
  2. O que esperava que acontecesse?
  3. O que aconteceu? Apareceu alguma mensagem? Copie o texto ou mande uma foto da tela.
  4. Quando foi? Dia e hora, mesmo que aproximados.
  5. Onde: aplicativo ou site, em qual aparelho e qual navegador, se souber.
  6. Acontece toda vez ou só às vezes? Consegue repetir agora?
  7. Outras pessoas também têm o problema?
  8. Conseguiu terminar de outro jeito?
  9. Isso impede você de trabalhar, vender ou pagar?
  10. Qual o número do pedido, do protocolo ou da conta afetada?
- THE técnica SHALL dizer o que nunca pedir: senha, código de verificação, número completo de cartão ou documento. Também SHALL dizer que dado pessoal entra no ticket mascarado (`tec_mascaramento_de_dados`).
- THE técnica SHALL mapear cada resposta para o campo de `relato_do_bug` e de `ambiente_do_bug` que ela preenche. Também SHALL separar o que o cliente informa do que o time busca depois (versão exata, flags, logs).
- THE `bug_rep_t1_st1`, `bug_rep_t2_st2` e a subtarefa nova de U1 SHALL citar `tec_coleta_de_relato` como obrigatória. A `descricao` de `bug_rep_t1_st1` SHALL perder "flags ativas", que vai para `bug_rep_t1_st2`.
- THE modelo preenchível de `relato_do_bug` é da spec `artefatos-utilizaveis` (tarefa 8). A técnica diz como perguntar e o modelo diz o que registrar. Os dois se apontam e nada é copiado.

### U8. Bug, incidente ou pedido de melhoria, em linguagem de atendimento
- THE kit SHALL ter uma nota do tipo `abordagem`, agnóstica, com a tabela abaixo, e cada linha SHALL apontar para o nó que decide de verdade:

| O que o cliente diz | O que provavelmente é | O que fazer agora | Quem decide no fluxo |
|---|---|---|---|
| "Parou de funcionar para muita gente, agora" | Incidente | Juntar os relatos e acionar o plantão na hora | `inc_tri_g1` |
| "Comigo não funciona como deveria" | Bug | Coletar o relato com o checklist e abrir o bug | `bug_tri_g1` |
| "Funciona, mas eu achei que fazia outra coisa" | Dúvida (comportamento esperado) | Responder com a regra e anotar se a dúvida se repete | `bug_tri_g1`, `bug_tri_t1` |
| "Queria que fizesse também isto" | Pedido de melhoria | Registrar o pedido com quem pediu e por quê | `bug_tri_g1`, `bug_tri_t2` |
| "Estou vendo dados de outra pessoa" ou "entraram na minha conta" | Segurança | Acionar a segurança na hora, sem pedir prova ao cliente | `bug_tri_g7`, `inc_tri_g2` |

- THE nota SHALL listar, em linguagem simples, os sinais que fazem um bug virar incidente, tirados dos critérios de `bug_tri_g2`: cobrança ou pagamento errado, dados que sumiram ou foram trocados, muitos clientes ao mesmo tempo, problema que piora e não tem jeito de contornar, e data importante para o negócio.
- THE nota SHALL dizer que a classificação final é do time no fluxo. O atendimento classifica para saber a quem chamar e o que dizer ao cliente.

### U9. Categoria certa no contato com o cliente
- THE subtarefas em que o suporte fala com o cliente SHALL usar `cf_suporte_e_atendimento`, e não `cf_comunicacao_da_equipe`. Hoje isso vale para `bug_rep_t2_st2`, para a subtarefa nova de `bug_ent_t6` e para todas as subtarefas novas desta área.

### U10. Verificação
- THE cada tarefa desta área SHALL entrar com `npm run validate`, `npm run test:area -- flows` e `npm run guide:expected` revisado. A suíte completa roda antes do PR.
- THE `npm run relatorio:fluxos` SHALL continuar sem perdas no bug e no incidente (subtarefas, RACI, artefatos e categorias).
- THE textos novos SHALL ficar sem travessões, sem emojis e sem nome de empresa ou de cliente. Os exemplos são genéricos (checkout, cupom, pedido).

## Desenho

| O que | Arquivo | Nó ou item | Requisito |
|---|---|---|---|
| Variáveis `origem_da_deteccao` e `fase_do_comunicado` | `content/guide/catalogos/variaveis.yaml` | novas | U1, U3 |
| Artefato `relatos_agrupados` | `content/guide/catalogos/artefatos.yaml` | novo | U1 |
| `resposta_ao_relator` com `variantes`; `aviso_de_correcao` como nota ao suporte | `content/guide/catalogos/artefatos.yaml` | existentes | U5, U6 |
| `tec_coleta_de_relato` | `content/guide/catalogos/tecnicas.yaml` | nova | U7 |
| `como_aplicar`, `resultado_esperado` e fontes | `content/guide/catalogos/tecnicas.yaml` | `tec_comunicacao_incidente`, `tec_status_page` | U4 |
| Origem no início e na triagem; subtarefa do suporte | `content/guide/demandas/incidente.yaml` | `inc_orq_s0`, `inc_tri_s0`, `inc_tri_t1`, `inc_tri_g1`, `pb_inc_tri_t1`, `pb_inc_tri_g1` | U1 |
| Comunicado ao cliente por severidade | `content/guide/demandas/incidente.yaml` | `inc_com_t1`, `inc_com_t2`, `inc_com_t3`, `inc_com_t1_st2` (rótulo) | U2 |
| Fases identificado, monitorando e resolvido | `content/guide/demandas/incidente.yaml` | `inc_mit_t1`, `inc_mit_t2`, `inc_enc_t2` e playbooks | U2, U3 |
| Ligação `aciona` por volume e aviso de recebimento | `content/guide/demandas/bug.yaml` | `bug_rep_t1`, `bug_rep_t1_st1` (descrição) | U1, U5, U7 |
| Aviso de não reprodução | `content/guide/demandas/bug.yaml` | `bug_rep_t3` novo, entre `bug_rep_g2` e `bug_rep_e2`, com playbook `pb_bug_rep_t3` | U5 |
| Aviso de prioridade ou sem previsão | `content/guide/demandas/bug.yaml` | `bug_tri_t4` | U5 |
| Responsável certo no fechamento | `content/guide/demandas/bug.yaml` | `bug_ent_t6_st2`, subtarefa nova em `bug_ent_t6`, `pb_bug_ent_t6` | U6 |
| Categoria de atendimento | `content/guide/demandas/bug.yaml` | `bug_rep_t2_st2` | U9 |
| Nota "bug, incidente ou pedido de melhoria" | `content/pt-BR/fundamentals/<pasta>/`, tipo `abordagem`, com `npm run ids:lock` | nova | U8 |

- Os ids de subtarefa nova usam o próximo número livre da tarefa (por exemplo `inc_tri_t1_st4` e `bug_tri_t4_st4`). A ordem na lista dá a ordem de execução, e por isso as subtarefas de "primeira da lista" ficam no topo, mesmo com número maior.
- Toda subtarefa nova nasce com `status: rascunho`, `exemplo` e `porque`. A publicação segue a `sessao-editorial`.

## Tarefas

- [x] U.1 Variáveis `origem_da_deteccao` e `fase_do_comunicado` e artefato `relatos_agrupados`. Pronto quando `npm run validate` passa e as variáveis aparecem no `estado` de `inc_orq_s0`. _Requirements U1, U3_
- [x] U.2 Técnica `tec_coleta_de_relato` com as perguntas, o que nunca pedir e o mapa para os campos do relato, citada em `bug_rep_t1_st1` e `bug_rep_t2_st2`. A descrição de `bug_rep_t1_st1` fica sem "flags ativas". Pronto quando o check `nivel` passa e a técnica aparece no painel das duas subtarefas. _Requirement U7_
- [x] U.3 Triagem do incidente por relatos: subtarefa do suporte em `inc_tri_t1`, entradas, rótulo de `inc_tri_s0`, playbooks de `inc_tri_t1` e `inc_tri_g1` e ligação `aciona` em `bug_rep_t1`. Pronto quando o diagrama do bug mostra a ligação para o incidente, o painel de `inc_tri_t1` mostra o suporte como responsável e `npm run guide:expected` foi revisado. _Requirement U1_
- [x] U.4 Comunicado ao cliente por severidade em `inc_com_t1`, `inc_com_t2` e `inc_com_t3`, rótulo interno em `inc_com_t1_st2` e duas subtarefas em `inc_enc_t2`. Pronto quando o suporte é responsável em quatro passos do incidente a mais do que hoje e o `relatorio:fluxos` não perde nada. _Requirement U2_
- [x] U.5 Fases identificado e monitorando em `inc_mit_t1` e `inc_mit_t2`, com a volta de fase prevista no playbook de `inc_mit_g2`. Pronto quando as quatro fases aparecem em ordem num percurso SEV1 do diagrama. _Requirement U3_
- [x] U.6 `como_aplicar`, `resultado_esperado`, `quando_usar` e fontes de `tec_comunicacao_incidente` e `tec_status_page`, e as duas técnicas entregues ao lote da `sessao-editorial`. Pronto quando as duas cumprem as regras automáticas da `sessao-editorial`. _Requirement U4_
- [x] U.7 Avisos do bug: variantes de `resposta_ao_relator`, subtarefa de recebimento em `bug_rep_t1`, `bug_rep_t3` com playbook e subtarefa em `bug_tri_t4`. Pronto quando os três avisos aparecem no painel e `bug_rep_g2` "não" passa por `bug_rep_t3`. _Requirement U5_
- [x] U.8 Fechamento do bug: `bug_ent_t6_st2` com o dev e o suporte informado, subtarefa nova do suporte, `aviso_de_correcao` ajustado e `pb_bug_ent_t6` sem "reporter". Feito junto com a tarefa 7.4 de `correcoes-da-avaliacao` para não haver duas mudanças no mesmo nó. Pronto quando o check de D30 (rótulo que avisa o próprio responsável) passa. _Requirement U6_
- [x] U.9 Categoria `cf_suporte_e_atendimento` em `bug_rep_t2_st2` e nas subtarefas novas. Pronto quando nenhuma subtarefa com `papel: suporte` que fala com cliente usa `cf_comunicacao_da_equipe`. _Requirement U9_
- [x] U.10 Nota "bug, incidente ou pedido de melhoria" com a tabela, os sinais de incidente e os links para `bug_tri_g1`, `bug_tri_g2`, `bug_tri_g7`, `inc_tri_g1` e `tec_coleta_de_relato`, com `npm run ids:lock`. Pronto quando a página existe e cada linha leva ao nó certo. _Requirement U8_
- [ ] U.11 `npm run validate`, `npm run test:area -- flows`, `npm run guide:expected` revisado e a suíte completa antes do PR. _Requirement U10_

U.1 vem antes de U.3, U.4 e U.5. U.2 vem antes de U.3 e U.10. U.8 espera a decisão 2, já respondida em 2026-12-05 (D9, duas subtarefas). U.6 pode ir em paralelo.

## Notas da execução (2026-12-29)

- Subtarefa não tem campo `aprova`. A aprovação da PM no SEV1 (D10) virou uma subtarefa própria (`inc_com_t1_st6`), entre escrever e publicar. No freelance ela sai, porque não há terceiro para aprovar.
- `resposta_ao_relator` lista os tipos de mensagem na descrição. `variantes` pede condição por variável, e o tipo de mensagem depende do passo.
- As técnicas de comunicação seguem em rascunho até o lote da `sessao-editorial`.

## Decisões para o dono

Estado em 2026-12-05, segundo `docs/registros/decisoes-do-dono-2026-12-05.md`: as cinco decisões estão decididas (1 em D10, 2 em D9, 3 a 5 no lote D19). O histórico das opções fica abaixo.

1. **Quem aprova o comunicado ao cliente.** (a) O suporte publica e o IC só confirma os fatos (`consultado: [sre]`). (b) A PM aprova cada comunicado (`aprova: pm`). (c) A PM aprova só no SEV1. **Recomendo (c):** no SEV1 o risco de imagem pede um segundo olhar. No SEV2, a aprovação atrasa a cadência de 60 minutos.
   - **Decidido em 2026-12-05 (D10):** opção (c). A PM aprova só no SEV1, inclusive na indisponibilidade geral. No freelance, quem comunica é o dono do produto (papel PM), sem aprovação de terceiros.
2. **Correção de D30.** (a) Só trocar o responsável e deixar o suporte como informado, como está em `correcoes-da-avaliacao`. (b) Dividir em duas subtarefas: o dev passa a nota ao suporte, e o suporte avisa o cliente. **Recomendo (b):** com (a), o aviso ao cliente fica sem dono.
   - **Decidido em 2026-12-05 (D9):** opção (b). O dev passa ao suporte a nota `aviso_de_correcao` e o suporte avisa quem reportou, incluindo duplicados. Fecha o conflito C3.
3. **Onde fica a tabela "bug, incidente ou melhoria".** (a) Nota própria do tipo `abordagem` nos fundamentos. (b) Seção da página do papel suporte (`experiencia-por-papel`). **Recomendo (a):** é um conceito com link próprio que a página do papel pode apontar. Falta escolher a pasta: `fundamentals/product/` ou uma pasta nova para atendimento.
   - **Decidido em 2026-12-05 (lote D19, seção 3.3 do registro):** recomendação (a), nota própria. A escolha da pasta segue aberta, por não constar no registro.
   - **Decidido em 2026-12-05 (D50): pasta `fundamentals/product/`.** Se o suporte ganhar mais fundamentos, a nota se move depois com `ids:lock`, pois o id é estável.
4. **Atalho para o incidente no bug.** (a) Ligação `aciona` em `bug_rep_t1`, sem nó novo. (b) Gate novo em `bug_orq` antes da reprodução ("Muitos clientes relatam o mesmo agora?"). **Recomendo (a):** resolve o atraso sem mais um nó num fluxo que já é grande.
   - **Decidido em 2026-12-05 (lote D19):** recomendação (a), ligação `aciona` em `bug_rep_t1`.
5. **Destinatário externo.** `destinatarios` só aceita papéis, e quem reportou não é papel. (a) Manter `[suporte]` como quem envia. (b) Criar um campo para público externo. **Recomendo (a)** nesta rodada e registrar a limitação em `docs/registros/dividas-tecnicas.md`.
   - **Decidido em 2026-12-05 (lote D19):** recomendação (a), `[suporte]` como quem envia, com a limitação registrada como dívida.

## Dependências

- **`artefatos-utilizaveis`:** modelos de `comunicado_do_incidente` (blocos investigando, identificado e monitorando), `comunicado_de_resolucao` (tarefa 7) e `relato_do_bug` (tarefa 8). Esta área pede também os blocos das variantes de `resposta_ao_relator`, que hoje não estão na fila daquela spec.
- **`glossario-de-engenharia`:** SEV, IC, status page, runbook e hotfix ganham nota lá. Os textos desta área usam a linguagem do cliente e apontam para o glossário quando o termo técnico for inevitável.
- **`experiencia-por-papel`:** a página e a vista "Meus passos" do suporte mostram os passos que esta área cria. Sem esta área, o suporte quase não tem passo próprio no incidente (é responsável só em `inc_com_t4_st3` e `inc_mit_t4_st3`).
- **`correcoes-da-avaliacao`:** D30, tarefa 7.4. U.8 é feita junto.
- **`sessao-editorial`:** publicação de `tec_comunicacao_incidente`, `tec_status_page` e da técnica e da nota novas.
