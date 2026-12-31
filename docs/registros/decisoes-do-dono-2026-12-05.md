# Registro de decisões do dono: planejamento da avaliação por papel

Estado: rascunho, para revisão do dono. Data: 2026-12-05.

Origem: reunião de planejamento no formato do rito `rito_pi_planning` (`content/guide/ritos.yaml`), com o dono como sponsor e os agentes por papel. As specs afetadas estão em `.kiro/specs/` e nasceram de `docs/registros/reviews/avaliacao-holistica-por-papel.md`.

Regra deste registro: só entra como decidido o que o dono respondeu de forma explícita. Posição de agente é recomendação e fica na seção de pendências. Onde o dono falou de uma ideia sem fechar a escolha, a ideia está marcada como direção.

## 1. Decisões fechadas

| # | Decisão | Specs e áreas afetadas |
|---|---|---|
| D1 | Público: engenheiros de software primeiro. Pessoas que constroem com IA (vibe coders) vêm depois, como caminho natural até "vibe engineer". O ouro do kit é o conteúdo de engenharia: passos, técnicas, fundamentos e ferramentas | `experiencia-por-papel`, `.kiro/steering/product.md`, `docs/produto/prd.md` |
| D2 | Nome do produto passa a ser "Software Engineering Kit", no repositório e em todas as referências. O domínio próprio ainda não existe: pesquisar disponibilidade e reservar depois | tarefa nova, ver pendência P4 |
| D3 | Portes: freelance, startup, pequena, média e grande empresa | `experiencia-por-papel`, áreas sre, seguranca, dados, devops, suporte |
| D4 | O diagrama filtra por papel, porte e tipo de demanda. O texto do kit não vira "se for freelance, se for engenheiro". O fluxo completo continua nas raias e a condição vive nos dados | `experiencia-por-papel`, `experiencia-fluxos-catalogo` |
| D5 | O que a IA muda aparece dentro de cada demanda: estimativa, gates com ou sem agentes e shift left na captação, refinamento, grooming, teste de hipótese, critérios de aceite e guardrails. Nenhuma etapa é cortada e não há trilhas próprias de IA | `lacunas-por-papel` (todas as áreas), `servidor-mcp` |
| D6 | Piso mínimo de segurança vale em qualquer porte (por exemplo autenticação, controle de acesso por papel e middleware). O kit mostra técnicas e ferramentas por porte e por segmento, sempre com o risco de não adotar a prática | `areas/seguranca.md`, `criterios-de-recomendacao` |
| D7 | Uma pessoa pode acumular vários papéis (no freelance, ponta a ponta). Uma spec futura traz "cargos", e um cargo assume mais de um papel | spec de cargos e papéis (a abrir) |
| D8 | Severidade em três níveis: SEV1, SEV2 e SEV3. Não existe SEV4, porque o "sem impacto ao cliente" é um bug no modelo do kit. Fecha o conflito C1 | `areas/sre.md` (SRE-1), `artefatos-utilizaveis` (requisito 6 e tarefa 6, a ajustar) |
| D9 | D30: dividir em duas subtarefas. O dev passa ao suporte a nota `aviso_de_correcao` e o suporte avisa quem reportou, incluindo duplicados. Fecha o conflito C3 | `correcoes-da-avaliacao` (tarefa 7.4), `areas/suporte.md` (decisão 2 e U6) |
| D10 | Aprovação do comunicado no incidente: a PM aprova só no SEV1, inclusive na indisponibilidade geral. No freelance, com uma ou duas pessoas, quem comunica é o dono do produto (papel PM), sem aprovação de terceiros | `areas/suporte.md` (decisão 1 e U4), `incidente.yaml` |
| D11 | Privacidade e DPO (decisão DD2 de dados): papel novo de apoio à decisão, humano ou agente de apoio, que traz insights. O decisor é a PM, com base em dados. O kit não afirma "a lei exige" sem fonte. Insight de agente não é parecer jurídico | `areas/dados.md` (DD2), `areas/seguranca.md` (decisão 2), conflito C6 (parte do DPO) |
| D12 | Jurisdição do projeto vira contexto: o kit traz as leis que se aplicam conforme o caso (Brasil, internacional, país a país) | `areas/dados.md`, `areas/seguranca.md`, `experiencia-por-papel` |
| D14 | Variáveis de contexto do fluxo: `porte`, `ponto_de_partida`, `jurisdicao` e `estrutura_do_time`. O eixo `profundidade` deixa de existir (fecha P1). `usa_ia` não é variável de contexto: como a IA é quase obrigatória na engenharia de hoje, cada tarefa traz sempre as duas formas, manual por uma pessoa e com IA, com o esforço de uma para a outra e o que fazer e o que não fazer com IA. Dados pessoais não é variável do diagrama: é descoberto no ciclo de refinamento | `experiencia-por-papel`, `experiencia-fluxos-catalogo`, `lacunas-por-papel`, `servidor-mcp`. A variável `usa_ia` já existente no catálogo precisa de revisão |
| D15 | O DPO é um papel existente no ciclo de engenharia, condicionado ao contexto. Em média e grande empresa, uma pessoa é recomendada. Em freelance, startup, pequena ou demanda direta de cliente, o engenheiro assume as tarefas do papel: classificar o dado sensível (LGPD, GDPR), armazenar com proteção e garantir o apagamento. A jurisdição é variável de contexto para as decisões jurídicas. O princípio vale para qualquer tipo de software. Refina D11 e D12 | `areas/dados.md`, `areas/seguranca.md`, spec de cargos e papéis |
| D16 | Conteúdo segue publicado, com selo de estado de curadoria: rascunho ou documento curado. O selo mostra se o conteúdo já foi revisado | `criterios-de-recomendacao`, `experiencia-por-papel`. Fecha a primeira parte de P2 |
| D17 | A aplicabilidade de IA mora nas subtarefas de cada tarefa, que podem ter a variação manual ou com IA. Presume-se que quase toda tarefa tenha (redigir melhor, filtrar, listar ferramentas, usar o MCP do próprio kit). Levantar as exceções, em vez de marcar cada aplicabilidade. Refina D14 | `lacunas-por-papel`, `servidor-mcp`, esquema das subtarefas |
| D18 | Selos de recomendação das ferramentas saem da tela por enquanto. Uma spec dedicada trata o tema depois: priorizar alguns agentes para revisar as recomendações e considerar fontes externas que mapeiam o que foi usado e o que não foi (exemplo citado e confirmado pelo dono: Radar da ThoughtWorks). Fecha a segunda parte de P2 | `criterios-de-recomendacao` (vira spec dedicada), site |
| D19 | Aprovação em lote: o dono aprova a recomendação do agente de cada área, uma spec por vez, e revisa no PR. Decisão que mude o modelo de dados ou o comportamento visível ao usuário não entra no lote: os agentes avisam o dono e ela volta uma a uma. Fecha P2 | todas as specs |
| D20 | Experiência: manter a imersão da Home. No catálogo, design mais limpo, com menus laterais (por exemplo "referenciado por") e foco no que é útil a quem lê. Categoria e ferramenta mostram o como fazer (guias). O perfil da pessoa e as preferências decidem o que aparece e o que vem primeiro, adaptando ao público | `experiencia-por-papel`, `home-imersiva`, catálogo |
| D21 | Fecha o conflito C2. A trilha do iniciante é a jornada nova `jornada_primeiros_passos`, que aponta para a competência `competencia_fundamentos` no nível `fundamental`. Competência é um tipo que já existe no kit, com `niveis`, e o checklist por nível usa esse campo. A visão vai do iniciante ao topo da carreira técnica, e o staff não é o topo: acima do avançado vem o staff, e acima dele o especialista (em algumas empresas, principal). Os nomes e quantos níveis o esquema terá ficam para a spec, em conjunto com a spec de cargos. "Fonte" fica só para origem de informação, e competência nunca é chamada de fonte. Soft e hard skills ficam como competências por papel, em sincronia com a futura spec de cargos (um cargo exerce vários papéis) | `areas/iniciante.md`, `experiencia-por-papel/design.md` (ler `niveis`), spec de cargos |
| D22 | Renomeação em duas etapas. Etapa 1: trocar o nome de exibição para "Software Engineering Kit" no kit (conteúdo, site, documentação), mantendo repositório e identificadores técnicos. Etapa 2, depois: renomear o repositório e a URL do site juntos, com base e URL parametrizadas e página-ponte se o endereço mudar. Domínio próprio a pesquisar e reservar. Fecha P4. Spec dedicada a criar | nova spec de renomeação, `.kiro/steering/product.md`, `docs/produto/prd.md`, `AGENTS.md`, site |
| D23 | Análise de pontos de função vira spec à parte, como técnica para antecipar o custo do projeto, sugerida no ciclo de refinamento. Relevante em empresas grandes (previsibilidade de esforço e custo) e no freelance (o cliente nem sempre conhece o ciclo de investimento). Fecha P5 quanto ao lugar: técnica do refinamento. Recomendação dos agentes para a spec, ainda não confirmada pelo dono: entrada manual de entidades, atributos e integrações, resultado em faixa, sem conversão automática em dinheiro até haver preço verificado | nova spec de estimativa por pontos de função, `areas/dados.md` (contrato de dados) |
| D24 | Papéis de escala (decisão E-2, fecha C6): opção A com um ajuste. Quatro papéis humanos novos, todos sem agente (`atuacao_de_agente: nao`): "Scrum Master" (apoia iterações e retrospectivas, no lugar de "coach do time", por ser o nome comum no mercado de língua portuguesa), "dono de negócio do programa", "arquiteto do programa" e "time de sistema", estes três com nomes neutros. O requisito E6 da área escala, que mandava o nome de framework só como sinônimo, passa a ter essa exceção para o Scrum Master | `areas/escala.md` (E6 e E-2, ajustar), `experiencia-por-papel` (filtro por papel) |
| D25 | Aceite de risco (Segurança 4): quem aprova é o responsável pela demanda, o sponsor ou o PM. Em empresa grande, com o acordo do time de segurança ou do jurídico. A segurança recomenda e não decide. Difere da recomendação do agente (gerente de engenharia aprova) | `areas/seguranca.md` (decisão 4), `com_seg_g1` |
| D26 | Raia de dados pessoais (Segurança 2): o nome da raia é ligado a privacidade, no lugar de `com_dpd`. O id exato é definido na spec (sugestão: `com_privacidade`). Raia comum, chamada por segurança e por incidente | `areas/seguranca.md` (decisão 2), `areas/dados.md` (DD2) |
| D27 | Hotfix (Tech Lead TL-1): quem responde é o tech lead ou a pessoa desenvolvedora que atua no ticket de origem (incidente ou bug), para subir em produção com urgência. Difere da recomendação do agente (PM responde, tech lead aprova) | `areas/tech-lead.md` (TL-1), `bug.yaml`, `incidente.yaml` |
| D28 | O kit mantém a visão do que evitar e do que não é recomendado (opinião negativa), porque ferramentas, técnicas e padrões nasceram antes de alternativas melhores existirem. A forma (quatro anéis estilo radar, `cautela`, `evitar`) e o esquema ficam para a spec de selos. Responde à pergunta central de criterios 4. Os itens criterios 1, 3 e 5 seguem adiados para essa spec; AQ2 (`antipadrao`) e a divisão de AQ4 seguem a proposta do agente, a confirmar na revisão do PR | spec de selos, `criterios-de-recomendacao`, `areas/arquitetura.md` |
| D29 | Preço: manter a divisão mensal e anual, porque em algumas ferramentas o anual sai mais barato. Produto com plano gratuito e oferta paga (freemium, créditos, recursos avançados) mantém os dois planos no mesmo produto. A forma de comparar (equivalente mensal com marcação de cobrança anual) segue a recomendação do PM | `precos-revisao-dos-mecanismos` (decisões 2 e 3) |
| D30 | Pivotar vira solicitação de mudança, aberta como demanda nova de evolução, com o aprendizado como entrada. O texto do requisito PM-3, que mandava voltar ao entendimento da mesma demanda, cede | `areas/pm.md` (Q2 e PM-3) |
| D31 | O gate de resultado existe na fase de monitoramento: depois da implantação, confere se OKRs, KPIs e critérios de aceitação foram atendidos. Escopo decidido pelo dono: só na feature, depois de `feat_orq_c18`, como o PM recomendou. Bug, incidente e demais demandas que passam por `com_mon` não ganham o gate | `areas/pm.md` (Q1, PM-3) |
| D32 | O DPO só aparece no seletor de papéis quando o `porte` é média ou grande. Nos demais portes as tarefas de privacidade aparecem direto para o engenheiro, sem papel separado. O seletor lê os papéis dos dados e não usa constante de total (os "16" e "12" fixos da spec ficam velhos com D15 e D24). Fecha experiência 5 | `experiencia-por-papel` (decisão 5), `papeis.yaml` |
| D33 | Re-eval ao mudar modelo ou prompt (IA-4): opção A. Variável de evento da demanda (nome sugerido `muda_modelo_ou_prompt`), independente de `usa_ia` e fora do conjunto de variáveis de contexto. A subtarefa de re-eval só aparece quando a demanda declara a mudança | `areas/ia.md` (IA-4), `feature.yaml`, `chore` |
| D34 | Renomeação sem página-ponte: o kit ainda não foi divulgado e não há links externos a preservar. Reabrir se o kit for divulgado antes da etapa 2 | `renomeacao-software-engineering-kit` (requisito 12, design, tarefas 2.4, 3.2, 3.6 e decisões 4 e 5) |
| D35 | Opinião negativa nos selos: eixos separados (opção C), negativo com `cautela` e `evitar` e campo `posicao` com lista fechada para acrescentar `testar` e `avaliar` depois sem migração | `recomendacao-e-selos` (decisão 1) |
| D36 | Estimativa por pontos de função vale para feature e projeto. Confirmado: "projeto" é um novo tipo de demanda orquestradora de features, em construção em outra sessão, e um programa orquestra projetos | `estimativa-por-pontos-de-funcao` (E5) |
| D37 | Renomeação por completo, sem esperar o domínio: etapas 1 e 2 seguem em sequência, porque o kit não está em uso nem foi divulgado. Altera D22 (duas etapas por causa do domínio). O domínio próprio entra depois só pela troca de `SITE_BASE` e `SITE_URL` | `renomeacao-software-engineering-kit` |
| D38 | Pontos de função moram num artefato (com a variável `faixa_de_pontos`), sem campo novo no esquema. O artefato é um relatório de entidades, integrações e atributos (bancos de dados e recursos) para dimensionar o custo | `estimativa-por-pontos-de-funcao` (E4) |
| D39 | Selos: revisão por agentes em piloto de 3 categorias. A marca negativa exige critério verificável, como o selo positivo. | `recomendacao-e-selos` (decisão 2 e requisito de critério) |
| D40 | A marca negativa dos selos volta à tela antes dos positivos, por categoria, depois da revisão por agente, com critério, alternativa, fonte e data; nunca em lote automático. Fecha a decisão 4 da spec de selos | `recomendacao-e-selos` (decisão 4 e requisito 4) |
| D41 | O campo `faixas` da API v1 do catálogo continua publicado na fase 1 (opção A), com ressalva na documentação da API de que ainda não tem critério verificado. Rever depois da decisão sobre a fonte externa | `recomendacao-e-selos` (decisão 3), `docs/arquitetura/api.md` |
| D42 | Fonte externa de radar nos selos: entra como sinal no relatório agora (A) e, depois de verificada a licença e a forma de uso, como evidência independente dentro de um critério (B). Anel exibido na tela fica fora do escopo | `recomendacao-e-selos` (decisão 5) |
| D43 | Cobertura para religar selos: por categoria (A), e a tela inicial do catálogo volta com meta inicial de 33% (B). Base corrigida pelo dono: os 33% são sobre todas as categorias, e não sobre 8 categorias completas. Em aberto no design: 33% por categoria ou 33% dos 3.579 destaques no total | `recomendacao-e-selos` (decisão 6 e requisito 9) |
| D44 | `validate` erra só para destaque novo sem critério e avisa para o legado (B). Depois dos 33%, rodada de classificação para chegar a pelo menos 66% (dívida técnica DT-13). Frescor e preços podem disparar a análise do selo, ou um mecanismo próprio semanal e contínuo | `recomendacao-e-selos` (decisão 7), `docs/registros/dividas-tecnicas.md` (DT-13, DT-21) |
| D45 | Painel da tarefa sem selo mostra só o link para a categoria, sem listar ferramentas recomendadas (A) | `recomendacao-e-selos` (decisão 8 e requisito 1) |
| D46 | Renomeação, perguntas menores: repositório `software-engineering-kit` (A), chave de localStorage trocada sem migrar (A), atribuição CC BY só com o nome novo (A) | `renomeacao-software-engineering-kit` (requisitos 16 a 18) |
| D47 | Pontos de função: descrever as técnicas de medição e estimativa (COCOMO, IFPUG, PERT e outras) conforme o artigo da UDS, usar o PDF MetricViews da IFPUG como fonte, e considerar uma skill futura de estimativa e acurácia. Atendido em `tecnicas.md`; E1 a E7 seguem abertas | `estimativa-por-pontos-de-funcao` (`tecnicas.md`) |
| D48 | Pontos de função: entrada manual agora e derivada do contrato de dados depois (E1 C); resultado em faixa de mínimo a máximo, com nível de confiança como evolução (E2 B com C) | `estimativa-por-pontos-de-funcao` (E1 e E2) |
| D49 | Pontos de função: dinheiro só com preço e produtividade verificados (E3 B); nome público "análise de pontos de função" (E6); estimativa relativa convive como alternativa (E7 A) | `estimativa-por-pontos-de-funcao` (E3, E6 e E7) |
| D50 | Pendências do registro: TL-2 recomendação padrão como campo, com critério verificável e dentro de `recomendacao-e-selos` (A); TL-3 delegação só na técnica agora e por subtarefa depois (A); PM Q4 ferramentas de produto na área do PM (A); nota "bug, incidente ou pedido de melhoria" em `fundamentals/product/` (A) | `lacunas-por-papel` (tech-lead, pm, suporte), `recomendacao-e-selos` |
| D51 | Guia jurídico: spec própria com rodada de pesquisa em fonte primária (A); primeira versão com Brasil, União Europeia e Reino Unido (A); papéis de perícia entram depois da leitura do Código de Processo Civil (A). O dono pediu incluir o marco legal da IA entre as leis que importam. Nível acima de avançado já resolvido e publicado na outra sessão | `guia-juridico` (nova), `lacunas-por-papel/areas/dados.md` |
| D52 | Variáveis do PR #152 (já na `main`): `porte` com um vocabulário só, migrando `pessoa-fisica` para `freelance` nas notas (P6 A), com regra provisória de que startup vê as notas de `pequena` até a classificação; `modelo_de_trabalho` e `estrutura_do_time` seguem separados (P7 A); id `estrutura_time` do incidente vira `modelo_de_plantao` (P8 B) | `experiencia-por-papel`, `lacunas-por-papel/areas/escala.md` e `sre.md`, `novas-demandas` |
| D53 | Demanda de dados: uma demanda com quatro situações na triagem (DD1 A). Decidido em 2026-12-30: o dono aceitou a sugestão do agente | `areas/dados.md` (D7) |
| D54 | Motor de processamento distribuído: o id `pyspark` fica e a nota nasce com alias (DD4 B). Decidido em 2026-12-30: o dono aceitou a sugestão do agente | `areas/dados.md` (D5) |
| D55 | Orçamento de erro: as mudanças congelam ao esgotar (SRE-3 A), com o limiar anterior citado como variação. Decidido em 2026-12-30: o dono aceitou a sugestão do agente | `areas/sre.md` (R6) |
| D56 | Funcionalidades de operação ganham notas próprias, fora de `ai/features` (SRE-4 A). Decidido em 2026-12-30: o dono aceitou a sugestão do agente | `areas/sre.md` (SRE-j) |
| D57 | Infraestrutura com raias próprias de aplicação e de verificação (SRE-5 A). Decidido em 2026-12-30: o dono aceitou a sugestão do agente | `areas/sre.md` (SRE-i) |
| D58 | Registro de artefatos: uma categoria só, para imagens e pacotes. Decidido em 2026-12-30: o dono aceitou a sugestão do agente | `areas/devops.md` (D2) |
| D59 | O motor de pipeline entra como `dagger-ci`; a linha de injeção de dependência não muda de id nem de nome. Decidido em 2026-12-30: o dono aceitou a sugestão do agente | `areas/devops.md` (D3) |
| D60 | Critério de repositório: atividade em 12 meses e mais de um mantenedor, sem número de estrelas. Decidido em 2026-12-30: o dono aceitou a sugestão do agente | `areas/devops.md` (D8) |
| D61 | Verificação de segurança: nível básico em toda feature e intermediário com `exige_seguranca_reforcada`. Decidido em 2026-12-30: o dono aceitou a sugestão do agente | `areas/seguranca.md` (decisão 1) |
| D62 | `seguranca_codigo` vira a categoria de SAST, com o mesmo id. Decidido em 2026-12-30: o dono aceitou a sugestão do agente | `areas/seguranca.md` (T9) |
| D63 | Prazos de correção: o kit publica valores de partida, só com fonte lida e data. Decidido em 2026-12-30: o dono aceitou a sugestão do agente | `areas/seguranca.md` (S6) |
| D64 | Chore e migração passam pela segurança só quando há dependência, acesso ou dado envolvido. Decidido em 2026-12-30: o dono aceitou a sugestão do agente | `areas/seguranca.md` (decisão 7, DT-43) |
| D13 | Escopo: o agente que executa o guia continua fora, como produto futuro. Entra agora uma tool no servidor MCP que guia as demandas pelos fluxos | `servidor-mcp`, `.kiro/steering/product.md` (rever o "fora do escopo") |

