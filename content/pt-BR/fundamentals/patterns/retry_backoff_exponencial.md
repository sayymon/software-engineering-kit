---
id: retry_backoff_exponencial
tipo: padrao
nome: Retry com Backoff Exponencial
aliases:
  - Retentativa
  - Retry com Backoff Exponencial
  - Exponential Backoff
descricao: Repete uma operação que falhou por motivo transitório, aumentando o intervalo entre tentativas (backoff exponencial) e adicionando jitter aleatório para não sincronizar clientes.
fonte_ids:
  - azure_retry
  - aws_timeouts_retries
exemplo: O cliente tenta após 100 ms, 200 ms e 400 ms com jitter, e desiste na quarta falha, com aviso a quem chamou.
quando_usar:
  - Erros transitórios (timeout, 503, throttling)
  - Operações idempotentes ou protegidas por chave de idempotência
  - Chamadas a serviços gerenciados que aplicam rate limiting
quando_evitar:
  - Erros permanentes (400, 404, validação)
  - Operações não idempotentes sem proteção contra duplicidade
status: publicado
fontes:
  - id: azure_retry
    tipo: artigo
    titulo: Retry pattern (Azure Architecture Center)
    link: https://learn.microsoft.com/en-us/azure/architecture/patterns/retry
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[frameworks_backend|Frameworks de backend]]"
  - "[[gateway_api_service_mesh|Gateway de API]]"
  - "[[malha_de_servicos|Service mesh]]"
familia: distribuido-arquitetura
subfamilia: Resiliência
problema: Falhas transitórias de rede e de dependências desaparecem sozinhas, mas retries imediatos e sincronizados aumentam a carga justamente quando o serviço está sobrecarregado.
tradeoffs:
  - "Ganha: absorve falhas transitórias sem intervenção; paga: latência maior e carga adicional na dependência"
  - "Ganha: menos erros visíveis ao usuário; paga: pode esconder problemas se não houver métrica de tentativas"
consequencias:
  - Retries em várias camadas se multiplicam, e por isso um orçamento de retry por requisição é necessário
  - O número máximo de tentativas deve caber no timeout total
sinais:
  compensa:
    - "As falhas somem sozinhas em segundos"
    - "A operação pode ser repetida sem efeito em dobro"
  nao_compensa:
    - "O erro é de regra ou de permissão, e vai se repetir"
    - "Quem chamou já desistiu antes da segunda tentativa"
    - "A dependência está sobrecarregada, e repetir piora"
padroes:
  - "[[circuit_breaker|Circuit Breaker]]"
  - "[[dead_letter_queue|DLQ]]"
  - "[[failover|Estratégias de failover]]"
  - "[[inbox_idempotent_consumer|Idempotência]]"
  - "[[timeout|Timeout]]"
casosDeUso:
  - "[[integracao_de_apis_e_webhooks|Integração de APIs e webhooks]]"
  - "[[resposta_a_incidentes|Resposta a incidentes]]"
  - "[[pagamentos_e_cobranca|Pagamentos e cobrança]]"
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
variacoes:
  - arq-mensageria
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Retry com Backoff Exponencial
<!-- padrao:gen -->

## A ideia
Muita falha de rede passa sozinha em instantes. Então vale tentar de novo, mas esperando cada vez mais, para não bater à porta de um serviço que já está sofrendo.

```mermaid
flowchart TD
  C["Chama o serviço"]:::base -- "deu certo" --> R["Segue"]:::bom
  C -- "falhou" --> P{"Vale tentar de novo?"}:::foco
  P -- "não" --> F["Desiste e avisa"]:::ruim
  P -- "sim" --> W["Espera: 100 ms, 200 ms, 400 ms, mais um sorteio"]:::base --> C
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

O **sorteio** (jitter) muda um pouco a espera de cada cliente. Sem ele, todos voltam no mesmo instante e derrubam o serviço de novo.

## Repetir ou não?
| O que aconteceu | O que fazer |
|---|---|
| Tempo esgotado, serviço indisponível | Repetir com espera, se a operação puder ser repetida |
| Pediram para ir mais devagar (429) | Esperar o tempo indicado na resposta |
| Dado inválido, sem permissão, não encontrado | Não repetir: o resultado será o mesmo |
| Cobrança ou criação sem proteção contra duplicidade | Não repetir antes de [[inbox_idempotent_consumer|tornar a operação segura]] |

## Erros comuns
- Repetir em todas as camadas. Com cinco camadas e três tentativas em cada uma, o banco no fim da fila recebe 243 vezes a carga. Escolha um ponto só.
- Repetir na hora, sem espera.
- Não pôr limite de tentativas.
- Esconder o problema: registre as repetições, senão ninguém vê que a dependência piorou.

## Para quem já tem experiência
- Limite também o total de repetições do cliente, com uma cota que se esgota. Isso segura a carga sem a mudança brusca de um [[circuit_breaker|Circuit Breaker]].
- Ponha teto na espera: a exponencial cresce rápido.
- Uma tela pede poucas tentativas curtas. Um lote noturno aceita muitas e longas.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
