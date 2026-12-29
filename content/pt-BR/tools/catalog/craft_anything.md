---
id: craft_anything
tipo: ferramenta
nome: Craft Anything
formasDeEntrega:
  - APLICATIVO
  - UTILITARIO
  - SERVIDOR_MCP
empresa: '[[storytold|Storytold (ArtCraft)]]'
aliases:
  - Craft Anything
website: https://github.com/storytold/craft-anything
categorias:
  - '[[engenharia_reversa_ferramentas|Engenharia reversa]]'
funcionalidades: []
casosDeUso:
  - '[[engenharia_reversa_de_software|Engenharia reversa de software]]'
modelos: []
modeloContratacao:
  - open-source
  - free
plataformas:
  - macos
  - windows
  - linux
  - web
  - cli
linguagens:
  - rust
porte:
  - freelance
  - pequena
  - media
  - grande
segmentos:
  - seguranca
  - desenvolvimento-software
restricoes:
  - alfa inicial
  - o modo Clean room não é um sandbox do sistema operacional
  - o agente de código roda com as suas permissões
dataVerificacao: '2026-11-29'
licenca:
  - MIT
  - Apache-2.0
tags:
  - ferramenta
  - engenharia-reversa
destaques:
  - categoria: engenharia_reversa_ferramentas
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: engenharia_reversa_de_software
    nivel: custo-beneficio
    criterio: não verificado
---
# Craft Anything
## Informações Básicas
- **Empresa/Fabricante:** [[storytold|Storytold (ArtCraft)]]
- **Website:** https://github.com/storytold/craft-anything
- **Repositório oficial:** https://github.com/storytold/craft-anything
- **Preço (USD):** gratuito, MIT ou Apache-2.0 (README; a API do [[github|GitHub]] informa só Apache-2.0), lido em 2026-11-29
## Descrição
Estuda um site, aplicativo ou jogo, aciona um agente de código para construir um projeto novo e compara o resultado com o original. O modo Clean room (padrão) trabalha só com o que se vê de fora; o modo Deep libera as ferramentas que olham o interior do alvo.
## Quando Utilizar
- Reconstruir em projeto próprio uma interface ou um comportamento observável, com direito de fazê-lo.
- Comparar uma reimplementação com o original.
### Quando NÃO utilizar
- Quando for preciso uma ferramenta estável: o projeto se declara em alfa inicial.
- Quando marca, arte ou conteúdo do original não puderem ser reproduzidos.
## Restrições e Especificações
- alfa inicial
- o modo Clean room não é um sandbox do sistema operacional
- o agente de código roda com as suas permissões
## Alternativas e complementos
- [[rea|REA]]
- [[ghidra|Ghidra]]
- [[jadx|jadx]]
- [[frida|Frida]]
## Relacionamentos
- **Categorias:** [[engenharia_reversa_ferramentas|Engenharia reversa]]
- **Casos de uso:** [[engenharia_reversa_de_software|Engenharia reversa de software]]
- **Fundamentos:** [[engenharia_reversa|Engenharia reversa]]
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]

## Fundamentos que apoia
- [[reconstrucao_clean_room|Reconstrução clean room]]
