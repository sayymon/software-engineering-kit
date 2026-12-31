# Segurança

Estado: rascunho.

Papel: `seguranca` (atuação de agente: execução; o dono aprova pelo merge). Entrada: avaliação holística por papel (`docs/registros/reviews/avaliacao-holistica-por-papel.md`), linha "Segurança" das lacunas, problemas 2 e 5 e o erro de conteúdo do OWASP LLM Top 10.

## Problema

A feature só olha a segurança depois que o código está integrado: a raia `com_seg` é o primeiro lugar onde há análise estática, de dependências e de segredos, e a modelagem de ameaças aparece no fim, junto do teste de intrusão. O fluxo de segurança classifica só pelo CVSS, não diz o prazo de correção por severidade e não tem caminho para aceitar um risco com dono e validade. A avaliação de dados pessoais começa só depois da correção em produção, e some quando a exploração está ativa, porque o fluxo vira incidente e o incidente não avalia dados pessoais. A categoria `seguranca_codigo` junta oito funções diferentes, e bug e incidente terminam ou acionam a segurança sem ligar a demanda de segurança.

## Situação medida (2026-12-04)

Medido na branch `docs/specs-pos-avaliacao`, por leitura dos YAML e das notas.

Feature (`content/guide/demandas/feature.yaml`):
- `tec_modelagem_de_ameacas` aparece em `feat_lev_t3` (registrar cards) e em `feat_alo_t2_st2` (marcar tarefas sensíveis), as duas como `recomendada`. Não aparece no requirements (`feat_spc_t2`) nem no design (`feat_spc_t4`, seis subtarefas, nenhuma com `seguranca`).
- O único papel `seguranca` na especificação é apoio em `feat_spc_t1_st3` (riscos de IA). O `requirements.md` tem NFR de segurança só como texto ("desempenho, segurança e disponibilidade precisam de metas numéricas", `feat_spc_t2_st2`).
- A variável `exige_seguranca_reforcada` nasce na classificação (`feat_cls_t1`) e só é lida em `com_seg_t2_st4` ("Modelar as ameaças e testar a intrusão"), depois da integração.

Raias comuns (`content/guide/raias-comuns.yaml`):
- `com_set_t1_st2` configura o pipeline com `tec_devsecops` como `recomendada`. Não diz que SAST, SCA e segredos rodam por PR nem que bloqueiam o merge.
- A revisão de PR (`com_exe_t1_st1`) tem `seguranca` de apoio, mas não recebe o resultado de nenhuma análise automática.
- `com_seg_g1` tem dois ramos ("sem alta ou crítica" aprova, senão reprova). O playbook `pb_com_seg_g1` diz "Médias e baixas entram no backlog com prazo", e nenhum lugar define o prazo.

Fluxo de segurança (`content/guide/demandas/seguranca.yaml`):
- `sec_tri_t2_st2` usa `tec_cvss` (obrigatória) e `tec_modelagem_de_ameacas`. Nada de EPSS nem KEV. O guia `auditar_cves_dependencias` já combina CVSS, KEV, EPSS, alcance e exposição, mas o fluxo não aponta para ele.
- `classificacao_de_risco` descreve "CVSS, exposição, exploração conhecida e dados afetados", sem probabilidade de exploração nem prazo.
- `sec_div_t1` ("Avaliar se houve exposição de dados pessoais") é a primeira tarefa da raia de divulgação, que começa com "Correção em produção". O prazo legal de notificação conta da ciência do incidente, como diz o próprio exemplo de `sec_div_t1_st2`.
- Com exploração ativa, o fluxo termina em `sec_orq_e2` e aciona o incidente. `incidente.yaml` não tem `avaliacao_de_dados_pessoais`, `houve_exposicao_de_dados` nem `notificacao_regulatoria` (0 ocorrências).

Bug e incidente:
- `bug_orq_e6` ("Reclassificado como segurança") não tem `ligacoes`. O `chore` tem a ligação equivalente (`cho_orq_e7` aciona `sec_orq_s0`).
- O fluxo de bug não chama `com_seg`: a correção, inclusive o hotfix, passa por publicação, regressão, E2E, review e implantação sem análise de código, dependências e segredos. Só feature, infraestrutura e segurança chamam `com_seg`.
- `inc_tri_t3_st1` ("Acionar o fluxo de segurança em paralelo ao incidente") não tem `ligacoes` para a demanda de segurança.

