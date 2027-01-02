---
id: competing_consumers
tipo: padrao
nome: Competing Consumers
aliases:
  - Consumidores concorrentes
descricao: Várias instâncias de consumidores leem da mesma fila e disputam as mensagens, de modo que cada mensagem é processada por apenas uma delas.
fonte_ids:
  - azure_competing_consumers
  - book_eip
exemplo: Dez workers consomem a fila de envio de e-mails e o autoscaling aumenta o número deles conforme o tamanho da fila.
quando_usar:
  - Escalar processamento de filas horizontalmente
  - Absorver picos de carga com workers elásticos
  - Tolerar a queda de uma instância sem parar o fluxo
quando_evitar:
  - Fluxos que exigem ordem estrita global das mensagens
  - Mensagens que precisam ser entregues a todos os consumidores (use Publish-Subscribe)
status: publicado
categorias:
  - "[[mensageria_streaming|Mensageria e streaming]]"
  - "[[filas_jobs_background|Filas e jobs em background]]"
familia: distribuido-arquitetura
subfamilia: Mensageria
problema: Um único consumidor não acompanha o volume de mensagens e vira gargalo e ponto único de falha.
tradeoffs:
  - "Ganha: vazão e resiliência; paga: a ordem entre mensagens deixa de ser garantida"
  - "Ganha: escala elástica; paga: o processamento precisa ser idempotente e sem estado local"
consequencias:
  - A ordem por chave exige partições ou grupos de mensagens
  - Mensagens venenosas precisam de DLQ
sinais:
  compensa:
    - "A fila cresce no pico e demora a esvaziar"
    - "Cada mensagem pode ser tratada sozinha"
  nao_compensa:
    - "A ordem entre as mensagens importa"
    - "O gargalo é o banco por trás, e mais consumidores pioram"
padroes:
  - "[[backpressure|Backpressure]]"
  - "[[claim_check|Claim Check]]"
  - "[[dead_letter_queue|DLQ]]"
  - "[[inbox_idempotent_consumer|Idempotência]]"
  - "[[leader_election|Leader Election]]"
  - "[[publish_subscribe|Publish-Subscribe]]"
casosDeUso:
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
  - "[[integracao_de_apis_e_webhooks|Integração de APIs e webhooks]]"
  - "[[engenharia_de_dados_e_etl|Engenharia de dados e ETL]]"
  - "[[operacao_de_loja_virtual|Operação de loja virtual]]"
variacoes:
  - arq-mensageria
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Competing Consumers
<!-- padrao:gen -->

## A ideia
Uma fila única e vários atendentes, como no banco. Cada mensagem é pega por um deles. A fila cresceu, chame mais atendentes.

```mermaid
flowchart TD
  F["Fila: e-mails para enviar"]:::foco --> A["Consumidor 1"]:::bom
  F --> B["Consumidor 2"]:::bom
  F --> C["Consumidor 3"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Se um consumidor cai no meio do trabalho, a mensagem volta para a fila e outro a pega. Por isso ela **pode ser processada duas vezes**.

## Erros comuns
- Contar com a ordem. A mensagem 2 pode terminar antes da 1.
- Não se preparar para repetição. Veja [[inbox_idempotent_consumer|Idempotent Consumer]].
- Pôr mais consumidores quando o gargalo é o banco. Só aumenta a disputa.
- Deixar o prazo de posse da mensagem menor que o trabalho. Outro consumidor a pega enquanto o primeiro ainda trabalha.

## Fila ou aviso a todos?
- **Competing Consumers:** cada mensagem vai para **um** consumidor. É divisão de trabalho.
- **[[publish_subscribe|Publish-Subscribe]]:** cada mensagem vai para **todos** os interessados. É aviso.
- Dá para juntar: cada interessado recebe a sua cópia e a divide entre vários consumidores.

## Para quem já tem experiência
- Precisa de ordem por cliente? Agrupe as mensagens pela chave, e cada grupo fica com um consumidor por vez. O número de grupos limita o paralelismo.
- Decida a quantidade de consumidores pela idade da mensagem mais antiga, e não só pelo tamanho da fila.
- Ao desligar um consumidor, pare de pegar mensagens e termine as que já pegou.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
