---
id: mcp_builder
tipo: skill
nome: MCP Builder
descricao: "Guia a criação de servidores MCP de qualidade, com ferramentas bem desenhadas, em Python (FastMCP) ou Node e TypeScript (SDK do MCP)."
exemplo: "Expor a API interna de cupons como um servidor MCP com três ferramentas de leitura e escopo mínimo."
quando_usar:
  - "Uma integração concreta precisa ser exposta a agentes."
  - "Não existe servidor MCP pronto que cubra o caso."
quando_evitar:
  - "Quando um servidor MCP existente já atende com escopo adequado."
colecao: "[[anthropic_skills]]"
agentes:
  - "[[claude_code]]"
  - "[[kiro_cli]]"
  - "[[opencode]]"
papeis:
  - "[[engenheiro_de_ia]]"
  - "[[dev]]"
tarefas:
  - "[[com_set_t6]]"
tecnicas:
  - "[[tec_protocolo_de_ferramentas_para_agentes]]"
  - "[[tec_menor_privilegio]]"
invocacao: ambas
acoesExternas: false
repositorio: https://github.com/anthropics/skills
caminho: skills/mcp-builder/SKILL.md
commit: e4bb5d960d87126ff3b3a8af1a104b7db67560ba
licenca:
  - Apache-2.0
dataVerificacao: 2026-11-28
fontes:
  - id: skill_mcp_builder
    tipo: artigo
    titulo: "SKILL.md de mcp-builder (anthropics/skills)"
    link: https://github.com/anthropics/skills/blob/e4bb5d960d87126ff3b3a8af1a104b7db67560ba/skills/mcp-builder/SKILL.md
    status_revisao: revisada
    proxima_revisao: 2027-05-28
fonte_ids:
  - skill_mcp_builder
status: rascunho
aliases:
  - mcp-builder
tags:
  - skill
  - agente-codigo
---
# MCP Builder
## Como invocar
O agente aciona a skill sozinho quando a tarefa combina com a descrição dela, e você também pode chamá-la pelo nome (`mcp-builder`). A forma de chamar uma skill pelo nome muda por agente e está no guia [[configurar_code_agents|Como configurar code agents]].
## Origem
- Coleção: [[anthropic_skills]]
- Arquivo: https://github.com/anthropics/skills/blob/e4bb5d960d87126ff3b3a8af1a104b7db67560ba/skills/mcp-builder/SKILL.md
- Licença: Apache-2.0
- Verificado em: 2026-11-28, no commit fixado em `skills-lock.json`.
