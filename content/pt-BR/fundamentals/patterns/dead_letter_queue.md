---
id: dead_letter_queue
tipo: padrao
nome: Dead Letter Queue
aliases:
  - Dead Letter Queue
  - Dead Letter Channel
descricao: Fila separada que recebe mensagens que falharam após as tentativas configuradas. Preserva a mensagem para inspeção e reprocessamento, sem bloquear o fluxo principal.
fonte_ids:
  - eip_dlq
  - book_eip
  - azure_competing_consumers
exemplo: Após 5 tentativas, a mensageria move a mensagem para a fila de falhas e um alarme avisa o time.
quando_usar:
  - Qualquer consumidor com retry limitado
  - Fluxos em que perder mensagens é inaceitável
  - Depuração de falhas de contrato ou de dados
quando_evitar:
  - Dados descartáveis em que a falha pode ser ignorada
  - Quando ninguém monitora nem reprocessa a DLQ, o que a transforma em lixeira silenciosa
status: publicado
fontes:
  - id: eip_dlq
    tipo: artigo
    titulo: Dead Letter Channel (Enterprise Integration Patterns)
    link: https://www.enterpriseintegrationpatterns.com/patterns/messaging/DeadLetterChannel.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[mensageria_streaming|Mensageria e streaming]]"
  - "[[filas_jobs_background|Filas e jobs em background]]"
familia: distribuido-arquitetura
subfamilia: Mensageria
problema: Uma mensagem venenosa repetida trava a fila ou é perdida após esgotar os retries, e o time não consegue investigar nem reprocessar.
tradeoffs:
  - "Ganha: a mensagem com defeito fica guardada e o fluxo principal segue; paga: uma fila extra para monitorar e alertar"
  - "Ganha: diagnóstico com payload original; paga: reprocessar exige idempotência e ferramenta de redrive"
consequencias:
  - Alarme sobre profundidade da DLQ passa a ser obrigatório
  - Redrive precisa de política para não repetir a falha
sinais:
  compensa:
    - "Uma mensagem com defeito trava as seguintes"
    - "O time precisa examinar e reenviar o que falhou"
  nao_compensa:
    - "Ninguém vai olhar a fila de falhas"
    - "A ordem é obrigatória e pular uma mensagem quebra as próximas"
padroes:
  - "[[circuit_breaker|Circuit Breaker]]"
  - "[[competing_consumers|Competing Consumers]]"
  - "[[failover|Estratégias de failover]]"
  - "[[inbox_idempotent_consumer|Idempotência]]"
  - "[[retry_backoff_exponencial|Retry]]"
casosDeUso:
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
  - "[[integracao_de_apis_e_webhooks|Integração de APIs e webhooks]]"
  - "[[resposta_a_incidentes|Resposta a incidentes]]"
  - "[[engenharia_de_dados_e_etl|Engenharia de dados e ETL]]"
variacoes:
  - arq-mensageria
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Dead Letter Queue
<!-- padrao:gen -->

## A ideia
Uma mensagem com defeito falha, volta para a fila e falha de novo, sem fim. Depois de algumas tentativas, ela vai para uma fila à parte, e as outras seguem.

```mermaid
flowchart TD
  F["Fila principal"]:::base --> C["Consumidor tenta processar"]:::base --> E{"Deu certo?"}:::foco
  E -- "sim" --> OK["Pronto"]:::bom
  E -- "não, até 5 vezes" --> F
  E -- "falhou 5 vezes" --> D["Fila de falhas"]:::ruim --> P["Pessoa investiga, corrige e reenvia"]:::foco
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

A fila de falhas não conserta nada. Ela guarda o problema para alguém olhar.

## O que fazer com uma mensagem parada
1. Veja o motivo da falha e quantas há com o mesmo motivo.
2. Corrija a causa: o código, o dado ou a dependência que caiu.
3. Reenvie poucas e confira.
4. Reenvie o resto, ou descarte com registro do porquê.

## Erros comuns
- Ninguém recebe o alerta. Uma mensagem parada já merece aviso.
- Reenviar tudo sem corrigir a causa. Elas voltam.
- Esquecer que a fila de falhas também tem prazo de guarda. Vencido, a mensagem some.
- Mandar para lá todas as mensagens quando a causa é uma dependência fora do ar. Nesse caso, pause o consumo.

## Para quem já tem experiência
- Guarde junto o motivo, a fila de origem, o horário e o número de tentativas.
- Reenviar é processar de novo: o consumidor precisa ser [[inbox_idempotent_consumer|idempotente]].
- Se a ordem importa, pular uma mensagem quebra as seguintes da mesma chave. Pare a chave, e não a fila toda.
- O conteúdo pode ter dado pessoal. Aplique o mesmo controle de acesso e prazo da fila principal.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
