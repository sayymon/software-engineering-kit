# Análise da feature: o que cada variante muda

Primeira versão, de 2026-12-27, para revisão do dono. Percorre os 138 passos do fluxo da feature (26 raias, contando as raias comuns) contra 12 eixos candidatos. Os dados estão em [analise-feature.json](analise-feature.json).

**Como ler:** os números contam os passos que esta análise marcou. A marcação é uma leitura do fluxo, e não uma medição de uso real.

## Resultado

- **72 dos 138 passos** mudam com pelo menos uma variante. Os outros 66 são iguais em todas as variantes analisadas.
- **88 regras** geram 166 mudanças em passos.
- **Nenhum passo indispensável** é removido.

| Eixo | Passos tocados | Remove | Responde | Muda | Complementa |
|---|---|---|---|---|---|
| Modo de trabalho com IA | 29 | 18 | 4 | 3 | 7 |
| Camada ou plataforma | 14 | 2 | 2 | 4 | 9 |
| Método e cadência | 11 | 0 | 0 | 0 | 11 |
| IA no produto | 10 | 4 | 2 | 0 | 4 |
| Dados | 10 | 0 | 1 | 2 | 7 |
| Time e competências | 9 | 2 | 0 | 2 | 7 |
| Segurança | 9 | 0 | 0 | 2 | 7 |
| Requisitos não funcionais | 8 | 0 | 1 | 0 | 7 |
| Arquitetura | 7 | 0 | 0 | 0 | 7 |
| Ponto de partida | 6 | 0 | 0 | 1 | 6 |
| Requisitos funcionais | 6 | 0 | 0 | 0 | 6 |
| Alcance | 6 | 0 | 1 | 0 | 5 |

Um passo pode contar em mais de uma coluna. "Responde" quer dizer que a variante já responde a uma pergunta do fluxo.

> **Correção de 2026-12-28:** a simulação do [design das variantes](design-variantes.md) mostrou que "Sem agentes" tira 19 passos, e não 18, e que "Assistida por IA" tira 11, e não 3. Os números abaixo são os da primeira leitura.

## O que a análise mostrou

1. **O fluxo já tem variantes escondidas.** Nove gates são perguntas que uma variante responde no começo, como "A feature usa IA?" e "Há tarefas para agentes?". Escolhida a variante, a pessoa não precisa responder no meio do caminho.
2. **A base supõe agentes.** Sem agentes, saem 18 passos. Quem não usa agentes hoje vê um fluxo maior do que precisa.
3. **A maior parte das variantes complementa, e não tira.** Só quatro eixos removem passos: modo de trabalho com IA, IA no produto, camada e time.
4. **Três passos concentram as mudanças.** "Desenhar a arquitetura no design.md" recebe mudança de dez eixos, "Monitorar indicadores técnicos e de negócio" de sete e "Revisar e aprimorar os testes" de seis. Com muitas variantes ligadas, esses passos ficam longos, e a página precisa agrupar por variante.
5. **Existe um precedente:** a variável `tipo_de_feature` já se descreve como "Variante da feature", mas só pré-preenche outras variáveis, sem mudar o fluxo. É candidata a ser absorvida pelos eixos.

## Os três eixos iniciais (recomendação)

1. **Modo de trabalho com IA:** toca 29 passos, mais que o dobro do segundo.
2. **Camada ou plataforma:** toca 14 passos e muda até a forma de publicar e de voltar atrás.
3. **IA no produto:** toca 10 passos e tira 4 quando não há IA.

Método e cadência toca 11 passos, mas só complementa: não tira nem muda nenhum. Por isso a recomendação é tratá-lo junto do modelo de trabalho, com time e competências, e não entre os três primeiros.

## Conflitos encontrados

Em 14 casos, duas opções de eixos diferentes dão respostas diferentes para o mesmo passo. Agrupados, são cinco situações. Nos demais encontros, as mudanças só se somam.

