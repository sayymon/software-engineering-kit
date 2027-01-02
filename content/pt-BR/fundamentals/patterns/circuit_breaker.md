---
id: circuit_breaker
tipo: padrao
nome: Circuit Breaker
aliases:
  - Disjuntor
descricao: Envolve chamadas a um serviço remoto e monitora falhas. Ao passar do limite, abre o circuito e falha rápido por um período, depois testa a recuperação em modo semiaberto.
fonte_ids:
  - ms_circuit_breaker
  - fowler_circuit_breaker
  - azure_circuit_breaker
  - aws_timeouts_retries
exemplo: Após 50% de falhas em 10 s, o circuito do provedor de e-mail abre por 30 s e as chamadas vão para um provedor secundário.
quando_usar:
  - Chamadas de rede a serviços ou APIs de terceiros
  - Dependências que falham de forma intermitente ou lenta
  - Combinação com fallback e failover
quando_evitar:
  - Chamadas locais em memória
  - Chamadas raras, em que poucas amostras não permitem decidir
status: publicado
fontes:
  - id: fowler_circuit_breaker
    tipo: artigo
    titulo: CircuitBreaker (Martin Fowler)
    link: https://martinfowler.com/bliki/CircuitBreaker.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: azure_circuit_breaker
    tipo: artigo
    titulo: Circuit Breaker pattern (Azure Architecture Center)
    link: https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[frameworks_backend|Frameworks de backend]]"
  - "[[gateway_api_service_mesh|Gateway de API]]"
  - "[[malha_de_servicos|Service mesh]]"
  - "[[observabilidade_apm|Observabilidade e APM]]"
familia: distribuido-arquitetura
subfamilia: Resiliência
problema: Chamadas repetidas a uma dependência lenta ou fora do ar esgotam threads e conexões do chamador e propagam a falha em cascata.
tradeoffs:
  - "Ganha: falha rápida e proteção contra cascata; paga: parâmetros (limiar, janela, tempo aberto) para calibrar"
  - "Ganha: tempo para a dependência se recuperar; paga: pode rejeitar chamadas que teriam funcionado"
consequencias:
  - Cada estado do circuito vira métrica e alerta
  - Precisa de comportamento de fallback definido para o circuito aberto
sinais:
  compensa:
    - "A lentidão de uma dependência ocupa todas as conexões do serviço"
    - "A dependência fica fora por minutos, e não por instantes"
    - "Existe uma resposta alternativa aceitável"
  nao_compensa:
    - "A chamada é rara ou acontece em lote noturno"
    - "Sem a dependência o serviço não tem o que responder"
padroes:
  - "[[bulkhead|Bulkhead]]"
  - "[[decorator|Decorator (GoF)]]"
  - "[[dead_letter_queue|DLQ]]"
  - "[[failover|Estratégias de failover]]"
  - "[[retry_backoff_exponencial|Retry]]"
  - "[[service_mesh|Service Mesh]]"
  - "[[sidecar|Sidecar]]"
  - "[[timeout|Timeout]]"
casosDeUso:
  - "[[resposta_a_incidentes|Resposta a incidentes]]"
  - "[[observabilidade_em_producao|Observabilidade em produção]]"
  - "[[pagamentos_e_cobranca|Pagamentos e cobrança]]"
  - "[[conectar_vendedores_e_compradores_em_escala|Conectar vendedores e compradores em escala]]"
  - "[[integracao_de_apis_e_webhooks|Integração de APIs e webhooks]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
guia_ids:
  - tec_circuit_breaker
---
# Circuit Breaker
<!-- padrao:gen -->

## A ideia
Funciona como o disjuntor de casa. Quando uma dependência falha demais, ele abre, e as chamadas seguintes falham na hora, sem esperar. Depois de um tempo, deixa passar poucas chamadas para testar.

```mermaid
flowchart TD
  F["Fechado: as chamadas passam"]:::bom -- "falhas demais" --> A["Aberto: recusa na hora"]:::ruim
  A -- "passou o tempo" --> M["Meio aberto: deixa passar poucas"]:::foco
  M -- "deram certo" --> F
  M -- "falhou de novo" --> A
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Fechado é o estado normal. O nome confunde: como na eletricidade, circuito fechado é o que deixa passar.

## O que responder com o circuito aberto
Decida isto antes de instalar o disjuntor, com quem cuida do produto:
- uma resposta guardada, mesmo um pouco velha;
- outro fornecedor;
- a tela sem aquela parte, com um aviso claro.

## Erros comuns
- Contar qualquer erro. "Cliente não encontrado" é resposta normal, e não falha da dependência.
- Um disjuntor só para várias dependências: uma derruba o acesso às outras.
- Abrir com poucas chamadas. Uma falha em duas já dá 50%; exija um volume mínimo.
- Não avisar ninguém quando ele abre.

## Repetir ou abrir o circuito?
- **[[retry_backoff_exponencial|Retry]]** aposta que a falha passa em instantes.
- **Circuit Breaker** supõe que ela vai durar e para de insistir.
- Juntos, a repetição precisa parar quando o circuito está aberto.

## Para quem já tem experiência
- Ele cria dois modos de funcionamento, difíceis de testar, e pode alongar a recuperação. Uma cota de repetições às vezes basta.
- Dê à equipe um jeito de abrir e fechar à mão.
- Cada instância costuma ter o seu estado. Com muitas instâncias, elas abrem em momentos diferentes.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
