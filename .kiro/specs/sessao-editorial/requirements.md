# Requirements: sessão editorial

Estado: ativa desde 2026-12-29. O relatório, o critério, a trava e o selo existem. A limpeza de `publico` saiu em 2026-12-30. O lote 1, com os fundamentos e as técnicas da jornada Primeiros passos, e o lote 2, com os guias e a demanda Bug da mesma jornada, foram revisados em 2027-01-01, assim como o lote 3, com os erros do registro. Faltam os demais lotes.

Aberta em 2026-12-04 a partir da avaliação holística por papel (`docs/registros/reviews/avaliacao-holistica-por-papel.md`, problema 3 e item 5 da direção do dono): "sessão editorial para migrar para publicado o que já não é rascunho".

## Objetivo

Hoje o kit publica tudo como se estivesse pronto, mas quase nada passou por revisão. O estado editorial existe no esquema e ninguém o lê. Esta spec faz três coisas:

1. Define o que uma nota precisa ter para sair de `rascunho` (critério verificável).
2. Mostra o estado na tela enquanto a nota não for publicada, e impede, no `validate`, que uma nota troque de estado sem cumprir o critério.
3. Organiza a migração em lotes revisados por papel, começando pelos defeitos que travam tudo (Dataview e slugs crus), depois pelos erros de conteúdo do registro, depois pelo que os fluxos mais usam.

## Situação medida (2026-12-04, `main` em 51a58e45)

Contado com `grep` e com um script de leitura do YAML. A tarefa 1 transforma a contagem num relatório reproduzível.

### O que os campos significam hoje

- `status` (`rascunho | revisado | publicado`, padrão `rascunho`) é o estado editorial dos tipos conceituais e dos itens do guia (`lib/common/schema/common.ts`, `statusEditorial`; `lib/flows/schema/guide.ts` e `flows.ts`). `modelo` e `certificacao` usam o mesmo nome para outro ciclo de vida (`ativo`, `legado`, `ativa`).
- `publico` (booleano, padrão `false`) não tem definição escrita. O contrato de conteúdo diz só "mantido como na fonte" (`docs/arquitetura/contrato-de-conteudo.md`). O único leitor é a medição dos fluxos (`lib/flows/medicao.ts`, `tarefasPublicas`).
- `status_revisao` (`pendente | em_revisao | revisada`) não é da nota: é de cada fonte em `fontes`, com `proxima_revisao`.
- O site não lê `status` nem `publico` dos tipos conceituais. A nota em rascunho e a revisada saem iguais na tela.

### Guia (`content/guide/**`)

| Tipo | Itens | `rascunho` | `revisado` ou `publicado` | `publico: true` |
|---|---|---|---|---|
| Nós dos fluxos (início, tarefa, bifurcação, chamada, fim) | 612 | 612 | 0 | 70 tarefas |
| Subtarefas | 435 | 435 | 0 | (sem campo) |
| Perguntas | 608 | 608 | 0 | 291 |
| Playbooks | 612 | 612 | 0 | 215 |
| Artefatos (169 do catálogo e 48 das demandas) | 217 | 217 | 0 | 0 |
| Técnicas | 164 | 164 (4 sem o campo, padrão `rascunho`) | 0 | 0 |
| Variáveis | 83 | 83 | 0 | (sem campo) |
| Raias | 72 | 72 | 0 | 0 |
| Categorias de ferramenta | 35 | 35 | 0 | 5 |
| Papéis | 16 | 16 | 0 | (sem campo) |
| Ritos | 16 | 16 | 0 | 0 |
| Demandas (12 e as raias comuns) | 13 | 13 (sem o campo, padrão) | 0 | 0 |
| Requisitos | 4 | 4 (sem o campo, padrão) | 0 | 0 |

Nenhum dos 2.887 itens do guia está revisado. O arquivo tem 2.866 linhas `status: rascunho` escritas à mão. O `publico: true` só aparece na feature e nas raias comuns e não acompanha o `status`.

### Notas (`content/pt-BR/**`) com estado editorial

| Pasta | Notas | `rascunho` | `revisado` | `publicado` |
|---|---|---|---|---|
| `fundamentals/patterns` | 121 | 41 | 80 | 0 |
| `fundamentals/algorithms` | 47 | 47 | 0 | 0 |
| `fundamentals/data-structures` | 19 | 19 | 0 | 0 |
| `fundamentals/licenses` | 24 | 24 | 0 | 0 |
| demais `fundamentals/*` (20 pastas) | 36 | 36 | 0 | 0 |
| `guides` | 36 | 36 | 0 | 0 |
| `ai/skills` | 33 | 33 | 0 | 0 |
| `stacks` | 17 | 17 | 0 | 0 |
| Total | 333 | 253 | 80 | 0 |

