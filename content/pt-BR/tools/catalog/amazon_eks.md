---
id: amazon_eks
tipo: ferramenta
nome: Amazon EKS
formasDeEntrega:
  - SOFTWARE
  - PLATAFORMA
empresa: "[[amazon_web_services|Amazon Web Services]]"
aliases:
  - Amazon EKS
categorias:
  - "[[containers_orquestracao|Containers e orquestração]]"
funcionalidades: []
casosDeUso:
  - "[[agente_que_usa_o_computador|Agente que usa o computador]]"
  - "[[migracao_e_modernizacao_de_codigo|Migração e modernização de código]]"
  - "[[provisionamento_de_infraestrutura|Provisionamento de infraestrutura]]"
modelos: []
modeloContratacao:
  - subscription
plataformas:
  - cloud
linguagens:
  - agnostica
porte:
  - pequena
  - media
  - grande
segmentos:
  - geral
restricoes:
  - precoUSD é a tarifa de cluster por hora, não um valor mensal
dataVerificacao: 2026-11-21
tags:
  - ferramenta
  - containers-orquestracao
destaques:
  - categoria: containers_orquestracao
    nivel: qualidade-maxima
    criterio: não verificado
  - casoDeUso: agente_que_usa_o_computador
    variacao: computador-ambiente-isolado
    nivel: qualidade-maxima
    criterio: não verificado
  - casoDeUso: migracao_e_modernizacao_de_codigo
    variacao: migra-monolito-servicos
    nivel: qualidade-maxima
    criterio: não verificado
  - casoDeUso: provisionamento_de_infraestrutura
    variacao: iac-containers
    nivel: qualidade-maxima
    criterio: não verificado
---
# Amazon EKS
## Informações Básicas
- **Tipos:** SOFTWARE, PLATAFORMA
- **Empresa/Fabricante:** [[amazon_web_services|Amazon Web Services]]
- **Website:** https://aws.amazon.com/eks/
- **Categorias:** [[containers_orquestracao|Containers e orquestração]]
- **Modelo de contratação:** subscription
- **Preço (USD):** US$ 0.1 por cluster por hora (plano Standard, página oficial consultada em 2026-11-21)
- **Data de verificação:** 2026-11-21
- **Fonte do preço:** https://aws.amazon.com/eks/pricing/
## Descrição
[[kubernetes|Kubernetes]] gerenciado na AWS.
## Quando Utilizar
- Referência da faixa qualidade máxima em [[containers_orquestracao|Containers e orquestração]].
- Escolha quando a qualidade, a escala ou o suporte máximos justificam o custo.
### Quando NÃO utilizar
- Quando são poucos serviços: o cluster exige alguém para cuidar de versões, rede e permissões.
- Quando trocar de nuvem é um requisito: rede, disco e identidade ficam ligados à AWS.
## Compatibilidade e Plataformas
- **Plataformas:** cloud
- **Linguagens:** agnostica
- **Porte:** pequena, media, grande
- **Segmentos:** geral
## Restrições e Especificações
- precoUSD é a tarifa de cluster por hora, não um valor mensal
## Alternativas
- [[podman|Podman]]
- K3s
- Rancher Desktop
- [[docker_desktop|Docker Desktop]]
- OrbStack
- [[kubernetes|Kubernetes (ferramenta)]]
- Google Kubernetes Engine
- Red Hat OpenShift
## Custo e Contratação
- US$ 0.1 por cluster por hora (plano Standard, página oficial consultada em 2026-11-21)
- **Fonte:** https://aws.amazon.com/eks/pricing/
## Relacionamentos
- **Empresa:** [[amazon_web_services|Amazon Web Services]]
- **Categorias:** [[containers_orquestracao|Containers e orquestração]]
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
