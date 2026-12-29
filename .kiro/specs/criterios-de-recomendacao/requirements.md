# Requirements: critérios de recomendação

Estado: superada em 2026-12-29 por `recomendacao-e-selos`, que assumiu o escopo (D18, D28). As medições e as opções daqui ficam como insumo.

> Escopo transferido em 2026-12-05 (D18, D28): os selos de recomendação saem da tela por enquanto e o tema passa à spec dedicada de selos, `recomendacao-e-selos`. Ela trata os critérios, a opinião negativa (o que evitar e o que não é recomendado, com anéis estilo radar), os agentes revisores e as fontes externas que mapeiam o que foi usado e o que não foi (por exemplo o Radar da ThoughtWorks). Esta spec fica como insumo, sem apagar o conteúdo: requisitos, medições e opções valem como histórico até a spec de selos assumir. Os requisitos 3, 4, 6 e 7 e as tarefas de tela (5 a 9) ficam suspensos até lá; o selo de estado de curadoria (D16) segue na spec `sessao-editorial`.

Aberta em 2026-12-04 a partir da avaliação holística por papel (`docs/registros/reviews/avaliacao-holistica-por-papel.md`, problema 5 e item 7 da direção do dono): "spec para os argumentos e critérios de 'qualidade máxima', e também ferramentas, conceitos e técnicas a evitar, com critério e alternativa". Paga a DT-13 (`docs/registros/dividas-tecnicas.md`).

## Objetivo

Hoje o kit recomenda sem dizer por quê. As faixas "Essencial", "Melhor custo-benefício" e "Qualidade máxima" aparecem na página da categoria, no modal do catálogo, no painel da tarefa e nas stacks, e quase nenhuma tem critério. Esta spec faz quatro coisas:

1. Define critérios verificáveis por faixa e por tipo de item, com a evidência que conta, quem decide, a validade e a revisão.
2. Tira da tela a recomendação que não tem critério verificado, sem perder o dado.
3. Cria o lado negativo da opinião: o que o kit manda evitar, sempre com critério, alternativa, fonte e data.
4. Revisa os destaques existentes em lotes, pela ordem de uso nos fluxos.

## Situação medida (2026-12-04, worktree em `docs/specs-pos-avaliacao`)

Contado com `npm run validate` (check `destaques`) e com um script de leitura do front matter e de `content/data/tabela/*.json`.

### Destaques declarados

| Alvo | Total | Critério "não verificado" | Com critério escrito |
|---|---|---|---|
| Categoria | 1.207 | 1.151 | 56 |
| Caso de uso (e variação) | 2.372 | 2.372 | 0 |
| Total | 3.579 | 3.523 (98,4%) | 56 |

- O registro cita "602 de 627": era a contagem da época, só de ferramentas com nota apontando para categoria. Hoje o validate conta 3.579.
- Por nível, nas categorias: essencial 278 (261 sem critério), custo-benefício 473 (448), qualidade máxima 456 (442).
- Por dono: ferramenta 1.651, linha de tabela 1.774, modelo 154.
- 170 categorias têm algum destaque; só 24 têm ao menos um com critério escrito. A mediana é 3 itens por faixa, e 25 faixas passam de 3 (máximo 6, em `framework_agentes` e `geracao_video`).
- Os 56 "verificados" descrevem o item, não a escolha. Exemplos reais: "licença Apache-2.0 lida em 2026-12-02", "Plus a US$ 20 por mês, preço lido em 2026-12-02". Nenhum diz por que o item é melhor que os outros da categoria.
- Os 2.372 destaques de caso de uso vieram das faixas antigas (`faixasPadrao` e variações) na spec `revisao-editorial-agnostica`, com critério "não verificado" desde a migração.

### Onde as faixas aparecem

