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
status: rascunho
publico: false
fonte_ids:
  - dotnet_comunicacao
  - azure_comunicacao_entre_servicos
fontes:
  - id: dotnet_comunicacao
    tipo: artigo
    titulo: "Communication in a microservice architecture (Microsoft Learn)"
    link: https://learn.microsoft.com/en-us/dotnet/architecture/microservices/architect-microservice-container-applications/communication-in-microservice-architecture
    status_revisao: revisada
    proxima_revisao: 2027-12-29
  - id: azure_comunicacao_entre_servicos
    tipo: artigo
    titulo: "Design interservice communication for microservices (Azure Architecture Center)"
    link: https://learn.microsoft.com/en-us/azure/architecture/microservices/design/interservice-communication
    status_revisao: revisada
    proxima_revisao: 2027-12-29
dataVerificacao: 2026-12-29
tags:
  - antipadrao
---
