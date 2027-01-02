---
id: sidecar
tipo: padrao
nome: Sidecar
aliases:
  - Sidecar Pattern
descricao: Implanta um contêiner auxiliar junto ao serviço principal, no mesmo pod ou host, para tratar funções transversais como proxy, logs, métricas, segredos e mTLS.
fonte_ids:
  - azure_sidecar
  - ms_sidecar
  - book_richardson
exemplo: Um auxiliar ao lado de cada instância cifra as chamadas e coleta as métricas, sem mudar o código do serviço.
quando_usar:
  - Funções transversais independentes da linguagem do serviço
  - Adotar proxy, telemetria ou segurança sem alterar o código legado
  - Base para service mesh
quando_evitar:
  - Serviços únicos em que a biblioteca é mais simples
  - Ambientes com restrições severas de memória e CPU por instância
status: publicado
fontes:
  - id: ms_sidecar
    tipo: artigo
    titulo: "Pattern: Service mesh / Sidecar (microservices.io)"
    link: https://microservices.io/patterns/deployment/sidecar.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[containers_orquestracao|Containers e orquestração]]"
  - "[[gateway_api_service_mesh|Gateway de API]]"
  - "[[malha_de_servicos|Service mesh]]"
familia: distribuido-arquitetura
subfamilia: Integração e borda
problema: Cada serviço, em várias linguagens, precisa reimplementar funções transversais, o que gera inconsistência e duplicação.
tradeoffs:
  - "Ganha: reuso entre linguagens e deploy desacoplado; paga: consumo extra de recursos por instância"
  - "Ganha: aplicação mais enxuta; paga: latência adicional e mais um processo para operar"
consequencias:
  - O ciclo de vida do sidecar precisa acompanhar o do serviço
  - Atualizar o sidecar significa reiniciar os pods
sinais:
  compensa:
    - "A mesma função de apoio é necessária em serviços de linguagens diferentes"
    - "Ela precisa mudar sem publicar o serviço"
  nao_compensa:
    - "Todos os serviços usam a mesma linguagem, e uma biblioteca basta"
    - "O consumo extra por instância pesa no custo"
padroes:
  - "[[anti_corruption_layer|Anti-Corruption Layer]]"
  - "[[circuit_breaker|Circuit Breaker]]"
  - "[[microservices|Microservices]]"
  - "[[proxy|Proxy (GoF)]]"
  - "[[service_mesh|Service Mesh]]"
casosDeUso:
  - "[[observabilidade_em_producao|Observabilidade em produção]]"
  - "[[provisionamento_de_infraestrutura|Provisionamento de infraestrutura]]"
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
  - "[[conectar_vendedores_e_compradores_em_escala|Conectar vendedores e compradores em escala]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Sidecar
<!-- padrao:gen -->

## A ideia
Como o carrinho ao lado da moto: um programa auxiliar vai junto com o seu, na mesma máquina. Ele cuida do apoio, e o seu cuida do negócio.

```mermaid
flowchart TD
  subgraph I["Uma instância do serviço"]
    A["Seu programa: regras do negócio"]:::bom --- S["Auxiliar: rede segura, registros e métricas"]:::foco
  end
  S --> O["Outros serviços"]:::base
  style I fill:transparent,stroke:#8a94a6,stroke-dasharray:4 3,color:#8a94a6
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Cada cópia do serviço tem o seu auxiliar. Eles nascem e morrem juntos.

## Sidecar, biblioteca ou serviço?
| Opção | Escolha quando |
|---|---|
| Biblioteca | Os serviços usam a mesma linguagem. É o mais simples |
| Sidecar | Há várias linguagens, ou outro time cuida dessa parte |
| Serviço separado | O apoio precisa crescer em ritmo diferente do seu |
| A plataforma já oferece | Use o dela, e não acrescente nada |

## Erros comuns
- Esquecer o custo. Memória e processador se multiplicam pelo número de cópias.
- Ordem errada ao ligar e desligar. Se o auxiliar sobe depois ou sai antes, o serviço fica sem rede.
- Usar entre partes que conversam o tempo todo. Cada conversa ganha uma pequena demora.
- Pôr regra de negócio no auxiliar.

## Para quem já tem experiência
- Dê limite próprio de memória e processador ao auxiliar, para ele não sufocar o principal.
- Atualizar o auxiliar em geral recria a instância. Planeje como uma publicação.
- Combine o que o serviço faz quando o auxiliar não responde.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
