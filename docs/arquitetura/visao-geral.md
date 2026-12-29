# Architecture overview

The kit is a static, bilingual site generated from Markdown and YAML files. There is no server and no database: the build reads the content, checks it, and writes HTML pages, a search index and JSON files. Everything is TypeScript on Node.

For hands-on work (run, preview, add content, test) read [como-trabalhar-no-kit.md](../operacao/como-trabalhar-no-kit.md).

## Technologies

| Part | Technology | Why |
|---|---|---|
| Runtime and language | Node 22.23.4 or newer, TypeScript 7, `tsx` for scripts | One toolchain for the site, the checks and the CLI |
| Site | Astro 7, static output; interactive parts are islands (`data-island`) | Pages ship no JavaScript unless they need it ([ADR 0002](adr/0002-astro-estatico-com-ilhas.md)) |
| Markdown | `unified` with `remark` and `rehype`, plus a wikilink plugin | Content needs the pt-BR source with an `en` overlay and links resolved by id ([ADR 0003](adr/0003-pipeline-de-markdown-proprio.md)) |
| Schemas | Zod; JSON Schema generated from it; Ajv to validate JSON | One source for types, validation and the public contracts |
| Diagrams | Mermaid, served by the site itself, loaded only where a diagram exists | Works offline, no CDN ([ADR 0004](adr/0004-mermaid-servido-pelo-proprio-site.md)) |
| 3D Ecossistema | three.js and 3d-force-graph | The graph of every note, on its own page |
| Search | Pagefind, built after the site | Static index, works offline |
| Tests | Vitest (unit, property-based with fast-check), Playwright (browser) | Organized by area ([ADR 0006](adr/0006-testes-organizados-por-area.md)) |
| Code quality | Biome (format and lint), dependency-cruiser (import rules) | [ADR 0010](adr/0010-biome-como-formatador-e-linter.md) |
| Delivery | GitHub Actions; GitHub Pages, published from a release tag only | [ADR 0007](adr/0007-release-por-tag.md) |

## From content to site

```mermaid
flowchart LR
  C["content/<br/>Markdown notes and guide YAML"] --> L["lib/<br/>load, merge the en overlay,<br/>derive guide entities"]
  L --> V["npm run validate<br/>schemas, ids, links, prices, rules"]
  L --> I["SiteIndex<br/>routes, wikilinks, inverse relations"]
  I --> R["site/src/*/render<br/>HTML from the safe template"]
  I --> A["static API<br/>/{locale}/api/*.json"]
  R --> P["Astro pages"]
  P --> F["Pagefind index"]
  P --> D[("site/dist")]
  A --> D
  F --> D
  D --> S["npm run smoke"]
```

1. **Content** lives in `content/`. Notes are Markdown with YAML front matter, one file per entity, named by its stable id. The engineering guide (demand flows) is YAML in `content/guide/` ([ADR 0001](adr/0001-yaml-como-fonte-unica.md)). `content/pt-BR` is the source; `content/en` carries translations only ([i18n.md](i18n.md)).
2. **Loading** (`lib/kit`) reads every note, applies the `en` overlay, validates each one with its Zod schema, and turns the guide YAML into typed entities (tasks, roles, artifacts and so on).
3. **The index** (`SiteIndex`) gives every entity a route, resolves `[[id]]` links (the build fails on a broken link) and computes "referenced by" lists.
4. **Renderers** in `site/src/<context>/render/` build each page with the safe HTML template: every value is escaped unless it is marked as trusted, with its origin ([html.ts](../../site/src/common/render/html.ts)).
5. **The static API** writes JSON for the islands and for agents. Each endpoint has a versioned schema ([api.md](api.md)).

## How the code is organized

The code follows the site navigation, with the same names as the URL ([ADR 0008](adr/0008-codigo-organizado-por-contexto.md)):

| Context | What it holds |
|---|---|
| `flows` | Demand flows: the guide, its graph, Mermaid diagrams and the Decisor. The core of the kit |
| `catalog` | Tools, categories, use cases, fundamentals, stacks, practical guides, prices and filters |
| `journeys` | Journeys, competencies and certifications |
| `experience` | Home and the 3D Ecossistema: views over the other contexts |
| `common` | What everyone uses: content loading, ids, wikilinks, routes, i18n, the HTML template |

Each context has a folder in `lib/` (domain, used by the site and the tools) and one in `site/src/` (components, islands, renderers). A context exposes its API through `index.ts`. `lib/kit` is the only place that joins every context. These rules are checked by dependency-cruiser in `npm run validate`. Where each part lives: [componentes.md](componentes.md).

## Checks

| What | Command | When it fails |
|---|---|---|
| Content and repository | `npm run validate` | Schema errors, broken or unlocked ids, broken links, a tool without a price plan or a reason, guide rule errors, type errors, forbidden imports, an outdated spec index |
| Unit tests | `npm test` or `npm run test:area -- <area>` | A behavior changed |
| Built site | `npm run smoke` | A page kind, a link, the search index or a JSON outside its schema |
| Browser | `npm run test:browser` | The islands (flows, catalog, journeys, Ecossistema) misbehave |

CI runs all of them on every pull request, plus CodeQL, secret scanning, dependency review and license checks ([governanca.md](../operacao/governanca.md)).

## C4 diagrams

Illustrated versions, with the plugin and `sek-mcp`: [diagramas-c4.md](diagramas-c4.md), in Portuguese.

### Level 1: system context

```mermaid
C4Context
  title Software Engineering Kit: system context
  Person(eng, "Software engineer", "Looks up flows, tools and guides.")
  Person(sec, "QA, PM, Tech Lead, Eng Manager", "Consult the roles and rituals of a demand.")
  Person(contrib, "Contributor", "Adds content and translations by pull request.")
  System(kit, "Software Engineering Kit", "Static, bilingual, offline site with demand flows, catalog, guides and journeys.")
  System_Ext(gh, "GitHub", "Repository, pull requests, Actions and Pages.")
  System_Ext(agents, "AI agents", "Read the static API and the guide.")
  Rel(eng, kit, "Navigates and reads")
  Rel(sec, kit, "Navigates and reads")
  Rel(contrib, gh, "Opens pull requests")
  Rel(gh, kit, "Builds and publishes on a release tag")
  Rel(agents, kit, "Reads api/*.json")
```

### Level 2: containers

```mermaid
C4Container
  title Software Engineering Kit: containers
  Person(contrib, "Contributor")
  Person(reader, "Reader")
  System_Boundary(kit, "Software Engineering Kit") {
    Container(content, "Content", "Markdown + YAML", "content/pt-BR, content/en, content/guide, content/data, ids.lock.json")
    Container(lib, "Domain libraries", "TypeScript", "lib/: flows, catalog, journeys, experience, common, kit")
    Container(tools, "Tools", "tsx scripts", "tools/: validate, site build, preview and smoke, schema, guide CLI, prices")
    Container(site, "Site", "Astro 7, static output", "Pages, islands, Pagefind index, static API")
  }
  System_Ext(gh, "GitHub Actions and Pages")
  Rel(contrib, content, "Edits")
  Rel(tools, content, "Validates")
  Rel(tools, lib, "Uses")
  Rel(site, lib, "Reads content through lib/kit")
  Rel(lib, content, "Loads")
  Rel(gh, tools, "Runs validate, tests, build and smoke")
  Rel(gh, site, "Publishes site/dist")
  Rel(reader, site, "Browses, offline")
```

The components of each container are in [componentes.md](componentes.md).
