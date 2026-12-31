# Contrato da API estática

O build publica, por idioma, arquivos JSON em `/{locale}/api/`, gerados do mesmo `SiteIndex` que monta as páginas ([ADR 0005](adr/0005-api-estatica-como-contrato.md)). Esses arquivos são o contrato do kit com quem consome o conteúdo: as ilhas do site, os agentes de IA e o servidor MCP ([ADR 0012](adr/0012-conteudo-legivel-por-modelos.md)). A chave de tudo é o id estável (`content/ids.lock.json`). URLs e textos podem mudar sem quebrar o contrato.

## Endpoints

| Endpoint | Caminho em `/{locale}/api/` | Versão | Schema | Fonte (Zod) | Quem lê |
|---|---|---|---|---|---|
| `index` | `index.json` | 1 | `schema/api/index.v1.json` | `lib/common/api.ts` | Busca das listas, termos do palco |
| `graph` | `graph.json` | 1 | `schema/api/graph.v1.json` | `lib/common/api.ts` | Nenhuma ilha hoje; agentes e o servidor MCP |
| `catalog` | `catalog.json` | 1 | `schema/api/catalog.v1.json` | `lib/catalog/api.ts` | Ilha do Catálogo |
| `facets` | `facets.json` | 1 | `schema/api/facets.v1.json` | `lib/catalog/api.ts` | Ilha do Catálogo |
| `modelos` | `ai/modelos.json` | 1 | `schema/api/modelos.v1.json` | `lib/catalog/api.ts` | Agentes que comparam modelos de IA; a página `ai/models/compare` sai do mesmo construtor |
| `glossario` | `glossario.json` | 1 | `schema/api/glossario.v1.json` | `lib/common/glossario/api.ts` | Busca (bloco "Definição") |
| `flow` | `flows/<id>.json` | 1 | `schema/api/flow.v1.json` | `lib/flows/api.ts`; `raias`, `decisoes` e `playbooks` seguem `schema/flows.schema.json` | Ilha dos Fluxos |
| `flow-graph` | `flows/<id>.graph.json` | 1 | `schema/api/flow-graph.v1.json` | `lib/flows/schema/grafo.ts` (Modelo_de_Grafo) | Nenhuma ilha hoje; é o mesmo grafo que gera o Mermaid |
| `ecossistema` | `ecossistema/index.json` | 1 | `schema/api/ecossistema.v1.json` | `lib/experience/ecosystem/payload.ts` | Ecossistema 3D |
| `ecossistema-detalhe` | `ecossistema/detalhe/<demanda>.json` | 1 | `schema/api/ecossistema-detalhe.v1.json` | `lib/experience/ecosystem/payload.ts` | Ecossistema 3D, ao abrir uma demanda |
| `ecossistema-fatos` | `ecossistema/fatos/<tipo>.json` | 1 | `schema/api/ecossistema-fatos.v1.json` | `lib/experience/ecosystem/fatos.ts` | Painel lateral do Ecossistema |
| `datacenter` | `datacenter/<sala>.json` | 1 | `schema/api/datacenter.v1.json` | `lib/experience/datacenter/payload.ts` | Data center do catálogo, ao abrir um rack da sala |
| `saude` | `saude.json` | 1 | `schema/api/saude.v1.json` | `lib/experience/datacenter/saude-api.ts` | Data center do catálogo, ao abrir o painel de saúde dos provedores |

A lista fica em `tools/schema/api.ts` (`ENDPOINTS_DA_API`) e junta os contratos dos contextos. Ela não fica no `lib/kit` porque o Ecossistema, que usa o `kit`, também tem endpoints: o `kit` importar o Ecossistema fecharia um ciclo, e a regra `sem-ciclo-de-tipo` acusou isso.

## Campo `fonte` do índice

Cada item de `index.json` traz `fonte`, com o caminho do arquivo no repositório de onde a página nasce. Entrou em 2026-12-08, pela spec `servidor-mcp` e pelo ADR 0012. É um campo novo, então o endpoint segue na v1.

| Página | `fonte` |
|---|---|
| Nota | `content/pt-BR/<caminho>.md`, ou `content/<locale>/<caminho>.md` quando o idioma tem overlay |
| Item do guia (demanda, nó, playbook, pergunta) | O YAML em `content/guide/` que o define |
| Página sem arquivo próprio (os 21 tipos de artefato, gerados em `lib/guide/taxonomia.ts`) | Sem o campo |

