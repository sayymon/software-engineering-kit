# Lacunas de QA

Estado: rascunho.

Área de QA da spec `lacunas-por-papel`. Entrada: linha "QA" da tabela "Lacunas por área" de `docs/registros/reviews/avaliacao-holistica-por-papel.md` (2026-12-04) e a navegação da QA no fluxo `teste_qa` e nas raias comuns de teste. Referências citadas pela persona: Ministry of Testing, ISTQB CTFL e Google Testing Blog.

## Situação medida (2026-12-04)

- Fluxo `teste_qa` (`content/guide/demandas/teste_qa.yaml`): duas raias próprias (`tqa_orq`, `tqa_est`), três tarefas (mapear lacunas, priorizar pelo risco, registrar dívida) e chamadas para `com_exe`, `com_val`, `com_e2e`, `com_prf` e `com_rev`. Tudo em `status: rascunho` e `publico: false`. Dois artefatos próprios: `mapa_de_cobertura` e `estrategia_de_testes`.
- Raias `com_val` (testes automatizados e regressão) e `com_e2e` (jornadas críticas) em `content/guide/raias-comuns.yaml`: só teste roteirizado e automatizado. Não há sessão exploratória. O teste instável aparece em uma subtarefa ("Investigar falhas instáveis antes de reprovar") e na pergunta do `tqa_orq_g1`, sem destino nem prazo.
- Técnicas do catálogo de teste e onde aparecem nos fluxos (contagem de arquivos de demanda que as citam): `tec_teste_exploratorio` 2 (bug e spike, nunca em `teste_qa`, `com_val` ou `com_e2e`), `tec_pairwise_testing` 0, `tec_property_based_testing` 0, `tec_fuzzing` 0, `tec_testing_trophy` 0, `tec_soak_testing` 0, `tec_spike_testing` 0, `tec_boundary_value_analysis` 1, `tec_equivalence_partitioning` 1, `tec_risk_based_testing` 1 (`teste_qa`).
- Artefatos de gestão de teste: `plano_de_testes` existe no catálogo e é citado por feature e `com_val`; `resultado_dos_testes` em 1 arquivo; `ambiente_de_qa` e `ambiente_efemero` em 1 cada. Não há artefato de charter, de notas de sessão, de relatório de teste com critério de saída, de massa de dados nem de registro de teste em quarentena.
- Categorias de ferramenta de teste: `cf_testes_automatizados`, `cf_testes_de_carga`, `cf_testes_de_api_e_contrato`. Não há categoria de gestão de casos de teste, de relatório de teste nem de teste em dispositivo móvel.
- Ferramentas sem nota nem linha de tabela no catálogo: Selenium, Appium, TestRail, Xray, Allure (busca por nome em `content/pt-BR/tools` e `content/data/tabela`, 0 resultados). Cypress, Playwright, k6, Jest, Stryker e fast-check existem.
- Jornadas (`content/pt-BR/journeys/`): seis jornadas e quatro competências; nenhuma de QA ou de qualidade.
- Painel: a subtarefa de teste de mutação sugere Jest, JUnit 5 e pytest, porque a ferramenta vem da categoria (defeito D22 da spec `correcoes-da-avaliacao`).

## Requisitos

### QA1. Teste exploratório no fluxo
- THE raia `com_val` SHALL ter uma tarefa de sessão exploratória com tempo fixo, depois da execução roteirizada, com `tec_teste_exploratorio` obrigatória e papel `qa`.
- THE raia `com_e2e` SHALL ter uma sessão exploratória nas jornadas afetadas antes de automatizá-las, para achar o que o roteiro não cobre.
- THE `teste_qa` SHALL usar a exploração na tarefa de mapear lacunas, ao lado do histórico de falhas.
- THE kit SHALL ter os artefatos `charter_de_exploracao` (missão, alvo, recursos, tempo) e `notas_de_sessao` (o que foi coberto, defeitos, perguntas, riscos), com exemplo concreto e agnóstico.
- WHEN uma sessão achar defeito THE saída SHALL alimentar o fluxo de bug pelo artefato `relato_do_bug`.

