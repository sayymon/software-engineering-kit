# Design: segunda parte, eixos e variantes por deltas

Aprovado pelo dono em 2026-12-28. Continua o [design da primeira parte](design.md) e usa a [análise da feature](analise-feature.md) e o [exercício do modelo de trabalho](modelo-de-trabalho.md). As tarefas estão em [tasks.md](tasks.md).

## Escopo

**Entra:** a feature com os três eixos iniciais (modo de trabalho com IA, camada e IA no produto), a contagem +2 e −1 por etapa, o que mudou em cada passo, os conflitos, o link e o sek-mcp.

**Fica para depois, nesta ordem:**

1. Os outros eixos da feature, com Natureza da mudança e a saída de `tipo_de_feature`, e a comparação de duas configurações.
2. O modelo de trabalho, com método, time e competências.
3. As demais demandas, começando por bug.

## O que muda para quem usa

| Hoje | Depois |
|---|---|
| O menu pergunta só o contexto | O menu pergunta também modo de trabalho, camada e IA no produto |
| A etapa mostra só os dispensáveis | A etapa mostra +2 e −1 e, à parte, os dispensáveis |
| "A feature usa IA?" aparece no meio do fluxo | A pergunta já aparece respondida, com a variante que respondeu |
| Quem não usa agentes vê o fluxo inteiro | 19 passos saem, e a página diz o motivo |

## O que a simulação mostrou

Um script descartável aplicou as regras da análise ao fluxo real, com estes resultados:

- **As 384 combinações dos três eixos funcionam:** todas chegam ao fim da feature, mantêm os 3 passos indispensáveis e ficam com 114 a 138 passos.
- **Responder ao gate já tira os passos.** Em "Sem agentes", saem 19 passos, e 18 deles só porque quatro gates foram respondidos. Listar cada remoção à mão é desnecessário.
- **107 das 166 mudanças da análise estão em raias comuns,** que outras demandas também usam.
- **"Assistida por IA" estava incompleta na análise.** Ela tirava a execução autônoma, mas deixava o passo que chama essa etapa. O certo é responder "não, só pessoas" em "Há tarefas para agentes?" da execução, e aí saem 11 passos, e não 3.
- **"Sem agentes" tira 19 passos, e não 18:** saem também "Pessoas decidem o que desbloqueia os agentes" e "Restam tarefas de pessoas?". O gate da decisão que bloqueia os agentes fica, já respondido.

## Decisões

### 1. Onde o conteúdo vive

- Cada eixo é um arquivo em `content/guide/variantes/`, por exemplo `modo_ia.yaml`, com a pergunta, as opções e os deltas.
- Cada demanda declara os eixos que aceita, na ordem em que aparecem.
- O delta aponta para o id do passo. Se o passo é de uma raia comum, a mesma regra vale para toda demanda que aceita o eixo e usa a raia. Nada é copiado.
- O nome da lista é `eixos_de_variante`, porque o esquema já usa "Eixo" para demanda e requisito.

### 2. Formato

```yaml
id: camada
nome: Camada ou plataforma
pergunta: Onde a mudança acontece?
selecao: varias            # uma ou varias
opcoes:
- id: back
  nome: Back
  descricao: Serviço, API ou regra de negócio, sem tela nova
  preenche: {}             # variáveis que a opção define
  deltas:
  - responde: feat_spc_g3
    segue_por: feat_spc_t2
    motivo: A interface não muda
    fontes: [tec_design_docs]
  - precisa: feat_spc_t3
    motivo: A regra de negócio muda no serviço
    fontes: [tec_ddd_estrategico]
  - complementa: [feat_spc_t4, com_val_t1]
    item: artefato         # artefato, tecnica, ferramenta ou rito
    texto: Contrato de API e teste de contrato
    motivo: Quem consome depende do contrato
    fontes: [tec_contract_testing]
```

São cinco operações:

