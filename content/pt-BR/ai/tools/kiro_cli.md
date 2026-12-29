---
id: kiro_cli
tipo: ferramenta
nome: Kiro CLI
formasDeEntrega:
  - SOFTWARE
empresa: "[[aws|AWS]]"
aliases:
  - Kiro CLI
categorias:
  - "[[agente_codigo|Agente de código]]"
padroes:
  - "[[human_in_the_loop|Human-in-the-Loop]]"
  - "[[plan_and_execute|Plan-and-Execute]]"
  - "[[tool_use|Tool Use]]"
funcionalidades:
  - "[[geracao_de_codigo|Geração de código]]"
  - "[[edicao_de_codebase|Edição de codebase]]"
  - "[[tool_use_funcionalidade|Tool use]]"
  - "[[mcp|MCP]]"
  - "[[automacao_de_workflow|Automação de workflow]]"
  - "[[multiagente|Multiagente]]"
casosDeUso:
  - "[[automacao_de_desenvolvimento|Automação de desenvolvimento]]"
  - "[[programacao_em_par|Programação em par]]"
  - "[[refatoracao_de_codigo|Refatoração de código]]"
  - "[[agentes_autonomos_de_longa_duracao|Agentes autônomos de longa duração]]"
modelos: []
modeloContratacao:
  - free
  - subscription
  - enterprise
plataformas:
  - macos
  - linux
  - cli
linguagens:
  - agnostica
porte:
  - freelance
  - pequena
  - media
  - grande
segmentos:
  - desenvolvimento-software
restricoes:
  - informação pública limitada sobre planos e créditos específicos da CLI
  - instalação documentada para macOS e Linux
  - requer conta Kiro ou chave de API para uso headless
dataVerificacao: 2026-11-23
tags:
  - ferramenta
  - ia
  - agente-codigo
  - kiro
  - aws
  - cli
---
# Kiro CLI
## Informações Básicas
- **Tipos:** SOFTWARE
- **Empresa/Fabricante:** [[aws|AWS]]
- **Website:** https://kiro.dev/cli/
- **Categorias:** [[agente_codigo|Agente de código]]
- **Modelo de contratação:** free, subscription, enterprise
- **Preço (USD):** não verificado: a página de preços do Kiro (https://kiro.dev/pricing/) não expõe os planos da CLI em texto legível; os planos do Kiro estão em [[kiro_ide|Kiro IDE]]
- **Data de verificação:** 2026-11-23
- **Fonte do preço:** não verificado
## Descrição
[[agente_codigo|Agente de código]] da AWS que roda no terminal, com specs, steering, hooks, MCP, subagentes, skills e modo headless para CI/CD. A CLI 3.0 usa o mesmo agent harness do [[kiro_ide|Kiro IDE]] e do Kiro Web.
## Quando Utilizar
- Fluxos no terminal e automação em CI/CD com `kiro --print` e autenticação por chave de API.
- Equipes que já usam steering, hooks e powers do [[kiro_ide|Kiro IDE]] e querem o mesmo comportamento fora da IDE.
- Editores compatíveis com ACP ([[jetbrains|JetBrains]], Eclipse, Zed) que precisam do agente Kiro.
### Quando NÃO utilizar
- Quando a interface gráfica de specs do [[kiro_ide|Kiro IDE]] é o fluxo principal.
- Quando o plano e o custo por crédito precisam estar confirmados antes da adoção (preço da CLI: não verificado).
## Compatibilidade e Plataformas
- **Plataformas:** macos, linux, cli
- **Linguagens:** agnostica
- **Porte:** freelance, pequena, media, grande
- **Segmentos:** desenvolvimento-software
## Restrições e Especificações
- informação pública limitada sobre planos e créditos específicos da CLI
- instalação documentada para macOS e Linux
- requer conta Kiro ou chave de API para uso headless
## Alternativas
- [[claude_code|Claude Code]]
- Gemini CLI
- OpenAI Codex CLI
- Amazon Q Developer
## Custo e Contratação
- não verificado: a página de preços do Kiro (https://kiro.dev/pricing/) não expõe os planos da CLI em texto legível; os planos do Kiro estão em [[kiro_ide|Kiro IDE]]
- **Fonte:** não verificado
## Documentação
- https://kiro.dev/docs/cli/
- https://kiro.dev/cli/
## Relacionamentos
- **Empresa:** [[aws|AWS]]
- **Categorias:** [[agente_codigo|Agente de código]]
- **Casos de uso:** [[automacao_de_desenvolvimento|Automação de desenvolvimento]], [[programacao_em_par|Programação em par]], [[refatoracao_de_codigo|Refatoração de código]], [[agentes_autonomos_de_longa_duracao|Agentes autônomos de longa duração]]
- **Funcionalidades:** [[geracao_de_codigo|Geração de código]], [[edicao_de_codebase|Edição de codebase]], [[tool_use_funcionalidade|Tool use]], [[mcp|MCP]], [[automacao_de_workflow|Automação de workflow]], [[multiagente|Multiagente]]
- **Relacionada:** [[kiro_ide|Kiro IDE]]
- **Relacionada:** [[kiro_crew|Kiro Crew]]
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
