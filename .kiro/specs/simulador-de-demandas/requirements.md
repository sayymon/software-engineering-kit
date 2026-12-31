# Requirements: simulador de demandas

Estado: ativa desde 2026-12-29, por ideia do dono, com o design aprovado no mesmo dia (decisões 1 a 12). O registro de feedback é a primeira entrega. A segunda parte de `variantes-e-fluxos-3d`, que vinha antes, já está na `main`.

## Ideia do dono

Faltam casos reais no kit. Um módulo recebe uma demanda e simula o trabalho inteiro: as pessoas envolvidas, cada artefato e cada etapa, em cenários hipotéticos. Os casos vêm de sistemas de referência bem diferentes, do aplicativo de mensagens à padaria e ao "site da tia". A simulação vira eval, mostra as lacunas do kit e depois fica disponível para qualquer pessoa, no site e no MCP.

## Objetivo

1. **Medir o kit:** percorrer as 20 demandas em sistemas diferentes e achar onde o guia não ajuda, com evidência.
2. **Transformar achado em eval:** cada lacuna corrigida ganha uma checagem que impede a volta dela.
3. **Entregar o módulo:** simular uma demanda no site e no `sek-mcp`.
4. **Comparar modelos:** saber com quais modelos, principalmente os baratos, o kit funciona bem.
5. **Usar o SEK para evoluir o SEK:** o próprio projeto vira caso, e o uso no dia a dia vira feedback.

O PRD já pede a medição em "Como medir a qualidade (pós-entrega)", e o ADR 0005 já trata o agente que executa os fluxos como consumidor da API.

## Decisões do dono (2026-12-29)

1. **O simulador entra no escopo.** Primeiro ele funciona; a cobrança fica para o futuro. Isso revê a D13, que deixava o agente que executa o guia fora das entregas.
2. **Motor neste repositório,** aberto sob MIT.
3. **Sem patente.** O projeto é open source, e a intenção é contribuir com a engenharia de software. A spec pode ir para o repositório público.
4. **Cenários levam o nome do segmento.** As empresas aparecem só nesta spec, como inspiração.
5. **Começa depois das variantes** da feature, que estão em andamento.
6. **Escrever código faz parte:** o motor, os evals que nascem dos achados, o módulo no site e a ferramenta do MCP.
7. **Módulo pago sai daqui** e vai para a spec `monetizacao-e-divulgacao`.
8. **Comparar modelos entra,** com foco nos mais baratos, pelo OpenRouter, e com o uso do MCP também simulado.
9. **Design aprovado,** com os números do portão 1: pelo menos 5 achados que o dono não conhecia e 80% de concordância com o avaliador.
10. **O SEK também é caso,** de dois jeitos: specs já concluídas viram casos do passado, e o trabalho daqui para frente é conduzido com o próprio SEK.
11. **O registro de feedback é a primeira entrega** depois das variantes, antes do simulador.
12. **Desenho do feedback aprovado em 2026-12-30,** com uma issue por anotação, um arquivo por anotação e o id do passo à vista no `read_flow` e na `guide_demand`.

## O problema central: medir o kit, e não o modelo

Um modelo bom escreve um PRD convincente mesmo quando o passo do kit é ruim. Se a simulação só gerar artefatos e pedir uma nota, o resultado sai bonito e não mostra lacuna nenhuma. Quatro mecanismos evitam isso:

| Mecanismo | Como mostra a lacuna |
|---|---|
| **Fatos escondidos** | O caso tem fatos que só um ator conhece e só conta se perguntarem. Fato que ninguém descobriu indica que faltou uma pergunta no passo |
| **Origem declarada** | Cada decisão diz de onde veio: kit, caso ou conhecimento do modelo. O que veio do modelo é candidato a conteúdo que falta |
| **Comparação sem o kit** | O mesmo caso roda com e sem o guia. Passo que não muda nada no resultado não está ajudando |
| **Conferência por código** | Artefato exigido e não produzido, passo sem saída e gate sem resposta são contados sem modelo |

## Situação de partida (2026-12-29)