| Situação | Variantes | Proposta de regra |
|---|---|---|
| Quem aprova o review | Agent Driven, Uma pessoa, Dado regulado, Pagamento | A exigência maior vence: com dado regulado ou pagamento, segurança aprova. Se há uma pessoa só, ela busca alguém de fora |
| Quem aprova a spec | Dado regulado, Pagamento | As duas pedem segurança: vale uma aprovação só, com as duas origens |
| Quem executa | Agent Driven com Dados ou Infraestrutura | Os agentes executam, e quem revisa é engenharia de dados ou DevOps |
| Sair ou ficar com o protótipo e a acessibilidade | Back com Acessibilidade ou Internacional | A pessoa decide: as duas pedem tela, e Back diz que não há |
| Modelagem do domínio e testes | Front com Orientada a eventos; Back com Projeto novo | A modelagem fica, porque quem precisa vence. Nos testes, o contrato entra na primeira suíte |

**Dentro do mesmo eixo:** Front e Back podem ser escolhidos juntos. Front tira a modelagem do domínio e Back tira o protótipo; com os dois, nenhum dos passos sai.

## Artefatos que ficam sem quem os produza

Se o passo sair, 7 ligação(ões) ficam sem origem. O delta precisa dizer o que entra no lugar.

| Variante | Artefato | Passo que sai | Quem ainda precisa |
|---|---|---|---|
| Modo de trabalho com IA: Sem agentes | Plano de agentes por papel | Planejar a execução em paralelo e em swarm | Há tarefas para agentes? |
| Time e competências: Uma pessoa | Matriz de papéis | Define os papéis necessários para cada tarefa | Mapeia as dependências e a ordem das tarefas |
| Time e competências: Uma pessoa | Plano de alocação | Definir quem exerce cada papel: pessoa, agente ou par | Mapear papéis, skills e ferramentas por tarefa; Planejar a execução em paralelo e em swarm |
| Camada ou plataforma: Front | Modelo de domínio | Modelar o domínio com DDD | Desenhar a arquitetura no design.md |
| Camada ou plataforma: Front | Mapa de contextos | Modelar o domínio com DDD | Desenhar a arquitetura no design.md |
| Camada ou plataforma: Back | Protótipo da interface | Prototipar a interface e definir a acessibilidade | Escrever o requirements.md |
| IA no produto: Sem IA | Requisitos de IA | Especificar o requisito probabilístico (IA) | Escrever o requirements.md |

## Variante por etapa

O dono decidiu que a variante vale para a demanda toda ou só para uma etapa. Na feature, isso faz diferença nestes casos:

- **Modo de trabalho com IA:** Agent Driven na execução e Sem agentes na segurança.
- **Camada:** uma feature com uma fatia Front e outra Back.
- **Time:** falta competência só numa etapa, e um parceiro entra ali.

Quando a etapa tem uma opção própria, ela vale no lugar da opção da demanda.

## Limites desta análise

- As opções de arquitetura, dados, segurança e requisitos são uma primeira lista. Faltam, por exemplo, vários clientes no mesmo sistema (multi-tenancy), relatórios e tempo real.
- Quatro regras estão com a fonte "a pesquisar".
- "Adiciona", que cria um passo novo, não apareceu: por enquanto as mudanças couberam em passos que já existem. Publicação em loja de aplicativos e lista de leis por país são os candidatos mais fortes a passo próprio.
- Os conflitos foram calculados em pares. Três variantes juntas ainda não foram testadas.

## Mudanças por eixo

### Modo de trabalho com IA

