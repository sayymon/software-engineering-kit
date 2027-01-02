---
id: cadeia_de_chamadas_sincronas
tipo: antipadrao
nome: "Cadeia de chamadas síncronas"
descricao: "Um pedido só termina depois que vários serviços se chamam em fila, cada um esperando o próximo."
exemplo: "A tela de compra chama pedidos, que chama preço, que chama promoções, que chama clientes. Se clientes demora, ninguém compra."
sintomas:
  - "O tempo de resposta é a soma de vários serviços"
  - "A lentidão de um serviço distante aparece na tela do usuário"
  - "Repetições de chamada multiplicam a carga durante uma falha"
causas:
  - "Cada serviço busca na hora o dado de que precisa"
  - "Fronteira que separou partes que sempre trabalham juntas"
consequencias:
  - "A disponibilidade do conjunto fica menor que a de cada serviço"
  - "Falha em cascata"
  - "Nenhum serviço funciona sozinho"
saida:
  - "Desenhar a cadeia e marcar o que precisa de resposta na hora"
  - "Guardar cópia local do dado que muda pouco"
  - "Passar para evento o que pode acontecer depois"
  - "Limitar espera e isolar falha no que continuar síncrono"
corrigidoPor:
  - "[[arquitetura_orientada_a_eventos|Arquitetura Orientada a Eventos]]"
  - "[[event_carried_state_transfer|Event-Carried State Transfer]]"
  - "[[timeout|Timeout]]"
  - "[[circuit_breaker|Circuit Breaker]]"
  - "[[bulkhead|Bulkhead]]"
status: publicado
fonte_ids:
  - dotnet_comunicacao
  - azure_comunicacao_entre_servicos
fontes:
  - id: dotnet_comunicacao
    tipo: artigo
    titulo: "Communication in a microservice architecture (Microsoft Learn)"
    link: https://learn.microsoft.com/en-us/dotnet/architecture/microservices/architect-microservice-container-applications/communication-in-microservice-architecture
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: azure_comunicacao_entre_servicos
    tipo: artigo
    titulo: "Design interservice communication for microservices (Azure Architecture Center)"
    link: https://learn.microsoft.com/en-us/azure/architecture/microservices/design/interservice-communication
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - antipadrao
---
# Cadeia de chamadas síncronas

## A ideia
Uma fila de pessoas passando um balde. Se **uma** para, ninguém recebe água.

```mermaid
flowchart TD
  T["Tela de compra"]:::base --> P["Pedidos"]:::base --> R["Preço"]:::base --> C["Clientes, lento"]:::ruim
  C -. "todos esperam" .-> T
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Quatro serviços em fila, cada um no ar 99,9% do tempo, dão juntos cerca de 99,6%. Quanto maior a fila, pior.

## Para quem já tem experiência
- Pergunte, em cada seta: a pessoa precisa dessa resposta **agora** para seguir?
- Chamar em paralelo reduz a espera, mas não a dependência. Se um cai, continua faltando.
- Repetição em cada nível multiplica: três tentativas em três níveis são até 27 chamadas no último.
- O prazo total nasce na tela e diminui a cada passo. Prazo igual em todos deixa gente esperando por quem já desistiu.
- Se dois serviços sempre respondem juntos, talvez sejam um só.

## Próximo passo
Parte disso pode acontecer depois? Veja [[arquitetura_orientada_a_eventos|Arquitetura Orientada a Eventos]].
