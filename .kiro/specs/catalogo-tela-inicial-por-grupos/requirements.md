# Requirements: tela inicial do catálogo por grupos

Estado: rascunho

Aberta em 2026-12-07 a partir do parecer do Designer sobre a fase 1 da spec `recomendacao-e-selos` (tarefa 1.4) e da escolha do dono: tela inicial por grupos de categorias (opção A), tratada em spec própria.

## Objetivo

Sem os selos (D18), a tela inicial do catálogo, sem busca nem filtro, passou a listar o resultado inteiro em janelas. Medido no preview de 2026-12-07: 1.968 itens em ordem alfabética, os primeiros são benchmarks (Aider Polyglot, AIME 2025, API-Bank). Quem chega não tem pista do que importa. Esta spec troca essa lista por uma entrada em grupos de categorias, e a lista só aparece dentro da categoria, na busca e nos filtros.

## Diagnóstico (2026-12-07, lido no código e no `catalog.json` publicado)

- A ilha do catálogo decide a tela em `desenhar` de `site/src/catalog/client/island.ts`: sem busca nem filtro (`inicio`), chama `filtrarEssenciais`, que na fase 1 devolve a lista inteira (regra neutra provisória).
- O painel de categorias (`site/src/catalog/client/categorias.ts`) já agrupa as categorias por `grupo`. Desde o PR #167 ele não é mais uma barra lateral: abre por um botão flutuante, por cima do texto, com busca, e não mostra quantidades. A tela nova reaproveita essa mesma fonte.
- Dados: 178 categorias em 16 grupos, todas as categorias com descrição. `grupo` é só um texto nas categorias: o grupo não tem nota, descrição nem ordem própria. Tamanhos: de 26 (Desenvolvimento e entrega) a 3 (Dispositivos inteligentes).
- Nenhuma das 178 categorias tem `atalhos`, então o bloco de atalhos do cabeçalho da categoria não aparece hoje (dado ausente, não defeito).
- O evento `catalog:estado` só é lido por um teste (`tests/catalog-app/island.test.ts`); nenhum código do site o consome.
- Testes que dependem da lista na entrada: 22 pontos de leitura da lista em `tests/catalog-app/island.test.ts` (32 testes no arquivo) e 4 testes de `tests/browser/catalogo-area.spec.ts`.

## Requisitos

### 1. Entrada por grupos
- WHEN o estado não tem busca nem Filtro, THE ilha SHALL mostrar um cartão por grupo, no lugar da lista de itens.
- THE cartão SHALL trazer o nome do grupo e as categorias do grupo como botões (ou links) que selecionam a categoria, como o clique no painel de categorias.
- THE ordem dos grupos e das categorias SHALL ser a mesma do painel de categorias, sem ordenação por popularidade nem por selo.
- THE tela SHALL NOT mostrar ferramentas, benchmarks nem itens soltos na entrada.
- THE cartão SHALL NOT mostrar quantidades (de categorias nem de itens).
- WHEN a pessoa buscar, aplicar Filtro ou selecionar categoria, THE ilha SHALL mostrar o resultado como hoje (lista, e a visão da categoria quando houver uma só).
- WHEN a pessoa limpar a busca e os Filtros, THE ilha SHALL voltar à entrada por grupos.

### 2. Sem descrição de grupo nesta spec
- THE cartão SHALL NOT mostrar descrição do grupo. O grupo não tem dado próprio e criar um muda o modelo de dados; essa decisão volta ao dono (D19) e fica para outra spec.

### 3. Lista dentro da categoria (continuação da fase 1)
- THE visão da categoria SHALL seguir o que a fase 1 entregou: cabeçalho, linha de contagem e a lista de ferramentas aberta quando houver até 20.
- THE spec SHALL decidir no design a ordenação da lista por tipo (ferramentas antes de benchmarks) para busca e filtros, porque hoje a busca também devolve ordem alfabética sem agrupar por tipo.

### 4. Painel de categorias
- THE botão e o painel flutuante de categorias SHALL continuar disponíveis na entrada, como entregues no PR #167. O painel começa fechado, então não duplica os cartões.

### 5. Acessibilidade e responsividade
- THE cartões SHALL ser alcançáveis por teclado, na ordem do documento, com foco visível e nome acessível que inclua o grupo.
- THE alvo de toque de cada categoria SHALL ter pelo menos 44 px de altura no celular.
- THE tela SHALL funcionar em 390 px e em 1440 px de largura, sem rolagem horizontal. O Designer SHALL validar com a preview antes do merge.
- THE contraste do texto secundário SHALL ser medido (razão), não estimado. Resultado: NÃO VERIFICADO hoje.

### 6. Estado e URL
- THE entrada por grupos SHALL ser o estado sem fragmento (`#`); nenhum fragmento novo entra no formato do hash (`state.ts`).
- THE contagem "N de M itens" SHALL ser definida no design para a entrada por grupos (por exemplo, mostrar o total de itens do catálogo, sem "N de M").
- THE evento `catalog:estado` SHALL continuar publicado; o significado de `resultado` na entrada por grupos SHALL ser fixado no design e coberto por teste.

### 7. Testes
- THE testes da entrada SHALL afirmar: um cartão por grupo, nenhum item de lista, clique na categoria abre a visão da categoria, limpar volta aos grupos.
- THE 22 pontos e os 4 testes de navegador listados no diagnóstico SHALL ser revisados e os que partem da lista na entrada SHALL ser reescritos, na mesma área do mapa `tests/areas.ts` (área `catalog`).

### 8. Licença e dados pessoais
- THE código novo SHALL ter cabeçalho SPDX MIT, os textos novos SHALL existir em pt-BR e en, sem travessões nem emojis.

## Decisão do dono (2026-12-30): salas no lugar dos grupos

A entrada usa as salas da spec `catalogo-data-center-3d` no lugar dos 16 grupos (decisão 6 de lá). Onde esta spec diz "grupo", leia "sala". O mapa das salas é a tarefa 1.1 daquela spec, e quem começar primeiro a faz. O design e as tarefas daqui ainda descrevem os grupos e precisam ser revistos antes do código, inclusive o painel de categorias, que agrupa por `grupo`.

## Decisões para o dono

Mudam comportamento visível, então voltam ao dono uma a uma (D19).

### 1. Ordenação por tipo na busca e nos filtros
- A. Ferramentas antes dos outros tipos, depois ordem alfabética. Resolve benchmarks na frente. Contra: define "principal" por tipo, sem selo.
- B. Manter alfabética.
- Recomendação: A, com um aviso curto de que o resultado é completo e não é recomendação.

### 2. Descrição do grupo
- A. Sem descrição nesta spec. B. Campo novo no esquema (nota ou lista de grupos), em outra spec.
- Recomendação: A agora e abrir B se o dono quiser texto por grupo.

A antiga decisão sobre a barra lateral na entrada saiu em 2026-12-07: o PR #167 trocou a coluna fixa pelo painel flutuante, e a duplicação deixou de existir.

## Fora do escopo

- Selos de recomendação e a volta deles (`recomendacao-e-selos`).
- Criar nota ou descrição para os grupos.
- Atalhos do cabeçalho da categoria (dado ausente nas 178 categorias).
- Reescrever o texto das notas de categoria em `content/` que ainda fala de faixas (tarefa à parte).