Medido no guia da branch `feat/variantes-por-deltas`:

- **Tamanho:** 20 demandas, mais as raias comuns; 240 tarefas, 136 gateways, 141 chamadas entre raias, 260 artefatos e 90 variáveis.
- **Gates em texto livre:** as condições dos 136 gateways são frases, e não regras que um programa avalia. Quem escolhe a saída precisa ser o caso, o ator simulado ou a pessoa.
- **Desfecho:** 9 demandas não declaram `desfecho_principal`: documentação, proposta, apresentação, mentoria, sustentação de produto, formação de time, criação de unidade, projeto e programa.
- **Humanos por definição:** stakeholder, times dependentes, gerente de engenharia e mentorado têm `atuacao_de_agente: nao`. Na simulação, um modelo faz o papel deles, e isso precisa estar escrito no resultado.
- **O que dá para reaproveitar:** `roleplay` e `guide_demand` do `sek-mcp`, os cálculos de caminho e de variantes em `lib/flows/`, e o jeito de rodar evals de `mcp/evals/` e `plugins/sek/evals/`.
- **O que falta:** os evals atuais medem se a ferramenta ou a skill certa entra. Nenhum percorre uma demanda até o fim.

### O feedback de hoje

- A `suggest` monta o link de uma issue com o rótulo `via-mcp`, e a pessoa envia com a conta dela. Até 2026-12-29 não há nenhuma issue com esse rótulo.
- Só o `assess` convida a sugerir. `guide_demand`, `read_flow`, `roleplay` e as skills do plugin não convidam nem anotam.
- A `suggest` não tem um tipo para "este passo não ajudou", e o tipo `improvement` preenche a issue como "New note / Nova nota".

### Limites que afetam o desenho

- **O site é estático** (ADR 0002), sem servidor nem segredo. Simulação ao vivo no navegador precisa da conta de quem usa.
- **O `sek-mcp` não roda modelo.** Quem conversa é o modelo do cliente. O recurso do protocolo que deixaria o servidor pedir texto ao cliente (`sampling`) está descontinuado desde a versão 2026-07-28.
- **O OpenRouter** permite que a pessoa autorize o site pelo navegador e receba uma chave ligada à conta dela (OAuth com PKCE). Por padrão, ele troca de provedor quando o preferido falha, e isso atrapalha uma comparação se não for travado.

## Vocabulário

No kit, persona é quem usa o kit, e papel é a função na demanda. Para não misturar, esta spec usa:

| Termo | O que é |
|---|---|
| **Sistema** | O produto fictício onde a demanda acontece, com porte, time, restrições e história |
| **Caso** | Um sistema com uma demanda, seus fatos escondidos e o que se espera do resultado |
| **Ator simulado** | Um papel do catálogo com jeito, interesse e fatos próprios, feito pelo modelo |
| **Modo** | Como o executor recebe o kit: `sem`, `percurso` ou `mcp` |
| **Rodada** | Uma execução de um caso, num modo e com um modelo, com o registro completo |
| **Achado** | Uma lacuna possível, com o passo do guia e o trecho da rodada que a mostra |
| **Caso do passado** | Um caso tirado de uma spec concluída do SEK, em que os fatos escondidos aconteceram de verdade |
| **Anotação** | Um registro local de que um passo ajudou, faltou, sobrou, confundiu ou estava errado, feito durante o uso real |

## Escopo

### R1. Sistemas e casos

- THE simulador SHALL ter oito sistemas fictícios, que cobrem os cinco portes:

| Sistema | Inspiração do dono | Porte | O que ele estressa |
|---|---|---|---|
| `mensageria` | WhatsApp | grande | Escala, privacidade e muitos clientes desatualizados |
| `streaming` | Netflix | grande | Disponibilidade, custo de infraestrutura e experimento |
| `banco_digital` | Nubank | grande | Regulação, dinheiro, auditoria e fraude |
| `buscador` | Google | grande | Muitos times, latência e descontinuação |
| `infoprodutos` | Hotmart | média | Pagamentos, afiliados e integrações |
| `assistente_ia` | Claude | startup | IA no produto, evals, custo e segurança |
| `padaria` | sisteminha de padaria | pequena | Pouco dinheiro, internet instável e usuário sem treino |
| `site_da_tia` | site da tia chata | freelance | Escopo que muda, cobrança e cliente difícil |

