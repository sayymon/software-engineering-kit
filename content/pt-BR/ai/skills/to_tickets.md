---
id: to_tickets
tipo: skill
nome: Spec para tickets
descricao: "Quebra um plano, spec ou conversa em tickets de fatia vertical, cada um com as dependências que o bloqueiam, e publica no tracker configurado ou em arquivos locais."
exemplo: "Quebrar a spec do cupom em 9 tickets verticais, com o modelo de dados bloqueando o endpoint e o endpoint bloqueando a tela."
quando_usar:
  - "A spec foi aprovada e precisa virar trabalho delegável a pessoas e agentes."
  - "As dependências entre as partes precisam ficar explícitas."
quando_evitar:
  - "Quando a spec ainda muda a cada conversa."
colecao: "[[mattpocock_skills]]"
agentes:
  - "[[claude_code]]"
  - "[[kiro_cli]]"
  - "[[opencode]]"
papeis:
  - "[[pm]]"
  - "[[tech_lead]]"
  - "[[rte]]"
tarefas:
  - "[[feat_alo_t1]]"
  - "[[feat_alo_t3]]"
tecnicas:
  - "[[tec_wbs]]"
  - "[[tec_slicing_vertical]]"
artefatos:
  - "[[lista_de_tarefas]]"
invocacao: manual
acoesExternas: true
repositorio: https://github.com/mattpocock/skills
caminho: skills/engineering/to-tickets/SKILL.md
commit: 6f7f7831a625f040a8e06a0e7954826b87ce775a
licenca:
  - MIT
dataVerificacao: 2026-11-28
fontes:
  - id: skill_to_tickets
    tipo: artigo
    titulo: "SKILL.md de to-tickets (mattpocock/skills)"
    link: https://github.com/mattpocock/skills/blob/6f7f7831a625f040a8e06a0e7954826b87ce775a/skills/engineering/to-tickets/SKILL.md
    status_revisao: revisada
    proxima_revisao: 2027-05-28
fonte_ids:
  - skill_to_tickets
status: rascunho
aliases:
  - to-tickets
tags:
  - skill
  - agente-codigo
---
# Spec para tickets
## Como invocar
Só roda quando você a chama pelo nome (`to-tickets`): o agente não a aciona sozinho. A forma de chamar uma skill pelo nome muda por agente e está no guia [[configurar_code_agents|Como configurar code agents]].
## Riscos e permissões
Publica um ticket por fatia no tracker configurado, com as ligações de bloqueio. Revise a lista de tickets antes da publicação e confira que nenhuma issue pai é alterada.
## Origem
- Coleção: [[mattpocock_skills]]
- Arquivo: https://github.com/mattpocock/skills/blob/6f7f7831a625f040a8e06a0e7954826b87ce775a/skills/engineering/to-tickets/SKILL.md
- Licença: MIT
- Verificado em: 2026-11-28, no commit fixado em `skills-lock.json`.
