# Requirements: recomendação e selos

Estado: ativa. A fase 1 (selos fora da tela) saiu em 2026-12-07; o relatório, os critérios, a lista de revisores e a licença do radar, em 2026-12-29. As tarefas 2.3, 2.4, 3.2, 3.4 e 4.x voltam ao dono.

Aberta em 2026-12-05 a partir de D18 e D28 (`docs/registros/decisoes-do-dono-2026-12-05.md`) e da proposta de escopo em `docs/registros/visao-selos-e-superadas-2026-12-05.md`. Assume o escopo da spec `criterios-de-recomendacao`, que fica como insumo histórico (medições, tabela de critérios por tipo, opções 1 a 6). Paga a DT-13 (`docs/registros/dividas-tecnicas.md`).

## Objetivo

Hoje o kit mostra "Essencial", "Melhor custo-benefício" e "Qualidade máxima" quase sem critério. A D18 tirou esses selos da tela por enquanto. Esta spec faz quatro coisas, nesta ordem:

1. Esconde os selos na tela e mantém os dados, sem quebrar o catálogo, os fluxos, a API nem os testes.
2. Define critério por selo, com evidência, validade e papel que decide.
3. Cria a opinião negativa (D28): o que evitar e o que não é recomendado, com alternativa, fonte e data.
4. Define como agentes revisam as recomendações, como fontes externas entram e quando cada selo volta à tela.

## Diagnóstico (2026-12-05, worktree em `docs/specs-pos-avaliacao`)

### De onde vêm os dados

- Esquema: `lib/catalog/schema/destaques.ts`. Um destaque tem `categoria` ou `casoDeUso` (com `variacao` opcional), `nivel` (`essencial`, `custo-beneficio`, `qualidade-maxima`), `criterio` (texto livre, obrigatório) e `justificativa` opcional.
- Quem declara: ferramenta e modelo (front matter, `lib/catalog/schema/tools.ts`) e linha de tabela (`content/data/tabela/*.json`, `lib/catalog/schema/tabela.ts`).
- Validação: `tools/validate/checks/destaques.ts` (alvo existe, sem repetição, variação existe). O check lista os pendentes como aviso.
- Stacks: caminho separado. `slots[].maisBarata`, `custoBeneficio`, `qualidadeMaxima` em `lib/catalog/schema/stacks.ts` são listas escritas à mão (até 3 por faixa), fora do mecanismo de destaques.
- `maisBarata` em categoria não é destaque: `faixasDaCategoria` (`site/src/catalog/render/preco.ts`) calcula a partir dos planos de preço (`content/data/precos`).

### Quantos há (confirmado hoje)

Contei o front matter de `content/pt-BR` e `content/data/tabela/*.json` com um script de leitura (fora do repositório). `npm run relatorio:destaques` NÃO existe (nem script no `package.json` nem pasta em `tools/`), então a contagem abaixo não veio dele.

| Medida | Valor |
|---|---|
| Destaques no total | 3.579 |
| Com critério "não verificado" | 3.523 (98,4%) |
| Com critério escrito | 56 |
| Em categoria / em caso de uso | 1.207 / 2.372 |
| essencial / custo-benefício / qualidade-máxima | 278 / 1.670 / 1.631 |

Bate com a spec antiga (3.523 de 3.579). Os 1.670 e 1.631 somam categoria e caso de uso. Não verificado: a divisão por dono (ferramenta, linha de tabela, modelo) e a contagem de 24 categorias com critério, citadas na spec antiga e não refeitas.

### Onde os selos aparecem hoje (lido no código)

