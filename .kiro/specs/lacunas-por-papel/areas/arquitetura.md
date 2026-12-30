# Área: arquitetura

Estado: ativa. A1 a A4 prontas em 2026-12-29. A6a pronta em 2026-12-30. A5 espera a spec `decisor-no-site`, e A6b as specs de preço e de selos.

Papel: `arquiteto` (atuação de agente: execução; o dono aprova pelo merge). Entrada: avaliação holística por papel (`docs/registros/reviews/avaliacao-holistica-por-papel.md`), linha "Arquitetura" das lacunas e os erros de conteúdo da Arquiteta.

## Objetivo

Quem chega com uma decisão de arquitetura encontra hoje padrões táticos bem catalogados, mas não encontra onde traçar fronteiras, o que evitar, a partir de quando um padrão compensa, nem como a escolha de construir, comprar ou assinar pesa a volta atrás. Esta área cobre essas cinco lacunas sem copiar conteúdo: cada conceito ganha uma nota, e fluxos, técnicas e stacks apontam para ela.

## Situação medida (2026-12-04)

- DDD: existe a abordagem `ddd_tatico` (`fundamentals/domain-driven-design`), a técnica `tec_ddd_estrategico` (3 linhas, sem `como_aplicar`) e o artefato `mapa_de_contextos`. A feature usa a técnica em `feat_spc_t3_st2` ("Delimitar os contextos e a linguagem ubíqua") e `feat_spc_t3_st3`. Não há nota de contexto delimitado, de mapa de contextos nem de tipos de subdomínio. `anti_corruption_layer` cita "bounded contexts" só em texto.
- Antipadrões: nenhuma nota. `grep` por "antipadr", "antipattern" e "monolito distribu" em `content/` não acha nota sobre o tema. O esquema não tem tipo para isso.
- Limiares: 84 dos 121 padrões têm `tradeoffs`, com 168 linhas "Ganha: ...; paga: ...". Só 2 linhas têm número. Os 37 padrões sem `tradeoffs` são todos da família `distribuido-arquitetura`.
- Decisor (`content/guide/catalogos/decisor.yaml`): 5 critérios (`diferenciacao`, `tempo_ate_valor`, `custo_total`, `dependencia_fornecedor`, `risco`), 4 objetivos e pesos marcados "RASCUNHO" no próprio arquivo. A spec `decisor-no-site` (rascunho) ainda não revisou os pesos.
- Stacks: 17 notas, 149 slots, 131 obrigatórios (88%). Cada slot mistura o papel no arquétipo com a escolha de ferramenta em três faixas (`maisBarata`, `custoBeneficio`, `qualidadeMaxima`), escolhidas à mão. 9 das 17 têm `fontes: []`, e as que têm fonte citam documentação de um framework ou de um fornecedor, não do arquétipo.

## Requisitos

### A1. DDD estratégico
- THE kit SHALL ter a abordagem `ddd_estrategico` em `fundamentals/domain-driven-design`, par da `ddd_tatico`: subdomínios (núcleo, de suporte, genérico), linguagem ubíqua, contexto delimitado e mapa de contextos, com os tipos de relação (parceria, núcleo compartilhado, cliente e fornecedor, conformista, camada anticorrupção, serviço de host aberto, linguagem publicada, caminhos separados).
- THE kit SHALL ter o padrão `bounded_context` (contexto delimitado), com `problema`, `tradeoffs`, `consequencias` e os sinais de fronteira errada.
- THE `anti_corruption_layer` SHALL ligar `bounded_context` e `ddd_estrategico` como padrões relacionados, e a abordagem SHALL ligar a ACL como o tipo de relação que tem nota própria. Os demais tipos de relação ficam como seção da abordagem até alguém precisar ligá-los.
- THE técnica `tec_ddd_estrategico` SHALL ganhar `como_aplicar`, `resultado_esperado` e o link para a abordagem; o artefato `mapa_de_contextos` SHALL descrever o que o mapa contém (contextos, donos, tipo de relação, direção) e apontar para a técnica.
- THE subtarefas `feat_spc_t3_st2` e `feat_spc_t3_st3` SHALL apontar para `ddd_estrategico` em `abordagens`.

### A2. Antipadrões nomeados
- THE kit SHALL ter notas de antipadrão com sintoma, causa, consequência, como sair e os padrões que corrigem, cada uma com fonte e data. Primeiro conjunto: monolito distribuído, saga sem idempotência (passos e compensações que não aguentam repetição), escrita dupla sem outbox, banco compartilhado como integração, cadeia de chamadas síncronas, grande bola de lama.
- THE padrão que corrige SHALL mostrar o antipadrão em "Referenciado por", pela relação inversa, sem lista mantida à mão.
- THE antipadrões SHALL ser agnósticos (nível abstrato).
- THE `saga_orquestrada`, `saga_coreografada`, `transactional_outbox` e `inbox_idempotent_consumer` SHALL ligar o antipadrão que evitam.