### QA2. Gestão de teste e de defeitos
- THE `plano_de_testes` SHALL ter campos de escopo, abordagem, critérios de entrada, critérios de saída, riscos e ambientes, e um modelo preenchível ligado à spec de artefatos (item 4 da direção do dono).
- THE fluxo `teste_qa` SHALL ter um gate de entrada (o que precisa estar pronto para testar) e um de saída (cobertura das áreas de risco, defeitos abertos por severidade dentro do limite combinado), com a pergunta de cada um.
- THE kit SHALL ter o artefato `relatorio_de_teste`: o que foi testado, o que não foi e por quê, defeitos por severidade, riscos residuais e recomendação de liberar ou não.
- THE ciclo de vida do defeito (novo, triado, em correção, corrigido, verificado, fechado, reaberto) SHALL ficar escrito numa nota de técnica e ligado às raias de bug, sem copiar o fluxo de bug.
- THE kit SHALL ter categoria de ferramenta para gestão de casos de teste e rastreio de defeitos, separada do rastreio de tarefas.

### QA3. Dados e ambientes de teste
- THE kit SHALL ter técnica de dados de teste (sintéticos, subconjunto de produção mascarado, fixtures por teste) apontando para `tec_mascaramento_de_dados`, que já existe.
- THE `com_val` e o `com_e2e` SHALL ter uma subtarefa de preparar a massa de dados e o ambiente, com saída `massa_de_dados_de_teste` e uso de `ambiente_de_qa` ou `ambiente_efemero`.
- THE requisito de privacidade SHALL valer para dado de teste: dado pessoal de produção só entra mascarado. A regra aponta para o requisito de privacidade do catálogo e para a área de dados de `lacunas-por-papel`.

### QA4. Quarentena de testes instáveis
- THE kit SHALL ter técnica de quarentena de teste instável: detectar (reexecução, histórico), isolar da suíte que bloqueia, abrir item com dono e prazo, corrigir ou apagar no prazo.
- THE subtarefa "Investigar falhas instáveis antes de reprovar" (`com_e2e`) e o gate `tqa_orq_g1` SHALL apontar para essa técnica e ter saída `registro_de_quarentena` (teste, causa provável, dono, prazo).
- WHEN o prazo da quarentena vencer THE playbook SHALL mandar decidir entre corrigir agora ou remover o teste, sem renovar o prazo em silêncio.

### QA5. Jornada de QA
- THE kit SHALL ter `jornada_qualidade` em `content/pt-BR/journeys/`, no formato das jornadas existentes, com etapas: fundamentos (pirâmide e troféu de testes, técnicas de caixa preta), automação (unidade, contrato, E2E), exploração, gestão (plano, critérios, relatório), qualidade contínua (instáveis, mutação, métricas) e teste de IA (evals, injeção de prompt).
- THE cada etapa SHALL apontar para notas que existem (técnicas, artefatos, ferramentas, certificações) e nunca copiar o conteúdo delas.
- WHEN existir nota de certificação de teste no catálogo THE jornada SHALL apontar para ela. Hoje nenhuma foi achada; a nota nova segue a regra de preço e fonte.

### QA6. Ferramentas ausentes
- THE catálogo SHALL ganhar Selenium, Appium, TestRail, Xray e Allure, cada um com plano em `content/data/precos` ou motivo em `tools/precos/sem-plano.json`, fonte e data.
- THE categorias SHALL ser: Selenium em testes automatizados (navegador), Appium em teste em dispositivo móvel, TestRail e Xray em gestão de casos de teste, Allure em relatório de teste.
- THE preço e a licença SHALL vir da página oficial ou do repositório, com data. O que não for confirmado fica "não verificado".

### QA7. Técnicas do catálogo nos fluxos
- THE `tec_pairwise_testing` SHALL entrar na subtarefa de projetar casos com muitas combinações de configuração (`com_val` e `com_e2e`), ao lado de `tec_equivalence_partitioning` e `tec_boundary_value_analysis`.
- THE `tec_property_based_testing` SHALL entrar no `com_val` para regra de negócio com invariantes e no `tqa_est_t1` como alternativa para medir a força dos testes, ao lado da mutação.
- THE `tec_fuzzing` SHALL entrar onde a entrada vem de fora (APIs e parsers), em `com_val` ou na raia de segurança, sem duplicar a nota.
- THE cada técnica nova num fluxo SHALL ter `uso` (obrigatória ou recomendada) e `porque`, e a ferramenta sugerida SHALL vir da técnica (depende de D22 da `correcoes-da-avaliacao`).

## Tarefas

