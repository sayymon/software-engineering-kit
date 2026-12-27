# Como trabalhar no kit

O dia a dia em um lugar: rodar o site, ver uma mudança, adicionar conteúdo e conferir antes do pull request. Como as peças se encaixam está na [visão geral](../arquitetura/visao-geral.md).

## Rodar e ver o site

Requisito: Node 22.23.4 ou superior.

```bash
npm ci                 # instala as dependências
npm run build:pt-BR    # gera só o português em site/dist-pt-BR (uns 15 segundos)
KIT_OUT_DIR=./dist-pt-BR npm run preview -- --port 4321
```

Abra `http://localhost:4321/pt-BR/`. O preview roda em segundo plano. Para parar, use `npm run preview:stop`.

| Quero | Comando |
|---|---|
| Os dois idiomas, igual à publicação | `npm run build`, depois `npm run preview` (serve `site/dist`) |
| Só o inglês | `npm run build:en` e `KIT_OUT_DIR=./dist-en npm run preview` |
| Outra porta | `npm run preview -- --port 4420` |

Não existe modo de desenvolvimento com recarga automática. O site é gerado, então depois de cada mudança você roda o build de novo. O do português é rápido.

## Onde fica cada coisa

| Pasta | O que tem |
|---|---|
| `content/pt-BR/` | As notas, uma por arquivo, com o nome igual ao id: `tools/catalog/git.md`, `fundamentals/patterns/...` |
| `content/en/` | A tradução, no mesmo caminho, só com os campos traduzíveis ([i18n](../arquitetura/i18n.md)) |
| `content/guide/` | O guia de engenharia em YAML: demandas, raias, tarefas, papéis, artefatos ([guia de engenharia](guia-de-engenharia.md)) |
| `content/data/precos/` | O plano de preço de cada ferramenta, lido na página oficial |
| `content/ids.lock.json` | Os ids congelados: um id publicado não some |
| `lib/`, `site/`, `tools/` | O código: domínio, site e scripts ([componentes](../arquitetura/componentes.md)) |

## Adicionar conteúdo

### Uma nota (exemplo: uma ferramenta)

1. Crie `content/pt-BR/tools/catalog/<id>.md`. O id começa com letra e usa só minúsculas, números e `_` (exemplo: `minha_ferramenta`). O front matter segue o tipo, e o [contrato de conteúdo](../arquitetura/contrato-de-conteudo.md) lista os campos de cada um:

   ```markdown
   ---
   id: minha_ferramenta
   tipo: ferramenta
   nome: Minha Ferramenta
   categorias:
     - "[[seguranca_codigo|Segurança de código]]"
   modeloContratacao:
     - free
   dataVerificacao: 2026-12-04
   ---

   # Minha Ferramenta

   ## Descrição

   O que ela faz, em uma ou duas frases.
   ```

   Outras notas são citadas com `[[id|Texto]]`. O build falha se o id não existir.

2. Rode `npm run validate`. Para uma ferramenta nova, ele aponta duas pendências:

   ```text
   [FAIL] ids-lock   unlocked minha_ferramenta: ... run npm run ids:lock
   [FAIL] precos     minha_ferramenta: sem plano e sem motivo; ...
   ```

3. Congele o id com `npm run ids:lock`.
4. Registre o preço lido na página oficial em `content/data/precos/<segmento>/<id>.json`:

   ```json
   {
     "produto": "minha_ferramenta",
     "planos": [{ "cobranca": "gratuito", "valorUSD": 0, "fonte": "https://exemplo.com/pricing", "data": "2026-12-04" }]
   }
   ```

   Se ainda não há preço, escreva o motivo em `tools/precos/sem-plano.json`. Um dado não confirmado fica como "não verificado", nunca inventado.

5. Rode `npm run validate` de novo até aparecer `validate: all checks passed`.

### Regras do conteúdo

- Uma nota por conceito. Fluxos, stacks e guias apontam para a nota, sem copiar o texto.
- Conteúdo abstrato (padrões, técnicas, artefatos, categorias, casos de uso) não cita ferramenta, empresa nem versão. A nota concreta aponta para a abstrata, nunca o contrário. O check `nivel` confere.
- Sem travessões e sem emojis no texto de `content/`. O check `estilo` confere.
- Dado com fonte e data.

### Uma tradução

Crie o arquivo em `content/en/` no mesmo caminho da fonte, só com os campos traduzíveis e o `source_hash` da fonte. O [i18n.md](../arquitetura/i18n.md) tem o formato. Quando a fonte muda, o `validate` avisa que a tradução ficou desatualizada.

### Uma demanda ou tarefa do guia

O guia tem documento próprio: [guia-de-engenharia.md](guia-de-engenharia.md).

## Testar antes do pull request

| O quê | Comando | Leva |
|---|---|---|
| Conteúdo, ids, links, preços, regras do guia, tipos e imports | `npm run validate` | ~10 s |
| Testes da parte que você mudou | `npm run test:area -- <área>` (sem área, lista as áreas) | segundos |
| A página gerada | `npm run build:pt-BR`, depois o preview | ~15 s |
| O site construído: tipos de página, links, busca e o contrato da API | `KIT_OUT_DIR=./dist-pt-BR npm run smoke` | ~10 s |
| Tudo, como na CI | `npm test`, `npm run build`, `npm run smoke` e `npm run test:browser` | ~10 min |

As áreas de teste são `flows`, `catalog`, `journeys`, `experience`, `common`, `conteudo`, `mcp`, `plugin` e `arquitetura` ([ADR 0006](../arquitetura/adr/0006-testes-organizados-por-area.md)). Um teste novo entra numa área de `tests/areas.ts`.

## Abrir o pull request

- Commits e título no padrão Conventional Commits (`feat:`, `fix:`, `docs:`). O merge é por squash, então o título vira o commit.
- Dívida encontrada e não paga vai para [dividas-tecnicas.md](../registros/dividas-tecnicas.md).
- Trabalho novo começa pela spec em `.kiro/specs/<nome>/` (requirements, design e tasks).
- Detalhes em [CONTRIBUTING](../../CONTRIBUTING.md).
