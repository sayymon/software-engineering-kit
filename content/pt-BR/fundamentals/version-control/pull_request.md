---
id: pull_request
tipo: abordagem
nome: "Pull request"
glossario: true
aliases:
  - "PR"
  - "merge request"
  - "MR"
  - "merge"
descricao: "Pedido para juntar uma mudança ao código principal, com espaço para outra pessoa ler, comentar e aprovar antes."
exemplo: "A pessoa termina a correção no seu ramo e abre um pull request. Outra lê, pede um teste a mais e aprova. Só então a mudança entra."
quando_usar:
  - "Quando mais de uma pessoa ou agente mexe no mesmo código"
  - "Quando a mudança precisa de conferência antes de entrar"
quando_evitar:
  - "Para guardar semanas de trabalho; quanto maior, menos atenção recebe"
status: rascunho
publico: false
fonte_ids:
  - github_pr
fontes:
  - id: github_pr
    tipo: artigo
    titulo: "About pull requests"
    link: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests
    status_revisao: revisada
    proxima_revisao: 2027-12-29
dataVerificacao: 2026-12-29
tags:
  - fundamentos
  - controle-de-versao
---
# Pull request
O nome muda conforme a plataforma, e a ideia é a mesma. O pedido mostra a diferença entre os dois lados e guarda a conversa.

## Um bom pedido
- É pequeno e trata de um assunto só.
- Diz o que muda e por quê.
- Conta como foi testado.
- Passa pelas verificações automáticas antes de pedir a atenção de alguém.

## Merge
É a ação de juntar os dois lados. Se os dois mudaram o mesmo trecho, há um conflito, e uma pessoa escolhe o resultado.

Relacionado: [[controle_de_versao|Controle de versão]] e [[tec_code_review|Code review]].
