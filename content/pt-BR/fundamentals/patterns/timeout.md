---
id: timeout
tipo: padrao
nome: Timeout
aliases:
  - Tempo limite
descricao: Define o tempo máximo de espera por uma resposta antes de tratar a operação como falha, liberando threads, conexões e o usuário.
fonte_ids:
  - aws_timeouts_retries
exemplo: O cliente HTTP do serviço de pagamentos usa timeout de conexão de 200 ms e de leitura de 2 s.
quando_usar:
  - Toda chamada de rede (HTTP, banco, fila)
  - Fluxos com orçamento de latência definido por SLO
  - Base para Retry e Circuit Breaker
quando_evitar:
  - Operações de longa duração legítimas, que pedem modelo assíncrono em vez de um timeout longo
status: publicado
categorias:
  - "[[frameworks_backend|Frameworks de backend]]"
  - "[[gateway_api_service_mesh|Gateway de API]]"
  - "[[malha_de_servicos|Service mesh]]"
familia: distribuido-arquitetura
subfamilia: Resiliência
problema: Sem limite de espera, uma dependência lenta prende recursos do chamador indefinidamente e transforma lentidão em indisponibilidade.
tradeoffs:
  - "Ganha: recursos liberados e falha previsível; paga: o valor precisa ser calibrado pela latência medida"
  - "Ganha: base para retry e fallback; paga: timeouts curtos demais geram falsos erros e retry storms"
consequencias:
  - Os timeouts devem diminuir ao longo da cadeia de chamadas (deadline propagation)
  - O valor deve ser medido, não adivinhado
sinais:
  compensa:
    - "Existe qualquer chamada pela rede"
    - "Conexões se acumulam quando uma dependência demora"
  nao_compensa:
    - "O trabalho é longo por natureza: aí o caminho é processar em segundo plano e consultar o andamento"
padroes:
  - "[[bulkhead|Bulkhead]]"
  - "[[circuit_breaker|Circuit Breaker]]"
  - "[[load_shedding|Load Shedding]]"
  - "[[retry_backoff_exponencial|Retry]]"
casosDeUso:
  - "[[resposta_a_incidentes|Resposta a incidentes]]"
  - "[[observabilidade_em_producao|Observabilidade em produção]]"
  - "[[integracao_de_apis_e_webhooks|Integração de APIs e webhooks]]"
  - "[[pagamentos_e_cobranca|Pagamentos e cobrança]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Timeout
<!-- padrao:gen -->

## A ideia
Toda chamada pela rede pode demorar para sempre. O timeout é o limite de espera: passou dele, a chamada conta como falha, e quem chamou segue a vida.

```mermaid
flowchart TD
  C["Pedidos chama Pagamentos"]:::base --> E{"Respondeu em até 2 s?"}:::foco
  E -- "sim" --> R["Usa a resposta"]:::bom
  E -- "não" --> F["Para de esperar e solta a conexão"]:::ruim --> D["Tenta de novo, usa um plano B ou avisa a pessoa"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

**Passar do limite não quer dizer que a operação falhou.** O pagamento pode ter sido feito, e só a resposta se perdeu. Antes de repetir, garanta que repetir é seguro.

## Como escolher o valor
1. Olhe quanto a dependência demora hoje.
2. Decida quantas respostas boas você aceita perder, por exemplo 1 em cada 1.000.
3. Use o tempo em que as outras 999 chegam. É o percentil 99,9.
4. Some uma folga se a resposta vem pela internet ou se os tempos são todos parecidos.

## Erros comuns
- Confiar no padrão da biblioteca sem conferir. Ele pode ser longo demais ou não existir.
- Limite alto demais: as conexões acabam antes de ele agir.
- Limite baixo demais: uma lentidão pequena vira falha em massa, e as repetições pioram tudo.
- Esquecer o tempo de abrir a conexão, que é separado do tempo de resposta.

## Para quem já tem experiência
- Passe adiante o tempo que resta. Um serviço interno não deve trabalhar numa resposta que ninguém mais espera.
- Depois de uma publicação, a primeira conexão segura demora mais. Abra as conexões antes de receber tráfego.
- O limite total precisa cobrir todas as tentativas, e não só cada uma.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