Todas as 333 têm `publico: false`, exceto 2 guias e as 33 skills. As notas de catálogo (ferramentas, empresas, categorias, casos de uso, modelos, benchmarks, certificações e hubs, 1.510 notas) não têm estado editorial e ficam fora desta spec.

### O "revisado" que existe não foi revisão

- As 80 notas de padrão com `status: revisado` são exatamente as 80 que vazam Dataview (`comm` entre as duas listas: 0 diferenças). O estado veio da importação inicial (commit e45fd8f4, 2026-11-24), não de uma revisão.
- Entre elas estão CQRS, Event Sourcing, Singleton e Observer, com os erros apontados no registro.
- 669 fontes estão com `status_revisao: revisada` e 84 com `pendente`. A fonte revisada não diz nada sobre a precisão do texto da nota.

### Defeitos que impedem publicar

- Dataview: 244 notas com 1.748 expressões `` `= this.<campo>` `` no corpo (45 certificações, 47 algoritmos, 19 estruturas de dados, 80 padrões, 36 guias, 17 stacks). Nenhum check do `validate` procura por isso.
- Slugs crus: o campo `familia` dos 121 padrões sai como valor do enum (`distribuido-arquitetura`, `gof`, `ia`), e os das estruturas de dados também (`linear`, `arvore`). O campo `variacoes` de 84 padrões, 17 stacks e 36 guias guarda ids de variação de caso de uso (por exemplo `arq-escolha-dados`) e sai como texto, sem link.
- Guia sem fonte: `content/guide/catalogos/fontes.yaml` está vazio (`fontes: []`) e nenhum item do guia tem `fontes` ou `fonte_ids`. Técnicas, artefatos e ritos não citam de onde vêm.
- Fornecedor em nota abstrata: 15 notas de padrão citam ferramenta no `exemplo` ou em `quando_usar` (16 linhas, fora de fontes e wikilinks). O check `nivel` só olha links; o `relatorio:nivel` mostra os nomes em texto, mas não falha.

## Requisitos

### 1. Inventário reproduzível
- THE kit SHALL ter um relatório (`npm run relatorio:editorial`) que conta, por tipo e por pasta, os itens em cada estado, e os itens que falham em cada regra do critério de publicação (requisito 2), com saída em texto e em JSON.
- THE relatório SHALL ordenar os itens ainda em `rascunho` pelo número de referências vindas dos fluxos, das stacks e dos guias, e sugerir o papel revisor (requisito 5.3).

### 2. Critério de publicação
- THE nota ou item do guia SHALL só ter `status: revisado` ou `publicado` quando cumprir todas as regras automáticas:
  1. Campos que o tipo usa preenchidos: `descricao`, `exemplo`, `quando_usar` (2 ou mais), `quando_evitar` (1 ou mais). Técnica tem `como_aplicar` e `resultado_esperado`. Padrão tem `problema` e `tradeoffs`. Artefato tem `exemplo` e o papel que o produz em algum fluxo.
  2. Pelo menos uma fonte, e nenhuma fonte com `status_revisao: pendente` ou com `proxima_revisao` vencida. No guia, a regra vale para os tipos da decisão 5.
  3. Sem expressão Dataview no texto.
  4. Sem slug cru na tela: todo valor de enum mostrado tem rótulo, e todo id citado em texto vira link ou nome.
  5. Nota abstrata sem nome de ferramenta, empresa ou produto no texto, fora de `fontes` (o que o `relatorio:nivel` já detecta, agora como erro).
  6. Sem travessão e sem emoji (check `estilo`, já existente).
- THE item SHALL também ter passado pela revisão de precisão (requisito 5), registrada no livro de lotes. O check não julga a precisão; ele confere que ela foi registrada.
- THE critério SHALL ficar escrito num só lugar (`docs/operacao/criterio-de-publicacao.md`) e o check SHALL citar a regra pelo número.