| # | Lugar | Código | O que mostra |
|---|---|---|---|
| 1 | Página da categoria e do caso de uso (modo notas) | `destaquesDe` em `site/src/catalog/render/notas.ts` | Blocos "essenciais", "custo-benefício", "qualidade máxima" com a lista de quem declarou; critério só se verificado |
| 2 | Página da stack | função `stack` em `notas.ts` | Colunas `maisBarata`, `custoBeneficio`, `qualidadeMaxima` por slot |
| 3 | Ilha do catálogo, página da categoria | `renderizar` e `cardDeRecomendacao` em `site/src/catalog/client/categorias.ts` | Três colunas de cards e a marca "★ Essencial" |
| 4 | Ilha do catálogo, lista da categoria | `organizar` em `site/src/catalog/client/lista.ts` | Usa as faixas para não repetir em "Demais ferramentas" |
| 5 | Ilha do catálogo, tela inicial | teste `tela inicial com essenciais` em `tests/catalog-app/island.test.ts` | Sem busca nem filtro mostra só os essenciais (comportamento coberto por teste; origem no código do cliente: não verificado) |
| 6 | Painel da tarefa nos fluxos | `escolhasDoCatalogo` em `site/src/flows/render/api.ts` | Até 3 ferramentas por categoria, tiradas das quatro faixas |
| 7 | API do catálogo | `FaixasDoCatalogoSchema` em `lib/catalog/api.ts`, montado em `site/src/catalog/render/catalog-api.ts`, contrato em `schema/api/catalog.v1.json` | `faixas` com `maisBarata`, `custoBeneficio`, `qualidadeMaxima`, `essenciais`; também alimenta `termosBusca` |
| 8 | Textos | `f.maisBarata`, `f.custoBeneficio`, `f.qualidadeMaxima`, `catalog.tier.*`, `catalog.essential` em `site/src/common/i18n/*.json`; chaves em `site/src/common/render/entity.ts` | Rótulos pt-BR e en |

Não é selo de recomendação e fica: `level.essencial` no checklist (nível de item de checklist, não recomendação de ferramenta), o decisor (`lib/flows/decisor.ts`, "recomendada" é resultado de matriz de decisão) e o selo de tipo do painel do ecossistema (`site/src/experience/ecosystem/painel.ts`).

### O que quebra ao esconder (efeitos lidos no código)

1. Esconder só o HTML da ilha deixa a categoria vazia: hoje as três colunas são o corpo da página da categoria (item 3). Sem elas e sem mudar `organizar`, a lista "Demais ferramentas" passa a receber tudo, o que é bom, mas a categoria muda de cara e precisa de desenho (Designer).
2. A tela inicial do catálogo mostra "só os essenciais" sem busca (item 5). Escondendo os essenciais sem trocar a regra, a tela inicial fica vazia.
3. O painel da tarefa dos fluxos (item 6) usa as faixas para escolher as 3 ferramentas. Sem faixas, a lista fica vazia ou precisa de outra regra neutra (por exemplo ordem alfabética ou por preço comparável). Efeito: muda o que o fluxo sugere.
4. A API (item 7) tem `faixas` no contrato v1. Remover o campo é quebra e exige v2 e duas versões publicadas (ADR 0005). Manter o campo vazio também é mudança de comportamento para consumidores (agentes, MCP): não verificado quem consome `faixas` fora do site.
5. `termosBusca` usa nomes das faixas: esconder só a tela mantém a busca achando por faixa, o que é aceitável; esvaziar o dado faria a busca perder termos.
6. Testes que dependem das faixas: `tests/site/catalog-api.test.ts` (linhas 74 a 83 e 150), `tests/catalog-app/island.test.ts` (tela inicial, recolhe o que não está nas faixas, separa guias), `tests/flow-app/modal-itens.test.ts` e `tests/browser/entradas-saidas.spec.ts` (uso exato: não verificado). Todos precisam ser lidos e ajustados na fase 1.
7. Stacks (item 2) mostram tiers escritos à mão. Esconder as colunas deixa a stack só com papel, categoria, obrigatório e lacuna, o que casa com a divisão de AQ4 (preenchimento calculado só depois).
8. O `validate` não depende da tela: segue verde se os dados ficam. O aviso do check `destaques` (DT-13) continua útil como medida de progresso.

### O que existe para "evitar"

