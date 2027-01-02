---
id: artefato_de_trabalho
tipo: abordagem
nome: "Artefato"
glossario: true
aliases:
  - "tipo de artefato"
descricao: "Algo concreto que uma tarefa produz e outra pessoa consegue usar ou conferir: um documento, um código, um registro ou uma evidência."
exemplo: "O relatório de testes é um artefato: sai da tarefa de testar e entra na decisão de publicar."
quando_usar:
  - "Ao definir o que prova que uma tarefa terminou"
  - "Ao combinar o que um time entrega ao outro"
quando_evitar:
  - "Para produzir um documento que ninguém vai ler"
status: publicado
fonte_ids:
  - nist_artifact
fontes:
  - id: nist_artifact
    tipo: artigo
    titulo: "NIST Glossary, Artifact"
    link: https://csrc.nist.gov/glossary/term/artifact
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - processo
---
# Artefato

## A ideia
É o que fica **depois** que a tarefa termina, e que outra pessoa consegue pegar e usar. Se a saída de uma tarefa não é entrada de nenhuma outra, pergunte se ela é necessária.

```mermaid
flowchart TD
  T["Tarefa: testar"]:::base --> A["Artefato: relatório de testes"]:::foco --> D["Decisão: publicar?"]:::base
  A -. "ninguém usa?" .-> X["Talvez não precise existir"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## Tipos
- **Documento:** explica ou registra uma decisão.
- **Código ou configuração:** faz o sistema funcionar.
- **Evidência:** prova que algo foi feito, como o resultado de um teste.
- **Ação:** uma mudança no ambiente, como um acesso criado.

## Tamanho certo
Escreva o mínimo que a próxima pessoa precisa. Um parágrafo pode bastar.

## Para quem já tem experiência
- Prefira o artefato que o trabalho já gera, como o registro do pipeline, ao documento escrito só para provar.
- Guarde perto do que ele descreve e com a mesma versão. Longe, ele envelhece sozinho.
- Diga quem é o próximo leitor. Sem leitor, não há como saber o tamanho certo.
- Agente de IA produz texto sem custo aparente. O custo passa a ser de quem lê.

## Próximo passo
Para ver quais saem de cada trabalho, abra uma demanda, como [[feature|Feature]], e olhe o que cada tarefa entrega.

Relacionado: [[tarefa_do_fluxo|Tarefa]] e [[tec_definition_of_ready|Definition of Ready]].
