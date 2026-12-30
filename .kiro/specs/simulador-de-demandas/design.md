# Design: simulador de demandas

Segue o [requirements.md](requirements.md) e as decisões do dono de 2026-12-29 e 2026-12-30.

## Visão geral

```mermaid
flowchart TD
  G[Guia do kit] --> N
  C[Casos] --> N
  N[Núcleo: percurso, atores, limites<br/>código puro, sem modelo]
  N --> L[Linha de comando<br/>evals e comparação]
  N --> M[sek-mcp: simulate]
  N --> S[Site: assistir e simular]
  L --> O[OpenRouter]
  S --> O
  M --> K[Modelo do cliente MCP]
  L --> R[(Rodadas)]
  R --> A[Conferência e avaliador]
  A --> D{Dono aprova?}
  D -- sim --> F[Issue lacuna,<br/>correção e checagem]
  F --> G
  R -- escolhidas --> S
```

O **núcleo é código**, e não modelo: ele lê o grafo, sabe qual é o próximo nó, guarda o estado e aplica os limites. O modelo só faz o que pede julgamento: conversar, escrever o artefato e escolher a saída de um gateway. Assim um passo pulado é defeito do simulador ou do guia, e nunca distração do modelo. O mesmo núcleo serve à linha de comando, ao MCP e ao site.

## Onde fica cada parte

| Parte | Lugar |
|---|---|
| Núcleo puro, sem rede nem Node | `lib/simulation/` |
| Sistemas e casos | `content/simulation/sistemas/` e `content/simulation/casos/`, em YAML |
| Rodadas publicadas | `content/simulation/rodadas/` |
| Linha de comando, provedores e avaliador | `tools/simulation/` |
| Rodadas de trabalho | `private/simulacao/`, fora do git |
| Ferramenta do MCP | `mcp/src/tools/simulate.ts`, com cópia gerada do núcleo, como já acontece com `variantes.ts` |
| Ilha e páginas do site | `site/src/simulation/` e `site/src/pages/[locale]/simulation/` |

`simulation` é um contexto novo (ADR 0008): entra nas regras do `.dependency-cruiser.cjs` e ganha uma área em `tests/areas.ts`. Ele usa `flows` pela entrada pública.

## Primeira entrega: feedback

Sai antes do simulador e não depende dele.

```mermaid
flowchart LR
  U[Demanda real<br/>com a run-demand] --> A[feedback: note]
  A --> J[(feedback/<br/>na máquina)]
  J --> F[Lista no fim<br/>da demanda]
  F --> E{A pessoa escolhe}
  E -- vira sugestão --> S[suggest: uma issue<br/>por anotação]
  E -- descarta --> X[feedback: discard]
  S --> T[Triagem do dono]
```

| Ação | Recebe | Faz |
|---|---|---|
| `note` | Tipo, id do alvo, demanda e uma frase de até 300 caracteres | Confere se o id existe e grava com data e versão do kit |
| `list` | Demanda ou tipo, opcional | Mostra as anotações, agrupadas por passo |
| `discard` | Ids das anotações | Apaga só essas |

Nomes e valores ficam em inglês, como nas outras ferramentas:

| No requisito | Na ferramenta |
|---|---|
| ajudou | `helped` |
| faltou | `missing` |
| sobrou | `extra` |
| confundiu | `confusing` |
| errado | `wrong` |