| Operação | O que faz | Conta como |
|---|---|---|
| `responde` | Escolhe a saída de um gate. O que só se alcança pelas outras saídas sai do fluxo | −1 por passo que sai |
| `remove` | Tira um passo que não depende de gate. Diz por onde o fluxo segue e o que entra no lugar dos artefatos dele | −1 |
| `precisa` | Garante que o passo fica, mesmo que outra opção o tire | Não conta |
| `complementa` | Soma um artefato, técnica, ferramenta ou rito ao passo | +1 |
| `muda` | Troca quem faz, quem aprova ou como se faz | Sem número (decisão 6) |

- `complementa` e `muda` também contam como precisar do passo.
- `muda` pode trazer `papel` e `aprova`, para a página e o sek-mcp mostrarem o papel certo.
- `fontes` aceita técnicas do guia e notas do kit, porque seis fontes destas regras são notas. A regra de Front sobre medidas da experiência real no navegador ficou de fora, porque o kit ainda não tem fonte para ela.
- **Criar passo novo não está no formato,** porque nenhuma regra da feature precisou. Entra quando uma demanda pedir.

### 3. Como o resultado é calculado

A ordem é fixa, então a ordem dos cliques não muda o resultado:

1. Juntar os deltas das opções escolhidas e preencher as variáveis.
2. Marcar o que é necessário: os indispensáveis e tudo que alguma opção precisa.
3. Responder aos gates. Se duas opções respondem diferente, vale a saída que leva a um passo necessário. Sem isso, o gate volta a ser pergunta.
4. Tirar os passos com `remove`, menos os necessários.
5. Percorrer o fluxo do início, entrando nas etapas chamadas. O que não é alcançado saiu.
6. Somar os complementos e as mudanças só nos passos que ficaram.
7. Aplicar o contexto. Passo que já saiu não aparece como dispensável.

O resultado traz passos que ficam, saem e mudam, gates respondidos, conflitos e papéis. O modelo de trabalho vai ler esse mesmo dado.

### 4. Conflitos

| Encontro | O que acontece |
|---|---|
| Duas opções somam ao mesmo passo | Entram as duas, cada uma com a sua origem |
| Uma remove e a outra precisa | O passo fica, e a página mostra as duas |
| Uma resposta corta um passo que a outra usa | Precisa de regra declarada: uma vence ou a pessoa decide |
| Duas mudam quem faz ou aprova | Idem |

Dentro dos três eixos, os encontros são poucos:

| Encontro | Regra |
|---|---|
| Front com Back ou com Dados | A modelagem do domínio fica |
| Back com Front ou com Mobile | O protótipo fica |
| Agent Driven com Dados ou com Infraestrutura | Os agentes executam, e quem revisa é engenharia de dados ou DevOps |
| Dados com Infraestrutura | Cada área executa a sua parte |
| Dados com Mobile, ao reverter | Somam: desligar por flag e corrigir o dado já gravado |

Os dois últimos não estavam entre as cinco regras aprovadas: a análise só comparou eixos diferentes, e estas opções são do mesmo eixo.

As regras ficam em `content/guide/variantes/conflitos.yaml`. O `validate` compara as opções duas a duas e falha se um conflito não tiver regra.

### 5. Artefato que fica sem origem

- **Gate respondido:** não exige nada, porque aquele caminho já existia na demanda base.
- **Só o cálculo sabe o motivo de cada saída:** o resultado traz também a razão de cada passo que saiu, o passo que ficou porque outra opção precisa dele e o caminho que substitui cada passo removido.
- **`remove`:** exige dizer o que entra no lugar de cada artefato que alguém ainda usa. Nos três eixos, o caso é o de Front: sem a modelagem, o design usa o mapa de contextos que o serviço já tem.
- O `validate` calcula isso para cada opção e cada par.

### 6. Contagem