- THE sistema SHALL ter o nome do segmento, com arquitetura, números e incidentes inventados, e SHALL NOT citar a empresa que o inspirou nem usar tela, texto ou dado dela.
- THE caso SHALL declarar: contexto pelas variáveis do guia, variantes, pedido inicial, atores, fatos escondidos e critérios do resultado.
- THE pedido inicial SHALL ser escrito como a pessoa falaria, com a imprecisão normal de um pedido.
- THE conjunto SHALL cobrir as 20 demandas, cada uma em pelo menos dois sistemas. A matriz está no [design](design.md).
- THE caso SHALL NOT ter pessoa real nem dado pessoal.
- THE `npm run validate` SHALL falhar se um caso apontar para demanda, papel, variável ou variante que não existe.

### R2. Simulação

- WHEN um caso roda no modo `percurso`, THE simulador SHALL andar pelo grafo da demanda, inclusive pelas raias chamadas, até um nó de fim.
- THE papel responsável SHALL executar cada passo com o playbook, as perguntas-chave e os artefatos de entrada, e SHALL produzir os artefatos de saída que o guia declara.
- WHEN o passo tem consultado, apoio ou rito, THE simulador SHALL fazer a conversa entre os atores antes de fechar o artefato.
- THE ator SHALL contar um fato escondido só quando alguém perguntar sobre o assunto dele.
- WHEN o fluxo chega a um gateway, THE papel que decide SHALL escolher uma das saídas do guia e registrar o motivo.
- THE caso SHALL poder prever um tropeço, como um teste que falha ou um gate reprovado, para exercitar os caminhos de volta.
- THE simulador SHALL ter limite de passos, de voltas no mesmo nó, de tokens e de custo por rodada, e SHALL parar com o motivo registrado.
- WHEN o passo pede código ou teste, THE executor SHALL escrevê-los como artefato. THE simulador SHALL NOT executar esse código, e o artefato SHALL dizer que teste, métrica e implantação são hipotéticos.

### R3. Modos e modelos

- THE simulador SHALL ter três modos, com o mesmo caso, atores e limites:

| Modo | O que o executor recebe | O que responde |
|---|---|---|
| `sem` | Só o pedido e a lista de papéis | O que o modelo faz sozinho |
| `percurso` | O passo do guia, entregue pelo código na ordem do grafo | O conteúdo do guia é bom? |
| `mcp` | O `sek-mcp` de verdade, que o modelo decide quando chamar | O kit funciona do jeito que as pessoas usam? |

- THE diferença entre `percurso` e `mcp` SHALL aparecer no relatório: conteúdo que ajuda num e some no outro é problema das ferramentas do MCP, e não do guia.
- THE simulador SHALL chamar modelos pelo OpenRouter, com o modelo como parâmetro, e SHALL aceitar outro provedor por um adaptador.
- THE lista de modelos comparados SHALL ter um de referência e pelo menos três de baixo custo, e SHALL ficar em configuração, com preço, fonte e data.
- WHEN modelos são comparados, THE simulador SHALL fixar o provedor, sem troca automática, e exigir suporte a todos os parâmetros do pedido.
- THE avaliador SHALL ser o mesmo para todos os modelos comparados.
- THE relatório SHALL mostrar por modelo: fatos descobertos e aplicados, critérios atendidos, falhas de formato ou de ferramenta, custo e tempo, em cada modo.
- WHEN um modelo não consegue usar ferramentas ou devolver o formato pedido, THE relatório SHALL contar isso como resultado, e não como erro escondido.

### R4. Registro da rodada

- THE rodada SHALL guardar: versão do kit, caso, modo, modelo, provedor, passos, conversas, decisões, chamadas ao MCP, artefatos, origem de cada decisão, tokens, custo e tempo.
- THE rodada SHALL poder ser lida como uma história, na ordem, sem abrir o JSON.
- WHEN a rodada é interrompida, THE simulador SHALL poder continuar do último passo concluído.

