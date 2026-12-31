---
id: fast_check
tipo: ferramenta
nome: fast-check
formasDeEntrega:
  - BIBLIOTECA
empresa: "[[fast_check_comunidade|fast-check (comunidade)]]"
aliases:
  - fast check
website: https://fast-check.dev/
categorias:
  - "[[frameworks_testes|Frameworks de testes]]"
funcionalidades: []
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
  - exige propriedade bem definida e gerador que represente o domínio
dataVerificacao: 2026-12-02
licenca:
  - MIT
tags:
  - ferramenta
  - testes
  - propriedades
destaques:
  - categoria: frameworks_testes
    nivel: custo-beneficio
    criterio: teste baseado em propriedades para JavaScript e TypeScript, licença MIT lida em 2026-12-02
---
# fast-check
## Informações Básicas
- **Tipos:** BIBLIOTECA
- **Empresa/Fabricante:** [[fast_check_comunidade|fast-check (comunidade)]]
- **Website:** https://fast-check.dev/
- **Categorias:** [[frameworks_testes|Frameworks de testes]]
- **Modelo de contratação:** open-source, free
- **Preço (USD):** gratuito, MIT
- **Data de verificação:** 2026-12-02
- **Fonte do preço:** https://github.com/dubzzz/fast-check
## Descrição
Biblioteca de teste baseado em propriedades para JavaScript e TypeScript, com geradores, redução de contraexemplo e integração ao runner de teste.
## Quando Utilizar
- Regra com espaço de entrada amplo, como parser, cálculo e serialização
- Complemento a exemplos concretos em código crítico
- Busca de caso de borda difícil de enumerar à mão
### Quando NÃO utilizar
- Requisito com um único exemplo e domínio estreito
- Caso com efeito externo caro e difícil de isolar
## Compatibilidade e Plataformas
- **Plataformas:** cli, linux, macos, windows
- **Linguagens:** javascript, typescript
- **Porte:** freelance, pequena, media, grande
- **Segmentos:** geral, desenvolvimento-software
## Restrições e Especificações
- A propriedade precisa ser verdadeira para todo o domínio válido
- Gerador ruim testa pouco; revise a distribuição
- Preserve a semente do contraexemplo como regressão
## Alternativas
- [[vitest|Vitest]]
- [[stryker|Stryker]]
## Custo e Contratação
- Gratuito, licença MIT, lida no repositório em 2026-12-02
- **Fonte:** https://github.com/dubzzz/fast-check
## Relacionamentos
- **Empresa:** [[fast_check_comunidade|fast-check (comunidade)]]
- **Categorias:** [[frameworks_testes|Frameworks de testes]]