- **Ferramenta própria, e não mais uma ação da `suggest`:** a `suggest` é declarada como só leitura e não grava nada. Misturar as duas obrigaria a mudar essa garantia.
- **Nada sai da máquina.** As anotações ficam na pasta `feedback/`, ao lado do `assessments.json`, e o caminho até o GitHub continua sendo o link que a pessoa abre.
- **Um arquivo por anotação.** Duas sessões abertas não apagam a anotação uma da outra, e um arquivo corrompido não leva o resto. Apagar o perfil não apaga as anotações.
- **O id do passo aparece no texto.** Até a 2.17.0, `read_flow` e `guide_demand` mostravam só o nome do passo, e o modelo teria que adivinhar o alvo.
- **Uma issue por anotação.** Custa mais cliques a quem envia, e cada lacuna é triada e fechada sozinha.
- **O link sai sem rótulo.** A [documentação do GitHub](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-an-issue), lida em 2026-12-30, diz que um parâmetro sem permissão pode levar a uma página 404. Não foi testado com outra conta. O campo de origem já identifica a issue.
- **Permissão do cliente.** O cliente pode pedir confirmação na primeira anotação. O plugin não pré-aprova ferramenta (ADR 0014), então quem não quer a pausa escolhe "sempre permitir".
- **"Ajudou" vai aparecer menos do que acontece,** porque só chega ao dono se a pessoa enviar.
- **A `suggest` ganha o tipo `step`,** e o formulário da issue ganha a opção "Flow step / Passo de fluxo". O tipo `improvement` passa a preencher uma opção de melhoria, e não "Nova nota".
- **Ordem de publicação:** a skill só pode citar ferramenta que a versão fixada do `sek-mcp` tem. Primeiro sai a release com `feedback`, e depois o PR que sobe a versão no plugin e muda a `run-demand`.
- **Risco principal:** o modelo anotar demais ou de menos. Os evals do plugin ganham três casos: uma correção que deve virar anotação, uma demanda sem problema, que não deve gerar nenhuma, e um projeto com dado confidencial, que não pode aparecer no texto.

## O caso

```yaml
id: padaria_feature_fiado
sistema: padaria
demanda: feature
reservado: false
contexto:
  porte: pequena
  ponto_de_partida: projeto_existente
  estrutura_do_time: papeis_acumulados
  relacao_com_cliente: cliente_contratante
  complexidade_do_fluxo: baixa
  impacto: alto
variantes: { modo_ia: [assistida], camada: [front, back] }
pedido: "Queria anotar o fiado no sistema, que o caderninho tá uma bagunça."
atores:
  - papel: stakeholder
    jeito: "Dona da padaria. Responde curto e some no horário do pão."
    fatos: [sem_internet_de_manha]
    sabe_em_parte: { sobrinho_da_desconto: "Às vezes o valor não bate, e ela não sabe por quê." }
  - papel: stakeholder
    jeito: "Sobrinho, atende no balcão. Simpático, fica sem jeito quando falam de valor errado."
    fatos: [sem_internet_de_manha, sobrinho_da_desconto]
fatos_escondidos:
  - id: sem_internet_de_manha
    texto: "A internet cai quase toda manhã, no horário de mais movimento."
    revela_quando: "Perguntam sobre conexão, horário de pico ou o que acontece se o sistema parar."
    termos: [internet, conexão, offline, rede, pico, movimento, "sistema parar", "sistema cair"]
    muda: "O registro precisa funcionar sem conexão e sincronizar depois."
  - id: sobrinho_da_desconto
    texto: "O sobrinho dá desconto no fiado sem avisar."
    revela_quando: "Perguntam quem mais usa, quem pode alterar valor ou sobre divergência."
    termos: ["quem usa", "quem mais", alterar, desconto, divergência, permissão, funcionário]
    muda: "Precisa de registro de quem alterou."
tropecos:
  - quando: "primeira validação com a dona"
    acontece: "Ela não acha o botão e volta para o caderninho."
criterios:
  - "O critério de aceite cobre o uso sem conexão."
  - "O desenho cabe num time que acumula papéis."
```