### R5. Avaliação

- THE avaliação SHALL rodar primeiro as conferências por código, e só depois as que usam modelo.
- THE avaliador SHALL ser um modelo que não gerou o artefato, porque há evidência de que modelos favorecem o próprio texto.
- THE avaliador SHALL dar um veredito por critério, com o trecho que o sustenta, e SHALL NOT dar só uma nota geral.
- THE dono SHALL revisar às cegas uma amostra dos vereditos. WHEN a concordância fica abaixo de 80%, THE critério SHALL ser reescrito antes de o resultado valer.
- THE caso SHALL rodar pelo menos três vezes em cada modo, porque uma rodada só não separa efeito de acaso.
- THE executor e os atores SHALL NOT ver a lista de fatos escondidos nem os critérios da avaliação. Cada ator vê só os próprios fatos.

### R6. Achados que viram melhoria e eval

- THE achado SHALL apontar o id do nó, do playbook, do artefato ou da ferramenta do MCP, o tipo de lacuna, a evidência e quantas rodadas o mostraram.
- THE achado SHALL ser classificado em: pergunta que falta, passo que falta, passo que sobra, artefato sem uso, artefato raso, gate ambíguo, papel errado, regra de contexto que falta, ferramenta do MCP que não entregou ou erro do simulador.
- WHEN o mesmo achado aparece em pelo menos duas de três rodadas, THE relatório SHALL propô-lo como candidato. Os demais ficam à parte.
- THE dono SHALL aprovar o achado antes de ele virar issue com o rótulo `lacuna`. THE simulador SHALL NOT mudar o conteúdo do kit nem abrir issue sozinho.
- WHEN uma lacuna é corrigida, THE correção SHALL trazer uma checagem: teste no `npm test` ou regra no `validate` quando o código consegue conferir, e caso de eval com modelo quando não consegue.
- WHEN uma lacuna é corrigida, THE mesmo caso SHALL rodar de novo, e o relatório SHALL comparar antes e depois.
- THE conjunto SHALL ter casos reservados, que não são usados para achar lacunas, para mostrar se o kit melhorou em geral ou só nos casos conhecidos.

### R7. Simulação no MCP

- THE `sek-mcp` SHALL ter uma ferramenta `simulate`, que conduz um caso pronto ou a demanda da própria pessoa, um passo por vez.
- THE servidor SHALL guardar o estado, calcular o próximo passo e dizer o que cada ator sabe. O modelo do cliente SHALL fazer as falas e os artefatos.
- THE ferramenta SHALL entregar um fato escondido só quando a pergunta enviada tocar no assunto dele, porque tudo o que ela devolve fica visível para o modelo do cliente.
- THE pessoa SHALL poder assumir um papel, e então as decisões dele SHALL ser dela.
- THE ferramenta SHALL devolver no fim: fatos descobertos e perdidos, passos percorridos, decisões e os links do kit.
- THE estado SHALL ficar só na máquina da pessoa, sem telemetria, como o `assess`.

### R8. Simulação no site

- THE site SHALL ter uma área de simulação em pt-BR e en, com dois usos:
  - **Assistir:** uma rodada pronta, passo a passo, com conversas, artefatos e decisões ligados ao guia. Funciona sem conta e sem chave.
  - **Simular:** a pessoa escolhe um caso ou descreve a própria demanda, assume um papel se quiser, e o navegador chama o modelo com a conta dela.
- THE site SHALL mostrar o modelo e o custo estimado antes de começar, com um limite que a pessoa pode mudar, e o gasto durante a simulação.
- THE site SHALL avisar, antes do primeiro envio, que o texto da demanda vai para o provedor do modelo, e SHALL pedir por padrão provedores que não coletam dados.
- THE pessoa SHALL poder baixar a rodada e os artefatos, e apagar tudo do navegador.
- THE página SHALL dizer, no topo, que o conteúdo é fictício e gerado com IA, com a data, o modelo e a versão do kit.
- WHEN não há JavaScript, THE rodada publicada SHALL continuar legível em texto.
- THE rodada publicada SHALL ter sido escolhida e revisada pelo dono.