Notas e catálogo:
- `fundamentals/patterns/threat_modeling.md`: um parágrafo, `familia: distribuido-arquitetura` (não é família de arquitetura), uma fonte (NIST SSDF), sem STRIDE, sem as quatro perguntas, sem saída. A spec `seguranca-ofensiva-e-confiavel` (concluída) decidiu que STRIDE entra nesta nota, e isso não foi feito.
- `tec_analise_estatica`, `tec_analise_de_dependencias`, `tec_varredura_de_segredos` e `tec_dast` não têm `como_aplicar` nem `resultado_esperado`.
- Categoria `seguranca_codigo`: 18 ferramentas com o link, descrição de uma linha. Por função: SAST (3), segredos (4, das quais 2 também em `deteccao_de_segredos`), SCA e atualização de dependências (6), SBOM (1), DAST e intrusão (2, também em `seguranca_ofensiva`), detecção em execução (1), WAF (1), plataforma que junta várias (1). Uma ferramenta de SAST está em `sca_resposta_cve`. Não há categoria de varredura de IaC, de cadeia de suprimentos, de detecção em execução nem de WAF.
- `cf_seguranca_de_codigo` aparece 15 vezes nos fluxos, inclusive em DAST, injeção de prompt, menor privilégio e pontuação CVSS.

## Requisitos

### S1. Requisitos de segurança verificáveis na spec da feature
- THE `feat_spc_t2` SHALL ter a subtarefa "Registrar os requisitos de segurança verificáveis", papel `seguranca`, apoio `arquiteto`, saída `requirements_md`.
- THE subtarefa SHALL usar a técnica nova `tec_requisitos_de_seguranca_verificaveis`: cada requisito escrito como critério que um teste ou uma revisão comprova, escolhido de um padrão de verificação de segurança de aplicações pelo nível de risco da feature.
- WHEN `exige_seguranca_reforcada` é `sim` THE nível exigido SHALL ser o intermediário do padrão; senão, o nível básico.
- THE técnica SHALL ser agnóstica no texto e citar o padrão só em `fontes`, com edição e data.

### S2. Modelagem de ameaças no design
- THE `feat_spc_t4` SHALL ter a subtarefa "Modelar as ameaças do desenho", papel `seguranca`, apoio `arquiteto`, entradas `diagrama_de_arquitetura`, `diagrama_de_sequencia` e `contrato_de_api`, saídas `modelo_de_ameacas` e `design_md`.
- THE subtarefa SHALL rodar WHEN `expoe_interface_externa`, `exige_seguranca_reforcada` ou o novo `trata_dados_pessoais` é `sim`. Fora disso, o design registra em uma linha por que não há superfície nova.
- THE artefato novo `modelo_de_ameacas` SHALL ter: escopo, diagrama de fluxo de dados com fronteiras de confiança, ameaças por categoria, controle de cada ameaça, teste ou requisito que prova o controle, risco residual e data da próxima revisão.
- THE `com_seg_t2_st4` SHALL receber `modelo_de_ameacas` como entrada e passar a "Verificar o modelo de ameaças e testar a intrusão": confere se cada controle virou teste e ataca o que sobrou. O modelo não nasce mais nessa raia.
- THE `feat_spc_g2` ("A spec está aprovada para decompor?") SHALL listar `modelo_de_ameacas` nas entradas quando a subtarefa rodou.

### S3. SAST, SCA e segredos por PR
- THE `com_set_t1_st2` SHALL ter `tec_devsecops` como `obrigatoria` e o exemplo SHALL dizer que análise estática de segurança, análise de dependências e varredura de segredos rodam em cada PR e bloqueiam o merge com achado novo alto ou crítico.
- THE `com_set_t1_st4` (ambiente local) SHALL ter a varredura de segredos antes do commit, como recomendada.
- THE `com_exe_t1_st1` (revisão de PR) SHALL ter `relatorio_de_seguranca` nas entradas e o exemplo SHALL mostrar o revisor lendo o resultado das análises do PR.
- THE `com_seg_t1` SHALL passar a consolidar o que os PRs já acharam e a fazer só o que não cabe no PR: varredura do histórico inteiro, licenças e SBOM da entrega. O rótulo e o `pb_com_seg_t1` SHALL dizer isso.
- THE técnicas `tec_analise_estatica`, `tec_analise_de_dependencias`, `tec_varredura_de_segredos` e `tec_dast` SHALL ganhar `como_aplicar` e `resultado_esperado`, com o momento em que cada uma roda (antes do commit, no PR, na integração, no ambiente de testes).