| Opção | Tipo | Passos | O que muda | Por quê | Fonte |
|---|---|---|---|---|---|
| Sem agentes | Responde (passo) | Há tarefas para agentes?; Há tarefas para agentes?; Há tarefa híbrida com o agente? | A resposta é não | Sem agentes, a pergunta já está respondida | Matriz de alocação agente x pessoa |
| Sem agentes | Remove (passo) | Mapear papéis, skills e ferramentas por tarefa; Buscar agentes, skills e ferramentas existentes; Os agentes existentes cobrem os papéis?; Criar ou refinar agentes, skills e ferramentas; Testar os agentes antes de usar; Os agentes passaram nos testes?; Planejar a execução em paralelo e em swarm | Sai a preparação de agentes | Não há agente para preparar | Matriz de alocação agente x pessoa |
| Sem agentes | Remove (passo) | Há decisão humana que bloqueia os agentes?; Agentes executam por papel, em paralelo; Revisar e melhorar o agente que desviou; Delega com autonomia delimitada; Agentes executam: código, testes, docs e PR; A saída do agente está dentro do esperado?; Registrar e classificar o desvio; Ajustar o agente e transformar o desvio em teste; Registrar o aprendizado no catálogo de agentes; O mesmo desvio se repetiu 3 vezes?; Pareia com o agente nas tarefas híbridas | Sai a execução e a melhoria de agentes | Todo o trabalho é das pessoas | Matriz de alocação agente x pessoa |
| Assistida por IA | Responde (passo) | Há tarefa híbrida com o agente?; Pareia com o agente nas tarefas híbridas | A resposta é sim: a pessoa conduz e o agente ajuda | O par com o agente é o modo padrão | Agente de código |
| Assistida por IA | Remove (passo) | Delega com autonomia delimitada; Agentes executam: código, testes, docs e PR; A saída do agente está dentro do esperado? | Sai a execução autônoma | O agente não trabalha sozinho neste modo | Agente de código |
| Assistida por IA | Complementa (técnica) | Revisar os PRs e integrar as entregas; Review humano: arquitetura, edge cases, segurança | O autor confere o código gerado antes de pedir review | Código gerado pode parecer certo e estar errado | Checklist de revisão |
| Agent Driven | Responde (passo) | Há tarefas para agentes?; Há tarefas para agentes? | A resposta é sim | Agentes são o caminho principal | Multi-agent |
| Agent Driven | Complementa (artefato) | Escrever o requirements.md; Desenhar a arquitetura no design.md; Quebra o design em tarefas pequenas e verificáveis | Critérios verificáveis por máquina e tarefas com limite de escopo | O agente só acerta o que está escrito | Spec-Driven Development |
| Agent Driven | Muda (papel) | Pessoas executam as tarefas e as decisões | As pessoas decidem e revisam; os agentes escrevem | Muda quem executa | Matriz de alocação agente x pessoa |
| Agent Driven | Muda (papel) | Review humano: arquitetura, edge cases, segurança; Aprovada no review? | A revisão de agentes vem antes, e uma pessoa aprova | O volume de PRs cresce e a decisão continua humana | Pirâmide de revisão de PR |
| Agent Driven | Complementa (técnica) | Delega com autonomia delimitada; Analisar o código, as dependências e os segredos | Permissão mínima e teste de abuso dos agentes | Agente com acesso é superfície de ataque | Red teaming de agentes |

### Camada ou plataforma

