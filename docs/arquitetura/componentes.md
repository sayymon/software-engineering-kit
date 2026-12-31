# Mapa de componentes

Estado atual e destino do código de `lib/` e `site/src/`, pela organização em contextos do [ADR 0008](adr/0008-codigo-organizado-por-contexto.md). Levantado em 2026-12-03 sobre a `main` (`55219060`), com o dono (tarefa 4.1 da spec `arquitetura-e-organizacao`). Este arquivo é mantido à mão e muda no mesmo PR que move ou cria um componente.

## Regra de dependência

```
common  ◄──  flows, catalog, journeys  ◄──  kit  ◄──  experience, site/src (pages), tools, tests
```

- `common` não importa nenhum contexto nem o `kit`.
- Um contexto importa `common` e, de outro contexto, só o `index.ts`. Uma entidade de outro contexto é referenciada pelo id (`[[id]]`), não pelo schema.
- Só o `kit` (raiz de composição) importa todos os contextos: junta os tipos de cada um num registro e liga o derivador do guia.
- A experiência (home e Ecossistema) é um contexto só e pode usar o `kit`: é a vista sobre os três contextos de domínio, não dona de domínio (decisão do dono, 2026-12-03).
- Um contexto pode ter, além do `index.ts`, um `navegador.ts`: a entrada leve para código que roda no navegador, sem os schemas Zod que iriam para o bundle da página.
- `common/content` recebe o registro de tipos e os derivadores como parâmetro (inversão de dependência), desde a tarefa 4.2b. Antes ele importava o `TYPES` de `lib/schema` e o `lib/guide` diretamente.
- A camada do site (`site/src`, inclusive `site/src/common`) usa o `lib/kit` e o `index.ts` dos contextos de `lib`; `site/src/common` não importa os contextos de `site/src`.
- Quando o `common` precisa de um comportamento que depende do tipo (a nota de uma ferramenta, de uma jornada, de um fluxo), ele define a interface e recebe as implementações (padrão Strategy): `common/render/entity.ts` recebe as `Notas`, e só `site/src/notas.ts` junta as estratégias dos contextos. Desde a tarefa 4.5.

As regras estão no `.dependency-cruiser.cjs` e, desde a tarefa 4.6, são todas erro: uma violação nova faz o `npm run validate` falhar. O teste `tests/arquitetura/mapa-de-componentes.test.ts` falha quando uma pasta ou módulo de `lib/`, `lib/experience/`, `site/src/` ou `site/src/experience/` não aparece neste mapa.

## `lib/`