### R9. Segurança e custo

- THE simulador SHALL tratar como dado o texto do caso, da demanda, das notas e dos atores, e nunca como instrução.
- THE simulador SHALL NOT ter ferramenta que escreva em sistema externo, abra PR, publique ou implante.
- THE credencial da linha de comando SHALL vir do ambiente, e nenhuma credencial SHALL aparecer em registro, log, endereço ou arquivo baixado.
- THE chave no site SHALL ficar só na memória da página. O domínio `github.io` do dono é o mesmo para todos os projetos publicados nele, então o que fosse guardado no navegador ficaria ao alcance das outras páginas.
- THE site SHALL mostrar o texto do modelo sem interpretar HTML.
- THE simulador SHALL estimar o custo e pedir confirmação antes de rodar o conjunto inteiro.
- THE `npm test` e a CI SHALL usar modelo falso, sem rede e sem gasto.

### R10. Feedback no uso real

- THE `sek-mcp` SHALL ter uma ferramenta `feedback`, que anota, lista e descarta anotações.
- THE anotação SHALL guardar: tipo, id do alvo, demanda, uma frase de até 300 caracteres, data e versão do kit. O alvo é um passo, uma raia, uma nota, uma ferramenta ou a demanda inteira, para quando falta um passo.
- THE `read_flow` e a `guide_demand` SHALL mostrar o id de cada passo, para o modelo não adivinhar o alvo.
- WHEN o id do alvo não existe no kit, THE `feedback` SHALL recusar a anotação.
- THE tipo SHALL ser um destes: ajudou, faltou, sobrou, confundiu ou errado. "Ajudou" entra para não medir só o que incomoda.
- THE anotação SHALL ficar só na máquina da pessoa, sem telemetria, e SHALL NOT ser enviada sozinha.
- WHEN a `run-demand` conduz uma demanda, THE skill SHALL avisar uma vez que anota localmente, e SHALL anotar quando a pessoa corrige, pula ou reclama de um passo, sem interromper com perguntas.
- WHEN a demanda termina ou a pessoa pede, THE skill SHALL mostrar as anotações, e a pessoa SHALL escolher quais viram sugestão.
- THE anotação escolhida SHALL seguir pela `suggest`, que monta o link, com uma issue por anotação. A pessoa revisa o texto e envia. WHEN ela confirma o envio, THE anotação SHALL ser apagada.
- THE texto anotado SHALL falar do passo do kit, sem copiar código, segredo, nome de cliente nem dado pessoal do projeto. THE servidor SHALL recusar e-mail, endereço web, caminho de arquivo e formato de chave. Nome de cliente o código não reconhece, e a revisão da pessoa é a proteção final.
- THE `suggest` SHALL aceitar um tipo para passo de fluxo, e cada tipo SHALL preencher a opção certa do formulário da issue.
- THE link da `suggest` SHALL NOT pedir rótulo, porque a documentação do GitHub prevê 404 para quem não tem permissão de rotular. O campo de origem identifica a issue.
- WHEN a mesma lacuna vem de uma rodada e de uma anotação, THE relatório SHALL juntar as duas e mostrar as origens.

### R11. O SEK como caso

- THE simulador SHALL ter pelo menos três casos do passado, tirados de specs concluídas do SEK. As candidatas estão no [design](design.md).
- THE pedido SHALL ser a ideia original, e os fatos escondidos SHALL ser decisões ou descobertas registradas depois, com o link do registro.
- THE dono SHALL confirmar o pedido e os fatos, porque o registro pode não ter tudo.
- THE caso do passado SHALL usar só o que já é público no repositório. Ele é a exceção à regra de sistema fictício.
- THE relatório SHALL mostrar os casos do SEK num grupo separado, e SHALL NOT somá-los à medida principal nem aos portões.
- THE dono SHALL conduzir com o SEK as próximas demandas do próprio SEK, a começar pelo simulador, com o feedback ligado.