- **+N:** complementos nos passos que ficaram. O mesmo item vindo de duas opções conta uma vez.
- **−N:** passos que saíram.
- **Só mudança de papel ou de jeito:** aparece um ponto no lugar do número, para a etapa não parecer igual à base. O texto para leitor de tela diz "1 passo mudou".
- **Gate respondido:** não conta. Ele aparece com a resposta e a variante que respondeu.
- **Etapa que saiu inteira:** continua na lista, apagada, com "não se aplica" e o motivo.
- **Dispensáveis:** seguem separados, com a borda tracejada de hoje.

### 7. Tela

- **Menu:** os eixos entram entre "Sua configuração" e "Contexto". Eixo de uma opção usa lista, e eixo de várias usa caixas de marcar.
- **Forma do menu na página:** o menu escreve `data-menu` no corpo da tela e no `main`. Um `:has()` num ancestral do desenho é reavaliado a cada peça que o Mermaid insere: o diagrama completo com subtarefas passou de 16 s para 49 s na máquina de teste. Um teste de navegador impede a volta.
- **Título:** o menu passa a se chamar "Sua configuração" na demanda que tem eixos.
- **"Mais eixos"** só aparece quando houver um quarto eixo.
- **Diagrama:** o passo que saiu fica apagado e com a borda pontilhada, no mesmo lugar. Como os deltas não criam passos, o desenho não é refeito, e zoom e posição continuam.
- **Etapa aberta:** uma lista "O que mudou aqui", com cada passo, a mudança, a variante e o motivo.
- **Passo aberto:** os complementos aparecem agrupados por variante. "Desenhar a arquitetura" recebe mudança de dez eixos na análise, e sem grupos ficaria ilegível.
- **Conflito:** o passo ganha uma marca. Ao abrir, mostra as opções envolvidas e o que vale, ou pede a decisão.
- **Demanda sem eixos:** nada muda.
- **Sem JavaScript:** as opções e as regras aparecem em texto.

### 8. Variante só numa etapa

- Com uma etapa aberta, cada eixo ganha "Só nesta etapa". A opção escolhida vale no lugar da opção geral, apenas para os deltas dos passos daquela etapa.
- **A escolha da etapa vence a geral.** Num eixo de opção única, isso não é conflito: com "Sem agentes" só na execução, a etapa dos agentes deixa de ser chamada.
- **Uma raia comum chamada em mais de um ponto** conta como uma etapa só, porque a página já a mostra assim.
- As variáveis preenchidas continuam valendo para a demanda toda e vêm da opção geral.

### 9. Endereço

```text
#view=geral&persp=mermaid&var=modo_ia:assistida,camada:back.mobile&ctx=porte:startup
```

- Várias opções do mesmo eixo são separadas por ponto.
- Opção de uma etapa leva o id dela na frente: `com_seg@modo_ia:sem_agentes`.
- A ordem é a dos eixos, então a mesma configuração gera sempre o mesmo endereço.
- Opção que não existe mais é ignorada com o aviso que a página já dá.
- **Ao trocar de demanda,** só o modo de trabalho com IA vai junto, e só se a outra demanda aceitar o eixo. Camada e IA no produto são daquela demanda.
- A decisão da pessoa num conflito também vai no endereço, para o link mostrar o mesmo resultado.

### 10. Variáveis

- "Com IA aplicada" preenche `usa_ia: sim`, e "Sem IA" preenche `usa_ia: nao`. É a única das dez variáveis do levantamento que pertence aos três eixos.
- As subtarefas que dependem de `usa_ia` passam a aparecer ou a ficar como "não se aplica". Isso não entra na contagem.
- **`estrutura_do_time` não muda nesta parte.** Se a pessoa escolher "Sem agentes" e um time com agentes, o menu avisa que as duas respostas se contradizem.

### 11. sek-mcp

- A `guide_demand` ganha um campo `variants` com as mesmas opções e devolve o que saiu, o que entrou e os conflitos, com motivo e fonte.
- O pacote é publicado sozinho e não importa código da raiz. O cálculo fica num arquivo sem dependências em `lib/flows/`, copiado para `mcp/src/` por um comando, e um teste falha se as cópias forem diferentes.
- Uma versão antiga do sek-mcp com o conteúdo novo ignora os eixos e mostra a demanda base.

