---
id: envoy
tipo: ferramenta
nome: Envoy
formasDeEntrega:
  - SOFTWARE
empresa: "[[cloud_native_computing_foundation|Cloud Native Computing Foundation]]"
aliases:
  - Envoy
website: https://www.envoyproxy.io
categorias:
  - "[[gateway_api_service_mesh|Gateway de API]]"
  - "[[malha_de_servicos|Service mesh]]"
padroes:
  - "[[api_gateway|API Gateway]]"
  - "[[bulkhead|Bulkhead]]"
  - "[[circuit_breaker|Circuit Breaker]]"
  - "[[failover|Estratégias de Failover]]"
  - "[[load_shedding|Load Shedding]]"
  - "[[rate_limiting|Rate Limiting]]"
  - "[[retry_backoff_exponencial|Retry com Backoff Exponencial]]"
  - "[[service_mesh|Service Mesh]]"
  - "[[sidecar|Sidecar]]"
  - "[[strangler_fig|Strangler Fig]]"
  - "[[timeout|Timeout]]"
funcionalidades: []
casosDeUso: []
modelos: []
modeloContratacao:
  - open-source
  - free
plataformas:
  - linux
  - macos
  - windows
  - cli
  - self-hosted
linguagens:
  - agnostica
porte:
  - freelance
  - pequena
  - media
  - grande
segmentos:
  - devops-infra
restricoes:
  - sem restrições relevantes registradas
dataVerificacao: 2026-11-27
licenca:
  - Apache-2.0
tags:
  - ferramenta
  - gateway-api
destaques:
  - categoria: gateway_api_service_mesh
    nivel: custo-beneficio
    criterio: não verificado
  - categoria: gateway_api_service_mesh
    nivel: essencial
    criterio: não verificado
---
# Envoy
## Informações Básicas
- **Tipos:** SOFTWARE
- **Empresa/Fabricante:** [[cloud_native_computing_foundation|Cloud Native Computing Foundation]]
- **Website:** https://www.envoyproxy.io
- **Categorias:** [[gateway_api_service_mesh|Gateway de API e service mesh]]
- **Modelo de contratação:** open-source, free
- **Preço (USD):** Gratuito, licença Apache-2.0 (licença lida no repositório oficial em 2026-11-27)
- **Data de verificação:** 2026-11-27
- **Fonte do preço:** https://github.com/envoyproxy/envoy
## Descrição
Proxy L4 e L7 que sustenta service meshes e gateways modernos.
## Quando Utilizar
- Opção da faixa de custo-benefício e um dos essenciais em [[gateway_api_service_mesh|Gateway de API e service mesh]].
- Escolha quando o tráfego precisa de proxy de borda e de serviço com observabilidade L7 e configuração dinâmica.
### Quando NÃO utilizar
- Quando uma opção mais simples da mesma categoria já resolve o problema.
## Compatibilidade e Plataformas
- **Plataformas:** linux, macos, windows, cli, self-hosted
- **Linguagens:** agnostica
- **Porte:** freelance, pequena, media, grande
- **Segmentos:** devops-infra
## Restrições e Especificações
- sem restrições relevantes registradas
## Alternativas
- [[traefik|Traefik]]
- [[nginx|NGINX]]
- Apache APISIX
- [[kong_gateway|Kong Gateway]]
- Tyk
- [[istio|Istio]]
- Linkerd
- [[amazon_api_gateway|Amazon API Gateway]]
## Custo e Contratação
- Gratuito, licença Apache-2.0 (licença lida no repositório oficial em 2026-11-27)
- **Fonte:** https://github.com/envoyproxy/envoy
## Relacionamentos
- **Empresa:** [[cloud_native_computing_foundation|Cloud Native Computing Foundation]]
- **Categorias:** [[gateway_api_service_mesh|Gateway de API e service mesh]]
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