| Opção | Tipo | Passos | O que muda | Por quê | Fonte |
|---|---|---|---|---|---|
| Front | Responde (passo) | A feature muda a interface que a pessoa usuária vê?; A entrega afeta uma jornada de usuário? | A resposta é sim | A mudança é na interface | Prototipação |
| Front | Complementa (artefato) | Prototipar a interface e definir a acessibilidade | Estados da tela: vazio, carregando, erro e sucesso | São os estados que costumam faltar | Prototipação |
| Front | Remove (passo) | Modelar o domínio com DDD | Sai a modelagem do domínio, se a regra não muda | A regra de negócio fica no serviço | DDD estratégico |
| Front | Complementa (técnica) | Revisar e aprimorar os testes (TDD e pirâmide); Automatizar as jornadas críticas afetadas | Teste de componente e de acessibilidade | O risco está no uso da tela | Teste de acessibilidade |
| Front | Complementa (ferramenta) | Monitorar indicadores técnicos e de negócio | Medidas da experiência real no navegador | O servidor não vê a lentidão da tela | a pesquisar |
| Back | Responde (passo) | A feature muda a interface que a pessoa usuária vê? | A resposta é não | A interface não muda | Design Docs |
| Back | Remove (passo) | Prototipar a interface e definir a acessibilidade | Sai o protótipo | Não há tela para desenhar | Design Docs |
| Back | Complementa (artefato) | Desenhar a arquitetura no design.md; Revisar e aprimorar os testes (TDD e pirâmide) | Contrato de API e teste de contrato | Quem consome depende do contrato | Contract testing |
| Mobile | Responde (passo) | A feature muda a interface que a pessoa usuária vê?; A entrega afeta uma jornada de usuário? | A resposta é sim | A mudança é na interface | `criar_app_mobile` |
| Mobile | Complementa (técnica) | Desenhar a arquitetura no design.md | Uso sem rede, versões antigas e permissões do aparelho | O app convive com versões que não atualizam | `criar_app_mobile` |
| Mobile | Complementa (ferramenta) | Executar os testes E2E em ambiente integrado | Teste em aparelhos reais ou em nuvem de aparelhos | Tela, sistema e memória variam | `criar_app_mobile` |
| Mobile | Muda (passo) | Implantar em produção; Liberar em ondas por usuário ou região | A entrega passa pela loja, com revisão e liberação por fases | Quem publica depende do prazo da loja | `criar_app_mobile` |
| Mobile | Muda (técnica) | Reverter ou desligar a feature | Desligar por flag, porque a versão instalada não volta | Não se desinstala do aparelho das pessoas | Feature flags |
| Mobile | Complementa (técnica) | Testar a aplicação em execução | Riscos próprios do app, como dado guardado no aparelho | O aparelho não é ambiente confiável | `owasp_mobile_top_10_2024` |
| Dados | Complementa (artefato) | Modelar o domínio com DDD; Desenhar a arquitetura no design.md | Contrato de dados, origem e linhagem | Quem consome precisa confiar no dado | Contrato de dados |
| Dados | Muda (papel) | Pessoas executam as tarefas e as decisões | Engenharia de dados executa | A competência é outra | `criar_pipeline_dados` |
| Dados | Complementa (técnica) | Revisar e aprimorar os testes (TDD e pirâmide) | Teste de qualidade do dado e reprocessamento | O erro aparece no dado, não no código | `contratos_de_dados_e_lakehouse` |
| Dados | Muda (técnica) | Reverter ou desligar a feature | Voltar o código não basta: é preciso corrigir o dado | O dado errado já foi gravado | `contratos_de_dados_e_lakehouse` |
| Infraestrutura | Complementa (artefato) | Desenhar a arquitetura no design.md; Implantar em produção | Simulação da mudança e caminho de volta | Um recurso apagado pode não voltar | Rollback |
| Infraestrutura | Muda (papel) | Pessoas executam as tarefas e as decisões | DevOps executa | A competência é outra | Platform engineering |

### Método e cadência

| Opção | Tipo | Passos | O que muda | Por quê | Fonte |
|---|---|---|---|---|---|
| Scrum | Complementa (rito) | Fatiar o escopo e priorizar a primeira fatia; Refinar com o time até a Definition of Ready; Definition of Ready? | A fatia vira item do backlog com meta da sprint | O escopo precisa caber numa iteração | Scrum Guide |
| Scrum | Complementa (técnica) | Mapeia as dependências e a ordem das tarefas | A ordem das tarefas segue o planejamento da sprint | O compromisso é da iteração | Sprint Goal |
| Scrum | Complementa (rito) | Colher o aceite do negócio | O aceite pode acontecer na review | Os interessados já estão juntos | Sprint Review |
| Kanban | Complementa (rito) | Fatiar o escopo e priorizar a primeira fatia; Definition of Ready? | A fatia entra por reposição quando há vaga | Não há sprint para planejar | WIP limits |
| Kanban | Complementa (técnica) | Mapeia as dependências e a ordem das tarefas; Revisar os PRs e integrar as entregas | Limite de trabalho em andamento e classe de serviço | O fluxo depende de não acumular | Classes de serviço |
| Scrumban | Complementa (rito) | Fatiar o escopo e priorizar a primeira fatia; Mapeia as dependências e a ordem das tarefas | Mantém a cadência de ritos e puxa o trabalho pelo limite | Junta a previsibilidade de um com o fluxo do outro | WIP limits |
| XP | Complementa (técnica) | Pessoas executam as tarefas e as decisões; Revisar e aprimorar os testes (TDD e pirâmide) | Teste antes do código, em par, com integração contínua | A qualidade é construída durante a escrita | TDD |
| RUP | Complementa (artefato) | Escrever o requirements.md; Desenhar a arquitetura no design.md; A spec está aprovada para decompor? | Casos de uso, visão de arquitetura e marco formal por fase | Projetos grandes pedem documento e marco | RUP |