### S4. Modelagem de ameaças e STRIDE com profundidade
- THE `threat_modeling.md` SHALL ter: as quatro perguntas (no que trabalhamos, o que pode dar errado, o que faremos, fizemos bem o bastante), o diagrama de fluxo de dados com fronteiras de confiança, STRIDE com a propriedade que cada categoria viola, quando fazer e quando atualizar, a saída (`modelo_de_ameacas`), os erros comuns e as alternativas de método (privacidade, árvores de ataque, orientado a risco), cada alternativa com fonte ou marcada "não verificado".
- THE nota SHALL sair da `familia: distribuido-arquitetura` para a família de segurança que o esquema aceitar.
- THE nota SHALL ter ao menos três fontes com data: a folha de referência de modelagem de ameaças da OWASP, o Threat Modeling Manifesto e o NIST SSDF (prática de desenho seguro).
- THE `tec_modelagem_de_ameacas` SHALL apontar para `threat_modeling` e o `quando_evitar` SHALL mudar de "Mudança sem superfície de ataque nova" para algo que não sirva de desculpa: "Repetir o modelo inteiro quando só um componente mudou; atualize a parte afetada".

### S5. EPSS e KEV junto do CVSS na triagem
- THE `sec_tri_t2_st2` SHALL ter a técnica nova `tec_priorizacao_por_exploracao`: combina a severidade (CVSS), a probabilidade de exploração nos próximos 30 dias, a presença em catálogo público de vulnerabilidades exploradas, o alcance do código vulnerável e a exposição do componente.
- THE `sec_tri_t2_st3` SHALL consultar o catálogo de exploradas e a probabilidade de exploração, e o `pb_sec_tri_t2` SHALL apontar para o guia `auditar_cves_dependencias`, que já faz essa combinação.
- THE `classificacao_de_risco` SHALL ter na descrição: CVSS, probabilidade de exploração, presença no catálogo de exploradas, alcance, exposição, dados afetados e o prazo de correção resultante (S6).
- WHEN a vulnerabilidade está no catálogo de exploradas THE classificação SHALL tratá-la como crítica para o prazo, qualquer que seja o CVSS.
- THE técnica SHALL ser agnóstica; FIRST (EPSS) e CISA (KEV) entram só em `fontes`.

### S6. Prazo de correção por severidade
- THE kit SHALL ter o artefato `politica_de_prazos_de_correcao`: uma tabela de severidade efetiva (depois de S5) por prazo máximo de correção e por quem pode aceitar o risco, com os valores marcados como ponto de partida que o time ajusta.
- THE valores de partida SHALL vir de fonte pública com data. Sem fonte lida, ficam "não verificado" e não entram como número.
- THE `com_seg_g1`, o `pb_com_seg_g1` e o `sec_cor_s0` SHALL ler a política: o "backlog com prazo" passa a ter o prazo da tabela.
- THE `tec_cvss` SHALL trocar o exemplo "correção em 72 horas" pela referência à política.

### S7. Gate de aceite de risco com dono e validade
- THE `com_seg_g1` SHALL ter três ramos: sem alta ou crítica aberta (aprova); alta ou crítica com aceite de risco válido (aprova com risco aceito); alta ou crítica sem aceite (reprova).
- THE aceite SHALL ser o artefato novo `aceite_de_risco`: achado, severidade efetiva, justificativa de negócio, controle compensatório, dono do risco (pessoa, não time), quem aprovou, data de validade e critério de reavaliação.
- THE aceite SHALL ser recusado WHEN o achado está no catálogo de exploradas, há exploração ativa ou há segredo exposto: esses casos vão para contenção.
- THE aprovação SHALL ter `aprova` com quem responde pela demanda, o sponsor ou a PM (decidido em 2026-12-05, D25); em empresa grande, com o acordo do time de segurança ou do jurídico. THE `seguranca` SHALL só recomendar e nunca decidir. No freelance, quem aprova é o dono do produto (papel PM).
- WHEN a validade vence THE risco SHALL voltar como demanda de segurança; o playbook diz isso e a ligação `aciona` aponta para `sec_orq_s0`.