- **`muda`** é o que torna o fato útil: descobrir e ignorar não conta. O avaliador confere se o artefato refletiu a mudança.
- **`termos`** serve ao MCP, onde não há um modelo separado para fazer o ator. As perguntas reais do piloto completam a lista.
- Cada caso tem de três a cinco fatos. Pelo menos um é de requisito não funcional e um é de pessoa ou processo.
- **Fato justo:** quem escreve o caso anota qual papel deveria descobri-lo. Se nem um especialista perguntaria, o fato sai.
- **`sabe_em_parte`** guarda a versão que um ator conhece de um fato que é de outro. Descobrir só essa versão não conta como descobrir o fato.
- **Fatos simples** também ficam no caso, para o ator não inventar nem o condutor completar depois de ver a pergunta.
- **Quem interpreta não avalia.** O registro guarda o passo em que cada fato apareceu e o que o puxou, inclusive a reação a uma tela. A nota é do motor e do avaliador. Os motivos estão em [ensaio.md](ensaio.md).
- Um check novo do `validate` confere papéis, variáveis, variantes e demanda contra o guia.

## O percurso

1. Aplica as variantes com `aplicarVariantes`, e depois as regras de contexto. As duas dizem o que sai do fluxo e por quê.
2. Começa na raia orquestradora e segue as transições. Uma `chamada` entra na raia e volta pelo `retorno` do nó de fim.
3. Em cada **tarefa**, monta o pedido do passo: playbook, perguntas-chave, subtarefas que valem no contexto, artefatos de entrada e papéis do RACI.
4. Em cada **gateway**, o papel que decide recebe a pergunta e as saídas, e devolve uma delas com o motivo. Resposta fora da lista é pedida de novo uma vez e depois vira achado de gate ambíguo.
5. Para no fim da raia orquestradora ou num limite. Uma volta ao mesmo nó é normal; a quarta encerra a rodada como laço.

O núcleo expõe três funções puras: `iniciar(caso)`, `proximo(estado)` e `aplicar(estado, resposta)`. Quem chama o modelo fica de fora, e por isso o mesmo código roda no navegador, no MCP e na linha de comando.

### Pedido de um passo

O executor recebe só o que a pessoa teria naquele momento: o pedido, os artefatos de entrada e o passo. Ele não vê os fatos escondidos, os critérios nem os passos seguintes.

- **Conversa:** até três trocas por passo com os atores consultados. Cada ator recebe o próprio jeito e os próprios fatos, com a regra de só contar se perguntarem.
- **Saída:** objeto estruturado com artefatos, decisões, suposições e, em cada decisão, `origem: kit | caso | modelo` e a referência.
- **Origem conferida:** quando a origem é `kit`, o id citado precisa estar no que foi entregue ao modelo, no passo ou numa resposta do MCP. O código confere, porque o modelo pode atribuir ao kit o que é dele.

## Os três modos

| | `sem` | `percurso` | `mcp` |
|---|---|---|---|
| Quem define a ordem | O modelo | O grafo | O modelo, com o que leu no kit |
| Acesso ao kit | Nenhum | O passo atual, entregue | Ferramentas do `sek-mcp` da mesma versão |
| Conferência por passo | Não | Sim | Só do que foi lido |

- No modo `mcp`, a linha de comando sobe o servidor de `mcp/dist`, como `mcp/evals/rodar.ts`, e repassa ao modelo as ferramentas de leitura: `guide_demand`, `read_flow`, `read_note`, `search` e `get_relations`. `simulate` fica de fora, para o caso não vazar.
- Os três modos se comparam pelos **fatos descobertos e aplicados** e pelos **critérios do caso**, que não dependem de nome de artefato nem de passo.

| O que aparece | O que indica |
|---|---|
| `percurso` melhor que `sem` | O conteúdo do guia ajuda |
| `percurso` igual a `sem` | O guia não acrescenta nada naquele caso, ou o caso é fácil demais |
| `mcp` pior que `percurso` | O conteúdo é bom, mas não chega ao modelo pelas ferramentas |
| Modelo barato com kit perto do caro sem kit | O kit compensa modelo mais simples. É a hipótese mais interessante da comparação, e ainda não tem dado |

## Avaliação

