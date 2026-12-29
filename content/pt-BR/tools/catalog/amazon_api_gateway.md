---
id: amazon_api_gateway
tipo: ferramenta
nome: Amazon API Gateway
formasDeEntrega:
- SERVICO
empresa: '[[amazon_web_services|Amazon Web Services]]'
aliases:
- Amazon API Gateway
website: https://aws.amazon.com/api-gateway/
categorias:
- '[[seguranca_nuvem|Segurança de nuvem]]'
- '[[gateway_api_service_mesh|Gateway de API e service mesh]]'
padroes:
  - "[[api_gateway|API Gateway]]"
  - "[[failover|Estratégias de Failover]]"
  - "[[load_shedding|Load Shedding]]"
  - "[[rate_limiting|Rate Limiting]]"
  - "[[strangler_fig|Strangler Fig]]"
funcionalidades: []
casosDeUso: []
modelos: []
modeloContratacao:
- subscription
plataformas:
- cloud
- web
- cli
linguagens:
- agnostica
porte:
- freelance
- pequena
- media
- grande
segmentos:
- seguranca
restricoes:
- 'preço por uso: consulte a página oficial'
- específico da AWS
dataVerificacao: '2026-11-29'
tags:
- ferramenta
- seguranca
- aws
destaques:
  - categoria: gateway_api_service_mesh
    nivel: qualidade-maxima
    criterio: não verificado
---
# Amazon API Gateway
## Informações Básicas
- **Empresa/Fabricante:** [[amazon_web_services|Amazon Web Services]]
- **Website:** https://aws.amazon.com/api-gateway/
- **Preço (USD):** não verificado
## Descrição
Criação, publicação, monitoramento e proteção de APIs HTTP, REST e WebSocket. Resumo da página oficial, lida em 2026-11-29.
## Fundamentos que apoia
- [[rate_limiting|Rate Limiting]]
- [[api_gateway|API Gateway]]
- [[webhook_forjado|Webhook forjado ou repetido]]
- [[broken_access_control|Falha de controle de acesso]]
## Restrições e Especificações
- O serviço precisa ser configurado: ativá-lo não garante proteção.
## Relacionamentos
- **Categorias:** [[seguranca_nuvem|Segurança de nuvem]]
- **Mapa:** [[hub_seguranca|Mapa de Segurança]]
