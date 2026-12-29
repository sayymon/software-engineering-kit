# Implementation Plan

## Tasks

### Fase 1: esconder os selos mantendo os dados (executável já, sem esperar as decisões 1 a 7, exceto a 3 e a regra neutra)
- [x] 1.1 Confirmar com o dono a opção para a API (decisão 3) e a regra neutra do painel da tarefa (decisão 2 do design). Enquanto isso, trabalhar com a opção A. _Requirement 1_
- [x] 1.2 Criar o interruptor `selosVisiveis` em `lib/catalog/` (sempre falso) e conferir `npm run deps`. _Requirement 1_
- [x] 1.3 Render de notas: `destaquesDe` (categoria e caso de uso) e tiers da `stack` deixam de desenhar os selos. _Requirement 1_
- [x] 1.4 Ilha do catálogo: tirar as três colunas e a marca de essencial em `categorias.ts`, ajustar `organizar` em `lista.ts` e a tela inicial (regra neutra). Designer valida a categoria sem colunas. _Requirement 1_
- [x] 1.5 Fluxos: trocar `escolhasDoCatalogo` em `site/src/flows/render/api.ts` pela regra neutra. _Requirement 1_
- [x] 1.6 Reescrever os testes de `tests/site/catalog-api.test.ts`, `tests/catalog-app/island.test.ts`, `tests/flow-app/modal-itens.test.ts` e `tests/browser/entradas-saidas.spec.ts` (ler antes: uso exato das faixas não verificado), e rodar `npm run test:area -- <área>` das áreas tocadas. _Requirement 1_
- [x] 1.7 Teste de regressão: o diff da fase 1 não toca `content/`; `npm run validate`, `build` e `smoke` verdes. _Requirement 1_
- [x] 1.8 Atualizar `docs/registros/dividas-tecnicas.md` (DT-13: efeito visível encerrado, dado ainda pendente). _Requirement 1_

### Fase 2: medir e definir critério
- [x] 2.1 Criar `npm run relatorio:destaques` (texto e `--json`) e conferir 3.579, 3.523 e 56. Registrar a divisão por dono e as categorias com critério (não verificadas hoje). _Requirement 2_ Feito em 2026-12-29: 3.596 destaques, 74 com critério e 3.522 sem. A medição de 2026-12-04 tinha 3.579, 56 e 3.523; a diferença são as ferramentas que entraram depois. Têm critério em pelo menos um destaque 26 das 172 categorias.
- [x] 2.2 Escrever `content/data/recomendacao/criterios.yaml` (agnóstico) com a tabela por tipo, e o guia `docs/operacao/criterios-de-recomendacao.md`. _Requirement 3_ Feito em 2026-12-29, com esquema em `lib/catalog/schema/recomendacao.ts` e conferência no check `destaques`. Nenhum destaque cita os ids ainda (tarefa 2.3).
- [ ] 2.3 Esquema: `criterio_id` e `evidencias[]` no destaque; estados verificado, vencido, não verificado no `validate` (aviso). Volta ao dono antes de mergear (muda o modelo de dados). _Requirement 3_
- [ ] 2.4 Fechar as hipóteses herdadas (modelo nunca Essencial, margem de empate, custo-benefício por preço comparável) com o dono. _Requirement 3_

### Fase 3: opinião negativa e agentes
- [x] 3.1 Ler `content/guide/catalogos/papeis.yaml` e fixar a lista de revisores e limites. _Requirement 5_ Feito em 2026-12-29: lista e limites em `docs/operacao/criterios-de-recomendacao.md`. Entraram também `designer` e `pm`, que têm atuação de execução.
- [ ] 3.2 Esquema da opinião negativa conforme a decisão 1: campo `posicao`, critério, alternativa, fonte e data; check do `validate` contra contradição com selo positivo. _Requirement 4_
- [x] 3.3 Ler a licença e os termos do radar de tecnologia externo (e de outras fontes) e registrar o resultado em `docs/registros/`. Até lá, nenhuma classificação externa entra no conteúdo. _Requirement 6_ Feito em 2026-12-29 para o radar: todos os direitos reservados, então só link e sinal (`docs/registros/pesquisas/licenca-do-radar-externo.md`). Outras fontes pedem a própria leitura antes do uso.
- [ ] 3.4 Lote piloto: agentes revisores propõem destaques e marcas negativas de 2 ou 3 categorias das mais usadas; dono aprova no merge; registrar `revisado_por`, `revisado_em` e `decisao`. _Requirement 5_
- [ ] 3.5 Alinhar `areas/arquitetura.md` (AQ2, AQ4) e `precos-revisao-dos-mecanismos` (tarefa 8, rótulo "menor preço") a esta spec. _Requirement 7_

### Fase 4: volta à tela
- [ ] 4.1 Interruptor lê a lista de categorias liberadas; teste do requisito 9 (a, b, c, d). _Requirement 9_
- [ ] 4.2 Definir a meta global com o dono (decisão 6) e religar por categoria, começando pelas do lote piloto. _Requirement 9_
- [x] 4.3 Marcar `criterios-de-recomendacao` como superada e atualizar o índice. _Requirement 7_ Feito em 2026-12-29.
