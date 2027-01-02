---
id: api_gateway
tipo: padrao
nome: API Gateway
aliases:
  - API Gateway
  - Gateway de API
descricao: Ponto único de entrada para os clientes de um conjunto de serviços. Roteia, agrega respostas e centraliza autenticação, limite de taxa, cache e observabilidade.
fonte_ids:
  - ms_api_gateway
  - azure_gateway_routing
  - book_richardson
exemplo: O gateway confere a identidade, aplica 100 req/min por chave e roteia /pedidos para o serviço de pedidos.
quando_usar:
  - Expor vários serviços como uma API coerente
  - Centralizar autenticação, quotas e logs de borda
  - Traduzir protocolos entre clientes externos e serviços internos
quando_evitar:
  - Sistemas com um único serviço, em que o gateway é uma camada extra
  - Lógica de negócio, que deve ficar nos serviços e não no gateway
status: publicado
fontes:
  - id: azure_gateway_routing
    tipo: artigo
    titulo: Gateway Routing pattern (Azure Architecture Center)
    link: https://learn.microsoft.com/en-us/azure/architecture/patterns/gateway-routing
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[gateway_api_service_mesh|Gateway de API]]"
  - "[[malha_de_servicos|Service mesh]]"
  - "[[autenticacao_autorizacao_libs|Autenticação e autorização]]"
familia: distribuido-arquitetura
subfamilia: Integração e borda
problema: Clientes que falam direto com dezenas de microsserviços se acoplam a endereços, protocolos e políticas de segurança duplicadas.
tradeoffs:
  - "Ganha: borda única e políticas centralizadas; paga: ponto crítico de disponibilidade e possível gargalo"
  - "Ganha: clientes simples; paga: risco de o gateway virar um monolito de regras"
consequencias:
  - O gateway precisa de alta disponibilidade e deploy independente
  - Um gateway por tipo de cliente leva ao padrão Backend for Frontend
sinais:
  compensa:
    - "Cada serviço repete autenticação, limite e registro"
    - "Os aplicativos conhecem o endereço de vários serviços"
    - "A rota precisa mudar sem mexer no aplicativo"
  nao_compensa:
    - "Existe um só serviço por trás"
    - "O ponto de entrada passaria a guardar regra de negócio"
padroes:
  - "[[backend_for_frontend|Backend for Frontend]]"
  - "[[microservices|Microservices]]"
  - "[[rate_limiting|Rate Limiting (padrão)]]"
  - "[[service_mesh|Service Mesh]]"
  - "[[strangler_fig|Strangler Fig]]"
casosDeUso:
  - "[[integracao_de_apis_e_webhooks|Integração de APIs e webhooks]]"
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
  - "[[conectar_vendedores_e_compradores_em_escala|Conectar vendedores e compradores em escala]]"
  - "[[entregar_produto_b2b|Software B2B (média empresa)]]"
variacoes: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# API Gateway
<!-- padrao:gen -->

## A ideia
É a recepção do prédio. O cliente fala com um endereço só, e a recepção confere quem é e encaminha para o serviço certo.

```mermaid
flowchart TD
  A["Aplicativo"]:::base --> G["Gateway: confere acesso, limita e encaminha"]:::foco
  B["Site"]:::base --> G
  P["Parceiro"]:::base --> G
  G --> S1["Pedidos"]:::bom
  G --> S2["Catálogo"]:::bom
  G --> S3["Pagamentos"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Se Catálogo for dividido em dois, só a rota muda. Os clientes nem percebem.

## O que fica nele, e o que não fica
| No gateway | No serviço |
|---|---|
| Quem é você? | Você pode ver **este** pedido? |
| Limite de chamadas | Regra de negócio |
| Para onde encaminhar | Validação do conteúdo |
| Registro de entrada | Dados |

## Erros comuns
- Confiar só nele para a segurança. O serviço também confere o acesso, porque alguém pode chegar por dentro.
- Deixar os serviços abertos para a internet ao lado do gateway.
- Pôr regra de negócio. Todo time passa a depender de uma mudança ali.
- Uma cópia só. Se ele cai, cai tudo.

## Ele ou outra coisa?
- **Um serviço só por trás:** um proxy simples já basta.
- **Clientes muito diferentes:** veja [[backend_for_frontend|Backend for Frontend]].
- **Chamadas entre os seus serviços:** é assunto de [[service_mesh|Service Mesh]].

## Para quem já tem experiência
- Teste a carga no gateway: ele pode ser o gargalo e pode também derrubar quem está atrás.
- Juntar respostas de vários serviços é útil, mas decida o que devolver quando um deles falha.
- Trate as rotas como código, com revisão e volta rápida.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