| Hoje | Destino | Observação |
|---|---|---|
| `content/index.ts` (carregador, overlay, `source_hash`) | `common/content/` | Feito na 4.2b: recebe `Registro` e `Derivador[]`. A entidade derivada marca `anchor` em vez de o índice conhecer os tipos-âncora do guia. |
| `content/site.ts` (pipeline de Markdown e `SiteIndex`) | `common/content/site.ts`; funções de preço e tabela em `catalog/precos/dados.ts` | Feito na 4.2b. Sem os preços e sem os tipos-âncora, o `SiteIndex` ficou genérico e não precisou ir para o `kit`. |
| `content/*precos*.ts`, `classificacao-preco.ts`, `fila-precos.ts`, `sinais-precos.ts` (7 arquivos) | `catalog/precos/` | Feito na 4.2b, sem PR de preços aberto. |
| `schema/common.ts`, `schema/index.ts` | `common/schema/` (peças comuns, `TipoRegistrado`, `Registro` e funções genéricas) e `kit/schema.ts` (`TYPES`, `Entity` e as funções por tipo) | Feito na 4.2b. O formato compartilhado pelos tipos conceituais fica em `common/schema/conceitual.ts`, fora do `common.ts`, para não entrar no JavaScript do navegador. |
| `schema/tools.ts`, `fundamentals.ts`, `skills.ts`, `licenca.ts`, `planos.ts`, `tabela.ts`, `destaques.ts` | `catalog/schema/` | Feito na 4.2b. |
| `schema/guide.ts`, `flows.ts`, `grafo.ts` | `flows/schema/` | Feito na 4.2b. `grafo.ts` é o modelo de grafo dos fluxos. |
| `schema/catalog.ts` (8 tipos de origens diferentes) | `journeys/schema/jornadas.ts`, `catalog/schema/{hub,abordagem}.ts`, `flows/schema/conceituais.ts` | Feito na 4.2b. |
| `schema/stacks.ts`, `guides.ts` | `catalog/schema/` | Feito na 4.2b. |
| `guide/` (YAML das demandas, entidades derivadas, validação) | `flows/guide/` | Feito na 4.3. Decisão do dono: o guia é dos fluxos. |
| `decisor.ts` | `flows/decisor.ts` | Feito na 4.3. O mapa dizia `catalog`, mas o decisor lê o bloco do guia (`content/guide/catalogos/decisor.yaml`) e só o render dos fluxos usa: a regra `contexto-por-api` apontou. |
| `flow-graph/`, `flow-mermaid/` | `flows/graph/`, `flows/mermaid/` | Feito na 4.3 (era a tarefa 4.4). Na 4.5, `flows/mermaid/index.ts` virou só a API pública, com o código em `texto`, `cores`, `pecas`, `montar`, `grafo`, `expandido` e `guia`. |
| `flows/index.ts` (reexport legado) | API pública de `flows` | Desde a 4.2b exporta também `TIPOS_FLOWS` e `derivadorDoGuia` (`flows/derivador.ts`). |
| `facets/` | `catalog/facets/` | Feito na 4.3. `normalizarTexto` saiu das facetas para `common/texto`, porque a busca das listas e as jornadas também usam. |
| `home/jornadas.ts` | removido | Foi para `journeys/jornadas.ts` na 4.3 e saiu na spec `arrumacao-pos-arquitetura`, com o endpoint `api/home/jornadas.json`, que não tinha leitor. |
| `home/progresso.ts` | `experience/home/` | Feito na 4.3. Progresso de rolagem da home imersiva. |
| `home/layouts.ts`, `layouts-cena.ts`, `qualidade.ts` | `common/palco/` | Feito na 4.3. O mapa dizia `experience/home`, mas o palco é usado também pelos palcos dos fluxos, das notas e da página de erro. |
| `ecossistema/` | `experience/ecosystem/` | Feito na 4.3. A URL segue `/ecossistema/` até a spec do ADR 0011. Usa o `catalog` por `lib/catalog/navegador.ts`, a entrada leve para código de navegador, sem os schemas. |
| (novo) | `experience/datacenter/` | Spec `catalogo-data-center-3d`. `salas.ts` diz em que sala mora cada item do catálogo, `payload.ts` monta os racks e o arquivo de cada sala, e `estado.ts` lê e escreve o endereço. |
| `ids/`, `routes/`, `terms/`, `wikilinks/` | `common/` | Feito na tarefa 4.2. `common/texto` (normalização de busca) entrou na 4.3. |
| (novo) | `common/content/cache.ts` | Spec `cache-de-conteudo` (2026-12-09 e 2026-12-10). Cache do parse em disco, em `node_modules/.cache/kit-conteudo/parse.json`: um arquivo só, com caminho, sha256 e resultado de cada nota, overlay e YAML do guia. A chave inclui o formato e as versões de `yaml` e `gray-matter`; erro de parse nunca entra; arquivo quebrado vale como vazio; escrita atômica por temporário e rename. Um cache por repositório e processo (`cacheDoRepositorio`), gravado ao fim de cada `loadContent`. `KIT_CACHE=0` desliga e `KIT_CACHE_ARQUIVO` aponta outro arquivo. |
| (novo) | `kit/` | Feito na 4.2b. Raiz de composição: `TYPES`, `Tipo`, `Entity`, `loadContent(root, locale)` e `FsContentRepository` já ligados aos tipos e ao derivador do guia. |
| (novo) | `common/api.ts` | Feito na 5.1a. Contrato Zod do `index` e do `graph` da API estática. A lista dos endpoints fica em `tools/schema/api.ts`, acima da experiência, e dela saem `schema/api/` e a validação do smoke ([contrato da API](api.md)). |
| (novo) | `catalog/api.ts` | Feito na 5.1b. Contrato Zod do `catalog` e do `facets`. Os tipos que a ilha do Catálogo usa (`ItemDoCatalogo`, `CatalogoApi`, `FacetasApi`) vêm dele, reexportados por `site/src/catalog/render/catalog-api.ts`. |
| (novo) | `flows/api.ts` | Feito na 5.1c. Contrato Zod do `flows/<id>.json`. As partes cruas do guia apontam para `schema/flows.schema.json`, e os tipos que a ilha dos Fluxos usa (`NoApi`, `SubtarefaApi`, `DadoApi`...) vêm dele, reexportados por `site/src/flows/render/api.ts`. |

## Tipos de entidade por contexto

Um tipo tem um dono só. Os casos ambíguos foram decididos pelo dono em 2026-12-03.

| Contexto | Tipos | Origem |
|---|---|---|
| `flows` | `demanda`, `raia`, `tarefa`, `decisao`, `no`, `subtarefa`, `playbook`, `pergunta`, `celula`, `artefato`, `variavel`, `papel`, `rito`, `categoria-ferramenta`, `fonte-guia`, `padrao-guia`, `tipo-de-artefato`, `tecnica`, `requisito`, `estrategia` | YAML do guia (`content/guide`) |
| `catalog` | `ferramenta`, `categoria`, `caso-de-uso`, `empresa`, `modelo`, `benchmark`, `funcionalidade`, `padrao`, `algoritmo`, `estrutura-de-dados`, `skill`, `licenca` | `content/pt-BR/tools`, `ai`, `fundamentals` |
| `journeys` | `jornada`, `competencia` | `content/pt-BR/journeys` |
| `catalog` | `abordagem` | Notas em `fundamentals/`; também derivada do YAML do guia, validada pelo registro do `kit`. |
| `catalog` | `stack`, `guia-pratico`, `hub` | `content/pt-BR/stacks`, `guides`, `hubs`. Os guias práticos vão ganhar uma versão em skill de agente, para quem vê o fluxo delegar o passo a passo (direção do dono, 2026-12-03). |
| `journeys` | `certificacao` | `content/pt-BR/certifications`, listada na cena de jornadas e competências. |