### A3. Limiares de trade-off
- THE padrão da família `distribuido-arquitetura` SHALL ter `tradeoffs` (os 37 que faltam) e um campo `sinais` com o que indica que o padrão passou a compensar e o que indica que ainda não compensa, cada sinal observável (por exemplo: número de times mexendo no mesmo módulo, frequência de deploy travada por outro time, razão entre leituras e escritas, atraso aceitável da leitura).
- WHEN um sinal tiver número THE número SHALL vir de fonte citada com data; sem fonte, o sinal é qualitativo. O kit não inventa limiar.
- THE página do padrão SHALL mostrar os sinais numa seção própria, antes de "Variações".

### A4. Decisor com reversibilidade, subdomínio e custo de saída
- THE Decisor SHALL receber o tipo de subdomínio (`nucleo`, `suporte`, `generico`, definido em `ddd_estrategico`) como entrada do contexto, não como critério com nota.
- WHEN o resultado contradiz o subdomínio (construir em genérico, assinar em núcleo) THE justificativa SHALL trazer o aviso com o motivo, sem trocar a recomendação.
- THE Decisor SHALL ter o critério `reversibilidade` (nota 5: dá para voltar atrás em pouco tempo e com pouco custo).
- THE custo de saída SHALL entrar no contexto financeiro (`custos.saida`, em curto, médio e longo prazo), como evidência da nota de `dependencia_fornecedor`, e não como sexto critério com nota própria.
- THE pesos SHALL somar 1 por objetivo depois da mudança, e as regras do cabeçalho do `decisor.yaml` SHALL continuar valendo.
- THE mudança SHALL ter ADR e SHALL atualizar o oráculo dos testes (`tests/decisor.test.ts`, `tests/guide/cases/decisor.ts`).

### A5. Stacks: arquétipo separado do preenchimento
- THE kit SHALL separar o arquétipo (os papéis no sistema, a categoria de cada papel, a condição em que o papel é necessário, os padrões, as condições e o checklist) do preenchimento (as ferramentas que ocupam cada papel).
- THE obrigatoriedade do slot SHALL deixar de ser booleana sempre que depender de contexto: o slot diz "necessário quando" com o sinal (por exemplo, CDC e saga só quando o processo atravessa mais de um serviço).
- THE preenchimento por faixa (`maisBarata`, `custoBeneficio`, `qualidadeMaxima`) SHALL vir do catálogo (destaques declarados pela ferramenta e preços por plano, mesma unidade), não de lista à mão na stack. Exemplos concretos nomeados continuam em `instancias`. Esta parte espera a spec de selos e a de preços (D28, AQ4 dividida); o restante de A5 não espera.
- THE arquétipo SHALL ter fontes do arquétipo (livro, guia de arquitetura), não só documentação de um produto.
- THE `api_transacional_eventos` SHALL ser a primeira migrada, já com as correções do lote 1 da spec `sessao-editorial`.

### A6. Regras comuns
- THE nota nova SHALL nascer cumprindo o critério de publicação da spec `sessao-editorial` (campos, fonte com data, sem fornecedor em nota abstrata) e passar por `npm run validate`, `npm run ids:lock` e a área tocada.

## Design

### A1
- `content/pt-BR/fundamentals/domain-driven-design/ddd_estrategico.md` (tipo `abordagem`) e `content/pt-BR/fundamentals/patterns/bounded_context.md` (tipo `padrao`, família `distribuido-arquitetura`). Os ids `ddd_estrategico` e `bounded_context` não existem no `content/ids.lock.json` hoje; `mapa_de_contextos` existe como artefato e não é reaproveitado para a nota.
- Fonte principal: o livro de Evans, que `ddd_tatico` já cita com `status_revisao: pendente`. A revisão da fonte vale para as duas notas. Outra fonte a avaliar: um guia de padrões de microsserviços que trate decomposição por subdomínio. Não verificado ainda.
- Um conceito, uma nota: a técnica diz como fazer (passos, oficina, resultado), a abordagem diz o que é, o padrão diz quando a fronteira compensa. A técnica e o artefato apontam para a nota, nunca o contrário.

### A2
Duas formas possíveis (decisão AQ2):

