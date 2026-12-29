---
id: docker_desktop
tipo: ferramenta
nome: Docker Desktop
formasDeEntrega:
  - SOFTWARE
  - PLATAFORMA
empresa: "[[docker_inc|Docker Inc]]"
aliases:
  - Docker Desktop
categorias:
  - "[[containers_orquestracao|Containers e orquestração]]"
  - "[[windows_dev_produtividade|Windows para dev e produtividade]]"
funcionalidades: []
casosDeUso:
  - "[[migracao_e_modernizacao_de_codigo|Migração e modernização de código]]"
  - "[[provisionamento_de_infraestrutura|Provisionamento de infraestrutura]]"
  - "[[agente_que_usa_o_computador|Agente que usa o computador]]"
  - "[[pc_windows_macos_e_linux|PC (Windows, macOS e Linux)]]"
  - "[[automacao_da_casa_inteligente|Automação da casa inteligente]]"
  - "[[testes_de_software_e_qa|Testes de software e QA]]"
modelos: []
modeloContratacao:
  - subscription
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
  - categoria: windows_dev_produtividade
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: agente_que_usa_o_computador
    variacao: computador-ambiente-isolado
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: automacao_da_casa_inteligente
    variacao: casa-servidor-proprio
    nivel: qualidade-maxima
    criterio: não verificado
  - casoDeUso: migracao_e_modernizacao_de_codigo
    variacao: migra-monolito-servicos
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: pc_windows_macos_e_linux
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: provisionamento_de_infraestrutura
    variacao: iac-containers
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: testes_de_software_e_qa
    variacao: teste-integracao
    nivel: custo-beneficio
    criterio: não verificado
---
# Docker Desktop
## Informações Básicas
- **Tipos:** SOFTWARE, PLATAFORMA
- **Empresa/Fabricante:** [[docker_inc|Docker Inc]]
- **Website:** https://www.docker.com/products/docker-desktop/
- **Categorias:** [[containers_orquestracao|Containers e orquestração]]
- **Modelo de contratação:** subscription
- **Preço (USD):** US$ 9 por usuário/mês (cobrança anual; US$ 11 no mensal) (plano Pro, página oficial consultada em 2026-11-21)
- **Data de verificação:** 2026-11-21
- **Fonte do preço:** https://www.docker.com/pricing/
## Descrição
Ambiente local de containers e Compose para Mac, Windows e Linux.
## Quando Utilizar
- Referência da faixa melhor custo-benefício em [[containers_orquestracao|Containers e orquestração]].
- Escolha para o melhor equilíbrio entre custo, capacidade e esforço de adoção.
### Quando NÃO utilizar
- Em servidor: ele é feito para a máquina de quem desenvolve.
- Quando a empresa é grande e não quer assinatura: o uso gratuito não vale para ela. Veja [[podman|Podman]].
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
- OrbStack
- [[kubernetes|Kubernetes (ferramenta)]]
- [[amazon_eks|Amazon EKS]]
- [[google|Google]] Kubernetes Engine
- Red Hat OpenShift
## Custo e Contratação
- US$ 9 por usuário/mês (cobrança anual; US$ 11 no mensal) (plano Pro, página oficial consultada em 2026-11-21)
- **Fonte:** https://www.docker.com/pricing/
## Relacionamentos
- **Empresa:** [[docker_inc|Docker Inc]]
- **Categorias:** [[containers_orquestracao|Containers e orquestração]]
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