### 3. Check que impede publicar sem critério
- THE `npm run validate` SHALL ter um check `publicacao` que falha quando um item com `status` diferente de `rascunho` quebra alguma regra do requisito 2 ou não aparece em nenhum lote do livro de lotes.
- THE check SHALL também falhar quando um item listado num lote estiver de volta em `rascunho` sem a linha `rebaixado` no lote.
- THE regra 3 (Dataview) SHALL valer para todo o conteúdo, em qualquer estado, depois do lote 0. O check `estilo` SHALL recusar `` `= this. `` em `content/`.
- THE `validate -- --self-test` SHALL ter um caso para cada regra, com uma nota plantada que falha.

### 4. Estado visível no site
- WHEN a página é de um item em `rascunho` THE site SHALL mostrar, no topo, o selo "Rascunho" e uma frase curta ("Conteúdo em revisão. Pode ter erros."), nos dois idiomas, com texto (não só cor). O kit segue publicado com o selo (D16).
- WHEN o item está `publicado` THE site SHALL mostrar "Curado em <data>" com a data do lote.
- WHEN o item está `revisado` THE site SHALL mostrar "Curado em <data>" com o aviso "com pendência" ao lado, em texto, abrindo a pendência registrada no lote. O selo tem dois estados visíveis (D16), e os dados mantêm três. Recomendação harmonizadora do Designer, sem aprovação explícita do dono, para revisão no PR.
- WHEN a página é de um fluxo de demanda THE selo SHALL valer para a demanda inteira, e o painel da tarefa SHALL marcar a técnica e o artefato que ainda estão em rascunho.
- THE catálogo SHALL ter o estado editorial como faceta declarada (`lib/catalog/facets/declaradas.ts`) para os tipos que têm o campo.
- THE API (`index.json`, ADR 0005) SHALL trazer `status` e `revisadoEm` em cada item que tem estado editorial. É campo novo e opcional, compatível com a v1.
- THE `/en/` SHALL mostrar o mesmo estado da fonte pt-BR, porque `status` é campo estrutural e fica fora do overlay.

### 5. Processo em lotes
- THE migração SHALL andar em lotes, cada um num PR, com um arquivo no livro de lotes (`content/data/editorial/lotes/<nn>-<nome>.yaml`): ids, papel revisor, data, regras conferidas, fontes relidas com data, correções feitas e pendências.
- THE revisor SHALL ser um papel do catálogo (`content/guide/catalogos/papeis.yaml`), nunca o nome de uma pessoa. O agente do papel revisa e propõe; o dono aprova pelo merge.
- THE papel revisor sugerido SHALL ser o que mais aparece como responsável (`papel`) nas subtarefas que usam o item. Para nota sem uso nos fluxos, o dono da pasta (requisito 5 do design).
- THE ordem SHALL ser:
  - Lote 0, pré-requisito: Dataview fora das 244 notas e slugs crus resolvidos (`familia`, `variacoes`). Nenhum item muda de estado neste lote.
  - Lote 1, erros de conteúdo do registro (lista no design, seção 6). Os itens corrigidos podem virar `publicado` no mesmo lote, se cumprirem o critério.
  - Lotes seguintes pela ordem do relatório: o que os fluxos mais usam primeiro (raias comuns e técnicas e artefatos mais citados), depois as demandas, depois as notas.
- THE lote SHALL ter no máximo 60 itens, para caber numa revisão humana.
- WHEN o revisor achar um erro que não corrige no lote THE item SHALL ficar em `rascunho`, com a pendência registrada no lote.

### 6. Estado honesto desde o primeiro PR
- THE 80 padrões com `status: revisado` SHALL voltar para `rascunho` no PR que liga o check `publicacao`, porque nenhum deles cumpre o critério (todos vazam Dataview). O lote em que cada um for revisto o promove.

### 7. Regras comuns
- THE cada lote SHALL entrar com `npm run validate`, a suíte da área tocada e o smoke verdes.
- THE texto corrigido SHALL seguir `.kiro/steering/conteudo-agnostico.md` e citar fonte com data. O que não foi confirmado fica "não verificado".

### 8. Didática e direção (pedido do dono em 2027-01-01)
Público: de quem acabou de chegar, sem saber o que procurar, a quem tem muita experiência.
- THE nota de fundamento revisada SHALL começar pelo mínimo que uma pessoa iniciante precisa, com os termos explicados, e seguir para a profundidade que serve a quem é experiente.
- THE nota de fundamento revisada SHALL ter erros comuns e uma prática que a pessoa consegue fazer sozinha.
- THE nota que faz parte de uma jornada SHALL dizer em que etapa ela está e qual é o próximo item.
- THE guia com o bloco "Se é a primeira vez" e THE padrão com o bloco "A ideia", explicado por um diagrama e não por código, SHALL mostrá-lo logo depois do cabeçalho.
- THE comando ou exemplo de código de um guia revisado SHALL ter sido executado, ou dizer que foi conferido só na documentação.
- THE página Comece SHALL perguntar o que a pessoa precisa e levar cada resposta a um só lugar.
- THE fonte que não foi lida SHALL NOT contar como fonte revisada. Livro não lido pode virar leitura sugerida no texto.
- THE ordem dos lotes SHALL começar pelo caminho de quem chega (a jornada Primeiros passos) e seguir pela ordem de uso.

## Decisões para o dono

Estado em 2026-12-05: as decisões 1, 2, 4, 5 e 6 seguem a recomendação do agente como direção aceita em lote (D19), com revisão no PR. A decisão 3 tem recomendação harmonizadora do Designer, sem aprovação explícita do dono (conflito com D16). Decisão que mude esquema ou o que a pessoa vê volta ao dono na revisão do PR.

1. **O que fazer com `publico`.**
   - Direção aceita em lote (D19), opção A: tirar `publico`. O histórico das opções abaixo fica.
   - A. Tirar o campo: o `status` é o único estado. A medição de tarefas públicas passa a contar `publicado`.
   - B. Manter como "aparece no site": quase tudo sumiria do site hoje.
   - C. Manter, derivado do `status` (`publicado` implica `publico: true`), e o check recusa divergência.
   - Recomendação: A. Dois campos de estado sem definição já divergem hoje (220 itens da feature com `publico: true` e `status: rascunho`), e o site não usa nenhum dos dois.
2. **Estado dos nós dos fluxos.**
   - Direção aceita em lote (D19), opção B: o nó herda o estado da demanda. O histórico das opções abaixo fica.
   - A. Cada nó, subtarefa, pergunta e playbook guarda o próprio `status` (2.866 linhas hoje).
   - B. O nó herda o estado da demanda. Só os catálogos (técnicas, artefatos, papéis, variáveis, ritos, categorias) têm estado por item.
   - Recomendação: B. A revisão de um fluxo é da demanda inteira, e 2.866 linhas iguais escondem o que importa. Exige mudar o esquema dos derivados e remover as linhas.
3. **Para que serve `revisado`.**
   - Recomendação harmonizadora do Designer, sem aprovação explícita do dono, para revisão no PR: opção B com o selo de D16. Três estados nos dados (`rascunho`, `revisado`, `publicado`) e dois selos na tela, "Rascunho" e "Curado", com o aviso "com pendência" quando o estado for `revisado`. A opção A segue descartada. Falta o dono confirmar o rótulo "Curado" no lugar de "Revisado" e se a faceta mostra dois ou três valores.
   - A. Passo intermediário: o papel revisou e o dono ainda não aceitou.
   - B. Item que passou na revisão com pendência registrada (por exemplo, overlay `en` faltando). `publicado` é sem pendência.
   - Recomendação: B. O merge já é o aceite do dono, então o estado A nunca ficaria na `main`.
4. **Onde fica o registro da revisão.**
   - Direção aceita em lote (D19), opção B: livro de lotes. O histórico das opções abaixo fica.
   - A. Campos na nota (`revisadoEm`, `revisadoPor`).
   - B. Livro de lotes em `content/data/editorial/lotes/`, e o site lê a data de lá.
   - Recomendação: B. Os itens do guia vivem em YAML compartilhado, e um campo por item repetiria a data em milhares de linhas. O lote também guarda a evidência, que não caberia na nota.
5. **Fonte para itens do guia.**
   - Direção aceita em lote (D19), opção A: `fonte_ids` em técnica, artefato e rito. O histórico das opções abaixo fica. Nenhum dos 2.887 itens tem fonte hoje.
   - A. Técnica, artefato e rito precisam de `fonte_ids` para `catalogos/fontes.yaml`; nós, raias, papéis e variáveis são o modelo do kit e ficam dispensados.
   - B. Dispensar fonte em todo o guia.
   - C. Exigir fonte em todo item do guia.
   - Recomendação: A. A técnica e o artefato são conhecimento de fora (livro, guia de prática), e a falta de fonte é o que deixou as fichas rasas. O nó do fluxo é desenho do kit, e a fonte dele é a spec.
6. **Selo no `/en/` em fallback.** Direção aceita em lote (D19): o selo de tradução fica para a spec de i18n. O registro mostra 2.760 páginas `en` em fallback para pt-BR. Recomendação: o selo de tradução fica para a spec de i18n; esta spec só garante que o estado editorial seja o mesmo nos dois idiomas.

## Fora do escopo

- Notas de catálogo sem estado editorial (ferramentas, empresas, modelos, casos de uso, benchmarks, certificações). A precisão delas segue as specs de preço e de selos. O vazamento de Dataview das 45 certificações entra no lote 0, porque é o mesmo defeito.
- Ids crus nas setas do diagrama dos fluxos (registro, defeitos concretos): vai para a lista de bugs do QA.
- Templates de artefato (direção 4) e conteúdo novo (lacunas por papel). Esta spec revisa o que existe.
- Tradução do overlay `en`.