| Opção | Como | Custo |
|---|---|---|
| A. Tipo novo `antipadrao` | `lib/catalog/schema/fundamentals.ts` ganha `Antipadrao` (`sintomas`, `causas`, `consequencias`, `saida`, `corrigidoPor: wikilinks`), pasta `fundamentals/antipatterns`, faceta no catálogo | Esquema, renderizador, faceta, contrato de conteúdo |
| B. Padrão com marca | `Padrao` ganha `antipadrao: true` e `corrigidoPor` | Menos código; o filtro "a evitar" depende de um booleano num tipo que diz "faça" |

A opção A conversa com a direção 7 do dono (spec de selos: conceitos e técnicas a evitar, com critério e alternativa), que vai precisar de um lugar para "evitar" com alternativa. O campo `corrigidoPor` é a alternativa.

### A3
- `Padrao` ganha `sinais: { compensa: text[], nao_compensa: text[] }` opcional, traduzível. O critério de publicação passa a exigir `tradeoffs` e `sinais` para a família `distribuido-arquitetura`.
- Os sinais com número citam a fonte pelo `fonte_ids` da própria nota.

### A4
Proposta de pesos (a ajustar com o dono; cada linha soma 1):

| Objetivo | diferenciação | tempo até o valor | custo total | dependência de fornecedor | risco | reversibilidade |
|---|---|---|---|---|---|---|
| cumprir prazo | 0,10 | 0,40 | 0,15 | 0,10 | 0,15 | 0,10 |
| diferenciar produto | 0,40 | 0,10 | 0,10 | 0,15 | 0,10 | 0,15 |
| reduzir custo | 0,10 | 0,15 | 0,40 | 0,10 | 0,15 | 0,10 |
| validar hipótese | 0,10 | 0,30 | 0,15 | 0,05 | 0,15 | 0,25 |

As regras do cabeçalho continuam valendo: `tempo_ate_valor` é o maior em cumprir prazo e maior ou igual aos demais em validar hipótese, `diferenciacao` em diferenciar produto, `custo_total` em reduzir custo. Validar hipótese dá peso alto à reversibilidade porque o experimento existe para ser desfeito.

- `lib/flows/decisor.ts`: `ROTULO_CRITERIO.reversibilidade`; `ContextoFinanceiro.custos.saida`; `subdominio` no contexto; o aviso de contradição entra na `justificativa`. A função continua pura.
- `schema/flows.schema.json`: o bloco do Decisor aceita o critério e o campo `subdominio`.
- Riscos: a nota de `dependencia_fornecedor` e o custo de saída medem coisas próximas; por isso o custo de saída é evidência, não critério. Mudar pesos muda resultados já mostrados no site; o ADR registra a versão anterior.
- Ordem: esta mudança entra pela spec `decisor-no-site`, que já prevê o ADR dos pesos, ou depois dela. Não abre um segundo caminho para os pesos.

### A5
Duas formas possíveis (decisão AQ4):

| Opção | Como |
|---|---|
| A. Duas notas | Tipo novo `arquetipo` (nível abstrato, sem ferramenta) com slots por categoria e condição; a `stack` continua concreta e aponta para o arquétipo, com `instancias` nomeadas |
| B. Uma nota, preenchimento calculado | A `stack` guarda só o arquétipo; o site calcula as três faixas por slot a partir da categoria, dos destaques declarados pelas ferramentas e dos planos de preço |

Nas duas, o slot troca `obrigatorio: boolean` por `necessario: sempre | quando` com `quando: text` e `padroes` que justificam o slot.

## Decisões para o dono

