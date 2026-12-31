---
id: to_spec
tipo: skill
nome: Conversa para spec
descricao: "Sintetiza a conversa atual em uma spec e a publica no tracker de issues do projeto, sem nova entrevista."
exemplo: "Depois de discutir o recurso de cupom recorrente, transformar a conversa em uma spec pronta para quebrar em tickets."
quando_usar:
  - "A discussão já cobriu problema, escopo e critérios, e falta registrar."
  - "O tracker de issues é a fonte de verdade do trabalho."
quando_evitar:
  - "Quando o problema ainda não foi entendido: entreviste antes com grilling."
colecao: "[[mattpocock_skills]]"
agentes:
  - "[[claude_code]]"
  - "[[kiro_cli]]"
  - "[[opencode]]"
papeis:
  - "[[pm]]"
  - "[[tech_lead]]"
tarefas:
  - "[[feat_spc_t2]]"
tecnicas:
  - "[[tec_spec_driven_development]]"
artefatos:
  - "[[spec]]"
invocacao: manual
acoesExternas: true
repositorio: https://github.com/mattpocock/skills
caminho: skills/engineering/to-spec/SKILL.md
commit: 6f7f7831a625f040a8e06a0e7954826b87ce775a
licenca:
  - MIT
dataVerificacao: 2026-11-28
fontes:
  - id: skill_to_spec
    tipo: artigo
    titulo: "SKILL.md de to-spec (mattpocock/skills)"
    link: https://github.com/mattpocock/skills/blob/6f7f7831a625f040a8e06a0e7954826b87ce775a/skills/engineering/to-spec/SKILL.md
    status_revisao: revisada
    proxima_revisao: 2027-05-28
fonte_ids:
  - skill_to_spec
status: rascunho
aliases:
  - to-spec
tags:
  - skill
  - agente-codigo
---
# Conversa para spec
## Como invocar
Só roda quando você a chama pelo nome (`to-spec`): o agente não a aciona sozinho. A forma de chamar uma skill pelo nome muda por agente e está no guia [[configurar_code_agents|Como configurar code agents]].
## Riscos e permissões
Publica a spec no tracker de issues do projeto e aplica rótulos de triagem. Confirme o destino e o texto antes de deixar a skill publicar, e use um token com escopo só de issues.
## Origem
- Coleção: [[mattpocock_skills]]
- Arquivo: https://github.com/mattpocock/skills/blob/6f7f7831a625f040a8e06a0e7954826b87ce775a/skills/engineering/to-spec/SKILL.md
- Licença: MIT
- Verificado em: 2026-11-28, no commit fixado em `skills-lock.json`.
