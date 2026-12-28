# Exercício no papel: modelo de trabalho nos dois sentidos

Feito em 2026-12-28, sobre o fluxo real da feature (138 passos) e as regras da [análise](analise-feature.md). Mostra o que o [design das variantes](design-variantes.md) precisa prever.

**Como ler:** os números contam passos do fluxo, e não horas de trabalho. As pessoas e as demandas são exemplos inventados.

## Resultado

1. **Contar papéis não basta.** São três perguntas: quem cobre o papel, quem confere o trabalho e quem tem a competência da camada.
2. **A divisão mais natural falha.** Se o Tech Lead também é o arquiteto, ele aprova a própria spec.
3. **Segurança falta nos dois casos,** e a decisão sobre vulnerabilidade é um passo indispensável.
4. **Três pessoas é o mínimo** para ninguém aprovar, testar ou revisar só o próprio trabalho, com ou sem agentes.
5. **O modelo de trabalho vem depois dos deltas.** Primeiro sai o fluxo da demanda, e só então dá para ver quem consegue executá-lo.

## Caso 1: time Scrum informado

| Pergunta | Resposta do time |
|---|---|
| Demanda | Consultar o histórico de compras no aplicativo |
| Método | Scrum |
| Pessoas | Seis: PM, Tech Lead, duas de back, uma de mobile e QA |
| Variantes | Assistida por IA, Back e Mobile, Sem IA no produto, Projeto existente, Dado pessoal |

### O que muda na demanda

Dos 138 passos, ficam 123. Saem 15: 11 da execução e da melhoria de agentes e 4 de IA no produto. Entram 20 complementos, e 3 passos mudam.

| Etapas com mais mudança | Entrou | Saiu |
|---|---|---|
| Especificação | +4 | −1 |
| Testes integrados | +3 | |
| Prontidão | +2 | |
| Testes da feature | +2 | |
| Execução das tarefas | +1 | −4 |

- **Scrum:** a fatia vira item do backlog, a ordem das tarefas segue a sprint, e o aceite pode acontecer na review.
- **Passo mais carregado:** "Desenhar a arquitetura no design.md" recebe três complementos: o contrato de API, o uso sem rede e a leitura do código atual.

### Quem cobre o quê

| Pessoa | Papéis | Passos |
|---|---|---|
| PM | PM | 26 |
| Tech Lead | Tech Lead, engenharia de IA | 36 |
| Back 1 | Dev, arquiteto, engenharia de dados | 37 |
| Back 2 | Dev, DevOps, SRE | 30 |
| Mobile | Dev, designer | 13 |
| QA | QA | 18 |
| Fora do time | Segurança | 9 |
| Fora do time | Gerente de engenharia | 5 |
| Fora do time | Stakeholder | 2 |

Um passo com vários papéis conta para mais de uma pessoa.

A primeira tentativa dava o papel de arquiteto ao Tech Lead. Ele chegava a 50 passos e aprovava a própria spec. Com o papel em Back 1, nenhuma das 7 aprovações do fluxo fica com quem fez o trabalho.

### Lacunas

| Lacuna | Risco | Saídas, na ordem sugerida |
|---|---|---|
| **Segurança:** ninguém tem o papel | A entrega para em "Sem vulnerabilidade alta ou crítica?", que é indispensável | Pessoa de outro time ou parceiro. Um agente pode fazer a análise, mas uma pessoa decide |
| **Revisão de mobile:** só uma pessoa conhece a camada | O papel de revisor existe, mas ninguém do time consegue revisar aquele código a fundo | Alguém de outro time; par com Back 1 para ensinar; fatia menor de mobile |
| **Designer e SRE acumulados** | O papel tem dono, mas a pessoa pode não ter a competência | Perguntar a competência, e não só o papel |

## Caso 2: demanda sem time

| Pergunta | Resposta |
|---|---|
| Demanda | Resumir automaticamente os chamados de suporte |
| Contexto | Startup, produto próprio, complexidade média, impacto médio |
| Variantes | Front e Back, Com IA aplicada, Projeto existente |
| Modelo de trabalho | Não informado |

### Quantas pessoas, no mínimo

Um cálculo testou todas as divisões dos papéis entre uma e quatro pessoas, com segurança e stakeholder fora do time:

| Pessoas | Alguém aprova o próprio trabalho? | Quem escreve também testa ou revisa? |
|---|---|---|
| 1 | Sim, em qualquer divisão | Sim |
| 2 | Dá para evitar | Sim, em qualquer divisão |
| 3 | Dá para evitar | Dá para evitar |

Com Agent Driven o mínimo é o mesmo, porque a decisão continua sendo de uma pessoa.

### O que o guia sugeriria

| | Sugestão | Alternativa menor | Alternativa maior |
|---|---|---|---|
| Forma | Quatro pessoas, assistidas por IA | Três pessoas, assistidas por IA | Formar um time |
| Método | Kanban | Kanban | A decidir na formação |
| Maior carga numa pessoa | 53 passos | 51 passos | Depende da formação |
| O que se perde | Os dois devs testam o código um do outro, sem QA dedicado | Só uma pessoa escreve código, então ninguém divide o trabalho nem cobre uma ausência | Tempo e custo para montar o time |
| Quando escolher | Demanda única, com Front e Back | Demanda pequena | O produto vai continuar crescendo |

As três seguem o mesmo fluxo de 127 passos.

| Pessoa | Papéis | Passos |
|---|---|---|
| Produto | PM, gerente de engenharia | 31 |
| Liderança técnica | Tech Lead, engenharia de IA | 39 |
| Back | Dev, arquiteto, DevOps, SRE, engenharia de dados | 53 |
| Front | Dev, designer, QA | 31 |

- **Fora do time:** segurança (9 passos) e stakeholder (2).
- **Continuam humanos:** as aprovações, o stakeholder e o gerente de engenharia.
- **Teste cruzado:** a pessoa de front responde por QA, mas quem testa o código dela é a de back.
- **Agent Driven fica como opção,** e não como padrão: o fluxo volta aos 138 passos, porque os agentes também precisam ser preparados, testados e revisados. O ganho pode estar no tempo de cada passo, e o guia não mede isso.
- **Formar um time** leva à demanda `formacao_de_time`.

## O que o guia precisa saber fazer

| Capacidade | Já existe? | Vem de |
|---|---|---|
| Listar os passos que sobram na demanda | Não | Deltas das variantes |
| Dizer que papéis esses passos pedem, e quem faz e aprova | Sim | `papel` e `aprova` dos passos e das subtarefas |
| Saber que papel um agente pode exercer | Sim | `atuacao_de_agente` no catálogo de papéis |
| Apontar quem aprovaria o próprio trabalho | Não | Comparar `papel` e `aprova` com a composição |
| Saber que competência falta | Em parte | A camada escolhida. O guia não liga papel a competência |
| Sugerir uma composição | Não | Regras abaixo |

## Regras propostas

**Para adequar a demanda ao time**

1. Aplicar as variantes e o contexto, e só então olhar as pessoas.
2. Cada papel que o fluxo pede tem uma pessoa ou aparece como lacuna.
3. Quem faz não aprova, e quem escreve não é o único a testar e revisar. Se faltar gente, essa parte vai para alguém de fora.
4. Cada camada escolhida pede duas pessoas que a conheçam: uma faz e a outra revisa.
5. Passo indispensável sem dono é a primeira lacuna da lista.

**Para sugerir um time**

1. Começar pela menor composição que atende às regras 2, 3 e 4.
2. Sugerir Assistida por IA. Agent Driven entra como opção, com a preparação dos agentes à vista.
3. Sugerir Kanban para uma demanda única e Scrum para um time que segue junto.
4. Mostrar sempre uma alternativa menor e uma maior, com o que se perde em cada uma.
5. Não prometer prazo nem custo, porque o guia não tem esse dado.

As regras vêm deste exercício e **ainda não têm fonte**. Antes de virar conteúdo, cada uma precisa de uma técnica do guia ou de uma fonte externa.

## O que isso muda no design

- O resultado de aplicar as variantes precisa sair como dado (passos, papéis e aprovações), e não só como marca na tela. O modelo de trabalho lê esse dado.
- A composição do time é uma lista de pessoas, cada uma com papéis e camadas que conhece, sem nome. Fica no navegador e não vai no link.
- Método e cadência entram junto do modelo de trabalho, como a análise já recomendava.