## 2. Direções do dono (ideia dada, escolha de formato ainda aberta)

| # | Direção | O que falta |
|---|---|---|
| R1 | Os eixos `ponto_de_partida` e `profundidade` entram no refinamento da demanda, junto com o contexto atual, o tipo de empresa e a estrutura do time. O dono aprovou os eixos, mas depois corrigiu que "atalho" não corta etapa | Redefinir `profundidade` (ver P1). `ponto_de_partida` (projeto novo ou existente) segue como proposto |
| R2 | Cada demanda leva estimativa de custo. Pontos de função são a técnica candidata para dar o teto, e o teto ajuda a definir a estrutura do time (agentes, ou pessoas em par com agentes) | Onde a estimativa mora no guia e de onde vêm os dados de entrada (ver P5) |
| R3 | Cada tarefa vira uma skill que humano ou agente lê e executa, com mecanismo de autoaperfeiçoamento quando um passo falha. Evitar excesso de engenharia | Formato da skill e o que vem do servidor MCP (specs `artefatos-utilizaveis` e `servidor-mcp`) |
| R4 | Jornadas e competências viram um checklist por nível, do iniciante ao staff engineer: tecnologias, conceitos, fundamentos e comportamento em ritos | Fonte da trilha do iniciante (conflito C2, ver P3) |
| R5 | Manter a identidade dos planetas 3D e do índice com conceitos flutuantes, com filtro por relevância | Desenho dos filtros (chips propostos pelo Designer, não decididos) |
| R6 | No incidente, o kit traz os passos de resposta ao relato do cliente. A explicação do porquê e a prevenção ficam para o MCP ou o agente futuro. O freelance classifica a severidade com seu julgamento, mas deve conhecer a classificação | Nada além de registrar na spec do MCP |

