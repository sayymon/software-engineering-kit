---
id: opencode
tipo: ferramenta
nome: OpenCode
formasDeEntrega:
  - SOFTWARE
aliases:
  - OpenCode
  - opencode
website: https://github.com/sst/opencode
categorias:
  - "[[agente_codigo|Agente de código]]"
funcionalidades:
  - "[[geracao_de_codigo|Geração de código]]"
  - "[[edicao_de_codebase|Edição de codebase]]"
  - "[[tool_use_funcionalidade|Tool use]]"
  - "[[mcp|MCP]]"
casosDeUso:
  - "[[automacao_de_desenvolvimento|Automação de desenvolvimento]]"
  - "[[programacao_em_par|Programação em par]]"
  - "[[agente_que_usa_o_computador|Agente que usa o computador]]"
  - "[[agentes_autonomos_de_longa_duracao|Agentes autônomos de longa duração]]"
  - "[[depuracao_e_correcao_de_bugs|Depuração e correção de bugs]]"
  - "[[migracao_e_modernizacao_de_codigo|Migração e modernização de código]]"
  - "[[refatoracao_de_codigo|Refatoração de código]]"
  - "[[resposta_a_incidentes|Resposta a incidentes]]"
  - "[[testes_de_software_e_qa|Testes de software e QA]]"
modelos: []
modeloContratacao:
  - open-source
  - free
  - subscription
  - api-pay-per-token
plataformas:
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
  - o agente é gratuito, mas o custo dos modelos depende do provedor e da conta configurados
  - o agente é gratuito; o plano Go (assinatura) e o Console (por uso) são cobrados à parte
licenca:
  - MIT
dataVerificacao: 2026-11-28
tags:
  - ferramenta
  - ia
  - agente-codigo
  - cli
---
# OpenCode
## Informações Básicas
- **Tipos:** SOFTWARE
- **Website:** https://opencode.ai
- **Repositório:** https://github.com/anomalyco/opencode
- **Categorias:** [[agente_codigo|Agente de código]]
- **Modelo de contratação:** open-source, free, subscription, api-pay-per-token
- **Licença:** MIT
- **Data de verificação:** 2026-11-28
## Descrição
[[agente_codigo|Agente de código]] aberto que roda no terminal e funciona com modelos de vários provedores. Lê as instruções do projeto em `AGENTS.md`, aceita agentes definidos em arquivos e conecta ferramentas por MCP. Neste repositório, os agentes por papel são gerados em `.opencode/agents/`, e o OpenCode pede confirmação antes de editar arquivos e rodar comandos.
## Quando Utilizar
- Quando o time quer um agente de terminal de código aberto e livre para trocar de provedor de modelo.
- Quando as instruções do projeto já estão em `AGENTS.md` e precisam servir a mais de um agente.
### Quando NÃO utilizar
- Quando o time precisa de suporte comercial e de SLA do fornecedor do agente.
## Restrições e Especificações
- o agente é gratuito, mas o custo dos modelos depende do provedor e da conta configurados
- o agente é gratuito; o plano Go (assinatura) e o Console (por uso) são cobrados à parte
## Custo e Contratação
Verificado nas páginas oficiais em 2026-11-28. Os valores mudam: confira antes de contratar.

- **Agente:** gratuito, código aberto (licença MIT).
- **Go:** assinatura mensal para modelos de pesos abertos: US$ 10 (Go), US$ 40 (Go Plus) e US$ 20 por pessoa (Go Teams, mínimo de 2), com limites de uso.
- **Console:** créditos pré-pagos, cobrados por uso conforme o modelo.
- **Fontes:** https://opencode.ai/docs/go/ e https://opencode.ai/docs/zen/
## Alternativas
- [[claude_code|Claude Code]]
- [[kiro_cli|Kiro CLI]]
## Documentação
- https://opencode.ai
- https://github.com/anomalyco/opencode
## Relacionamentos
- **Categorias:** [[agente_codigo|Agente de código]]
- **Funcionalidades:** [[geracao_de_codigo|Geração de código]], [[edicao_de_codebase|Edição de codebase]], [[tool_use_funcionalidade|Tool use]], [[mcp|MCP]]
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