## Peças

| Arquivo | Mudança |
|---|---|
| `content/guide/variantes/*.yaml` (novos) | `modo_ia`, `camada`, `ia_produto` e `conflitos` |
| `content/guide/demandas/feature.yaml` | Eixos que a demanda aceita |
| `schema/flows.schema.json`, `lib/flows/schema/` | Formato do eixo, da opção e do delta |
| `lib/flows/guide/load.ts` | Carrega a pasta nova |
| `lib/flows/guide/validate/variantes.ts` (novo) | Ids, fontes, saídas, artefatos, conflitos e alcance |
| `lib/flows/variantes.ts` (novo) | O cálculo, sem dependências |
| `site/src/flows/render/` | Eixos no menu, dados na página e regras em texto |
| `site/src/flows/client/configuracao.ts`, `state.ts` | Chave `var` |
| `site/src/flows/client/contexto.ts`, `contagem.ts` | Seleção, +N, −N e o que mudou |
| `site/src/flows/client/fluxo-com-variantes.ts` (novo) | Liga o cálculo ao grafo que a página já baixa, à lente e ao caminho mínimo |
| `site/src/flows/client/eixos.ts`, `mudancas.ts` (novos) | Campos dos eixos e a lista do que mudou |
| `site/src/flows/client/modal*.ts` | Complementos e conflitos no passo aberto |
| `mcp/src/` | Campo `variants` e a cópia do cálculo |
| `site/src/common/i18n/` | Rótulos nos dois idiomas. Motivos e textos dos deltas seguem o resto do guia, que aparece em português na página em inglês |

Nenhuma dependência nova.

## Cuidados

- **Indispensável:** o `validate` falha se uma opção, ou um par, tirar um passo marcado, inclusive por gate respondido.
- **Peso da página:** os três eixos somam 10 KB aos 763 KB de dados da feature (1,3%), abaixo do limite de 10%. O cálculo leva cerca de 2 ms.
- **Lente por papel:** com `muda`, o papel do passo pode ser outro, e a lente precisa usar o papel já trocado.
- **Caminho mínimo:** passa a ser calculado sobre os passos que ficaram.
- **Raia comum em demanda sem eixo:** a regra não se aplica, porque a demanda não aceita o eixo.
- **Dado vindo do endereço:** eixo, opção e etapa são conferidos com as listas da demanda e entram na página só como texto.

## Testes

| O que | Onde |
|---|---|
| Cada opção sozinha, todos os pares e as 384 combinações: chega ao fim, mantém os indispensáveis e não deixa artefato sem origem | Unidade, no cálculo |
| Mesmo resultado em qualquer ordem de escolha | Unidade |
| Um defeito plantado para cada regra do `validate` | `tests/guide/defeitos` |
| Site e sek-mcp dão o mesmo resultado | Unidade, com os casos do exercício |
| Ida e volta de `var`, opção inválida e etapa | Unidade |
| Contagem, passo apagado, conflito, link aberto em outro navegador, celular, teclado e zoom mantido | Navegador |

Os dois casos do exercício viram teste. Só com os três eixos, o caso 1 fica com 123 passos e o caso 2, com 127.

## Decisões do dono (2026-12-28)

O dono aprovou os quatro pontos como recomendado:

1. **Etapa que só mudou:** um ponto no lugar do número, porque sem ele a etapa pareceria igual à base.
2. **"Assistida por IA" tira 11 passos, e não 3,** porque a regra anterior deixava uma chamada para uma etapa vazia. A preparação dos agentes continua.
3. **Dois encontros novos no eixo Camada:** com Dados e Infraestrutura, cada área executa a sua parte; com Dados e Mobile, as duas formas de reverter se somam.
4. **O modelo de trabalho fica para depois dos outros eixos,** porque ele depende do cálculo pronto e as regras dele ainda não têm fonte.
