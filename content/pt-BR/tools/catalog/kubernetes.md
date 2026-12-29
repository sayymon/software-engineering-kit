---
id: kubernetes
tipo: ferramenta
nome: Kubernetes
formasDeEntrega:
  - SOFTWARE
  - PLATAFORMA
empresa: "[[cloud_native_computing_foundation|Cloud Native Computing Foundation]]"
aliases:
  - Kubernetes
categorias:
  - "[[containers_orquestracao|Containers e orquestração]]"
padroes:
  - "[[bulkhead|Bulkhead]]"
  - "[[failover|Estratégias de Failover]]"
  - "[[leader_election|Leader Election]]"
  - "[[microservices|Microservices]]"
  - "[[service_mesh|Service Mesh]]"
  - "[[sidecar|Sidecar]]"
funcionalidades: []
casosDeUso:
  - "[[entregar_produto_b2b|Entregar um produto B2B com pipeline, flags e suporte]]"
  - "[[tratar_eventos_e_telemetria_de_rede|Tratar eventos e telemetria de rede em escala]]"
  - "[[provisionamento_de_infraestrutura|Provisionamento de infraestrutura]]"
  - "[[agente_que_usa_o_computador|Agente que usa o computador]]"
  - "[[inferencia_privada_local|Inferência privada local]]"
  - "[[migracao_e_modernizacao_de_codigo|Migração e modernização de código]]"
  - "[[pipelines_de_ci_e_cd|Pipelines de CI e CD]]"
modelos: []
modeloContratacao:
  - open-source
  - free
plataformas:
  - linux
  - macos
  - windows
  - cli
linguagens:
  - agnostica
porte:
  - freelance
  - pequena
  - media
  - grande
segmentos:
  - geral
restricoes:
  - sem restrições relevantes registradas
dataVerificacao: 2026-11-21
licenca:
  - Apache-2.0
tags:
  - ferramenta
  - containers-orquestracao
destaques:
  - categoria: containers_orquestracao
    nivel: custo-beneficio
    criterio: não verificado
  - categoria: containers_orquestracao
    nivel: essencial
    criterio: não verificado
  - casoDeUso: agente_que_usa_o_computador
    variacao: computador-ambiente-isolado
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: inferencia_privada_local
    variacao: local-servidor-equipe
    nivel: qualidade-maxima
    criterio: não verificado
  - casoDeUso: migracao_e_modernizacao_de_codigo
    variacao: migra-monolito-servicos
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: provisionamento_de_infraestrutura
    variacao: iac-containers
    nivel: custo-beneficio
    criterio: não verificado
---
# Kubernetes (ferramenta)
## Informações Básicas
- **Tipos:** SOFTWARE, PLATAFORMA
- **Empresa/Fabricante:** [[cloud_native_computing_foundation|Cloud Native Computing Foundation]]
- **Website:** https://kubernetes.io
- **Categorias:** [[containers_orquestracao|Containers e orquestração]]
- **Modelo de contratação:** open-source, free
- **Preço (USD):** Gratuito, licença Apache-2.0 (arquivo de licença do repositório lido em 2026-11-21)
- **Data de verificação:** 2026-11-21
- **Fonte do preço:** https://github.com/kubernetes/kubernetes
## Descrição
Orquestrador padrão de containers em produção.
## Quando Utilizar
- Referência da faixa melhor custo-benefício em [[containers_orquestracao|Containers e orquestração]].
- Escolha para o melhor equilíbrio entre custo, capacidade e esforço de adoção.
### Quando NÃO utilizar
- Quando são um ou dois serviços: um serviço gerenciado de contêiner dá menos trabalho.
- Quando ninguém no time vai cuidar de atualização, rede e permissões do cluster.
## Compatibilidade e Plataformas
- **Plataformas:** linux, macos, windows, cli
- **Linguagens:** agnostica
- **Porte:** freelance, pequena, media, grande
- **Segmentos:** geral
## Restrições e Especificações
- sem restrições relevantes registradas
## Alternativas
- [[podman|Podman]]
- K3s
- Rancher Desktop
- [[docker_desktop|Docker Desktop]]
- OrbStack
- [[amazon_eks|Amazon EKS]]
- Google Kubernetes Engine
- Red Hat OpenShift
## Custo e Contratação
- Gratuito, licença Apache-2.0 (arquivo de licença do repositório lido em 2026-11-21)
- **Fonte:** https://github.com/kubernetes/kubernetes
## Relacionamentos
- **Empresa:** [[cloud_native_computing_foundation|Cloud Native Computing Foundation]]
- **Categorias:** [[containers_orquestracao|Containers e orquestração]]
- **Nota anterior:** [[kubernetes|Kubernetes]]
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