- [x] Q1. Rodar `npm run relatorio:fluxos -- --json` e um script de contagem de técnicas por fluxo, e gravar a linha de base desta seção com data. _QA7_
- [x] Q2. Artefatos `charter_de_exploracao`, `notas_de_sessao`, `relatorio_de_teste`, `massa_de_dados_de_teste` e `registro_de_quarentena` em `content/guide/catalogos/artefatos.yaml`, com ids travados (`npm run ids:lock`). _QA1, QA2, QA3, QA4_
- [x] Q3. Técnicas novas (dados de teste, quarentena de instáveis, ciclo de vida do defeito) em `tecnicas.yaml`, agnósticas e com fonte. _QA2, QA3, QA4_
- [x] Q4. Tarefas e subtarefas de exploração, massa de dados e quarentena em `com_val`, `com_e2e` e `teste_qa`, com RACI, entradas, saídas, perguntas e playbook. _QA1, QA3, QA4_
- [x] Q5. Gates de entrada e de saída no `teste_qa` e campos do `plano_de_testes`. _QA2_
- [x] Q6. Pairwise, property-based e fuzzing nas subtarefas certas, com `uso` e `porque`. _QA7_
- [x] Q7. Categorias de gestão de casos de teste, relatório de teste e teste em dispositivo móvel; ferramentas Selenium, Appium, TestRail, Xray e Allure com preço, fonte e data. _QA2, QA6_
- [x] Q8. `jornada_qualidade` com as seis etapas apontando para notas existentes. _QA5_
- [x] Q9. `npm run validate`, `npm run test:area -- conteudo` e `npm run test:area -- flows` verdes; painel conferido no navegador para uma subtarefa de cada raia mudada. _todos_

As tarefas Q4 a Q6 dependem de Q2 e Q3. A Q6 só mostra a ferramenta certa depois de D22 (`correcoes-da-avaliacao`, tarefa 3.4). A publicação (`status` e `publico`) segue o critério da `sessao-editorial`.

## Notas da execução (2026-12-29)

- Gestão de casos de teste e relatório de teste ficaram numa categoria só (`gestao_de_testes`), porque o relatório sozinho teria uma ferramenta. A de dispositivo móvel é a `teste_movel`.
- Selenium, Appium e Allure já existiam como linha da tabela, com outro nome de busca. Entraram TestRail e Xray, com preço lido em 2026-12-29.
- O gate de entrada é o `tqa_orq_g2` e o de saída continua no `tqa_orq_g1`. O relatório ganhou uma raia própria, `tqa_rel`, porque a orquestradora só chama raias.
- `com_val_t4` não tem `dispensavel_quando`: a lista de passos dispensáveis foi aprovada pelo dono em `passos-por-contexto`, e uma regra na raia comum valeria até para segurança e descontinuação, que não dispensam nada.
- A sessão exploratória do `com_val` (`com_val_t4`) fica antes do gate, para o defeito achado nela contar na decisão. Com a suíte vermelha, o playbook manda pular a sessão.
- As jornadas não têm overlay em inglês hoje; a nova segue igual.

## Notas do registro de 2026-12-05

QA não tem decisões abertas. Conferido contra `docs/registros/decisoes-do-dono-2026-12-05.md`, duas ideias novas pedem registro nesta área, sem requisito novo:

- N4 (teste de invariante em `tests/guide/`: o fluxo com IA nunca perde gate nem critério obrigatório do fluxo completo, e com D5 vale para o piso de cada demanda). Entra como critério de pronto da tarefa Q9, na verificação dos fluxos, e na tarefa Q4 quando as raias de teste ganharem variação manual ou com IA (D14 e D17). O teste em si é da spec que tocar `tests/guide/`.
- N5 (os snapshots de `guide:expected` multiplicam com cada eixo novo: 13 arquivos e 4,2 MB hoje; estratégia por combinação não medida). As tarefas Q4 a Q6 mudam fluxos e regeram snapshots: antes de criar combinações novas, medir o tamanho e escolher uma estratégia. Fica como risco registrado, não como requisito.
- D21 e R4 (jornadas e competências como checklist por nível): a `jornada_qualidade` (QA5) segue o formato das jornadas existentes e deve apontar para uma competência de qualidade quando a spec de cargos definir os níveis. Não muda esta área agora.

## Fora do escopo

- Defeitos de interface achados pela QA: estão em `correcoes-da-avaliacao/defeitos.md`.
- Migrar o fluxo `teste_qa` para publicado: `sessao-editorial`.
- Avaliação de IA (`com_evl`): área de IA desta spec.
