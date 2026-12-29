---
id: ghidra
tipo: ferramenta
nome: Ghidra
formasDeEntrega:
  - APLICATIVO
empresa: '[[national_security_agency|National Security Agency]]'
aliases:
  - Ghidra
website: https://github.com/NationalSecurityAgency/ghidra
categorias:
  - '[[engenharia_reversa_ferramentas|Engenharia reversa]]'
  - "[[seguranca_ofensiva|Segurança ofensiva]]"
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
linguagens:
  - java
porte:
  - freelance
  - pequena
  - media
  - grande
segmentos:
  - seguranca
  - desenvolvimento-software
restricoes:
  - trate amostras suspeitas em ambiente isolado
dataVerificacao: '2026-11-29'
licenca:
  - Apache-2.0
tags:
  - ferramenta
  - engenharia-reversa
destaques:
  - categoria: engenharia_reversa_ferramentas
    nivel: essencial
    criterio: não verificado
---
# Ghidra
## Informações Básicas
- **Empresa/Fabricante:** [[national_security_agency|National Security Agency]]
- **Website:** https://github.com/NationalSecurityAgency/ghidra
- **Repositório oficial:** https://github.com/NationalSecurityAgency/ghidra
- **Preço (USD):** gratuito, Apache-2.0, lido em 2026-11-29
## Descrição
Framework de engenharia reversa de software com desmontagem, descompilação e automação por scripts.
## Quando Utilizar
- Análise estática e descompilação de binários nativos sem custo de licença.
- Base de análise para ferramentas de agente como o REA.
### Quando NÃO utilizar
- Quando o alvo é bytecode Android: o [[jadx|jadx]] é mais direto.
## Restrições e Especificações
- trate amostras suspeitas em ambiente isolado
## Alternativas e complementos
- [[rea|REA]]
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
- [[descompilacao|Descompilação]]