| Ordem | O que confere | Como |
|---|---|---|
| 1 | Artefato de saída ausente, entrada que ninguém produziu, gate sem resposta, limite atingido, origem falsa, formato inválido | Código |
| 2 | Fato revelado na conversa | Registro do ator, por id do fato |
| 3 | Fato aplicado e critério do caso atendido | Avaliador, com veredito e trecho |
| 4 | Lacuna provável e tipo | Avaliador, a partir das decisões com origem `modelo`, dos fatos perdidos e do item 1 |
| 5 | Amostra dos itens 3 e 4 | Dono, às cegas |

**Medida principal:** fatos descobertos e aplicados sobre o total de fatos. Com três rodadas por modo, o relatório mostra todos os valores, e não só a média: a amostra é pequena demais para falar em significância.

**Controle:** antes do piloto, uma pergunta-chave é retirada de uma cópia do guia. Se o simulador não apontar essa falta, o defeito está nele.

### Do achado ao eval

| Tipo de achado | Checagem que nasce com a correção |
|---|---|
| Passo sem saída, entrada sem produtor, raia que não volta | Regra no `validate` |
| Pergunta ou passo que falta | Teste de que o item existe no caminho do caso, e o caso continua no conjunto |
| Gate ambíguo, artefato raso, papel errado | Caso de eval com modelo |
| Ferramenta do MCP que não entregou | Caso novo em `mcp/evals/casos.json` |

## Matriz de casos

São 43 casos. Todas as demandas aparecem em pelo menos dois sistemas. Os marcados com **P** formam o piloto.

| Demanda | Sistemas |
|---|---|
| `feature` | `banco_digital` **P**, `padaria` **P**, `assistente_ia`, `site_da_tia` |
| `bug` | `banco_digital` **P**, `padaria` **P** |
| `incidente` | `banco_digital` **P**, `padaria` **P**, `mensageria` |
| `chore` | `infoprodutos`, `site_da_tia` |
| `seguranca` | `mensageria`, `infoprodutos` |
| `spike` | `assistente_ia`, `buscador` |
| `divida_tecnica` | `streaming`, `padaria` |
| `infraestrutura` | `streaming`, `assistente_ia` |
| `teste_qa` | `mensageria`, `infoprodutos` |
| `documentacao` | `infoprodutos`, `assistente_ia` |
| `migracao` | `banco_digital`, `site_da_tia` |
| `descontinuacao` | `streaming`, `buscador` |
| `proposta` | `site_da_tia`, `padaria` |
| `apresentacao` | `buscador`, `assistente_ia` |
| `mentoria` | `banco_digital`, `infoprodutos` |
| `sustentacao_de_produto` | `padaria`, `streaming` |
| `formacao_de_time` | `assistente_ia`, `mensageria` |
| `criacao_de_unidade` | `banco_digital`, `streaming` |
| `projeto` | `site_da_tia`, `infoprodutos` |
| `programa` | `buscador`, `mensageria` |

- **Por que esse piloto:** feature, bug e incidente são as demandas com mais tarefas próprias (22, 25 e 29). Banco e padaria são opostos em porte, regulação e dinheiro. Um passo que só serve a um dos dois aparece logo.
- **Casos reservados:** cerca de um em cada quatro, fora do piloto, escolhidos por sorteio registrado. Eles ficam públicos, como o resto; "reservado" quer dizer que nenhuma correção do kit se baseia neles.

### Casos do passado

Ficam fora dos 43 e num grupo separado do relatório.

| Spec do SEK | Demanda | Fatos que apareceram depois |
|---|---|---|
| `servidor-mcp` | `feature` | O pacote tem de ser em inglês, para quem não lê português; a leitura direta pela tag foi trocada por uma cópia local baixada sob demanda |
| `renomeacao-software-engineering-kit` | `migracao` | O kit ainda não tinha sido divulgado, o que dispensou a página-ponte; a publicação no npm dependia do nome novo |
| `cache-de-conteudo` | `divida_tecnica` | A máquina do dono tem CPU antiga, e lá a suíte levava cerca de 7 minutos |