| Lugar | Código | Mostra o critério? |
|---|---|---|
| Página da categoria e do caso de uso | `destaquesDe` em `site/src/catalog/render/notas.ts` | Só quando verificado; "não verificado" fica oculto (decisão de 2026-12-01) |
| Modal e colunas do catálogo | `faixasDaCategoria` em `site/src/catalog/render/preco.ts`, `cardDeRecomendacao` em `site/src/catalog/client/categorias.ts` | Não. O card mostra nome, "Essencial", preço e resumo |
| Painel da tarefa nos fluxos | `escolhasDoCatalogo` em `site/src/flows/render/api.ts` (até 3 ferramentas por categoria, das faixas) | Não |
| Stacks (17 notas, 149 slots) | `slots[].maisBarata`, `custoBeneficio`, `qualidadeMaxima` em `lib/catalog/schema/stacks.ts` | Não. São 504 escolhas à mão (187, 182 e 135), fora do mecanismo de destaques |
| API do catálogo | `FaixasDoCatalogoSchema` em `lib/catalog/api.ts` | Não há campo para critério |

O efeito: a pessoa vê "Qualidade máxima" no card e no painel, sem saber que ninguém conferiu.

### O que existe para "evitar"

- Notas conceituais têm `quando_evitar` (orientação de contexto, não opinião do kit).
- `modelo.status` aceita `legado` e `descontinuado` (12 modelos `legado`). Ferramenta não tem estado de ciclo de vida.
- Nenhum tipo tem um campo "a evitar" com alternativa. A área de arquitetura (`lacunas-por-papel/areas/arquitetura.md`, AQ2) propõe o tipo `antipadrao`, e a do Tech Lead (TL-2) propõe `recomendacao_padrao` nas técnicas. As duas esperam esta spec para a forma da alternativa.

## Requisitos

### 1. Relatório de destaques
- THE kit SHALL ter `npm run relatorio:destaques`, com saída em texto e `--json`, que conta os destaques por alvo, nível, tipo do dono, estado (verificado, vencido, não verificado) e critério, e lista os itens marcados para evitar.
- THE relatório SHALL ordenar as categorias pelo uso nos fluxos (`categoria_catalogo` em `content/guide/catalogos/ferramentas.yaml` e as subtarefas que citam a categoria de ferramenta) e mostrar, por categoria, quantas faixas ficam vazias se só o verificado aparecer.
- THE primeira saída SHALL bater com a tabela "Situação medida".

### 2. Catálogo de critérios
- THE critérios SHALL morar num catálogo único (`content/data/recomendacao/criterios.yaml`), cada um com `id`, `nivel`, `tipos` em que vale, `regra` (texto curto e verificável), `evidencias_minimas` (tipos e quantidade), `validade_dias` e `papel_padrao`.
- THE texto do critério SHALL ser agnóstico: não cita ferramenta, empresa nem versão.
- THE documentação para quem cura (`docs/operacao/criterios-de-recomendacao.md`) SHALL explicar cada critério com um exemplo, e o check SHALL citar o critério pelo id.

### 3. Destaque com evidência
- THE destaque SHALL citar um critério do catálogo pelo id e trazer as evidências que o critério exige: tipo, fonte (URL), data da leitura, valor lido e origem (`independente`, `fornecedor` ou `comunidade`).
- THE destaque SHALL registrar o papel que decidiu (id de `content/guide/catalogos/papeis.yaml`, nunca nome de pessoa) e a data da decisão.
- THE evidência de origem `fornecedor` ou `comunidade` SHALL valer só como complemento: todo critério de qualidade exige ao menos uma evidência `independente`.
- THE avaliação de marketplace, estrelas de repositório e menções em rede social SHALL NOT contar como evidência de selo. Podem entrar no relatório como sinal (levantamento `referencias-e-concorrentes`, itens 43 e 44).
- WHEN a evidência mais antiga passar de `validade_dias` THE destaque SHALL ficar "vencido": sai da tela como o não verificado (requisito 6) e aparece no relatório.

### 4. Critérios por faixa e por tipo
- THE "Essencial" SHALL significar "a categoria quase nunca se faz sem ele": adoção ampla medida por pesquisa pública com método e amostra declarados, ou papel de implementação de referência de um padrão aberto. Exige também manutenção ativa (versão publicada nos últimos 12 meses e sem aviso de fim de vida).
- THE "Melhor custo-benefício" SHALL combinar duas condições: passar no piso de qualidade da categoria (requisito 4.5) e ter preço na mesma medida e período dos demais (regra da spec `precos-revisao-dos-mecanismos`) igual ou abaixo da mediana da categoria. O preço vem dos planos em `content/data/precos`; a pessoa curadora não digita o preço no destaque.
- THE "Qualidade máxima" SHALL exigir o melhor resultado, ou empate dentro da margem declarada, em avaliação independente comparável entre os itens da categoria. Preço não entra.
- THE critérios por tipo SHALL ser:

