---
id: inbox_idempotent_consumer
tipo: padrao
nome: Inbox e Idempotent Consumer
aliases:
  - Idempotência
  - Inbox
  - Idempotent Consumer
  - Consumidor idempotente
descricao: O consumidor registra o identificador de cada mensagem processada (tabela inbox) e ignora repetições, de modo que processar a mesma mensagem várias vezes tenha o mesmo efeito de processá-la uma vez.
fonte_ids:
  - ms_idempotent_consumer
  - book_richardson
  - book_eip
exemplo: O consumidor de pagamentos grava message_id em uma tabela inbox na mesma transação que atualiza o saldo e ignora IDs já vistos.
quando_usar:
  - Consumidores de filas e tópicos com entrega at-least-once
  - Operações com efeito financeiro ou de inventário
  - APIs expostas a retry de clientes (use chave de idempotência)
quando_evitar:
  - Operações naturalmente idempotentes, como definir um valor absoluto, em que a verificação extra não agrega
  - Fluxos descartáveis em que duplicatas não causam dano
status: publicado
fontes:
  - id: ms_idempotent_consumer
    tipo: artigo
    titulo: "Pattern: Idempotent Consumer (microservices.io)"
    link: https://microservices.io/patterns/communication-style/idempotent-consumer.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[mensageria_streaming|Mensageria e streaming]]"
  - "[[filas_jobs_background|Filas e jobs em background]]"
familia: distribuido-arquitetura
subfamilia: Consistência e dados
problema: Brokers com entrega at-least-once, retries e reprocessamento de DLQ entregam a mesma mensagem mais de uma vez, e efeitos colaterais duplicados (cobrar duas vezes, enviar dois e-mails) causam dano real.
tradeoffs:
  - "Ganha: reprocessamento seguro; paga: uma consulta e uma escrita extras por mensagem"
  - "Ganha: simplicidade no produtor; paga: o armazenamento de IDs processados cresce e precisa de expiração"
consequencias:
  - O ID de deduplicação precisa ser estável e vir do produtor
  - A verificação e o efeito devem ocorrer na mesma transação para evitar janela de duplicação
sinais:
  compensa:
    - "A mensageria entrega ao menos uma vez e a mensagem muda dinheiro, estoque ou saldo"
    - "Já houve efeito em dobro depois de uma falha"
    - "O time quer poder repetir mensagens sem medo"
  nao_compensa:
    - "A operação já dá o mesmo resultado quando repetida"
    - "A mensagem só atualiza uma leitura que é refeita inteira"
padroes:
  - "[[competing_consumers|Competing Consumers]]"
  - "[[dead_letter_queue|DLQ]]"
  - "[[retry_backoff_exponencial|Retry]]"
  - "[[saga_orquestrada|SAGA Orquestrada]]"
  - "[[transactional_outbox|Transactional Outbox]]"
casosDeUso:
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
  - "[[pagamentos_e_cobranca|Pagamentos e cobrança]]"
  - "[[integracao_de_apis_e_webhooks|Integração de APIs e webhooks]]"
  - "[[operar_produto_financeiro|Fintech (média empresa)]]"
variacoes:
  - arq-mensageria
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Inbox e Idempotent Consumer
<!-- padrao:gen -->

## A ideia
A mensageria pode entregar a mesma mensagem duas vezes. O consumidor anota o número de cada uma que já tratou e ignora as repetidas. Idempotente quer dizer isto: fazer de novo não muda o resultado.

```mermaid
flowchart TD
  M["Mensagem 981: debitar 50"]:::base --> E{"O 981 já está anotado?"}:::foco
  E -- "sim" --> I["Ignora"]:::bom
  E -- "não" --> N
  subgraph T["Uma transação só"]
    N["Anota o 981"]:::foco --> D["Debita 50"]:::bom
  end
  style T fill:transparent,stroke:#8a94a6,stroke-dasharray:4 3,color:#8a94a6
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

**Anotar e debitar na mesma transação é o ponto central.** Separados, uma queda entre os dois cobra em dobro ou não cobra.

## Talvez você nem precise anotar
- "Mudar o status para pago" já é seguro: repetir dá no mesmo.
- "Somar 50 ao saldo" não é. Aqui você precisa da anotação.

## Erros comuns
- Consultar se já existe e só depois gravar. Duas cópias ao mesmo tempo passam pela consulta. Deixe uma regra de valor único no banco recusar a segunda.
- Gerar um número novo a cada envio. Ele precisa nascer com a mensagem e se repetir na repetição.
- Apagar as anotações cedo demais. Guarde por mais tempo do que a mensagem pode demorar para voltar.

## Para quem já tem experiência
- E-mail e cobrança em outro sistema não cabem na transação. Mande a mesma chave de idempotência ao outro lado, se ele aceitar, ou registre a intenção antes.
- A anotação é por consumidor: a chave é o par consumidor e mensagem.
- Numa API, a ideia é a mesma. O cliente manda a chave, e você devolve a resposta guardada.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Evita:** [[saga_sem_idempotencia|Saga sem idempotência]] e [[escrita_dupla|Escrita dupla sem outbox]]