## 3. Pendências

### 3.1 Bloqueiam outras decisões

| # | Pendência | Recomendação já dada | Quem recomenda |
|---|---|---|---|
| P1 (FECHADA por D14, 2026-12-05) | Redefinir o eixo `profundidade`. Foi proposto como "completo ou atalho com IA", e o dono corrigiu que não há atalho. Opções: (a) tirar o eixo e deixar a IA aparecer só dentro das etapas; (b) manter o eixo com outro sentido, o rigor esperado por porte e segmento | A (a) combina com D5, mas a (b) não foi avaliada pelos agentes | Orquestração (a decidir com o Arquiteto) |
| P2 (FECHADA: D16, D18 e D19) | Rodada 1 em aberto: publicar rascunho com selo ou esconder; tirar já da tela os selos de recomendação sem critério (3.523 de 3.579 segundo `criterios-de-recomendacao`); aprovar em lote as recomendações que não bloqueiam | Publicar com selo, tirar os selos sem critério, aprovar em lote | PM e RTE |
| P3 (FECHADA por D21; aberto só como cobrir os níveis acima de avançado, staff e especialista ou principal: novos valores em `niveis` ou jornadas de topo, decidir na spec junto com cargos) | Conflito C2: fonte da trilha do iniciante, a jornada `jornada_primeiros_passos` ou `competencia_fundamentos`. R4 aponta para jornadas e competências, mas o dono não escolheu | Decidir junto com R4 | Arquiteto: não exige mudança de esquema |
| P4 (FECHADA por D22) | Como renomear: só o nome de exibição primeiro, ou repositório e site juntos? O dono quer trocar o repositório e as referências e pediu o passo a passo | Separar nome de exibição do identificador técnico, manter o identificador no começo, página-ponte se o endereço do site mudar, parametrizar a base e a URL dos fluxos de publicação | DevOps |
| P5 (FECHADA por D23: spec à parte) | Pontos de função: o kit não tem hoje entidades, atributos e integrações para alimentar a contagem. Onde a estimativa mora no guia? | O contrato de dados carregaria entidades e atributos | Engenheiro de dados |