Nada com opinião do kit. Notas conceituais têm `quando_evitar` (contexto), modelo tem `status: legado | descontinuado`, e a área de arquitetura propõe o tipo `antipadrao` (AQ2) e a de Tech Lead propõe `recomendacao_padrao` (TL-2). Detalhes em `.kiro/specs/criterios-de-recomendacao/requirements.md`.

### Fonte externa

A D18 cita o radar de tecnologia da ThoughtWorks. Na spec ele é chamado de "radar de tecnologia externo". O levantamento `referencias-e-concorrentes` o registra como "opinião clara: adotar, testar, evitar" e consultado em 2026-12-04. Licença, termos de uso, frequência de publicação e formato de dados: NÃO VERIFICADOS. Nada do radar externo é copiado, importado nem citado em conteúdo até a verificação (requisito 8).

## Requisitos

### 1. Esconder os selos mantendo os dados
- THE site SHALL NOT mostrar, em nenhum dos lugares 1 a 6 da tabela de diagnóstico, rótulo de selo de recomendação ("Essencial", "Melhor custo-benefício", "Qualidade máxima", "Opções mais baratas" como faixa de recomendação) nem a marca "★ Essencial".
- THE front matter, `content/data/tabela`, `slots` das stacks e `content/data/precos` SHALL permanecer sem alteração de dado; `git diff --stat` da fase 1 SHALL NOT tocar `content/`.
- THE `npm run validate`, `npm run build` e `npm run smoke` SHALL continuar verdes.
- THE campos de `faixas` na API v1 SHALL continuar publicados e válidos contra `schema/api/catalog.v1.json`, até a decisão 3 de "Decisões para o dono"; qualquer mudança de formato SHALL seguir o ADR 0005 (nova versão, duas publicadas).
- WHEN o selo for escondido THE tela inicial do catálogo, a lista da categoria e o painel da tarefa SHALL continuar mostrando conteúdo (nenhuma tela vazia), por regra neutra declarada no design.
- THE esconder SHALL ser controlado por um único ponto (constante ou flag de build), para a volta de cada selo ser uma mudança pequena (requisito 9).
- THE testes que afirmavam o selo SHALL ser reescritos para afirmar a ausência na tela e a presença no dado/API, na mesma área do mapa `tests/areas.ts`.

### 2. Relatório de destaques
- THE kit SHALL ter `npm run relatorio:destaques` (texto e `--json`) que conta destaques por alvo, nível, dono, estado (verificado, vencido, não verificado) e critério, e lista os itens marcados como evitar.
- THE primeira saída SHALL bater com a tabela "Quantos há" (3.579, 3.523, 56), ou o requisito falha.
- THE relatório SHALL ordenar as categorias pelo uso nos fluxos (`categoria_catalogo` em `content/guide/catalogos/ferramentas.yaml`) e mostrar quantas faixas ficam vazias se só o verificado voltar.

### 3. Critério por selo
- THE critérios SHALL morar num catálogo único (`content/data/recomendacao/criterios.yaml`), cada um com `id`, `selo`, `tipos`, `regra` verificável, `evidencias_minimas`, `validade_dias` e `papel_padrao` (id de `content/guide/catalogos/papeis.yaml`).
- THE texto do critério SHALL ser agnóstico (sem ferramenta, empresa nem versão), conforme `.kiro/steering/conteudo-agnostico.md`.
- THE destaque SHALL citar o critério pelo id e trazer a evidência: tipo, fonte (URL), data da leitura, valor lido e origem (`independente`, `fornecedor`, `comunidade`).
- THE critério de qualidade SHALL exigir ao menos uma evidência `independente`. Avaliação de marketplace, estrelas de repositório e menção em rede social SHALL NOT contar como evidência, só como sinal no relatório.
- WHEN a evidência mais antiga passar de `validade_dias` THE destaque SHALL ficar "vencido" e sair da lista de elegíveis para voltar à tela.
- Hipóteses herdadas, a confirmar pelo dono: modelo nunca "Essencial" (criterios 3, opção A); "Melhor custo-benefício" usa preço comparável na mesma unidade e período (spec `precos-revisao-dos-mecanismos`), sem digitação do preço; margem de empate de "Qualidade máxima" declarada por benchmark (criterios 5, opção A) só se o selo de qualidade continuar (decisão 5).
- THE rótulo "menor preço" SHALL ser tratado aqui apenas como lista de preço comparável, sem selo (proposta de 2.5 do registro de superadas); a regra de unidade e período fica em `precos-revisao-dos-mecanismos`.

