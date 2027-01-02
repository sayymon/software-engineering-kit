---
id: papel_no_time
tipo: abordagem
nome: "Papel"
glossario: true
aliases:
  - "função no time"
descricao: "Um conjunto de responsabilidades que alguém assume no trabalho. Uma pessoa pode ter vários papéis, e um papel pode ser dividido."
exemplo: "Num time de três pessoas, quem programa também cuida da publicação. São dois papéis na mesma pessoa."
quando_usar:
  - "Ao combinar quem responde por cada parte do trabalho"
  - "Ao notar que uma responsabilidade ficou sem ninguém"
quando_evitar:
  - "Como sinônimo de cargo; o cargo é do contrato, e o papel é do trabalho"
status: publicado
fonte_ids:
  - nist_role
fontes:
  - id: nist_role
    tipo: artigo
    titulo: "NIST Glossary, Role"
    link: https://csrc.nist.gov/glossary/term/role
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - processo
---
# Papel

## A ideia
Papel é o **chapéu** que você veste para um trabalho. A mesma pessoa troca de chapéu no mesmo dia, e um chapéu pode ser dividido.

```mermaid
flowchart TD
  P["Ana"]:::foco --> D["De manhã: programa"]:::base
  P --> O["À tarde: cuida da publicação"]:::base
  V["Chapéu sem ninguém: quem olha a segurança?"]:::ruim -.-> P
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

No time pequeno, pensar em papéis mostra o acúmulo. No grande, mostra a sobreposição.

## Papel e cargo
O cargo fica no contrato e muda pouco. O papel muda conforme a demanda: a mesma pessoa pode liderar uma entrega e apoiar outra.

## Quem fez não aprova
Mesmo com papéis acumulados, vale separar quem faz de quem confere. Quando a mesma pessoa faz as duas coisas, use uma segunda leitura ou uma conferência automática.

## Para quem já tem experiência
- Liste os papéis de que a demanda precisa e só depois ponha os nomes. O contrário esconde o que falta.
- Papel com uma pessoa só é risco. Combine quem cobre as férias.
- Agente de IA pode cumprir tarefas de um papel. A responsabilidade fica com alguém do time.
- Papel no trabalho não é permissão no sistema, mas um ajuda a definir a outra: [[least_privilege|Menor privilégio]].

## Próximo passo
Quer saber quem decide o quê? Monte uma [[matriz_raci|matriz RACI]].

Relacionado: [[matriz_raci|Matriz RACI]] e [[tarefa_do_fluxo|Tarefa]].
