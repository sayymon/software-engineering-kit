# Guia de engenharia: editar e validar

O guia é a metodologia do kit: para cada tipo de demanda (feature, bug, incidente e outras), as raias de trabalho, as tarefas, quem faz cada uma, os artefatos que entram e saem, as perguntas-chave e os gates. Ele mora em YAML e vira as páginas de **Fluxos** do site ([ADR 0001](../arquitetura/adr/0001-yaml-como-fonte-unica.md)).

## Onde fica

| Arquivo | O que tem |
|---|---|
| `content/guide/demandas/<demanda>.yaml` | Uma demanda: suas raias, os nós do fluxo, playbooks, células e perguntas |
| `content/guide/raias-comuns.yaml` | Raias que várias demandas chamam: setup, execução por papéis, publicação, testes, avaliação de IA |
| `content/guide/catalogos/*.yaml` | O que as demandas citam por id: papéis, artefatos, variáveis, técnicas, requisitos, categorias de ferramenta, fontes e o Decisor |
| `content/guide/comum.yaml` | Cabeçalho, versão e a ordem das demandas no site |
| `content/guide/ritos.yaml` | Ritos: refinamento, planning, daily, review e outros |
| `content/guide/variantes/<eixo>.yaml` | Um eixo de variantes: a pergunta, as opções e o que cada opção muda no fluxo |
| `content/guide/variantes/conflitos.yaml` | O que vale quando duas opções mudam quem faz o mesmo passo |

## Como uma demanda é montada

- **Raias** (`raias`): grupos de trabalho dentro da demanda, como "Entendimento" ou "Construção". Toda demanda tem uma raia orquestradora, que conduz o fluxo e chama as outras.
- **Nós** (`decisoes`): os passos do fluxo. O `tipo` é `inicio`, `tarefa`, `bifurcacao` (um gate com saídas condicionais), `chamada` (entra em outra raia) ou `fim`. O `proximo` liga um nó ao seguinte.
- **Subtarefas** de uma tarefa: o passo a passo, cada uma com `papel` (quem faz), `entradas` e `saidas` (artefatos), `tecnicas` e `categorias_ferramenta`.
- **Playbooks** e **perguntas**: o texto que o painel da tarefa mostra no site.

Todo id citado precisa existir no catálogo ou na própria demanda. Por exemplo, uma tarefa com `saidas: [pergunta_do_spike]` exige o artefato `pergunta_do_spike`, declarado na seção `artefatos` da própria demanda (`spike.yaml`) ou em `catalogos/artefatos.yaml`.

## Editar uma tarefa

1. Abra a demanda, por exemplo `content/guide/demandas/feature.yaml`, e ache o nó pelo id (`- id: feat_ent_t1`).
2. Mude o que precisa: `rotulo`, uma subtarefa, o `papel`, as entradas e saídas.
3. Se criou um id novo (nó, subtarefa, artefato), congele-o com `npm run ids:lock`.

## Criar uma variante

Uma variante diz só o que muda em relação à demanda base. Criar um eixo ou uma opção não exige mexer em código, só no conteúdo e nos nomes da interface.

1. Escreva o eixo em `content/guide/variantes/<eixo>.yaml`. Use `selecao: uma` ou `selecao: varias`.
2. Em cada opção, liste os `deltas`, sempre com `motivo` e `fontes` (técnica do guia ou nota do kit):

| Delta | O que faz |
|---|---|
| `responde` + `segue_por` | Escolhe a saída de um gate. O que só as outras saídas alcançam sai do fluxo |
| `remove` | Tira um passo que não depende de gate. Com mais de uma saída, exige `segue_por`; se alguém ainda usa um artefato dele, exige `no_lugar` |
| `precisa` | Garante que o passo fica, mesmo que outra opção o tire |
| `complementa` + `item` + `texto` | Soma um artefato, uma técnica, uma ferramenta ou um rito ao passo |
| `muda` + `item` + `texto` | Troca quem faz (`papel`), quem aprova (`aprova`) ou como se faz |

3. Acrescente o id do eixo em `eixos_aceitos` da demanda.
4. Ponha os nomes do eixo e das opções em `site/src/common/i18n/pt-BR.json` e `en.json`, nas chaves `flow.eixo.<eixo>` e `flow.eixo.<eixo>.<opcao>`. Um teste confere que o português é igual ao guia.
5. Rode `npm run validate`. Ele testa cada opção e cada par: o fluxo chega ao fim, nenhum passo indispensável sai e nenhum conflito fica sem regra.

O delta aponta para o id do passo. Se o passo é de uma raia comum, a mesma regra vale para toda demanda que aceita o eixo.

## Validar

| Comando | O que confere |
|---|---|
| `npm run validate` | Tudo, inclusive o check `flows`: o schema do guia e as 44 regras do validador ([paridade](paridade-das-regras-do-guia.md)), mais as das variantes |
| `npm run guide -- validar` | Só o guia, com erros e avisos legíveis |
| `npm run guide -- validar --estrito` | O mesmo, mas aviso também falha |
| `npm run guide -- rastrear <id>` | Quem produz e quem consome um artefato ou variável |
| `npm run relatorio:fluxos` | Quanto de cada demanda está completo: objetivo, perguntas, subtarefas, RACI, artefatos, gates |

Exemplo de erro: um `proximo` apontando para um nó que não existe aparece como erro do `guide -- validar`, com o caminho do item, e o comando sai com código 1.

## Ver a página

```bash
npm run build:pt-BR
KIT_OUT_DIR=./dist-pt-BR npm run preview -- --port 4321
```

A demanda fica em `http://localhost:4321/pt-BR/flows/<demanda>/`, por exemplo `/pt-BR/flows/feature/`. Clique numa tarefa para abrir o painel com as subtarefas. Para parar o preview, use `npm run preview:stop`.

## Testar

Rode `npm run test:area -- flows` e `npm run test:area -- conteudo`.

Mudar o conteúdo do guia de propósito faz falhar os testes de paridade (`tests/guide/catalogos.test.ts` e `tests/guide/oracle-parity.test.ts`). Eles comparam o guia com saídas gravadas em `tests/guide/expected/` e servem para que nenhuma mudança passe sem ser vista. Quando a mudança é intencional, as saídas gravadas são atualizadas no mesmo pull request:

1. Rode `npm run guide:expected`. Ele regera `tests/guide/expected/` (`parity.json`, `defects-*.json`, `rules-planted.json` e `rastreio.json`) num formato estável, com chaves ordenadas, e mostra o `git diff --stat` dos arquivos.
2. Rode `npm test` inteiro.
3. Confira o diff: em `defects-*`, `rules-planted` e na cópia real do `rastreio`, só devem mudar os índices (`decisoes[N]`) e os itens da demanda editada. Quando muda só uma coleção, basta trocar o hash dela em `parity.json`.

## Mais

- Os tipos de entidade que o guia gera: [contrato de conteúdo](../arquitetura/contrato-de-conteudo.md).
- Onde o código do guia fica (`lib/flows/guide`): [componentes](../arquitetura/componentes.md).
- O fluxo de trabalho geral (rodar, adicionar notas, pull request): [como trabalhar no kit](como-trabalhar-no-kit.md).