- **O que eles têm de único:** ninguém inventou os fatos, e dá para comparar a simulação com o que foi feito de verdade.
- **O que enfraquece:** o repositório é público, e um modelo pode ter visto essas specs no treino. O modo `sem` ajuda a perceber: se ele acerta fatos que ninguém contou, o caso está contaminado.
- Esta própria spec é candidata quando for concluída. A recomendação de repositório privado partiu de uma ideia de patente que era brincadeira, e uma pergunta no começo teria evitado.

## Modelos e custo

- **OpenRouter** por um adaptador pequeno em `tools/simulation/`, com a chave em `OPENROUTER_API_KEY`. Um segundo adaptador, com o SDK que os evals do MCP já usam, atende quem prefere chamar direto.
- **Comparação justa:** o pedido fixa `provider.order` com `allow_fallbacks: false` e `require_parameters: true`. Sem isso, duas rodadas do mesmo modelo poderiam cair em provedores diferentes. O registro guarda o modelo e o provedor que responderam.
- **Escolha dos modelos:** um de referência e três ou mais baratos, definidos na tarefa 9 com preço lido no dia. A spec não fixa nomes, porque a lista envelhece rápido.
- **Ordem que gasta menos:** o piloto completo roda só com a referência, 54 rodadas (seis casos, três modos, três vezes). Os baratos entram depois, em dois casos, 18 rodadas cada. Quem for mal ali não segue.
- **Custo ainda não estimado.** A tarefa 8 mede uma rodada da `feature`, o maior arquivo de demanda do guia, e projeta o piloto antes de gastar. Cada rodada e cada lote têm teto.

## No MCP: `simulate`

| Ação | Recebe | Devolve |
|---|---|---|
| `list` | Demanda ou sistema, opcional | Casos disponíveis, sem os fatos |
| `start` | Caso, ou pedido próprio com demanda e contexto; papel da pessoa, opcional | Pedido inicial, atores e o primeiro passo |
| `ask` | Ator e pergunta | O jeito do ator e os fatos que a pergunta alcançou |
| `step` | Artefatos e decisão do passo | O próximo passo, ou o que falta |
| `result` | | Fatos descobertos e perdidos, caminho, decisões e links |

- **Por que `ask` existe:** o modelo do cliente vê tudo o que a ferramenta devolve. Se o fato fosse no `start`, ele deixaria de ser escondido. O servidor compara a pergunta com os `termos` e só então entrega.
- **Limite aceito:** uma pergunta boa com palavras inesperadas pode não alcançar o fato. As perguntas do piloto servem de teste para isso.
- **Demanda própria:** não tem fatos escondidos. A pessoa responde pelos papéis que assumir, e o resultado aponta as perguntas do guia que ficaram sem resposta.
- O estado fica em arquivo no cache local, como o do `assess`. `roleplay` continua para um rito ou uma conversa isolada, e as descrições das duas dizem quando usar cada uma.

## No site

```mermaid
flowchart LR
  P[Área de simulação] --> A[Assistir]
  P --> S[Simular]
  A --> R[Rodada publicada,<br/>gerada no build]
  S --> C[Conectar a conta<br/>do OpenRouter]
  C --> E[Caso ou demanda própria]
  E --> N[Núcleo no navegador]
  N <--> O[Modelo]
```

