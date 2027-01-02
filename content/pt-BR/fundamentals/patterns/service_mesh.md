---
id: service_mesh
tipo: padrao
nome: Service Mesh
aliases:
  - Malha de serviços
descricao: "Camada de infraestrutura, normalmente com sidecars, que gerencia a comunicação entre serviços: roteamento, mTLS, retry, timeout, circuit breaking e observabilidade, sem mudar o código das aplicações."
fonte_ids:
  - ms_service_mesh
  - azure_sidecar
  - book_richardson
exemplo: A malha cifra todas as chamadas internas e manda 5% do tráfego para a versão nova.
quando_usar:
  - Dezenas de serviços com políticas de rede e segurança uniformes
  - Requisito de mTLS ponta a ponta entre serviços
  - Releases graduais (canary) e roteamento por tráfego
quando_evitar:
  - Poucos serviços, em que uma biblioteca resolve
  - Equipes sem capacidade de operar a malha e o cluster
status: publicado
fontes:
  - id: ms_service_mesh
    tipo: artigo
    titulo: "Pattern: Service mesh (microservices.io)"
    link: https://microservices.io/patterns/deployment/service-mesh.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[gateway_api_service_mesh|Gateway de API]]"
  - "[[malha_de_servicos|Service mesh]]"
  - "[[containers_orquestracao|Containers e orquestração]]"
  - "[[observabilidade_apm|Observabilidade e APM]]"
familia: distribuido-arquitetura
subfamilia: Integração e borda
problema: Resiliência, segurança e telemetria da comunicação entre dezenas de serviços, implementadas por biblioteca em cada linguagem, ficam inconsistentes e difíceis de atualizar.
tradeoffs:
  - "Ganha: políticas uniformes e observabilidade fora do código; paga: complexidade operacional e overhead de latência"
  - "Ganha: independência de linguagem; paga: curva de aprendizado e depuração em camadas extras"
consequencias:
  - A malha vira dependência crítica e precisa de upgrades planejados
  - Custos de CPU e memória dos proxies entram no capacity planning
sinais:
  compensa:
    - "Muitos serviços, em linguagens diferentes, repetem a mesma lógica de rede"
    - "É obrigatório cifrar e identificar toda chamada interna"
    - "Existe um time de plataforma para operar"
  nao_compensa:
    - "São poucos serviços, que uma biblioteca atende"
    - "Ninguém tem tempo para manter mais uma camada"
padroes:
  - "[[api_gateway|API Gateway (padrão)]]"
  - "[[circuit_breaker|Circuit Breaker]]"
  - "[[microservices|Microservices]]"
  - "[[proxy|Proxy (GoF)]]"
  - "[[sidecar|Sidecar]]"
casosDeUso:
  - "[[observabilidade_em_producao|Observabilidade em produção]]"
  - "[[provisionamento_de_infraestrutura|Provisionamento de infraestrutura]]"
  - "[[resposta_a_incidentes|Resposta a incidentes]]"
  - "[[tratar_eventos_e_telemetria_de_rede|Tratar eventos e telemetria de rede em escala]]"
  - "[[sustentar_sistemas_financeiros_em_escala|Sustentar sistemas financeiros em escala]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Service Mesh
<!-- padrao:gen -->

## A ideia
Toda chamada entre serviços passa por um intermediário de rede, que cifra, repete, limita e mede. As regras ficam num lugar só, fora do código.

```mermaid
flowchart TD
  C["Painel de controle: as regras"]:::foco
  A["Pedidos"]:::bom --> PA["Intermediário"]:::base
  PA -- "cifrado e medido" --> PB["Intermediário"]:::base --> B["Pagamentos"]:::bom
  C -. "envia as regras" .-> PA
  C -. "envia as regras" .-> PB
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Pedidos chama Pagamentos como sempre fez. Quem cuida da rede é a malha.

## Você precisa disto?
Responda antes de adotar:
1. São **dezenas** de serviços, em linguagens diferentes?
2. Cifrar e identificar **toda** chamada interna é exigência?
3. Existe um time para operar e atualizar a malha?

Com menos de dois "sim", prefira uma biblioteca em comum ou o que a sua plataforma já oferece.

## Erros comuns
- Adotar para resolver um problema de poucos serviços.
- Repetir na malha **e** no código. As tentativas se multiplicam. Veja [[retry_backoff_exponencial|Retry]].
- Ligar tudo de uma vez. Comece medindo, depois cifre, e só então mude rotas.
- Achar que ela substitui a autorização. A malha sabe qual **serviço** chamou, e não se aquela **pessoa** pode ver o pedido.

## Gateway ou malha?
- **[[api_gateway|API Gateway]]:** quem vem de fora.
- **Service Mesh:** um serviço chamando outro, dentro de casa.

## Para quem já tem experiência
- Há malhas sem um intermediário por instância. Gastam menos recurso; compare o que cada uma oferece.
- A malha só repete com segurança o que pode ser repetido. Ela não sabe disso sozinha: configure por rota.
- Meça a demora e o consumo antes e depois, com a sua carga.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