| Tipo | Essencial | Custo-benefício | Qualidade máxima |
|---|---|---|---|
| Ferramenta e linha de tabela | Adoção (pesquisa com método) ou referência de padrão aberto; manutenção ativa | Piso de qualidade e preço na mesma unidade até a mediana | Avaliação independente comparável, ou cobertura completa das funcionalidades obrigatórias da categoria com maturidade (2 anos ou mais de versões estáveis) e postura de segurança publicada |
| Modelo | Não se aplica (decisão 3) | Resultado independente no caso de uso dentro da margem do melhor e preço por milhão de tokens até a mediana dos que passam | Entre os primeiros em ao menos dois benchmarks independentes do caso de uso, com saturação diferente de `alta` e data dentro da validade |
| Padrão, técnica e abordagem | Não recebem faixa. A opinião positiva é a `recomendacao_padrao` (TL-2) e a negativa é "a evitar" (requisito 7) | | |

- THE piso de qualidade da categoria SHALL ser uma lista curta de funcionalidades obrigatórias, escrita na nota da categoria (agnóstica), que a ferramenta comprova com evidência (documentação oficial com data basta para funcionalidade; não basta para qualidade).
- THE faixa SHALL ter no máximo 3 itens por alvo. WHEN mais itens cumprirem o critério THE desempate SHALL estar escrito no critério (por exemplo, o melhor valor medido), nunca por escolha livre.
- THE "Mais barata" SHALL continuar calculada pelos planos e SHALL ser apresentada como lista de preço, não como selo (regra das faixas da spec `correcoes-da-avaliacao`, D27).

### 5. Quem decide e quando revisar
- THE papel que decide o destaque de uma categoria SHALL ser o responsável mais frequente nas subtarefas que usam a categoria nos fluxos. Categoria sem uso nos fluxos usa o `papel_padrao` do critério. O agente do papel propõe com as evidências; o dono aprova pelo merge, como nos lotes da spec `sessao-editorial`.
- THE validade padrão SHALL ser: preço 180 dias (alinhado ao `precos:frescor`), benchmark de modelo 180 dias, adoção e maturidade 365 dias, licença 365 dias. O catálogo de critérios pode encurtar, nunca alongar sem motivo escrito.
- THE `precos:fila` SHALL incluir os destaques que vencem nos próximos 30 dias.

### 6. O que acontece com o destaque sem critério verificado
- THE faixa (categoria, caso de uso, modal do catálogo, painel da tarefa, stack e API) SHALL mostrar só destaques verificados e dentro da validade (decisão 1).
- THE item cujo destaque saiu da faixa SHALL continuar visível na lista neutra de quem declara a categoria, sem selo.
- WHEN uma faixa ficar vazia THE site SHALL dizer isso em texto ("Sem recomendação verificada nesta faixa") e apontar a lista neutra.
- THE destaque verificado SHALL mostrar, junto ao selo, o porquê: o nome do critério, a evidência principal e "Verificado em <data>", em texto e não só cor (WCAG 1.4.1), com o mesmo componente de selo da spec `sessao-editorial` ("Curado em <data>", D16).
- THE painel da tarefa SHALL escolher primeiro ferramentas com destaque verificado; sem nenhuma, SHALL mostrar a categoria com o link para o catálogo e a frase de faixa vazia, em vez de 3 nomes sem critério.
- THE API do catálogo SHALL trazer em cada opção de faixa `criterio`, `verificadoEm` e `evidencia` (campos novos e opcionais, compatíveis com a v1 do ADR 0005).

