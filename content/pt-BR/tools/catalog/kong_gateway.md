---
id: kong_gateway
tipo: ferramenta
nome: Kong Gateway
formasDeEntrega:
  - PLATAFORMA
  - SOFTWARE
empresa: "[[kong_inc|Kong Inc]]"
aliases:
  - Kong Gateway
categorias:
  - "[[gateway_api_service_mesh|Gateway de API e service mesh]]"
padroes:
  - "[[api_gateway|API Gateway]]"
  - "[[backend_for_frontend|Backend for Frontend]]"
  - "[[load_shedding|Load Shedding]]"
  - "[[rate_limiting|Rate Limiting]]"
  - "[[strangler_fig|Strangler Fig]]"
funcionalidades: []
casosDeUso:
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
modelos: []
modeloContratacao:
  - open-source
  - free
  - enterprise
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
  - desenvolvimento-software
  - devops-infra
restricoes:
  - sem restrições relevantes registradas
dataVerificacao: 2026-11-22
tags:
  - ferramenta
  - gateway-api
destaques:
  - categoria: gateway_api_service_mesh
    nivel: custo-beneficio
    criterio: não verificado
---
# Kong Gateway
## Informações Básicas
- **Tipos:** PLATAFORMA, SOFTWARE
- **Empresa/Fabricante:** [[kong_inc|Kong Inc]]
- **Website:** https://konghq.com/products/kong-gateway
- **Categorias:** [[gateway_api_service_mesh|Gateway de API e service mesh]]
- **Modelo de contratação:** open-source, free, enterprise
- **Preço (USD):** Gratuito, licença Apache-2.0 (campo license da API do [[github|GitHub]], lido em 2026-11-22)
- **Data de verificação:** 2026-11-22
- **Fonte do preço:** https://github.com/Kong/kong
## Descrição
[[api_gateway|Gateway de API]] open source com ecossistema de plugins para autenticação, limite de taxa e observabilidade, e edição enterprise.
## Quando Utilizar
- Referência da faixa custo-benefício em [[gateway_api_service_mesh|Gateway de API e service mesh]].
### Quando NÃO utilizar
- Quando uma opção mais simples da mesma categoria já resolve o problema.
## Compatibilidade e Plataformas
- **Plataformas:** linux, macos, windows, cli, self-hosted
- **Linguagens:** agnostica
- **Porte:** freelance, pequena, media, grande
- **Segmentos:** desenvolvimento-software, devops-infra
## Restrições e Especificações
- sem restrições relevantes registradas
## Alternativas
- [[traefik|Traefik]]
- [[envoy|Envoy]]
- Apache APISIX
## Custo e Contratação
- Gratuito, licença Apache-2.0 (campo license da API do [[github|GitHub]], lido em 2026-11-22)
- **Fonte:** https://github.com/Kong/kong
## Relacionamentos
- **Empresa:** [[kong_inc|Kong Inc]]
- **Categorias:** [[gateway_api_service_mesh|Gateway de API e service mesh]]
- **Casos de uso:** [[arquitetura_e_system_design|Arquitetura e system design]]
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