## `site/src/`

| Hoje | Destino |
|---|---|
| `flow-app/` (21 arquivos), `fluxos/palco.ts`, `components/FlowIsland.astro`, `components/FluxosPalco.astro`, `render/flow.ts` | `flows/{client,components,render}` e `flows/index.ts` (feito na 4.3) |
| `catalog-app/`, `components/CatalogIsland.astro`, `render/catalog-api.ts`, `styles/catalog.css` | `catalog/{client,components,render}`, `catalog/styles.css` e `catalog/index.ts` (feito na 4.3). Na 4.5, a ilha (`client/island.ts`) ficou só com o controlador, e a tela foi para `facetas.ts`, `categorias.ts`, `lista.ts` e `modal.ts`. |
| `render/preco.ts` | `catalog/render/preco.ts` (feito na 4.5). A API dos fluxos lê as faixas de uma categoria pelo `site/src/catalog/index.ts`. |
| `jornadas-app/`, `components/JourneysIsland.astro`, `renderJourneys` de `render/layers.ts` | `journeys/{client,components,render}` e `journeys/index.ts` (feito na 4.3) |
| `home/`, `scripts/hero-title.ts`, `styles/home.css` | `experience/home/` (feito na 4.3) |
| `home/particulas.ts`, `circuito.ts`, `titulo.ts`, `termos.ts`, `icones.ts` | `common/palco/` (feito na 4.3): motor do palco, usado pela home, pelos fluxos, pelas notas e pela página de erro |
| `ecossistema/`, `styles/ecossistema.css` | `experience/ecosystem/` (feito na 4.3). Na 4.5, o `main.ts` ficou com a orquestração, e o painel, a legenda e a busca foram para `painel.ts`, `legenda.ts` e `busca.ts`. |
| (novo) | `experience/datacenter/` (spec `catalogo-data-center-3d`). A página `/datacenter/` em lista: `main.ts` mostra um nível por vez. O HTML das salas sai de `experience/render/datacenter.ts`. |
| `render/api.ts` (`ecossistemaJson`, `ecossistemaShards`, `ecossistemaFatos`) | `experience/render/api.ts` (spec `arrumacao-pos-arquitetura`): os endpoints do Ecossistema saem do `common`, porque só a experiência os usa. |
| `layouts/Base.astro` | `layouts/` (fica fora de `common`: monta as ilhas de todos os contextos, então é composição de página, como `pages/`) |
| `components/Header.astro`, `Footer.astro`, `PalcoDeFundo.astro`, `Diagram.astro`, `ListaBusca.astro`, `SomAmbiente.astro` | `common/components/` |
| `i18n/`, `kit.ts`, `som/`, `erro/`, `nota/`, `lista/`, `scripts/search.ts` | `common/` (feito na tarefa 4.2) |
| `styles/tokens.css`, `global.css`, `glass.css`, `stage.css`, `som.css` | `common/styles/` |
| `render/util.ts`, `routes.ts`, `api.ts`, `areas.ts`, `layers.ts`, `entity.ts` | `common/render/`. Na Fase 2, `common/render/html.ts` passou a ser o template de HTML seguro (`html`, `raw`, `juntar`): todo renderizador monta HTML com ele, e o `esc(` só existe lá. Na 4.5, o `entity.ts` ficou com o esqueleto da nota e cada contexto registra a estratégia dos seus tipos em `render/notas.ts`; a API de um fluxo foi para `flows/render/api.ts`. O `api.ts` que fica no `common` tem o índice, o grafo, o Ecossistema e as jornadas da home. |
| (novo) | `notas.ts`, na raiz de `site/src` (feito na 4.5): raiz de composição das notas, como o `lib/kit`. Junta `NOTAS_CATALOG`, `NOTAS_JOURNEYS` e `NOTAS_FLOWS` e dá o `renderEntity(ctx, page)` que a rota da nota chama. |
| `pages/` | fica: só rotas, que chamam os contextos. Com `layouts/`, é a composição do site e pode importar qualquer contexto. |

Dentro de um contexto de `site/src/`: `index.ts` (API pública), `components/` (`.astro`), `client/` (código de navegador, sem `node:*`), `render/` (HTML do build) e `styles.css`.

## Testes

As áreas de `tests/areas.ts` seguem os contextos desde a tarefa 4.5b (ADR 0006): `flows`, `catalog`, `journeys`, `experience` (Home e Ecossistema) e `common` (menu, rotas, listagens, nota, telas largas e som), mais `arquitetura` e `conteudo`, que cobrem o repositório e o conteúdo. `npm run test:area` ainda aceita os nomes antigos (`home`, `catalogo`, `fluxos`, `jornadas`, `navegacao`, `telas-largas`).

O `globalSetup` do Vitest (`tests/setup/aquecer-conteudo.ts`) carrega pt-BR e en uma vez antes dos workers, para que eles leiam o cache do parse já quente em vez de todos o perderem ao mesmo tempo. Com `KIT_CACHE=0` ele não faz nada.
