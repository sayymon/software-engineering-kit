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
status: publicado
fonte_ids:
  - sre_introducao
fontes:
  - id: sre_introducao
    tipo: livro
    titulo: "Site Reliability Engineering, Introduction"
    link: https://sre.google/sre-book/introduction/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - processo
---
# Playbook

## A ideia
É o conselho de quem já passou por isso, escrito em uma página: **o que perguntar, o que fazer e o que evitar**. Ele orienta quem decide, e não decide no lugar da pessoa.

```mermaid
flowchart TD
  S["A mesma situação aparece de novo"]:::base --> P{"Ainda é preciso avaliar?"}:::foco
  P -- "sim" --> B["Playbook: perguntas e cuidados"]:::bom
  P -- "não, é sempre igual" --> R["Roteiro exato, ou automação"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## O que costuma ter
- **Perguntas-chave:** as dúvidas que mudam o caminho. Se a resposta não muda nada, a pergunta pode sair.
- **O que fazer:** as ações que costumam funcionar.
- **O que evitar:** os erros já vistos.

## Não confunda
O [[tec_runbook|runbook]] é o passo a passo exato para um sintoma conhecido. O playbook cobre uma situação mais ampla, em que a pessoa ainda precisa avaliar.

## Para quem já tem experiência
- Escreva logo depois de viver a situação, enquanto as dúvidas estão frescas.
- Ponha a data e o dono. Um playbook errado custa mais que nenhum.
- Alguém que nunca viveu a situação deve conseguir usar. Teste com essa pessoa.
- Um livro de 2016 sobre confiabilidade relata, numa grande empresa de internet, recuperação cerca de três vezes mais rápida com as práticas escritas antes. É a experiência de uma empresa, e não uma garantia.

## Próximo passo
Cada demanda do kit tem o seu. Abra [[incidente|Incidente]] para ver um exemplo.

Relacionado: [[decisao_do_fluxo|Decisão]] e [[tecnica_de_trabalho|Técnica]].