### 4. Opinião negativa (D28)
- THE kit SHALL manter a opinião negativa: ferramentas, técnicas e padrões podem ser marcados como não recomendados, porque nascem antes de alternativas melhores existirem.
- THE forma SHALL ser a escolhida na decisão 1 de "Decisões para o dono" (dois níveis, quatro anéis ou outra) e o vocabulário SHALL ter definição de uma linha por valor, em pt-BR e en.
- THE marca negativa SHALL trazer: critério (id), alternativa (nota existente ou "sem alternativa conhecida"), fonte e data, e o que mudou desde que o item foi recomendado, quando houver.
- THE validação SHALL falhar quando um item marcado negativamente aparecer com selo positivo (destaque) na mesma categoria.
- THE marca negativa SHALL aplicar-se a ferramenta, modelo, técnica e padrão; o esquema do tipo `antipadrao` (AQ2) fica em `areas/arquitetura.md`, e esta spec só define como a alternativa é referenciada (reuso do campo `corrigidoPor`).
- THE texto abstrato (técnica, padrão) SHALL permanecer agnóstico: a marca negativa de conteúdo abstrato cita critério e alternativa conceitual, nunca ferramenta ou versão.
- WHILE os selos positivos estiverem escondidos THE marca negativa de uma categoria SHALL poder voltar antes deles, depois da revisão por agente com critério, alternativa, fonte e data (decisão do dono em 2026-12-05, D40).

### 5. Agentes revisores e registro da revisão
- THE spec SHALL nomear os papéis que revisam recomendações, lidos de `atuacao_de_agente` em `content/guide/catalogos/papeis.yaml`: só papéis com `execucao` editam; `apoio` só propõe. Lista inicial proposta na decisão 2.
- THE ordem de revisão SHALL seguir o uso nos fluxos (saída do relatório do requisito 2), começando pelas categorias mais usadas.
- THE revisão SHALL ser registrada no próprio destaque: campos `revisado_por` (id de papel, nunca nome de pessoa), `revisado_em` (data) e `decisao` (`confirmado`, `rebaixado`, `removido`, `marcado-negativo`), mais o critério citado. O histórico completo fica no git.
- THE agente SHALL propor em lote por categoria; o dono aprova pelo merge (D19). Mudança de esquema ou de comportamento visível volta ao dono uma a uma.
- THE revisão SHALL citar só fonte lida e datada; o que não foi confirmado fica "não verificado" (regra de "Dados com fonte e data" do `AGENTS.md`).

### 6. Fonte externa
- THE spec SHALL definir fonte externa de opinião como publicação de terceiros que classifica o que é adotado e o que não é, com método declarado e data.
- THE uso SHALL ser uma destas formas, a decidir (decisão 5): (a) sinal no relatório, sem aparecer na tela; (b) evidência `independente` que sustenta um critério; (c) anel exibido.
- THE licença e os termos de uso de cada fonte SHALL ser lidos antes de qualquer cópia de classificação. Radar de tecnologia externo, lido em 2026-12-29: todos os direitos reservados, então o uso é só link e sinal (`docs/registros/pesquisas/licenca-do-radar-externo.md`).
- THE citação SHALL trazer fonte, edição e data de leitura. Classificação de fonte externa SHALL NOT ser copiada em massa para o dado do kit enquanto a licença não estiver verificada.
- THE radar externo SHALL NOT ser a única evidência de um selo (a fonte pode divergir do critério do kit e mudar de edição).