### 3.1.1 Vindos da sessão novas-demandas (informado em 2026-12-05, não verificado por esta sessão)

A sessão novas-demandas avisou que implementou as variáveis de contexto da D14 no PR #152 (branch `feat/contexto-de-atuacao`, ainda aberto), com a definição vivendo lá. Segundo o aviso, entraram `porte`, `ponto_de_partida`, `jurisdicao`, `estrutura_do_time` (já com a dimensão de agentes da R2) e uma quinta variável, `relacao_com_cliente` (produto próprio ou cliente contratante), e o gateway ganhou o campo `por_contexto`. Esta sessão não leu o PR: confirmar no PR antes de tratar como fato. Três pontos voltam para as specs daqui:

| # | Pendência | Origem |
|---|---|---|
| P6 | Vocabulário de `porte`: cerca de 650 notas (ferramentas e casos de uso) usam `pessoa-fisica`, `pequena`, `media` e `grande`, sem freelance nem startup e com hífen. O filtro da D4 precisa de um vocabulário só | `experiencia-por-papel`, D3 |
| P7 | `modelo_de_trabalho` se sobrepõe em parte a `estrutura_do_time`. Decidir se um absorve o outro | `experiencia-por-papel` |
| P8 | A variável `estrutura_time` do incidente (plantão) mudou o nome de exibição para "Modelo de plantão", com o mesmo id. Rever nas specs de SRE e escala | `areas/sre.md`, `areas/escala.md` |