### 7. A evitar
- THE kit SHALL permitir marcar como "a evitar" ferramenta, linha de tabela, modelo, técnica e abordagem, com:
  - `nivel`: `cautela` (use só na condição escrita) ou `evitar` (não comece com isso) (decisão 4);
  - `criterio`: id do catálogo de critérios (requisito 7.2);
  - `quando`: o escopo, em texto (em geral, ou só num contexto);
  - `alternativas`: ao menos um link para item existente que resolve o mesmo problema. Sem alternativa, `semAlternativa` com o motivo;
  - `evidencias`, com fonte e data, e `desde` (data da decisão), papel que decidiu e validade.
- THE critérios de "a evitar" SHALL ser: fim de vida ou sem manutenção (anúncio oficial, repositório arquivado, ou sem versão há 18 meses); risco de segurança sem correção (vulnerabilidade crítica sem correção publicada, ou listada como explorada ativamente em catálogo público); mudança de licença que restringe o uso descrito no kit; substituição com evidência (a alternativa cobre o mesmo com menos custo ou risco, medido); prática com dano documentado em fonte.
- THE conceito abstrato a evitar (antipadrão) SHALL ser nota própria do tipo que a área de arquitetura definir (AQ2), com `corrigidoPor` no lugar de `alternativas`. As duas formas SHALL usar o mesmo componente na tela.
- THE alternativa de item abstrato SHALL ser abstrata (técnica aponta para técnica, padrão ou abordagem), seguindo `.kiro/steering/conteudo-agnostico.md`. A de item concreto pode ser concreta ou um padrão.
- THE item marcado SHALL aparecer:
  - na própria página, no topo, com o nível, o motivo, a alternativa e a data;
  - no catálogo, com selo no card e a faceta "Recomendação" (`cautela`, `evitar`);
  - na página da categoria, numa seção "A evitar nesta categoria", depois das faixas;
  - no painel da tarefa, nunca entre as escolhas; se a subtarefa usa técnica marcada, a técnica aparece com o selo e a alternativa;
  - na API (`index.json` e catálogo), em campo novo e opcional.
- THE `validate` SHALL falhar quando: um item marcado `evitar` tem destaque na mesma categoria ou caso de uso; uma stack põe item marcado `evitar` num slot; uma subtarefa marca como `obrigatoria` uma técnica marcada `evitar`; a alternativa não existe ou também está marcada `evitar`.
- THE modelo com `status: descontinuado` SHALL ser tratado como `evitar` com critério de fim de vida sem precisar de marcação própria, e o `legado` SHALL exigir decisão (cautela ou nada) no lote dos modelos.

### 8. Revisão em lotes e catraca
- THE revisão SHALL andar em lotes de até 60 destaques, por ordem do relatório (categorias mais usadas nos fluxos primeiro), cada lote num PR com o papel revisor e a lista do que foi verificado, rebaixado ou apagado.
- THE lista de destaques "não verificado" SHALL ficar congelada num arquivo de pendências que só pode diminuir: destaque novo sem critério verificado falha no `validate`.
- WHEN a pendência zerar THE aviso da DT-13 SHALL virar erro, e a DT-13 SHALL ir para "Pagas".

### 9. Regras comuns
- THE cada grupo de requisitos SHALL entrar com `npm run validate`, a suíte da área tocada e o smoke verdes.
- THE `validate -- --self-test` SHALL ter um caso por regra nova, com conteúdo plantado que falha.
- THE dados de evidência SHALL seguir "dados com fonte e data" (`AGENTS.md`). O que não foi confirmado fica "não verificado" e não vira selo.

## Decisões para o dono

Estado em 2026-12-05: as decisões 1, 3 e 5 estão adiadas para a spec de selos (D28), a 4 está decidida no princípio (D28) com a forma adiada, e as 2 e 6 seguem como direção aceita em lote (D19). O histórico das opções fica.

1. **Destaque sem critério verificado na tela.**
   - Adiado para a spec de selos (D28). Com D18 os selos já saem da tela; a opção A segue como proposta de entrada para a spec dedicada.
   - A. Sai da faixa e fica na lista neutra da categoria, sem selo. A faixa vazia diz isso em texto.
   - B. Fica na faixa com o rótulo "Indicação sem critério verificado".
   - C. Apagar os destaques sem critério.
   - Recomendação: A. Com B, 98% dos selos carregariam o mesmo aviso e o selo perde o sentido; com C, perde-se a pista de onde revisar. Efeito medido: hoje só 24 das 170 categorias teriam alguma faixa preenchida.
