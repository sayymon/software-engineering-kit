---
id: domain_modeling
tipo: skill
nome: Modelagem de domínio
descricao: "Constrói e afina o modelo de domínio do projeto: termos, glossário (GLOSSARY.md) e decisões registradas como ADR."
exemplo: "Separar \"cupom\" de \"promoção\" no glossário e registrar em ADR por que são agregados diferentes."
quando_usar:
  - "A conversa usa termos ambíguos ou com dois significados."
  - "Uma decisão de modelagem precisa ficar registrada."
quando_evitar:
  - "Mudanças que não tocam o vocabulário nem a estrutura do domínio."
colecao: "[[mattpocock_skills]]"
agentes:
  - "[[claude_code]]"
  - "[[kiro_cli]]"
  - "[[opencode]]"
papeis:
  - "[[arquiteto]]"
  - "[[engenheiro_de_dados]]"
tarefas:
  - "[[feat_spc_t3]]"
  - "[[feat_spc_t5]]"
tecnicas:
  - "[[tec_ddd_estrategico]]"
  - "[[tec_adrs]]"
artefatos:
  - "[[adrs_da_feature]]"
invocacao: ambas
acoesExternas: false
repositorio: https://github.com/mattpocock/skills
caminho: skills/engineering/domain-modeling/SKILL.md
commit: 6f7f7831a625f040a8e06a0e7954826b87ce775a
licenca:
  - MIT
dataVerificacao: 2026-11-28
fontes:
  - id: skill_domain_modeling
    tipo: artigo
    titulo: "SKILL.md de domain-modeling (mattpocock/skills)"
    link: https://github.com/mattpocock/skills/blob/6f7f7831a625f040a8e06a0e7954826b87ce775a/skills/engineering/domain-modeling/SKILL.md
    status_revisao: revisada
    proxima_revisao: 2027-05-28
fonte_ids:
  - skill_domain_modeling
status: rascunho
aliases:
  - domain-modeling
tags:
  - skill
  - agente-codigo
---
# Modelagem de domínio
## Como invocar
O agente aciona a skill sozinho quando a tarefa combina com a descrição dela, e você também pode chamá-la pelo nome (`domain-modeling`). A forma de chamar uma skill pelo nome muda por agente e está no guia [[configurar_code_agents|Como configurar code agents]].
## Origem
- Coleção: [[mattpocock_skills]]
- Arquivo: https://github.com/mattpocock/skills/blob/6f7f7831a625f040a8e06a0e7954826b87ce775a/skills/engineering/domain-modeling/SKILL.md
- Licença: MIT
- Verificado em: 2026-11-28, no commit fixado em `skills-lock.json`.