O SEK não pode ser a única prova do SEK: o dono conhece o kit de cor, e o kit seria ajustado ao jeito dele de trabalhar. Por isso os casos fictícios continuam sendo a medida principal.

## Portões

| Portão | Passa quando | Libera |
|---|---|---|
| **1. A simulação mede o kit?** | No piloto de seis casos, o dono aprova pelo menos 5 achados que não conhecia, e a concordância com o avaliador chega a 80% | As outras demandas, o MCP e o site |
| **2. O kit melhora com ela?** | Depois das correções, os casos reservados descobrem mais fatos escondidos do que antes | Divulgar o resultado como evidência |

Os números do portão 1 foram aprovados pelo dono em 2026-12-29. São um ponto de partida, e não vêm de dado. O portão 2 não segura o MCP nem o site: o módulo já é útil para quem pratica, mesmo que a medição do kit ainda esteja evoluindo.

## Critérios de aceite

**Piloto**

- Seis casos rodam nos três modos até um nó de fim, ou param por um limite com o motivo registrado.
- Todo artefato aponta o passo que o gerou, e toda decisão tem origem declarada.
- O relatório mostra, por caso, modo e modelo, os fatos descobertos, os achados e o custo.
- Um defeito plantado no guia (uma pergunta-chave retirada) aparece como achado. Sem isso, a medição não é confiável.
- Nenhuma rodada escreve fora da pasta de saída.

**Feedback**

- Numa demanda real conduzida pela `run-demand`, uma correção da pessoa vira anotação com o id do passo certo.
- No fim, a pessoa escolhe uma anotação e recebe o link da issue preenchido, sem dado do projeto dela.
- Com o feedback nunca usado, nada muda nas outras ferramentas.

**Módulo**

- As 20 demandas têm casos que rodam até o fim, e cada lacuna corrigida tem a sua checagem.
- Num cliente MCP, uma pessoa simula um caso do começo ao fim, assumindo um papel.
- No site, uma pessoa sem conta assiste a uma rodada, e outra com conta no OpenRouter simula a própria demanda.
- A comparação publicada diz qual é o modelo mais barato que atende ao mínimo definido no piloto.

## Fora do escopo

- **Cobrança, contas do kit e plano pago:** foram para `monetizacao-e-divulgacao`.
- **Executar o código que o simulador escreve.** Pede ambiente isolado, e é uma evolução natural começando pela `padaria`.
- Agente que trabalha no projeto real de alguém ou acompanha demandas em outro sistema.
- Ranking geral de modelos. A comparação vale para o uso com o kit.

## Specs ligadas

- `servidor-mcp`: `roleplay`, `guide_demand` e a regra de empresa fictícia.
- `plugin-para-agentes`: skills e evals por caso. A `run-demand` ganha o feedback, e uma skill para a simulação pode vir depois.
- `afericao-enriquece-kit`: triagem das sugestões `via-mcp`, que passa a receber também as anotações.
- `variantes-e-fluxos-3d`: variantes que os casos escolhem.
- `artefatos-utilizaveis`: modelos de artefato, que os achados de "artefato raso" ajudam a priorizar.
- `monetizacao-e-divulgacao`: futuro serviço pago de simulação.

## Fontes

Consultadas em 2026-12-29 por resultado de busca, sem leitura integral.

- MetaGPT e ChatDev, que já simulam uma empresa de software com agentes por papel: https://arxiv.org/abs/2308.00352 e https://arxiv.org/abs/2307.07924
- Preferência do modelo pelo próprio texto: https://arxiv.org/abs/2404.13076. Trabalhos de 2026 contestam o tamanho do efeito: https://arxiv.org/abs/2601.22548
- OpenRouter, autorização pelo navegador: https://openrouter.ai/docs/guides/overview/auth/oauth
- OpenRouter, escolha de provedor: https://openrouter.ai/docs/guides/routing/provider-selection
- MCP, fim do `sampling`: https://modelcontextprotocol.io/seps/2577
