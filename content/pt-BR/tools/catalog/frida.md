---
id: frida
tipo: ferramenta
nome: Frida
formasDeEntrega:
  - BIBLIOTECA
  - UTILITARIO
empresa: '[[frida_mantenedores|Frida (mantenedores)]]'
aliases:
  - Frida
website: https://frida.re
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
  - windows
  - macos
  - linux
  - android
  - ios
  - cli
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
  - 'executa código dentro do processo observado: use ambiente isolado'
dataVerificacao: '2026-11-29'
licenca: []
tags:
  - ferramenta
  - engenharia-reversa
destaques:
  - categoria: engenharia_reversa_ferramentas
    nivel: essencial
    criterio: não verificado
---
# Frida
## Informações Básicas
- **Empresa/Fabricante:** [[frida_mantenedores|Frida (mantenedores)]]
- **Website:** https://frida.re
- **Repositório oficial:** https://github.com/frida/frida
- **Preço (USD):** gratuito, wxWindows Library Licence 3.1 (arquivo COPYING), lido em 2026-11-29
## Descrição
Kit de instrumentação dinâmica: injeta scripts em processos em execução para observar chamadas e dados.
## Quando Utilizar
- Confirmar em tempo de execução uma hipótese levantada na análise estática.
### Quando NÃO utilizar
- Em processos de terceiros ou de produção sem autorização.
## Restrições e Especificações
- executa código dentro do processo observado: use ambiente isolado
## Alternativas e complementos
- [[rea|REA]]
- [[ghidra|Ghidra]]
- [[jadx|jadx]]
- [[craft_anything|Craft Anything]]
## Relacionamentos
- **Categorias:** [[engenharia_reversa_ferramentas|Engenharia reversa]]
- **Casos de uso:** [[engenharia_reversa_de_software|Engenharia reversa de software]]
- **Fundamentos:** [[engenharia_reversa|Engenharia reversa]]
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]

## Fundamentos que apoia
- [[analise_dinamica|Análise dinâmica de artefatos]]