- **AQ1. Onde mora o DDD estratégico.** Decidido em 2026-12-05: opção A (lote aprovado, D19), com revisão no PR. A: abordagem `ddd_estrategico` mais padrão `bounded_context` (proposta). B: só enriquecer a técnica `tec_ddd_estrategico`. Recomendação: A. A técnica é ficha de como fazer no fluxo; o conceito precisa de nota que padrões e stacks possam ligar, como já acontece com `ddd_tatico`.
- **AQ2. Antipadrão como tipo.** Decidido em 2026-12-05: D28, opção A (tipo `antipadrao`) sem depender de selos. A camada de conteúdo (sintoma, causa, consequência, saída, `corrigidoPor`) destrava A2 e A3 agora; só o componente de tela "a evitar" e a regra de alternativa ficam com a spec de selos. A frase "junto com a spec de selos" da recomendação abaixo não vale mais para o conteúdo. A: tipo `antipadrao` (recomendado). B: marca em `padrao`. Recomendação: A, junto com a spec de selos ("a evitar"), para que antipadrões, técnicas e ferramentas a evitar usem a mesma forma de alternativa.
- **AQ3. Decisor.** Decidido em 2026-12-05: opção A, aceita como direção (D19, grupo com recomendação e sem conflito), decidida dentro da spec `decisor-no-site`. Muda critérios e resultado visível do decisor: sinalizar no PR. A: reversibilidade como sexto critério, subdomínio como entrada com aviso, custo de saída como evidência (proposta). B: os três como critérios com nota. C: só o aviso de subdomínio, sem mexer nos pesos. Recomendação: A, decidido dentro da spec `decisor-no-site`.
- **AQ4. Stacks.** Decidido em 2026-12-05: D28, dividir. Já: separar arquétipo de preenchimento e trocar `obrigatorio` por `necessario` com `quando` (requisito A5, itens do slot e fontes do arquétipo), na opção B (uma nota). Espera a spec de selos (e a de preços): o preenchimento calculado das três faixas por slot, que lê destaques e preço. Enquanto isso, as faixas escolhidas à mão ficam como estão e não ganham nota nova. Muda o modelo de dados das stacks: sinalizar no PR. A: duas notas, arquétipo e stack. B: uma nota, preenchimento calculado pelo catálogo. Recomendação: B. Tira a lista de "mais barata" escolhida à mão, que contradiz a regra de que o preço é calculado pelos planos na mesma unidade (`.kiro/steering/conteudo-agnostico.md`, regra 5), e não dobra o número de notas. Os exemplos nomeados ficam em `instancias`. Se o dono quiser o arquétipo citável fora da stack (por exemplo, numa jornada), A.

## Tarefas

- [x] A0. Dono respondeu AQ1 a AQ4 em 2026-12-05 (D19 e D28). _Requirements A1, A2, A4, A5_
- [x] A1. `ddd_estrategico` e `bounded_context` com fonte relida e data; `anti_corruption_layer`, `tec_ddd_estrategico`, `mapa_de_contextos` e as subtarefas da feature ligados; `npm run ids:lock`. _Requirement A1_ **Feito em 2026-12-29.** As subtarefas `feat_spc_t3_st2` e `st3` chegam ao conceito pela técnica `tec_ddd_estrategico`, que elas já usam: o esquema do guia só aceita em `abordagens` as que ele mesmo declara.
- [x] A2. Esquema de antipadrão (forma da AQ2), renderizador e faceta, contrato de conteúdo atualizado. Self-test com nota plantada. _Requirement A2_ **Feito em 2026-12-29.** A nota inválida é testada no esquema (`tests/schema/fixtures.ts`), e o `smoke` abre a página.
- [x] A3. Seis antipadrões com fonte e data, ligados pelos padrões que os corrigem. _Requirement A2_ **Feito em 2026-12-29.**
- [x] A4. Campo `sinais` no `Padrao`, seção na página, e os 37 padrões sem `tradeoffs` completados; sinais nos padrões mais ligados pelos fluxos e stacks primeiro (ordem do `relatorio:editorial`). _Requirement A3_ **Feito em 2026-12-29.** Sinais em 53 padrões e `tradeoffs` em 13 controles de segurança. As outras 24 notas são ameaças e listas de risco (verme, injeção, OWASP): não têm "ganha e paga" e ficaram sem os dois campos (DT-42). Por isso o critério editorial ainda não cobra `sinais` da família inteira. Nenhum sinal traz número, porque nenhum veio de fonte.
- [ ] A5. Decisor: critério `reversibilidade`, `subdominio` com aviso, `custos.saida`, pesos e ADR, oráculo dos testes atualizado. Dentro ou depois da spec `decisor-no-site`. _Requirement A4_
- [x] A6a. Stacks, parte já liberada (D28): slot com `necessario` e `quando`, arquétipo separado, `api_transacional_eventos` primeiro, depois as outras 16; fontes do arquétipo nas 9 sem fonte. _Requirement A5_ **Feito em** 2026-12-30. Dos 158 slots, 69 são `sempre` e 89 dizem o sinal que os torna necessários; os padrões que justificam o slot entram em `padroes`. Pela opção B, a nota continua uma só, e as três faixas ficam como estão até a A6b. As 17 stacks têm fonte, 12 delas novas no catálogo, lidas nesta data. As condições são leitura editorial e seguem em rascunho até a revisão do arquiteto.
- [ ] A6b. Stacks, preenchimento das três faixas calculado pelo catálogo. Espera a spec de selos e a de preços (D28). _Requirement A5_
- [ ] A7. Cada tarefa com `npm run validate`, área tocada e smoke verdes. _Requirement A6_

A1 não depende de nada. A3 depende de A2. A5 depende de A1 (subdomínio) e da spec `decisor-no-site`. A2 e A3 não esperam a spec de selos (D28). A6a depende do lote 1 da spec `sessao-editorial` (correções de `api_transacional_eventos`); A6b depende das specs de preço e de selos.
