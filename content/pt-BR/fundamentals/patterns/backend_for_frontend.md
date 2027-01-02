---
id: backend_for_frontend
tipo: padrao
nome: Backend for Frontend
aliases:
  - BFF
descricao: Cria um backend dedicado para cada tipo de cliente (web, mobile, parceiros), que agrega e adapta chamadas aos serviços de acordo com as necessidades daquela experiência.
fonte_ids:
  - newman_bff
  - azure_bff
  - ms_api_gateway
exemplo: O app mobile usa um BFF que devolve em uma chamada os dados que a web busca em cinco.
quando_usar:
  - Apps web e mobile com telas e payloads diferentes
  - Times de frontend que precisam de autonomia de entrega
  - Redução de chamadas e de dados trafegados em redes móveis
quando_evitar:
  - Um único tipo de cliente
  - Quando as diferenças entre clientes são pequenas e um gateway único as cobre
status: publicado
fontes:
  - id: newman_bff
    tipo: artigo
    titulo: Backends For Frontends (Sam Newman)
    link: https://samnewman.io/patterns/architectural/bff/
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: azure_bff
    tipo: artigo
    titulo: Backends for Frontends pattern (Azure Architecture Center)
    link: https://learn.microsoft.com/en-us/azure/architecture/patterns/backends-for-frontends
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[frameworks_backend|Frameworks de backend]]"
  - "[[gateway_api_service_mesh|Gateway de API]]"
  - "[[malha_de_servicos|Service mesh]]"
  - "[[frameworks_mobile|Frameworks de mobile]]"
familia: distribuido-arquitetura
subfamilia: Integração e borda
problema: Uma API única de propósito geral atende mal clientes com necessidades distintas e vira disputa entre equipes de frontend.
tradeoffs:
  - "Ganha: API sob medida e autonomia do time de frontend; paga: mais serviços e lógica de agregação duplicada"
  - "Ganha: menos acoplamento do cliente aos serviços; paga: o time do frontend assume a operação do BFF"
consequencias:
  - Regras de negócio permanecem nos serviços de domínio
  - Cada BFF pertence ao time da sua experiência
sinais:
  compensa:
    - "O celular baixa dados que só a tela grande usa"
    - "Times de tela esperam mudança na mesma API"
    - "Uma tela faz muitas chamadas para montar um conteúdo"
  nao_compensa:
    - "Existe um só tipo de cliente"
    - "Os clientes pedem quase o mesmo dado"
padroes:
  - "[[anti_corruption_layer|Anti-Corruption Layer]]"
  - "[[api_gateway|API Gateway (padrão)]]"
  - "[[microservices|Microservices]]"
casosDeUso:
  - "[[prototipacao_de_front_end|Prototipação de front-end]]"
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
  - "[[conectar_vendedores_e_compradores_em_escala|Conectar vendedores e compradores em escala]]"
  - "[[entregar_produto_b2b|Software B2B (média empresa)]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Backend for Frontend
<!-- padrao:gen -->

## A ideia
O celular quer pouco dado, e o site quer muito. Em vez de uma API que tenta agradar aos dois, cada um ganha um backend pequeno, feito para a sua tela.

```mermaid
flowchart TD
  M["Aplicativo"]:::base --> BM["Backend do aplicativo"]:::foco
  W["Site"]:::base --> BW["Backend do site"]:::foco
  BM --> P["Pedidos"]:::bom
  BM --> C["Catálogo"]:::bom
  BW --> P
  BW --> C
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

O aplicativo faz uma chamada e recebe a tela pronta. O backend dele é quem busca em cada serviço.

## Quantos criar?
Um por **experiência**, e não por aparelho. Se os aplicativos dos dois sistemas de celular mostram o mesmo e são do mesmo time, um basta. Se são times ou telas bem diferentes, separe.

## Erros comuns
- Regra de negócio no backend da tela. Ela acaba copiada e diferente em cada um.
- O time da tela não poder mudar o próprio backend. A espera que ele deveria acabar continua.
- Juntar todos de novo para evitar repetição. Volta a ser a API que atende mal a todos.
- Falhar inteiro porque um serviço caiu. Se faltou só o estoque, mostre o produto sem ele.

## Talvez você não precise
Um só tipo de cliente, ou clientes que pedem quase o mesmo, não justificam. Uma API em que o cliente escolhe os campos também pode resolver.

## Para quem já tem experiência
- Repetição entre eles é aceitável. Extraia na terceira vez, de preferência para um serviço com nome do negócio, e não para uma biblioteca comum.
- Chame em paralelo o que não depende de outro resultado.
- Autenticação, limite e registro continuam em comum, no [[api_gateway|API Gateway]].
- Num site, o backend pode guardar o token e deixar só a sessão no navegador.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
