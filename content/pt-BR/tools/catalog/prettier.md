---
id: prettier
tipo: ferramenta
nome: Prettier
formasDeEntrega:
  - SOFTWARE
empresa: "[[prettier_comunidade|Prettier (comunidade)]]"
aliases:
  - Prettier
website: https://prettier.io/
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
  - Formatador opinativo com poucas opções de configuração por design (filosofia documentada no site oficial)
dataVerificacao: 2026-11-27
licenca:
  - MIT
tags:
  - ferramenta
  - formatacao
destaques:
  - categoria: build_lint_formatacao
    nivel: essencial
    criterio: não verificado
---
# Prettier
## Informações Básicas
- **Tipos:** SOFTWARE
- **Empresa/Fabricante:** [[prettier_comunidade|Prettier (comunidade)]]
- **Website:** https://prettier.io/
- **Categorias:** [[build_lint_formatacao|Build, lint e formatação]]
- **Modelo de contratação:** open-source, free
- **Preço (USD):** Gratuito, licença MIT (arquivo LICENSE do repositório oficial lido em 2026-11-27)
- **Data de verificação:** 2026-11-27
- **Fonte do preço:** https://prettier.io/
## Descrição
Formatador de código opinativo e multi-linguagem: suporta [[javascript|JavaScript]], [[typescript|TypeScript]], JSX, JSON, CSS, SCSS, Less, HTML, Vue, [[angular|Angular]], Markdown, YAML e GraphQL, com plugins comunitários para outras linguagens.
## Quando Utilizar
- Padronizar estilo sem discussão em code review: o arquivo é reformatado na gravação e o debate de estilo sai da revisão.
- Bases polyglota de web com uma única ferramenta de formatação cobrindo JS, TS, JSON, CSS, HTML, Markdown, YAML e GraphQL.
- Times grandes que precisam de formatação consistente com pouca configuração.
### Quando NÃO utilizar
- Quando o estilo do time exige configuração fina de formato: por design, o Prettier oferece poucas opções.
- Quando lint, formatação e organização de imports precisam vir de uma única ferramenta JS/TS: veja [[biome|Biome]].
- [[python|Python]]: [[ruff|ruff]] formata seguindo o estilo Black.
## Compatibilidade e Plataformas
- **Plataformas:** linux, macos, windows, cli
- **Linguagens:** javascript, typescript
- **Porte:** freelance, pequena, media, grande
- **Segmentos:** desenvolvimento-software
## Restrições e Especificações
- Formatador opinativo com poucas opções de configuração por design (filosofia documentada no site oficial)
## Alternativas
- [[biome|Biome]]
- [[ruff|ruff]]
- [[eslint|ESLint]] (linter complementar; não formata)
- dprint
## Custo e Contratação
- Gratuito, licença MIT (arquivo LICENSE do repositório oficial lido em 2026-11-27)
- **Fonte:** https://prettier.io/
## Documentação
- https://prettier.io/docs/
## Fundamentos que apoia
- [[analise_estatica_e_formatacao|Análise estática e formatação]]
## Relacionamentos
- **Empresa:** [[prettier_comunidade|Prettier (comunidade)]]
- **Categorias:** [[build_lint_formatacao|Build, lint e formatação]]
- **Casos de uso:** [[pipelines_de_ci_e_cd|Pipelines de CI e CD]]
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