### S8. Dados pessoais avaliados logo após a triagem
- THE `sec_tri_t2_st3` SHALL produzir a variável nova `dados_pessoais_no_alcance` (booleano).
- WHEN a triagem devolve `vulnerabilidade_confirmada` ou `ataque_em_andamento` e `dados_pessoais_no_alcance` é `sim` THE avaliação de dados pessoais SHALL começar logo, em paralelo à contenção e à correção, e não depois da correção em produção.
- THE avaliação SHALL registrar a data da ciência, de onde conta o prazo legal, e ser atualizada no fim com o que a correção e os logs mostraram. A notificação (`sec_div_t2`) continua na divulgação, lendo a avaliação já pronta.
- WHEN a exploração é ativa e o fluxo vira incidente THE incidente SHALL ter a mesma avaliação e o mesmo ramo de notificação, sem copiar a tarefa: os dois fluxos chamam a mesma raia.
- THE texto SHALL falar em "lei de proteção de dados aplicável" e "autoridade de proteção de dados", sem fixar prazo em horas, com o jurídico como `consultado`. THE kit SHALL NOT afirmar "a lei exige" sem fonte primária com data (D11, D15); o que não tem fonte fica "não verificado".
- THE jurisdição do projeto SHALL ser variável de contexto (`jurisdicao`, D12 e D14) que decide quais leis o texto cita. Dados pessoais não é variável do diagrama: é descoberto no refinamento (D14).
- THE tarefas de privacidade SHALL ser do papel de privacidade (DPO) só quando o `porte` é média ou grande empresa; nos demais portes o engenheiro assume classificar o dado sensível, armazenar com proteção e garantir o apagamento (D15, D32). O insight de agente de privacidade não é parecer jurídico (D11); a decisão é da PM, com base em dados.

### S9. Categoria `seguranca_codigo` separada por função
- THE catálogo SHALL ter uma categoria por função: análise estática de segurança (SAST), detecção de segredos (`deteccao_de_segredos`, já existe), dependências e resposta a CVE (`sca_resposta_cve`, já existe), cadeia de suprimentos e SBOM, teste dinâmico (DAST), varredura de infraestrutura como código, detecção em execução e firewall de aplicação web.
- THE cada ferramenta das 18 SHALL declarar as categorias das funções que cumpre, com a fonte da documentação dela e data. A ferramenta de SAST hoje em `sca_resposta_cve` sai de lá se a documentação não confirmar SCA.
- THE `cf_*` dos fluxos SHALL seguir a mesma separação, e cada subtarefa SHALL apontar para o `cf_*` da função que executa (DAST para `com_seg_t2_st1`, ofensiva para `sec_tri_t2_st1`, e assim por diante). Subtarefa sem ferramenta própria (pontuar CVSS, menor privilégio) deixa de apontar para `cf_seguranca_de_codigo`.
- THE slug e o id antigos SHALL continuar resolvendo por redirecionamento ou alias, sem link quebrado.
- THE categorias SHALL seguir a regra 4 do `conteudo-agnostico.md`: não listam ferramentas; quem declara é a ferramenta.

### S10. Segurança em bug e incidente
- THE `bug_orq_e6` SHALL ter `ligacoes` com `tipo: aciona` para `sec_orq_s0`, como o `cho_orq_e7`.
- THE fluxo de bug SHALL chamar `com_seg` antes do review humano. No hotfix, ao menos `com_seg_t1` (código, dependências, segredos) roda; o teste dinâmico segue as condições que a raia já tem.
- THE `inc_tri_t3_st1` SHALL ter `ligacoes` com `tipo: aciona` para `sec_orq_s0`.
- WHEN o incidente teve causa maliciosa ou credencial envolvida THE post-mortem SHALL ter a subtarefa "Confirmar a rotação dos segredos e a variante da falha", papel `seguranca`, que aponta para `registro_de_rotacao_de_segredos` e `analise_de_variantes`, artefatos que já existem.
- WHEN o incidente expôs dados pessoais sem causa maliciosa (configuração, defeito) THE incidente SHALL passar pela mesma avaliação de S8.