### 3.2 Conflitos da consolidação ainda abertos

| Conflito | Estado | Proposta |
|---|---|---|
| C4 ritos de programa (tech-lead e escala) | CONFIRMADO pelo dono em 2026-12-05 | Revisar e executar juntas |
| C5 caminho mínimo | CONFIRMADO pelo dono em 2026-12-05 | Um campo só (`desfecho_principal`), definido uma vez |
| C6 papéis humanos novos | FECHADO: DPO em D11 e D15, papéis de escala em D24 | Nomes neutros, Scrum Master como exceção, sem agente |
| C7 nós do guia tocados por mais de uma área | CONFIRMADO pelo dono em 2026-12-05. Ordem em ondas proposta pelo Tech Lead: esquema e página da técnica; depois `incidente.yaml`; depois `bug.yaml`; depois `feature.yaml` | Um PR por onda, com `guide:expected` regerado |

### 3.3 Decisões das áreas com recomendação dada nesta reunião

Estado em 2026-12-05 (D19, lote): APROVADAS pelo dono as recomendações de Segurança 3 (`aprovado_com_risco_aceito`), Dados DD3, DevOps 3 e 5, SRE-2 e Suporte 3, 4 e 5. As três que não entraram no lote foram decididas uma a uma pelo dono: Segurança 2 em D26, Segurança 4 em D25 e Tech Lead TL-1 em D27. As duas últimas diferem da recomendação do agente. Seção 3.3 inteira resolvida.