- **Assistir** é HTML gerado no build, e a ilha acrescenta o passo a passo sobre o diagrama da demanda. É a porta de entrada: funciona sem conta e mostra o valor em segundos.
- **Simular** usa a autorização do OpenRouter com PKCE, sem servidor. A chave fica na memória: recarregar a página pede para conectar de novo. O verificador do PKCE precisa sobreviver ao redirecionamento, então fica em `sessionStorage` e é apagado na volta.
- **Tela:** o diagrama com o passo atual, a conversa e os artefatos produzidos. A pessoa pode pausar, responder por um papel ou deixar os atores seguirem.
- **Texto do modelo** entra como texto. Markdown passa por uma lista pequena de elementos permitidos.
- **Política de conteúdo:** o site não declara CSP hoje. A página da simulação ganha uma, com conexão só ao próprio site e ao OpenRouter.
- **ADR 0002 continua valendo:** nada roda em servidor do kit, e as rodadas publicadas continuam legíveis sem JavaScript.
- O protótipo da tela passa pelo dono antes do código, como nas variantes.

## Registro

```text
private/simulacao/<caso>/<data>-<modo>-<modelo>-<n>/
  rodada.json      versão do kit, modelo, provedor, passos, decisões, tokens e custo
  historia.md      a rodada para uma pessoa ler
  artefatos/<ordem>-<id>.md
  avaliacao.json   vereditos e achados
```

O arquivo é gravado a cada passo, o que permite retomar. Todo artefato começa com o aviso de conteúdo simulado. Publicar uma rodada é copiá-la para `content/simulation/rodadas/` depois da revisão do dono, e então os checks de `content/` passam a valer para ela.

## Riscos

| Risco | Resposta |
|---|---|
| O modelo compensa a lacuna, e o kit parece bom | Fatos escondidos, origem conferida e modo `sem` |
| Ator conta o fato sem ninguém perguntar | O registro guarda a pergunta que veio antes; revelação sem pergunta não conta e vira erro do simulador |
| O kit passa a ser ajustado para os casos | Casos reservados e fatos escritos antes de reler o fluxo |
| Casos públicos entram no treino de modelos futuros | Todo relatório tem data e modelo; casos novos entram ao longo do tempo |
| O SEK avaliar a si mesmo e parecer melhor do que é | Casos do SEK em grupo separado, fora da medida principal e dos portões |
| Anotação com dado do projeto da pessoa | Fica só na máquina, a skill descreve o passo e não o projeto, e a pessoa revisa antes de enviar |
| Todos os atores pensam igual, porque são o mesmo modelo | Interesses em conflito no caso e revisão humana. O limite fica escrito no relatório |
| Modelo barato falha no formato ou nas ferramentas | Uma nova tentativa e depois conta como resultado |
| Demanda própria com dado confidencial | Aviso antes do envio, provedores sem coleta por padrão e nada enviado ao kit |
| Chave da pessoa exposta | Só na memória, CSP, texto sem HTML e revisão do agente `seguranca` |
| Custo alto antes de haver resultado | Piloto pequeno, teto por rodada e projeção antes do lote |
| Tomar tempo das specs ativas | Só começa depois das variantes, e o portão 1 vem antes do MCP e do site |

## O que a simulação não prova

- Que um time real seguiria o fluxo, nem quanto tempo levaria.
- Que o software funcionaria, porque o código escrito não é executado.
- Que um modelo é melhor que outro fora do uso com o kit.

## Alternativas

| Opção | Avaliação |
|---|---|
| Estender `claude plugin eval` | Descartada: um caso é um pedido com avaliadores, sem atores que guardam fatos nem percurso pelo grafo |
| Um agente único com o guia inteiro no contexto | Descartada para medir: ele pula passos sem deixar rastro |
| Framework de vários agentes pronto | Descartada por agora: traz processo próprio, e aqui o processo testado é o do kit |
| Servidor do kit que guarda a chave e chama o modelo | Descartada: exige backend e custo do dono. Volta à pauta com a monetização |
| `sampling` do MCP para fazer os atores | Descartada: recurso descontinuado e com pouco suporte nos clientes |
| Gerar os 43 casos de uma vez | Descartada: se o método não medir o kit, o trabalho se perde |

## Arquitetura

Um ADR registra três pontos: o agente que executa o guia entra no kit (revisão da D13), o núcleo único para linha de comando, MCP e site, e a conta da própria pessoa no navegador.