### S11. Regras comuns
- THE item novo SHALL nascer com fonte e data, agnóstico no nível abstrato, sem travessão nem emoji, com id travado (`npm run ids:lock`) e passando `npm run validate`.
- THE mudança de fluxo SHALL manter os testes de oráculo do guia verdes (`npm run guide:expected` mostra o diff, que vai no PR) e rodar `npm run test:area` das áreas tocadas.
- THE publicação (`status` e `publico`) SHALL seguir o critério da spec `sessao-editorial`.

## Desenho

### Ids novos (conferidos: nenhum existe em `content/ids.lock.json`)

| Id | Tipo | Onde |
|---|---|---|
| `tec_requisitos_de_seguranca_verificaveis` | técnica | `content/guide/catalogos/tecnicas.yaml` |
| `tec_priorizacao_por_exploracao` | técnica | `tecnicas.yaml` |
| `modelo_de_ameacas` | artefato | `content/guide/catalogos/artefatos.yaml` |
| `politica_de_prazos_de_correcao` | artefato | `artefatos.yaml` |
| `aceite_de_risco` | artefato | `artefatos.yaml` |
| `trata_dados_pessoais` | variável | `content/guide/catalogos/variaveis.yaml`, nasce em `feat_cls_t1` junto de `exige_seguranca_reforcada` |
| `dados_pessoais_no_alcance` | variável | `variaveis.yaml`, nasce em `sec_tri_t2_st3` |
| `sec_privacidade` (nome provisório, antes `sec_dpd`) | raia "Avaliação de dados pessoais" | `content/guide/raias-comuns.yaml` como raia comum, com nome ligado a privacidade e não a DPO (D26; id sugerido `com_privacidade`, definido na spec), chamada por segurança e por incidente |
| categorias de S9 | categoria | `content/pt-BR/tools/categories/` e `cf_*` em `ferramentas.yaml` |

### Feature
- `feat_spc_t2_st5`: requisitos de segurança verificáveis (S1). Exemplo: "R-SEC-3: o endpoint de cupom recusa id de comprador que não seja o do token; prova: teste de autorização por recurso".
- `feat_spc_t4_st7`: modelar as ameaças do desenho (S2), depois de `feat_spc_t4_st3` (contratos) e antes de `feat_spc_t4_st6` (consolidar), que passa a ler `modelo_de_ameacas`.
- `feat_lev_t3` e `feat_alo_t2_st2` mantêm `tec_modelagem_de_ameacas`, com o `porque` reescrito: lá a técnica só marca o que vai precisar de modelo; o modelo nasce no design.
- Uma pergunta-chave nova no `pb_feat_spc_t4`: "Cada ameaça do modelo tem controle e teste?".

### Raias comuns
- `com_set_t1_st2`, `com_set_t1_st4`, `com_exe_t1_st1`, `com_seg_t1` e `com_seg_t2_st4` como em S2 e S3.
- `com_seg_g1` com três ramos (S7). O ramo novo leva a um fim novo `com_seg_e3`, `retorno: aprovado_com_risco_aceito`. Toda demanda que chama `com_seg` (feature, infraestrutura, segurança e, depois de S10, bug) trata o retorno novo como aprovado e leva `aceite_de_risco` adiante. Alternativa sem retorno novo: o ramo volta `aprovado` com `aceite_de_risco` na saída (decisão 3).

### Fluxo de segurança
- `sec_tri_t2_st2` e `sec_tri_t2_st3` com `tec_priorizacao_por_exploracao` e a saída `dados_pessoais_no_alcance` (S5, S8).
- A avaliação de dados pessoais sai de `sec_div_t1` para a raia de S8. O orquestrador chama a raia logo depois de `sec_orq_c1` quando `dados_pessoais_no_alcance` é `sim`. O esquema não tem nó paralelo (tipos: `inicio`, `fim`, `tarefa`, `bifurcacao`, `chamada`, `aciona`), então o paralelo fica no playbook ("comece já, a contenção segue sem esperar") e a decisão 2 trata da alternativa no esquema.
- `sec_div_t1` passa a "Atualizar a avaliação de dados pessoais com o que a correção mostrou" e `sec_div_g1` lê a avaliação.
- `sec_orq_e2` (exploração ativa) passa `achado_de_seguranca` e `dados_pessoais_no_alcance` ao incidente.