### IA no produto

| Opção | Tipo | Passos | O que muda | Por quê | Fonte |
|---|---|---|---|---|---|
| Com IA aplicada | Responde (passo) | A feature usa IA ou modelo probabilístico?; A entrega usa IA? | A resposta é sim | A entrega usa IA | Evals de IA |
| Com IA aplicada | Complementa (técnica) | Desenhar a arquitetura no design.md | Limites, plano sem IA e pessoa no circuito | O modelo pode errar ou ficar fora do ar | `guardrails_llm` |
| Com IA aplicada | Complementa (artefato) | Levantar o custo de cada opção no curto, médio e longo prazo | Custo por uso do modelo | O custo cresce com o uso | `controlar_custo_de_llm` |
| Com IA aplicada | Complementa (técnica) | Testar a aplicação em execução | Teste de injeção de prompt | O texto da pessoa vira instrução | Teste de injeção de prompt |
| Com IA aplicada | Complementa (ferramenta) | Monitorar indicadores técnicos e de negócio | Qualidade das respostas, custo e desvio do modelo | A qualidade muda sem o código mudar | Observabilidade de LLM |
| Sem IA | Responde (passo) | A feature usa IA ou modelo probabilístico?; A entrega usa IA? | A resposta é não | A entrega não usa IA | Evals de IA |
| Sem IA | Remove (passo) | Especificar o requisito probabilístico (IA); Montar o conjunto de avaliação; Rodar os evals e comparar com o limiar; Os evals atingiram o limiar? | Saem o requisito de IA e os evals | Não há modelo para avaliar | Evals de IA |

### Dados

| Opção | Tipo | Passos | O que muda | Por quê | Fonte |
|---|---|---|---|---|---|
| Dado pessoal | Complementa (artefato) | Registrar os cards e o contrato de pronto; Escrever o requirements.md | Finalidade, mínimo de dados e prazo de guarda | A lei pede motivo e limite para cada dado | a pesquisar |
| Dado pessoal | Complementa (técnica) | Implantar no ambiente de testes; Publicar e testar em homologação | Massa de teste sem dado real | Ambiente de teste vaza com mais facilidade | Mascaramento de dados pessoais |
| Dado regulado | Muda (papel) | A spec está aprovada para decompor?; Aprovada no review? | Segurança ou responsável por dados também aprova | A decisão tem efeito legal | `seguranca_por_design` |
| Dado regulado | Complementa (artefato) | Monitorar indicadores técnicos e de negócio | Registro de quem acessou o dado | A auditoria vai pedir | `security_logging_monitoring` |
| Grande volume | Complementa (técnica) | Desenhar a arquitetura no design.md; Planejar o teste a partir dos requisitos | Particionamento e crescimento previsto | O que funciona com pouco pode parar com muito | `sharding` |
| Grande volume | Responde (passo) | Há requisito de performance? | A resposta é sim | O volume é requisito de performance | Teste de carga e estresse |

### Time e competências

| Opção | Tipo | Passos | O que muda | Por quê | Fonte |
|---|---|---|---|---|---|
| Uma pessoa | Muda (papel) | Review humano: arquitetura, edge cases, segurança; Aprovada no review? | Checklist e revisão de agente no lugar de outra pessoa | Não há segunda pessoa | Checklist de revisão |
| Uma pessoa | Remove (passo) | Define os papéis necessários para cada tarefa; Definir quem exerce cada papel: pessoa, agente ou par | Sai a divisão de papéis | A mesma pessoa faz todos | Matriz de alocação agente x pessoa |
| Falta competência | Complementa (artefato) | Define os papéis necessários para cada tarefa; Definir quem exerce cada papel: pessoa, agente ou par | Lista de lacunas com a saída escolhida para cada uma | A demanda para se ninguém sabe fazer a parte crítica | Matriz de alocação agente x pessoa |
| Falta competência | Complementa (técnica) | Decidir construir, comprar ou assinar; Pontuar as opções no Decisor pelo objetivo do demandante | Comprar ou contratar parceiro ganha peso | Construir exige uma competência que falta | Decisor construir, comprar ou assinar |
| Vários times | Complementa (técnica) | Mapeia as dependências e a ordem das tarefas; Revisar os PRs e integrar as entregas; Testar integrado em staging | Dependências, contratos e integração entre times | Cada time entrega no seu ritmo | Análise de dependências (SCA) |

