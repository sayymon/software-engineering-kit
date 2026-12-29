---
id: rea
tipo: ferramenta
nome: REA
formasDeEntrega:
  - SERVIDOR_MCP
  - UTILITARIO
empresa: '[[rea_mantenedores|REA (mantenedores)]]'
aliases:
  - REA
website: https://rea.tools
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
  - cli
  - macos
  - windows
  - linux
linguagens:
  - agnostica
porte:
  - freelance
  - pequena
  - media
  - grande
segmentos:
  - seguranca
  - desenvolvimento-software
restricoes:
  - análise nativa usa Hopper, Ghidra, IDA ou Kuna, cada um com a própria licença
  - 'instale só pelas fontes oficiais: o README avisa que nomes parecidos não são oficiais'
dataVerificacao: '2026-11-29'
licenca:
  - MIT
tags:
  - ferramenta
  - engenharia-reversa
destaques:
  - categoria: engenharia_reversa_ferramentas
    nivel: custo-beneficio
    criterio: não verificado
  - categoria: engenharia_reversa_ferramentas
    nivel: essencial
    criterio: não verificado
  - casoDeUso: engenharia_reversa_de_software
    nivel: custo-beneficio
    criterio: não verificado
---
# REA
## Informações Básicas
- **Empresa/Fabricante:** [[rea_mantenedores|REA (mantenedores)]]
- **Website:** https://rea.tools
- **Repositório oficial:** https://github.com/morluto/rea
- **Preço (USD):** gratuito, MIT, lido em 2026-11-29
## Descrição
Conecta um agente de código a ferramentas de análise por MCP e CLI: binários nativos, aplicações [[javascript|JavaScript]] e [[electron|Electron]], assemblies .NET e sites. O README informa que a análise roda localmente e que os resultados trazem evidências e limites de cada conclusão. Pacote oficial no npm: `rea-agents`.
## Quando Utilizar
- Entender como uma funcionalidade se comporta em um software que você tem autorização para examinar, sem o código-fonte.
- Pedir a um agente que investigue um alvo e cite as evidências.
### Quando NÃO utilizar
- Quando não há autorização para examinar o alvo.
- Quando enviar trechos do alvo ao modelo do agente é proibido pela política de dados.
## Restrições e Especificações
- análise nativa usa Hopper, [[ghidra|Ghidra]], IDA ou Kuna, cada um com a própria licença
- instale só pelas fontes oficiais: o README avisa que nomes parecidos não são oficiais
## Alternativas e complementos
- [[ghidra|Ghidra]]
- [[jadx|jadx]]
- [[frida|Frida]]
- [[craft_anything|Craft Anything]]
## Relacionamentos
- **Categorias:** [[engenharia_reversa_ferramentas|Engenharia reversa]]
- **Casos de uso:** [[engenharia_reversa_de_software|Engenharia reversa de software]]
- **Fundamentos:** [[engenharia_reversa|Engenharia reversa]]
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]

## Fundamentos que apoia
- [[analise_estatica|Análise estática de artefatos]]
- [[analise_dinamica|Análise dinâmica de artefatos]]
