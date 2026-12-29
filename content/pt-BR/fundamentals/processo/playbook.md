---
id: playbook
tipo: abordagem
nome: "Playbook"
glossario: true
aliases:
  - "pergunta-chave"
descricao: "Um guia curto do que perguntar, fazer e evitar em uma situação que se repete."
exemplo: "Antes de publicar, o playbook lembra de três perguntas: quem é afetado, como voltar atrás e como saber que deu certo."
quando_usar:
  - "Em situações que se repetem e dependem de julgamento"
  - "Ao passar a experiência de quem já viveu a situação para quem está chegando"
quando_evitar:
  - "Para um passo mecânico, que pede um roteiro exato ou uma automação"
status: rascunho
publico: false
fonte_ids:
  - sre_introducao
fontes:
  - id: sre_introducao
    tipo: livro
    titulo: "Site Reliability Engineering, Introduction"
    link: https://sre.google/sre-book/introduction/
    status_revisao: revisada
    proxima_revisao: 2027-12-29
dataVerificacao: 2026-12-29
tags:
  - fundamentos
  - processo
---
# Playbook
O playbook orienta quem precisa decidir. Ele não substitui a decisão.

## O que costuma ter
- **Perguntas-chave:** as dúvidas que mudam o caminho. Se a resposta não muda nada, a pergunta pode sair.
- **O que fazer:** as ações que costumam funcionar.
- **O que evitar:** os erros já vistos.

## Não confunda
O [[tec_runbook|runbook]] é o passo a passo exato para um sintoma conhecido. O playbook cobre uma situação mais ampla, em que a pessoa ainda precisa avaliar.

Relacionado: [[decisao_do_fluxo|Decisão]] e [[tecnica_de_trabalho|Técnica]].
