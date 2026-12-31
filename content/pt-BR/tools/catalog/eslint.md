---
id: eslint
tipo: ferramenta
nome: ESLint
formasDeEntrega:
  - SOFTWARE
empresa: "[[openjs_foundation|OpenJS Foundation]]"
aliases:
  - ESLint
website: https://eslint.org/
categorias:
  - "[[build_lint_formatacao|Build, lint e formatação]]"
funcionalidades: []
casosDeUso:
  - "[[pipelines_de_ci_e_cd|Pipelines de CI e CD]]"
modelos: []
modeloContratacao:
  - open-source
  - free
plataformas:
  - linux
  - macos
  - windows
  - cli
linguagens:
  - javascript
  - typescript
porte:
  - freelance
  - pequena
  - media
  - grande
segmentos:
  - desenvolvimento-software
restricoes:
  - sem restrições relevantes registradas
dataVerificacao: 2026-11-27
licenca:
  - MIT
tags:
  - ferramenta
  - lint
  - javascript
  - typescript
destaques:
  - categoria: build_lint_formatacao
    nivel: essencial
    criterio: não verificado
---
# ESLint
## Informações Básicas
- **Tipos:** SOFTWARE
- **Empresa/Fabricante:** [[openjs_foundation|OpenJS Foundation]]
- **Website:** https://eslint.org/
- **Categorias:** [[build_lint_formatacao|Build, lint e formatação]]
- **Modelo de contratação:** open-source, free
- **Preço (USD):** Gratuito, licença MIT (arquivo LICENSE do repositório oficial lido em 2026-11-27)
- **Data de verificação:** 2026-11-27
- **Fonte do preço:** https://eslint.org/
## Descrição
Linter plugável para [[javascript|JavaScript]] e JSX que analisa o código estaticamente para encontrar problemas, corrige muitos deles automaticamente e roda integrado a editores e pipelines de CI.
## Quando Utilizar
- Lint de [[javascript|JavaScript]] e [[typescript|TypeScript]] com regras configuráveis, parsers customizados e plugins próprios.
- Impor qualidade em pipelines de CI: o site oficial declara ser o linter de JavaScript com mais downloads no npm (mais de 203 milhões de downloads por semana, lido em 2026-11-27).
- Correção automática syntax-aware (eslint --fix) em bases de código grandes.
### Quando NÃO utilizar
- [[python|Python]]: use [[ruff|ruff]].
- Quando lint, formatação e organização de imports precisam vir de uma única ferramenta JS/TS: veja [[biome|Biome]].
- Quando a necessidade é só formatação de código: [[prettier|Prettier]] cobre sem sobrepor regras de lint.
## Compatibilidade e Plataformas
- **Plataformas:** linux, macos, windows, cli
- **Linguagens:** javascript, typescript
- **Porte:** freelance, pequena, media, grande
- **Segmentos:** desenvolvimento-software
## Restrições e Especificações
- sem restrições relevantes registradas
## Alternativas
- [[biome|Biome]]
- [[ruff|ruff]] (análogo [[python|Python]])
- [[prettier|Prettier]] (complemento de formatação, não linter)
- JSHint
- StandardJS
## Custo e Contratação
- Gratuito, licença MIT (arquivo LICENSE do repositório oficial lido em 2026-11-27)
- **Fonte:** https://eslint.org/
## Documentação
- https://eslint.org/docs/latest/
## Fundamentos que apoia
- [[analise_estatica_e_formatacao|Análise estática e formatação]]
## Relacionamentos
- **Empresa:** [[openjs_foundation|OpenJS Foundation]]
- **Categorias:** [[build_lint_formatacao|Build, lint e formatação]]
- **Casos de uso:** [[pipelines_de_ci_e_cd|Pipelines de CI e CD]]
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