### 7. Relação com as outras specs
- THE selo de curadoria (Rascunho ou Curado, D16) SHALL ficar na `sessao-editorial`; esta spec reaproveita o componente e não o redefine.
- THE regra de unidade e período do preço, faixa de preço e freemium SHALL ficar em `precos-revisao-dos-mecanismos`; esta spec consome o preço comparável.
- THE esquema e o conteúdo dos antipadrões SHALL ficar em `areas/arquitetura.md` (AQ2). AQ4: o preenchimento calculado das faixas `custoBeneficio` e `qualidadeMaxima` das stacks espera os critérios desta spec; `maisBarata` calculada segue os preços.
- THE campo `recomendacao_padrao` das técnicas (TL-2) e a comparação de modelos (IA-1, IA-2) SHALL usar o mesmo formato de evidência definido aqui.
- THE spec `criterios-de-recomendacao` SHALL ser marcada como superada por esta quando as tarefas 2.x estiverem concluídas (ajuste fora desta spec).

### 8. Licença e dados pessoais
- THE conteúdo novo SHALL ser CC BY 4.0, o código MIT com cabeçalho SPDX, o texto sem travessões nem emojis, sem dados pessoais nem caminhos absolutos locais.

### 9. Critério para voltar à tela
- THE cada selo (e a marca negativa) SHALL voltar à tela só por categoria, e só quando: (a) todos os destaques daquele selo na categoria citam critério do catálogo; (b) cada um tem evidência dentro da validade; (c) foi revisado por agente revisor e aprovado no merge; (d) a categoria tem pelo menos 2 itens elegíveis no selo, senão o selo não aparece (um único item vira "o único", não "o melhor").
- THE meta de cobertura global para religar o selo na tela inicial do catálogo SHALL ser proposta na decisão 6. Valor: NÃO VERIFICADO, sem base medida hoje (hoje 56 de 3.579).
- THE religar SHALL ser mudança de uma linha no ponto único do requisito 1 mais lista de categorias liberadas, com teste.

## Decisões para o dono

Todas mudam esquema ou comportamento visível, então voltam ao dono uma a uma (D19).

### 1. Forma da opinião negativa (pergunta central, D28)
- **Decidido em 2026-12-05 (D35): opção C**, eixo positivo e eixo negativo separados, com o negativo em dois valores (`cautela` e `evitar`) e o campo `posicao` com lista fechada, para acrescentar `testar` e `avaliar` depois sem migração. As demais opções ficam como histórico.
- A. Dois níveis: `cautela` e `evitar`. Simples, cabe no esquema, sem acompanhar experimentos.
- B. Quatro anéis estilo radar: `adotar`, `testar`, `avaliar`, `evitar`. Simétrico e casa com a fonte externa, mas os anéis do meio exigem evidência de experimento que o kit não tem e substituem o vocabulário dos selos.
- C. Eixo positivo e eixo negativo separados, com negativo em dois valores.
- D. `evitar` com texto livre. Rejeitada: repete o problema atual.
- Recomendação: C com o vocabulário negativo de A, e o campo `posicao` com lista fechada, para acrescentar `testar` e `avaliar` depois sem migração. Motivo: atende D28 agora e não depende de licença não verificada.

### 2. Quais agentes revisam primeiro
- **Decidido em 2026-12-05 (D39):** opção A, revisão em piloto de 3 categorias. Marca negativa exige critério verificável, igual ao selo positivo (D39).
- A. Os da tabela do design (um por domínio), em lote piloto de 2 ou 3 categorias.
- B. Só `seguranca` e `devops`, as áreas de maior risco de recomendar mal.
- C. Todos de uma vez.
- Recomendação: A, limitado ao piloto, ampliado só depois de um lote aprovado.

### 3. O que fazer com `faixas` na API v1
- **Decidido em 2026-12-05 (D41): opção A.** O campo `faixas` continua na API v1 na fase 1, com ressalva na documentação da API de que ainda não tem critério verificado. Rever depois da decisão sobre a fonte externa.
- A. Manter como está. B. Publicar vazio. C. Criar `catalog.v2` sem o campo.
- Recomendação: A na fase 1 (a D18 é sobre a tela); revisar depois da decisão 5.