### Bug e incidente
- `bug.yaml`: ligação em `bug_orq_e6`; chamada `com_seg` no orquestrador entre `bug_orq_c6` (E2E) e `bug_orq_c7` (`bug_ent`, que chama o review e a implantação) (o lugar exato sai da leitura do `bug_ent` na execução).
- `incidente.yaml`: ligação em `inc_tri_t3_st1`; chamada da raia de S8 quando `inc_tri_g2` é "sim" ou quando a classificação marca dados pessoais; subtarefa nova no post-mortem (S10).

### Notas e catálogo
- `content/pt-BR/fundamentals/patterns/threat_modeling.md` reescrita (S4). Se a família de segurança não existir no esquema, a nota fica sem `familia` e a lacuna vai para `docs/registros/dividas-tecnicas.md`.
- `content/pt-BR/tools/categories/`: notas novas de S9 e a `seguranca_codigo` redefinida (decisão 4). Front matter das 18 ferramentas atualizado.

## Tarefas

- [x] T1. Gravar a linha de base com data: `npm run relatorio:fluxos -- --json` para feature, segurança, bug e incidente, contagem de `cf_seguranca_de_codigo` e das 18 ferramentas de `seguranca_codigo`. _S11_. Pronto: números desta seção conferidos ou corrigidos no PR. **Feito em** 2026-12-30. `cf_seguranca_de_codigo` segue com 15 ocorrências (9 nas raias comuns, 5 no fluxo de segurança e 1 no catálogo), e `seguranca_codigo` segue com 18 ferramentas, mais 2 linhas de tabela. Nós, tarefas e gates: raias comuns 157, 55 e 33; feature 83, 22 e 12; bug 77, 26 e 15; incidente 86, 29 e 16; segurança 45, 10 e 8. A medição vem depois de T2 a T8, então serve de base para o que falta (T9 em diante), e não de retrato anterior à área.
- [x] T2. Reescrever `threat_modeling.md` e ajustar `tec_modelagem_de_ameacas`. _S4_. Pronto: nota com as quatro perguntas, STRIDE com propriedade violada, três fontes com data; `npm run validate` verde.
- [x] T3. Técnicas: criar `tec_requisitos_de_seguranca_verificaveis` e `tec_priorizacao_por_exploracao`; completar `como_aplicar` e `resultado_esperado` de `tec_analise_estatica`, `tec_analise_de_dependencias`, `tec_varredura_de_segredos` e `tec_dast`. _S1, S3, S5_. Pronto: `npm run ids:lock` sem pendência; check `nivel` sem ferramenta nem empresa no texto.
- [x] T4. Artefatos `modelo_de_ameacas`, `politica_de_prazos_de_correcao` e `aceite_de_risco`, e variáveis `trata_dados_pessoais` e `dados_pessoais_no_alcance`. Ler a fonte dos prazos e gravar com data, ou marcar "não verificado". _S2, S6, S7, S8_. Pronto: ids travados; os campos de cada artefato entregues à `artefatos-utilizaveis` para o modelo copiável.
- [x] T5. Feature: `feat_spc_t2_st5`, `feat_spc_t4_st7`, `trata_dados_pessoais` em `feat_cls_t1`, `porque` de `feat_lev_t3` e `feat_alo_t2_st2`, pergunta-chave do `pb_feat_spc_t4`. _S1, S2_. Pronto: painel da tarefa no navegador mostra a subtarefa com papel, técnica e artefato; `npm run guide:expected` com diff só nos nós tocados.
- [x] T6. Raias comuns: `com_set_t1_st2`, `com_set_t1_st4`, `com_exe_t1_st1`, `com_seg_t1`, `com_seg_t2_st4` e os três ramos de `com_seg_g1` com o fim novo e os retornos tratados nas demandas que chamam `com_seg`. _S2, S3, S6, S7_. Pronto: `npm run validate` sem retorno órfão; um exemplo de aceite de risco com validade no playbook.
- [x] T7. Segurança: `sec_tri_t2` com S5, raia de privacidade (`com_privacidade`, D26) chamada após a triagem, `sec_div_t1` e `sec_div_g1` reescritos, `classificacao_de_risco` com os campos novos, `tec_cvss` sem o prazo fixo. _S5, S6, S8_. Pronto: o diagrama do fluxo mostra a avaliação antes da contenção; `npm run test:area` de fluxos verde.
- [x] T8. Bug e incidente: ligações em `bug_orq_e6` e `inc_tri_t3_st1`, chamada de `com_seg` no bug, raia de dados pessoais e subtarefa de post-mortem no incidente. _S8, S10_. Pronto: `rg "demanda_destino: seguranca" content/guide/demandas` acha bug, chore e incidente; nenhum caminho de correção de bug chega à implantação sem passar por `com_seg`.
- [x] T9. Categorias: notas novas de S9, `seguranca_codigo` redefinida com redirecionamento, front matter das 18 ferramentas com fonte e data, `cf_*` novos e as 15 referências de `cf_seguranca_de_codigo` revistas. _S9_. Pronto: nenhuma subtarefa de DAST, CVSS ou menor privilégio aponta para `cf_seguranca_de_codigo`; `npm run smoke` sem link quebrado; a contagem por categoria no PR. **Feito em** 2026-12-30. Cinco categorias novas (teste dinâmico, cadeia de suprimentos e SBOM, varredura de infraestrutura, detecção em execução e firewall de aplicação web) e `seguranca_codigo` como SAST, com o nome antigo como alias. As ferramentas eram 28, e não 18, porque a contagem antiga não via as notas com aspas simples. O Checkmarx ficou só em SAST: o site dele recusa leitura automática. O `zap` (registro de logs em Go) saiu de segurança ofensiva, onde estava por engano.
- [ ] T10. Fechamento: `npm run validate`, `npm run test:area` das áreas tocadas, `npm run guide:expected` com o diff explicado no PR e a suíte completa antes do PR. _S11_. Pronto: CI verde e o gate `.appsec/` sem achado.