### Segurança

| Opção | Tipo | Passos | O que muda | Por quê | Fonte |
|---|---|---|---|---|---|
| Exposta na internet | Complementa (artefato) | Registrar os cards e o contrato de pronto; Desenhar a arquitetura no design.md | Modelo de ameaças | Qualquer pessoa pode tentar abusar | Modelagem de ameaças |
| Exposta na internet | Complementa (técnica) | Testar a aplicação em execução; Conferir a implantação pelo checklist | Teste da aplicação no ar e limite de uso | O ataque chega antes do usuário | Teste dinâmico de segurança (DAST) |
| Autenticação e acesso | Complementa (técnica) | Desenhar a arquitetura no design.md; Revisar e aprimorar os testes (TDD e pirâmide) | Regra de acesso por papel, com teste do que é negado | O defeito comum é permitir demais | RBAC (controle de acesso baseado em papéis) |
| Pagamento | Muda (papel) | A spec está aprovada para decompor?; Aprovada no review? | Segurança também aprova | Uma falha vira prejuízo direto | `seguranca_por_design` |
| Pagamento | Complementa (técnica) | Decidir construir, comprar ou assinar; Pontuar as opções no Decisor pelo objetivo do demandante | Usar um provedor pronto ganha peso | Guardar cartão traz obrigação própria | Decisor construir, comprar ou assinar |

### Requisitos não funcionais

| Opção | Tipo | Passos | O que muda | Por quê | Fonte |
|---|---|---|---|---|---|
| Desempenho | Responde (passo) | Há requisito de performance? | A resposta é sim | Há meta de performance | Teste de carga e estresse |
| Desempenho | Complementa (artefato) | Escrever o requirements.md; Monitorar indicadores técnicos e de negócio | Meta medida em percentil | A média esconde quem espera mais | SLO e SLI |
| Disponibilidade | Complementa (técnica) | Desenhar a arquitetura no design.md; Definir o ambiente e a estratégia de liberação | Redundância, falha controlada e liberação gradual | Uma parada custa mais do que a entrega | Failover para o ambiente de DR |
| Acessibilidade | Complementa (técnica) | Prototipar a interface e definir a acessibilidade; Automatizar as jornadas críticas afetadas | Teclado, leitor de tela e contraste | A barreira nasce no desenho | `acessibilidade_e_i18n` |
| Custo | Complementa (artefato) | Levantar o custo de cada opção no curto, médio e longo prazo; Monitorar indicadores técnicos e de negócio | Teto de gasto e alerta | O gasto aparece depois da entrega | Custo total de propriedade (TCO) |

### Arquitetura

| Opção | Tipo | Passos | O que muda | Por quê | Fonte |
|---|---|---|---|---|---|
| Monólito | Complementa (técnica) | Desenhar a arquitetura no design.md | Fronteira clara entre módulos | Sem fronteira, tudo depende de tudo | `monolito_modular` |
| Serviços | Complementa (técnica) | Desenhar a arquitetura no design.md; Revisar e aprimorar os testes (TDD e pirâmide) | Contratos entre serviços e falha parcial | A rede falha e cada serviço muda sozinho | `microservices` |
| Serviços | Complementa (técnica) | Implantar em produção; Monitorar indicadores técnicos e de negócio | Ordem de implantação e rastreamento entre serviços | Uma requisição passa por vários serviços | Logs estruturados e rastreamento distribuído |
| Orientada a eventos | Complementa (artefato) | Modelar o domínio com DDD; Desenhar a arquitetura no design.md | Eventos, consumidores e repetição segura | O mesmo evento pode chegar duas vezes | `arquitetura_orientada_a_eventos` |
| Orientada a eventos | Complementa (técnica) | Testar integrado em staging; Monitorar indicadores técnicos e de negócio | Ordem, atraso e fila de erros | A falha é silenciosa | `dead_letter_queue` |
| Serverless | Complementa (técnica) | Desenhar a arquitetura no design.md; Planejar o teste a partir dos requisitos | Tempo de partida, limites e custo por execução | O limite da plataforma vira requisito | a pesquisar |

