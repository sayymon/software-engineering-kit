---
id: internal_comms
tipo: skill
nome: Internal Comms
descricao: "Ajuda a redigir comunicações internas nos formatos da empresa: status, atualizações para liderança, FAQs, relatórios de incidente e de projeto."
exemplo: "Redigir o comunicado de liberação do cupom recorrente para os times de suporte e vendas."
quando_usar:
  - "Ao comunicar uma entrega, um incidente ou uma mudança para outros times."
  - "Quando o texto precisa seguir um formato recorrente."
quando_evitar:
  - "Comunicação externa com clientes, que segue outro fluxo de revisão."
colecao: "[[anthropic_skills]]"
agentes:
  - "[[claude_code]]"
  - "[[kiro_cli]]"
  - "[[opencode]]"
papeis:
  - "[[pm]]"
  - "[[suporte]]"
  - "[[sre]]"
  - "[[rte]]"
tarefas:
  - "[[com_lib_t1]]"
tecnicas:
  - "[[tec_comunicacao_incidente]]"
invocacao: ambas
acoesExternas: false
repositorio: https://github.com/anthropics/skills
caminho: skills/internal-comms/SKILL.md
commit: e4bb5d960d87126ff3b3a8af1a104b7db67560ba
licenca:
  - Apache-2.0
dataVerificacao: 2026-11-28
fontes:
  - id: skill_internal_comms
    tipo: artigo
    titulo: "SKILL.md de internal-comms (anthropics/skills)"
    link: https://github.com/anthropics/skills/blob/e4bb5d960d87126ff3b3a8af1a104b7db67560ba/skills/internal-comms/SKILL.md
    status_revisao: revisada
    proxima_revisao: 2027-05-28
fonte_ids:
  - skill_internal_comms
status: rascunho
aliases:
  - internal-comms
tags:
  - skill
  - agente-codigo
---
# Internal Comms
## Como invocar
O agente aciona a skill sozinho quando a tarefa combina com a descrição dela, e você também pode chamá-la pelo nome (`internal-comms`). A forma de chamar uma skill pelo nome muda por agente e está no guia [[configurar_code_agents|Como configurar code agents]].
## Origem
- Coleção: [[anthropic_skills]]
- Arquivo: https://github.com/anthropics/skills/blob/e4bb5d960d87126ff3b3a8af1a104b7db67560ba/skills/internal-comms/SKILL.md
- Licença: Apache-2.0
- Verificado em: 2026-11-28, no commit fixado em `skills-lock.json`.