| Área | Decisão | Recomendação |
|---|---|---|
| Segurança | Decisão 2, raia de dados pessoais: raia comum `com_dpd`, chamada por segurança e por incidente | Recomendação do agente: opção (a). DECIDIDO em D26: raia comum com nome ligado a privacidade |
| Segurança | Decisão 3, retorno do aceite de risco: retorno explícito `aprovado_com_risco_aceito` | Recomendado |
| Segurança | Decisão 4, quem aprova o aceite de risco | Recomendação do agente: gerente de engenharia aprova. DECIDIDO em D25: o responsável pela demanda, sponsor ou PM aprova, e a segurança só recomenda |
| Dados | DD3, destino do id `pipelines_orquestracao_dados` | Categoria mãe, se o esquema aceitar mãe e filhas, senão redirecionamento |
| DevOps | Decisão 3, drift como raia comum de operação (DevOps e SRE) | Recomendado |
| DevOps | Decisão 5, aviso de porte em "Quando NÃO utilizar" | Começar pelas categorias de DevOps |
| SRE | SRE-2, origem da lista do modo plantão | Lista curada em `modo_plantao` |
| Tech Lead | TL-1, quem responde pelo hotfix | Recomendação do agente: opção B (PM responde). DECIDIDO em D27: tech lead ou dev do ticket de origem |
| Suporte | Decisões 3, 4 e 5 | Já têm recomendação no arquivo da área |

