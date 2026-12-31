---
id: stryker
tipo: ferramenta
nome: Stryker
formasDeEntrega:
  - BIBLIOTECA
  - SOFTWARE
empresa: "[[stryker_comunidade|Stryker (comunidade)]]"
aliases:
  - Stryker Mutator
website: https://stryker-mutator.io
categorias:
  - "[[frameworks_testes|Frameworks de testes]]"
funcionalidades: []
tecnicas:
  - "[[tec_mutation_testing|Teste de mutação]]"
casosDeUso:
  - "[[testes_de_software_e_qa|Testes de software e QA]]"
modelos: []
modeloContratacao:
  - open-source
  - free
plataformas:
  - cli
  - linux
  - macos
  - windows
linguagens:
  - javascript
  - typescript
porte:
  - freelance
  - pequena
  - media
  - grande
segmentos:
  - geral
  - desenvolvimento-software
restricoes:
  - executa a suíte muitas vezes; comece por área crítica e limite o escopo
dataVerificacao: 2026-12-02
licenca:
  - Apache-2.0
tags:
  - ferramenta
  - testes
  - mutacao
destaques:
  - categoria: frameworks_testes
    nivel: custo-beneficio
    criterio: teste de mutação para JavaScript e TypeScript, licença Apache-2.0 lida em 2026-12-02
---
# Stryker
## Informações Básicas
- **Tipos:** BIBLIOTECA, SOFTWARE
- **Empresa/Fabricante:** [[stryker_comunidade|Stryker (comunidade)]]
- **Website:** https://stryker-mutator.io
- **Categorias:** [[frameworks_testes|Frameworks de testes]]
- **Modelo de contratação:** open-source, free
- **Preço (USD):** gratuito, Apache-2.0
- **Data de verificação:** 2026-12-02
- **Fonte do preço:** https://github.com/stryker-mutator/stryker-js
## Descrição
Framework de teste de mutação para JavaScript e TypeScript que altera o código e verifica se a suíte detecta a mudança.
## Quando Utilizar
- Suíte crítica em que cobertura alta não garante confiança
- Revisão de testes frágeis ou que passam sempre
- Área com regra de negócio e muitos casos de fronteira
### Quando NÃO utilizar
- Como métrica única de qualidade
- Em base inteira sem priorização; o custo de execução cresce rápido
## Compatibilidade e Plataformas
- **Plataformas:** cli, linux, macos, windows
- **Linguagens:** javascript, typescript
- **Porte:** freelance, pequena, media, grande
- **Segmentos:** geral, desenvolvimento-software
## Restrições e Especificações
- Roda a suíte por mutante; limite o escopo e o tempo
- Mutante sobrevivente pede teste ou remoção de código morto, não só exclusão da regra
- Integre ao pipeline com limite por área, não no repositório inteiro
## Alternativas
- [[pact|Pact]]
- [[vitest|Vitest]]
## Custo e Contratação
- Gratuito, licença Apache-2.0, lida no repositório em 2026-12-02
- **Fonte:** https://github.com/stryker-mutator/stryker-js
## Relacionamentos
- **Empresa:** [[stryker_comunidade|Stryker (comunidade)]]
- **Categorias:** [[frameworks_testes|Frameworks de testes]]