### Ponto de partida

| Opção | Tipo | Passos | O que muda | Por quê | Fonte |
|---|---|---|---|---|---|
| Projeto novo | Complementa (técnica) | Buscar o que já existe para reutilizar | Buscar base pronta em vez de reuso interno | Não há código próprio para reaproveitar | Decisor construir, comprar ou assinar |
| Projeto novo | Complementa (artefato) | Desenhar a arquitetura no design.md; Registrar as decisões de arquitetura | Decisões de fundação: arquitetura, repositório e observabilidade | São as decisões que custam mais para mudar | ADRs |
| Projeto novo | Complementa (artefato) | Preparar o ambiente e as ferramentas | Criar repositório, esteira e ambientes | Nada disso existe ainda | `configurar_ci_cd` |
| Projeto novo | Muda (artefato) | Revisar e aprimorar os testes (TDD e pirâmide) | Sai a regressão e entra a primeira suíte | Não há comportamento anterior | `escrever_testes` |
| Projeto existente | Complementa (técnica) | Buscar o que já existe para reutilizar; Desenhar a arquitetura no design.md | Ler o código e as decisões atuais antes de desenhar | O desenho precisa caber no que existe | `fazer_engenharia_reversa` |
| Projeto existente | Complementa (técnica) | Revisar e aprimorar os testes (TDD e pirâmide) | Teste do comportamento atual antes de mudar | Protege o que já funciona | Teste de regressão |
| Projeto existente | Complementa (técnica) | Definir o ambiente e a estratégia de liberação | Liberação gradual | Há pessoas usando | Deploy gradual |

### Requisitos funcionais

| Opção | Tipo | Passos | O que muda | Por quê | Fonte |
|---|---|---|---|---|---|
| Integração externa | Complementa (técnica) | Desenhar a arquitetura no design.md; Testar integrado em staging | Contrato, limite de espera e nova tentativa | O outro lado falha ou muda sem avisar | `integrar_api_terceiros` |
| Integração externa | Complementa (técnica) | Monitorar indicadores técnicos e de negócio | Alerta sobre a saúde do parceiro | A falha não está no seu código | `circuit_breaker` |
| Regra de cálculo | Complementa (técnica) | Enriquecer: INVEST, 3 Amigos, BDD e DoD; Revisar e aprimorar os testes (TDD e pirâmide) | Tabela de casos e valores de limite | O erro mora nas bordas | Análise de valor de fronteira |
| Notificação | Complementa (técnica) | Desenhar a arquitetura no design.md; Liberar em ondas por usuário ou região | Envio sem repetição e liberação em ondas | Um erro chega a todo mundo de uma vez | `inbox_idempotent_consumer` |

### Alcance

| Opção | Tipo | Passos | O que muda | Por quê | Fonte |
|---|---|---|---|---|---|
| Internacional | Complementa (artefato) | Escrever o requirements.md; Prototipar a interface e definir a acessibilidade | Idioma, moeda, fuso e formato | O texto cresce e a data muda de ordem | `acessibilidade_e_i18n` |
| Internacional | Complementa (artefato) | Registrar os cards e o contrato de pronto | Lista de leis por país | Cada país tem a sua regra | a pesquisar |
| Internacional | Responde (passo) | Há liberação por tipo de usuário ou região? | A resposta é sim | A liberação é por região | Deploy gradual |
| Internacional | Complementa (técnica) | Afetado por janela crítica ou sazonalidade?; Monitorar indicadores técnicos e de negócio | Datas críticas e horários de cada região | A noite de um é o pico de outro | Calendário de eventos críticos |