T5 a T8 dependem de T3 e T4. T9 é independente e pode ir em PR próprio. T6 muda um retorno usado por três demandas e vai antes de T8.

### Notas da execução (2026-12-29)

- A raia se chama `com_prv` ("Avaliação de privacidade"), no padrão curto das outras raias comuns (D26 deixou o id para a spec). A própria raia pergunta se há dados pessoais no alcance, e devolve `nao_aplicavel` quando não há.
- Quem decide a notificação é a PM, com a recomendação da segurança (D11). O `sec_div_g1`, que tinha a gerência de engenharia, seguiu a mesma regra.
- `sec_orq_e2` (ataque em andamento) não leva `dados_pessoais_no_alcance`: o fluxo se separa antes da classificação. Quem levanta a variável nesse caso é o incidente, em `inc_cls_t1`.
- O `com_exe_t1_st1` cita o resultado das análises no exemplo, e não em `entradas`: o relatório nasce depois, em `com_seg_t1`.
- A nota `threat_modeling` continua em `distribuido-arquitetura`, porque o esquema exige a família e não tem uma de segurança (mesmo motivo da DT-42).
- A política de prazos nasce em `com_set_t1_st7`, sem número: a página do catálogo de falhas exploradas da CISA recusou leitura automática, e nenhum prazo foi lido em fonte. A decisão 6 segue aberta.
- A decisão 7 virou a DT-43. A decisão 1 segue aberta: a técnica diz "no nível que o risco pede", sem fixar o nível.
- Em 2026-12-30, com D61 a D64: a técnica de requisitos diz qual nível usar, a política de prazos ganhou valores de partida com fonte, e chore e migração chamam `com_seg` quando há dependência, acesso ou dado (paga a DT-43).

## Fora do escopo

- Correção da nota `owasp_llm_top_10_2026.md` (ordem e família): `sessao-editorial`, lote 1.
- Selos de "qualidade máxima" e "custo-benefício" das ferramentas de segurança, e a lista do que evitar: `criterios-de-recomendacao`.
- Modelos copiáveis de `modelo_de_ameacas`, `aceite_de_risco` e `politica_de_prazos_de_correcao`: `artefatos-utilizaveis`, a partir dos campos definidos aqui.
- Defeitos de interface: `correcoes-da-avaliacao`.
- Migrar os fluxos para publicado: `sessao-editorial`.

## Decisões para o dono

Estado em 2026-12-05, segundo `docs/registros/decisoes-do-dono-2026-12-05.md`: as decisões 2, 3 e 4 estão decididas. As decisões 1, 5, 6 e 7 foram respondidas em 2026-12-30 (D61 a D64), todas com a proposta do agente. O histórico das opções fica abaixo.