2. **Os 2.372 destaques de caso de uso.**
   - Direção aceita em lote (D19), opção B (apagar os 2.372 destaques de caso de uso, reversível pelo git). Dado fora da tela por D18; a execução fica sob revisão do dono no PR.
   - A. Mantê-los no arquivo, fora da tela, e revisá-los nos lotes.
   - B. Apagá-los num PR só, e recriar por caso de uso apenas o que for verificado.
   - Recomendação: B. Nenhum tem critério, vieram de uma migração mecânica e repetem por variação o que a categoria já responde. Revisar 2.372 itens custaria cerca de 40 lotes de 60. O histórico do git guarda a lista.
3. **Modelo pode ser "Essencial"?**
   - Adiado para a spec de selos (D28). A recomendação A fica como proposta de entrada.
   - A. Não: modelos trocam de geração em meses, e "essencial" é para o que a categoria não dispensa.
   - B. Sim, com o mesmo critério de adoção das ferramentas.
   - Recomendação: A. Os 20 destaques de modelo em categoria incluem "essencial" sem critério, e não há pesquisa de adoção por modelo com método publicada que o kit possa citar (não verificado).
4. **Forma da opinião negativa.**
   - Decidido em 2026-12-05 (D28) no princípio: o kit mantém a visão do que evitar e do que não é recomendado (opinião negativa), porque ferramentas, técnicas e padrões nasceram antes de alternativas melhores. A forma (quatro anéis estilo radar, `cautela`, `evitar`) e o esquema ficam para a spec de selos. As opções A, B e C ficam como histórico.
   - A. Dois níveis: `cautela` e `evitar`.
   - B. Só `evitar`.
   - C. Quatro anéis (adotar, experimentar, avaliar, cautela), como o radar de tecnologia do levantamento (`referencias-e-concorrentes`, item 12).
   - Recomendação: A. O lado positivo já tem as faixas e a `recomendacao_padrao` (TL-2). O kit não acompanha experimentos de times, então "experimentar" e "avaliar" não teriam evidência. `cautela` cobre o "use só se".
5. **Margem de empate em "Qualidade máxima".**
   - Adiado para a spec de selos (D28). A recomendação A fica como proposta de entrada.
   - A. Margem fixa por benchmark, escrita na nota do benchmark (por exemplo, o intervalo publicado pelo mantenedor).
   - B. Sem margem: só o primeiro.
   - Recomendação: A. Diferenças de 1 ponto em benchmark saturado não separam qualidade; sem margem o selo muda a cada publicação.
6. **Número de medição independente de terceiros.**
   - Direção aceita em lote (D19), opção A depois de ler a licença de cada fonte; até lá, B (só o link).
   - A. Republicar o número com fonte e data, se a licença do site de medição permitir.
   - B. Só o link, sem o número.
   - Recomendação: A depois de ler a licença de cada fonte; até lá, B. A licença do site de medição independente do levantamento (item 45) está "não verificado".

## Fora do escopo

- Regra das faixas de preço e de freemium: spec `precos-revisao-dos-mecanismos`. Esta spec só consome o preço comparável.
- Esquema e notas de antipadrão: área de arquitetura (`lacunas-por-papel/areas/arquitetura.md`, A2). Esta spec define o componente de tela e a regra de alternativa que ele usa.
- Campo `recomendacao_padrao` das técnicas (TL-2): área do Tech Lead. Usa o mesmo formato de evidência.
- Preenchimento das stacks: área de arquitetura (AQ4). Na opção B de lá, os slots passam a ler os destaques verificados daqui.
- Estado editorial das notas conceituais: spec `sessao-editorial`.
- Comparação de modelos lado a lado e medição de latência: área de IA (`lacunas-por-papel/areas/ia.md`). Os critérios de modelo desta spec leem os resultados de benchmark que ela estrutura.
