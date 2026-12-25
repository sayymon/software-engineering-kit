# Software Engineering Kit (English)

Português: [README.pt-BR.md](README.pt-BR.md). Overview: [README.md](README.md). Site: [sayymon.github.io/software-engineering-kit](https://sayymon.github.io/software-engineering-kit/en/).

## What the kit is
A place to look things up and use as a guide for software and AI engineering decisions. It gathers tools, fundamentals (patterns, data structures, algorithms and licenses), stacks, practical guides, journeys, skills and certifications, with navigation between related terms. Content is written in Portuguese (pt-BR) and gains an English layer (`content/en`) over time. The site is static (Astro, with Pagefind search).

## Run it locally
Requirement: Node 22.23.4 or newer.
```bash
npm ci
npm run build:pt-BR                                      # builds the Portuguese site (about 15 seconds)
KIT_OUT_DIR=./dist-pt-BR npm run preview -- --port 4321   # opens at http://localhost:4321/pt-BR/
npm run preview:stop                                     # stops the preview
```
Use `npm run build:en` and `KIT_OUT_DIR=./dist-en` for English. Before a pull request: `npm run validate`, `npm test`, `npm run build` and `npm run smoke`.

**Day-to-day work** (adding a note or a tool, translating, testing the output): [docs/operacao/como-trabalhar-no-kit.md](docs/operacao/como-trabalhar-no-kit.md), in Portuguese. **Editing a demand flow:** [docs/operacao/guia-de-engenharia.md](docs/operacao/guia-de-engenharia.md), in Portuguese.

## Guide command
`npm run guide -- <command>` validates, traces and decides from the guide in `content/guide/`.
```bash
npm run guide -- validar                      # errors and warnings (--estrito also fails on warnings)
npm run guide -- rastrear                     # producers, consumers and gaps of each data item
npm run guide -- rastrear <id>                # only the given item
npm run guide -- decidir --objetivo <id> --notas notas.yaml
```
`--yaml` points to another guide, `--json` switches the text output to JSON. Exit codes: 0 success, 1 problems found, 2 input error.

## Structure
| Folder | Content |
|---|---|
| `content/` | Markdown notes (`pt-BR` is the source, `en` the translation), the guide in YAML and the price plans |
| `lib/` | The domain code, used by the site and the tools |
| `site/` | The Astro site |
| `tools/` | Validation, build, preview, smoke and maintenance scripts |
| `schema/` | JSON Schemas generated from the code and the id seed |
| `docs/` | Product, architecture, operations and records ([index](docs/README.md)) |

The code is split by the same areas as the site: `flows` (demand flows), `catalog`, `journeys`, `experience` (Home and the 3D Ecossistema) and `common` (shared by all). Each area has a folder in `lib/` and one in `site/src/`, and other areas only use what it exports from `index.ts`. `npm run validate` checks these rules. More in the [architecture overview](docs/arquitetura/visao-geral.md) and the [component map](docs/arquitetura/componentes.md).

## Licenses: what applies to what
| Part | License | File |
|---|---|---|
| Code (`lib/`, `tools/`, `site/`, tests, workflows) | MIT | `LICENSE` |
| Content (notes in `content/`, documentation in `docs/` and community files) | CC BY 4.0 | `LICENSE-CONTENT` |
| Bundled Mermaid in `site/public/vendor/mermaid/` | MIT, own copyright | `site/public/vendor/mermaid/LICENSE` and `THIRD-PARTY-NOTICES.md` |

- **MIT (code):** use, copy, modify and redistribute freely, including commercially. Keep the copyright notice and the license text.
- **CC BY 4.0 (content):** share and adapt the text, including commercially. Credit the author, link the license and say whether you made changes.

Suggested attribution for the content: "Software Engineering Kit by Saymon Silva, CC BY 4.0".
Folder-level mapping lives in `REUSE.toml`. New code files carry the `SPDX-License-Identifier` header set to `MIT`. This text is informational and is not legal advice.

## Collaboration flow
1. Fork the repository, or create a branch from `main`.
2. Make the change and run `npm run validate`, `npm test`, `npm run build` and `npm run smoke`.
3. Open a Pull Request to `main`, with a Conventional Commits title.
4. The required checks run on their own: `build-test`, `dependency-review`, `npm-audit`, `codeql`, `secret-scan`, `public-terms`, `reuse` and `actionlint`.
5. The PR needs a review from the code owner (CODEOWNERS: @sayymon). The merge is a squash merge.

`main` does not accept direct pushes. Translations arrive as files under `content/en`, as described in [CONTRIBUTING.md](CONTRIBUTING.md) and `docs/arquitetura/i18n.md`. Code of conduct: [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). Vulnerabilities: [SECURITY.md](SECURITY.md).

## Release flow
Only the owner creates releases, with SemVer tags (`vX.Y.Z`) on commits that are already on `main`. Pushing the tag starts the `release` workflow. It checks the actor and the tag, runs validation, tests, build and smoke, creates the GitHub Release with generated notes and the site zip, and deploys GitHub Pages from the release. A merge to `main` does not publish the site. Details in `docs/operacao/github-pages.md` and `docs/operacao/governanca.md`.