1. Nível do padrão de verificação: básico para toda feature e intermediário com `exige_seguranca_reforcada` (proposta), ou só quando a feature expõe interface externa?
2. Paralelo da avaliação de dados pessoais: (a) raia chamada logo após a triagem, com o paralelo explicado no playbook (proposta, sem mudar o esquema); ou (b) nó paralelo novo no esquema `flows.schema.json`, que vale para todos os fluxos e muda o renderizador. E a raia fica comum (`com_dpd`, chamada por segurança e incidente) ou em `seguranca.yaml` com o incidente chamando uma raia de outra demanda?
   - **Decidido em 2026-12-05 (D26, com D11 e D15; lote D19 para a opção a):** raia comum, chamada por segurança e por incidente, com nome ligado a privacidade no lugar de `com_dpd`; id sugerido `com_privacidade`, definido na spec. Paralelo no playbook (opção a), sem nó novo no esquema. O papel de DPO só aparece quando o `porte` é média ou grande (D32).
3. Aceite de risco: retorno novo `aprovado_com_risco_aceito` (explícito no diagrama, muda três demandas) ou `aprovado` com `aceite_de_risco` na saída (menos mudança, menos visível)?
   - **Decidido em 2026-12-05 (lote D19, seção 3.3 do registro):** retorno explícito `aprovado_com_risco_aceito`.
4. Quem aprova o aceite: `gerente_de_engenharia` (humano no catálogo) ou `stakeholder` como dono do risco de negócio? O papel `seguranca` recomenda e não aprova sozinho, porque a autonomia do agente é execução com review humano.
   - **Decidido em 2026-12-05 (D25):** nenhuma das duas opções. Aprova o responsável pela demanda, o sponsor ou a PM; em empresa grande, com o acordo do time de segurança ou do jurídico. A segurança recomenda e não decide. A recomendação anterior do agente (gerente de engenharia aprova) foi superada.
5. `seguranca_codigo`: vira a categoria de SAST (mesmo id, descrição nova) ou sai e redireciona para as novas? A proposta é manter o id como SAST, porque é o nome que as 18 ferramentas já ligam.
6. Prazos de correção: o kit publica valores de partida com fonte (proposta) ou só a estrutura da tabela, deixando os números para o time?
7. `chore` e `migracao` não chamam `com_seg` (atualização de dependência é chore típico). Entra nesta área ou fica registrado como dívida?

## Dependências

- `sessao-editorial`: corrige `owasp_llm_top_10_2026.md` e define o critério de publicação que as notas novas seguem.
- `criterios-de-recomendacao`: selos e "evitar" das ferramentas que T9 recategoriza. T9 vai antes, para os selos já nascerem na categoria certa.
- `artefatos-utilizaveis`: recebe os campos de `modelo_de_ameacas`, `aceite_de_risco` e `politica_de_prazos_de_correcao` e faz os modelos.
- `correcoes-da-avaliacao`: a correção de ferramenta escolhida pela categoria (D22) afeta o que o painel mostra depois de T9.
- Áreas de SRE e Suporte desta spec: tocam o incidente (`inc_pos`, comunicados). S10 muda o post-mortem; combinar a ordem dos PRs.

## Referências consultadas (2026-12-04)

- OWASP ASVS: versão estável 5.0.0, publicada em 30 de maio de 2025 (asvs.owasp.org). Os níveis de verificação não aparecem na página inicial: "não verificado" até ler o documento.
- FIRST EPSS: probabilidade de exploração nos próximos 30 dias, publicada por dia para cada CVE (first.org/epss). Versão atual do modelo: "não verificado".
- CISA KEV: catálogo de vulnerabilidades exploradas, cada entrada com data de vencimento; a página cita a BOD 26-04 (cisa.gov/known-exploited-vulnerabilities-catalog). Prazos da diretiva: "não verificado".
- OWASP Threat Modeling Cheat Sheet: as quatro perguntas do Threat Modeling Manifesto, STRIDE com a propriedade violada, modelar cedo e manter atualizado (cheatsheetseries.owasp.org).
- NIST SSDF (SP 800-218): a página oficial respondeu 503 na consulta; versão e revisão: "não verificado". A nota atual já cita o projeto SSDF.