### 3.4 Ideias novas que ninguém decidiu

| # | Ideia | Origem |
|---|---|---|
| N1 | Variável "sustentação contratada" (sim ou não), que decide se o fluxo de SRE e o de incidente se aplicam à demanda, em especial no freelance | Proposta do orquestrador a partir do que o dono disse. Tratar na spec de cargos |
| N2 | Variável de porte como campo de dados, e o que cada porte mostra ou esconde | Decorre de D3 e D4 |
| N3 | A tool de MCP que guia fluxos só lê e orienta, e o gate é avaliado fora do agente | Segurança, para evitar que conteúdo de nota vire instrução |
| N4 | Teste de invariante em `tests/guide/`: o fluxo com IA nunca perde gate nem critério obrigatório do fluxo completo. Com D5, passa a valer para o piso de cada demanda | QA |
| N5 | Os snapshots de `guide:expected` multiplicam com cada eixo novo. Hoje são 13 arquivos e 4,2 MB. Estratégia de snapshot por combinação, não medida | QA |

### 3.5 Pesquisas em andamento

| Tema | Onde | Para quê |
|---|---|---|
| Lei de proteção de dados no Brasil (encarregado, dispensa, atribuições, incidente, retenção) e panorama internacional | `docs/registros/reviews/privacidade-encarregado-e-jurisdicoes.md` (em elaboração) | Fechar o texto de D11 e D12 e a validação jurídica pendente |

## 4. Decisões que ainda não foram abertas

As demais decisões do dono continuam nos arquivos das specs, em número maior do que cabe numa reunião. Para essas, a proposta do RTE vale: o dono aprova em lote a recomendação do agente de cada área, uma spec por vez, e reabre qualquer uma na revisão do PR. Essa proposta ainda depende do aceite do dono (parte de P2).