### 4. A opinião negativa volta à tela antes dos selos positivos?
- **Decidido em 2026-12-05 (D40): opção B.** A marca negativa volta primeiro, por categoria, depois que um agente revisar o critério, com critério, alternativa, fonte e data. Nunca em lote automático.
- A. Segue o mesmo regime (escondida até o critério de volta). B. Volta primeiro, quando tiver critério e alternativa.
- Recomendação: B por categoria, depois que o critério for revisado: a marca negativa só aparece com critério, alternativa, fonte e data, o que já cumpre o que o selo positivo ainda não cumpre. Contra: a D18 trata de selos de recomendação e o dono pode preferir esperar tudo.

### 5. Como a fonte externa entra
- **Decidido em 2026-12-05 (D42): A agora e B depois.** A fonte externa entra como sinal no relatório de destaques. Depois que a licença e a forma de uso forem verificadas, passa a ser evidência independente dentro de um critério. O anel exibido na tela (C) fica fora do escopo.
- A. Sinal no relatório. B. Evidência independente. C. Anel exibido.
- Recomendação: A agora, B depois da licença verificada, C fora do escopo.

### 6. Meta de cobertura para religar um selo
- **Decidido em 2026-12-05 (D43): A com B, meta inicial de 33%.** Selo volta por categoria quando os destaques dela tiverem critério verificado (A). A tela inicial do catálogo volta quando a meta de 33% for atingida (B). **Base corrigida pelo dono: os 33% são sobre todas as categorias, e não sobre 8 categorias completas.** A cobertura se espalha pelo catálogo inteiro. Ponto de design a fechar: medir como 33% dos destaques de cada categoria, ou 33% dos 3.579 destaques no total (cerca de 1.180).
- Hoje 56 de 3.579 têm critério escrito (1,6%).
- A. Por categoria, sem meta global (só o requisito 9). B. Meta global, por exemplo metade das 24 categorias mais usadas verificadas. C. Todas.
- Recomendação: A, com B como porta para religar a tela inicial. O número da meta é NÃO VERIFICADO: o dono define, sem base medida.

### 7. `validate` falha ou avisa para destaque sem critério verificado?
- A. Só aviso (hoje). B. Erro para destaque novo, aviso para o legado. C. Erro para todos.
- Recomendação: B depois da fase 2.
- **Decidido em 2026-12-05 (D44): B.** Erro só para destaque novo, aviso para o legado (3.523 sem critério). A data de corte marca os existentes. Depois de religar a tela inicial (33%, D43), uma rodada de classificação leva a meta para pelo menos 66%, registrada como dívida técnica (DT-13). Os mecanismos de frescor e de preços (DT-21) podem disparar a análise do selo das ferramentas, ou um mecanismo próprio roda uma vez por semana, de forma contínua. Escolha entre os dois: a definir no design.

### 8. O que o painel da tarefa mostra sem selo
- A. Só o link para a categoria. B. Nada.
- **Decidido em 2026-12-05 (D45): A.** O painel não lista ferramentas com selo. Manda um link para a categoria, onde a pessoa vê a lista completa, e não carrega recomendação sem critério. Isso substitui a regra neutra do requisito 1 para o painel.

## Fora do escopo

- Selo de curadoria "Rascunho ou Curado" (D16): `sessao-editorial`.
- Regra de unidade e período do preço, faixa de preço e freemium: `precos-revisao-dos-mecanismos`.
- Esquema e conteúdo dos antipadrões (AQ2) e a estrutura das stacks (AQ4, pedaço sem faixas qualitativas): `areas/arquitetura.md`.
- Campo `recomendacao_padrao` das técnicas (TL-2) e comparação de modelos e latência (IA-1, IA-2).
- Matriz de decisão e decisor (`lib/flows/decisor.ts`, `decisor-no-site`).
- Nível de item de checklist (`level.essencial`) e selo de tipo do painel do ecossistema.
- Copiar ou importar classificação de fonte externa (licença não verificada).
- Apagar destaques ou dados de stacks.
- Mudar o PR #152 (D14) e `porte` nos selos: não lido, não verificado.