O caminho vale na tag da release que publicou o site. Leia o arquivo nessa tag, não na `main`. O `tests/arquitetura/fonte-no-indice.test.ts` confere que todo `fonte` existe.

## Ressalva: `faixas` do catálogo

O campo `faixas` de cada categoria em `catalog.json` (`maisBarata`, `custoBeneficio`, `qualidadeMaxima`, `essenciais`) segue publicado na versão 1, mas **ainda não tem critério verificado**: 3.523 dos 3.579 destaques estão com o critério "não verificado". O site não mostra mais esses selos (D18 de `docs/registros/decisoes-do-dono-2026-12-05.md`), e quem consome a API não deve apresentá-los como recomendação do kit. A decisão de manter o campo é a D41 e será revista na spec `recomendacao-e-selos`.

## Como o contrato é garantido

- **O Zod é a fonte.** A função que monta o JSON tem o tipo do schema (`z.infer`), então o TypeScript acusa quando o código e o contrato divergem. `npm run schema:gen` gera o JSON Schema (draft 2020-12) em `schema/api/<endpoint>.v<versão>.json`.
- **Os schemas são fechados.** Todo objeto sai com `additionalProperties: false` (o JSON Schema é gerado para a saída do build, com `io: 'output'`). Nada vai para a API sem estar no contrato.
- **O smoke valida o build.** `npm run smoke` lê cada arquivo de `site/dist/<locale>/api/`, encontra o endpoint pelo caminho e valida o arquivo contra o schema. Falha quando um arquivo está fora do schema ou quando nenhum endpoint declara o caminho (`tools/preview/api.ts`).
- **Os schemas não envelhecem.** `tests/arquitetura/schemas-gerados.test.ts` falha quando `schema/api/` ou `schema/json/` difere do que o Zod gera, e quando uma rota de `site/src/pages/[locale]/api/` não pertence a nenhum endpoint.

## Partes do guia no fluxo

O `flows/<id>.json` publica itens crus do YAML do guia (`raias`, `decisoes`, `playbooks` e `comuns.playbooks`). O guia já tem contrato fechado próprio, o `schema/flows.schema.json`, que o check `flows` do `npm run validate` aplica ao conteúdo. O schema da API não repete esses campos: ele aponta (`$ref`) para os `$defs` `Raia`, `Decisao` e `Playbook` do guia. No Zod, a marca é o `paraOGuia` de `lib/flows/api.ts`, e o gerador troca a marca pelo `$ref`.

Na prática:

- **Campo novo no YAML do guia:** entra no `schema/flows.schema.json`, como já acontece hoje. A API acompanha sozinha, sem mudar o contrato dela.
- **Campo novo que o site calcula** (em `nos`, `perguntas`, `papeis`, `dados`, `ritos`, `externos`, `skills` ou `diagrams`): entra no Zod de `lib/flows/api.ts` e roda `npm run schema:gen`. Sem isso, o smoke falha e aponta o campo.

## Política de versões

Decidida pelo dono no ADR 0005.

| Mudança | O que fazer |
|---|---|
| Campo novo, opcional ou obrigatório | Atualiza o Zod e roda `npm run schema:gen`. A versão não muda, porque quem consome ignora o campo que não conhece. |
| Remover ou renomear campo, mudar tipo, tornar obrigatório um campo opcional | Quebra: cria a versão seguinte (`schema/api/<endpoint>.v2.json`). A v1 continua publicada ao lado da v2 até a próxima versão maior do kit. O caminho da v2 se decide na primeira quebra. |

Quando uma versão for sair, a data de saída fica anotada nesta página, na linha do endpoint.

Hoje todos os endpoints estão na v1, e nenhuma versão está para sair.

**Removidos:** `home/jornadas.json` saiu em 2026-12-04 (spec `arrumacao-pos-arquitetura`), sem v2. Exceção à regra acima, decidida pelo dono: o endpoint não tinha leitor no site desde que a cena de jornadas da Home passou a desenhar ícones, e o contrato da API tinha sido publicado no mesmo dia, sem leitor externo anunciado.