Specs sem nenhuma decisão tomada até aqui: `sessao-editorial`, `criterios-de-recomendacao`, `precos-revisao-dos-mecanismos`, `referencias-e-concorrentes`, `glossario-de-engenharia`, as áreas iniciante, arquitetura, PM, QA, IA e escala (esta última com as decisões E-1 a E-4).

Estado da triagem das 57 decisões abertas (levantamento em `lote-de-decisoes-pendentes-2026-12-05.md`, embasamento em `visao-selos-e-superadas-2026-12-05.md`, `visao-sem-recomendacao-2026-12-05.md` e `visao-conflitos-2026-12-05.md`):

| Grupo | Estado |
|---|---|
| 22 de lote | Aceitos em bloco pelo dono (D19), com revisão no PR |
| 17 com recomendação e sem conflito | Aceitos como direção pelo dono ("vamos nessa linha"), com sinalização no PR do que muda algo visível |
| 7 superados pela D18 | Decididos em D28, o restante vai à spec de selos |
| 6 sem recomendação | Decididos em D29, D30 e D31; preços 1 e PM Q3 seguem a recomendação do PM como lote |
| 5 com conflito | IA-4 em D33 e experiência 5 em D32. Para sessão editorial 3, glossário 6 e experiência 4 há recomendação harmonizadora do Designer (selo "Curado", aviso de rascunho pelo selo da D16, pergunta do papel dentro da cena 1 da Home), sem aprovação explícita do dono: revisar no PR |

Os 17 itens aceitos como direção (rastreabilidade, conforme o levantamento): sessão editorial 1 e 2; referências 1; glossário 1, 2, 4 e 5; iniciante IN-3 e IN-4; arquitetura AQ3; IA-1 e IA-2; escala E-4; experiência 1, 2, 6 e 7.

Resolvidos em D50 (TL-2, TL-3, PM Q4 e o resíduo da decisão 3 de Suporte). Texto original, mantido como histórico: Em aberto que as atualizações das specs revelaram e que o registro não decide: Tech Lead TL-2 (recomendação padrão como opinião do kit) e TL-3 (critério de delegação no fluxo), que não estavam no levantamento; PM Q4 (ferramentas de produto nesta área ou em `expandir-catalogo-ferramentas`), sem recomendação escrita; e o resíduo da decisão 3 de Suporte (pasta da nota "bug, incidente ou melhoria"). Os arquivos `pm.md`, `escala.md` e `qa.md` não têm a linha `Estado:` padrão, situação anterior a esta reunião.

## 4.1 Impacto das decisões por frente

| Frente | O que muda | Origem |
|---|---|---|
| Guia (`content/guide`) | Variáveis de contexto com `por_contexto` (PR #152 da sessão novas-demandas); raia de privacidade; papéis novos (privacidade e DPO, Scrum Master, dono de negócio do programa, arquiteto do programa, time de sistema); SEV1 a SEV3; D30 em duas subtarefas; comunicado só aprovado no SEV1; aceite de risco e hotfix com novos responsáveis; variação manual ou com IA nas subtarefas | D8 a D10, D14, D15, D17, D24 a D27 |
| Esquema | Níveis de competência acima de avançado; vocabulário único de `porte` (P6); `modelo_de_trabalho` versus `estrutura_do_time` (P7) | D21, P6, P7 |
| Site | Selo de rascunho ou curado; selos de recomendação fora da tela; catálogo mais limpo com menus laterais e guias; filtros por papel, porte e perfil; nome novo | D16, D18, D20, D22 |
| Servidor MCP | Tool que só lê e orienta os fluxos; gate avaliado fora do agente | D13, N3 |
| Specs novas | Renomeação, selos de recomendação, pontos de função, cargos (a do dono) e, depois da validação jurídica, privacidade e jurisdição | D18, D22, D23, D7, D15 |
| Testes | Snapshots de `guide:expected` crescem com cada variável (N5); invariante "nunca perde gate" (N4) | N4, N5 |

Riscos: o PR #152 define variáveis que as specs também descrevem, e é preciso alinhar os dois; afirmações legais seguem "não verificado" até a validação jurídica; o volume restante das specs sem decisão (seção 4) ainda é grande.

## 5. Validade

Este registro não altera as specs. Cada decisão fechada entra na spec correspondente (campo de decisão e tarefas) quando o dono revisar este arquivo. Conteúdo deste registro que dependa de lei ou de preço fica "não verificado" até haver fonte primária e data.
