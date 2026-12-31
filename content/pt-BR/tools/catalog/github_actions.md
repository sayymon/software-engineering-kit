---
id: github_actions
tipo: ferramenta
nome: GitHub Actions
formasDeEntrega:
  - PLATAFORMA
  - SAAS
empresa: "[[github_inc|GitHub Inc]]"
aliases:
  - GitHub Actions
categorias:
  - "[[ci_cd_deploy|CI-CD e deploy]]"
funcionalidades: []
casosDeUso:
  - "[[entregar_produto_b2b|Entregar um produto B2B com pipeline, flags e suporte]]"
  - "[[pipelines_de_ci_e_cd|Pipelines de CI e CD]]"
  - "[[automacao_de_desenvolvimento|Automação de desenvolvimento]]"
modelos: []
modeloContratacao:
  - subscription
plataformas:
  - web
  - self-hosted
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
  - plano gratuito verificado; consumo acima do incluído é cobrado (plano gratuito com minutos incluídos; excedente cobrado por minuto)
dataVerificacao: 2026-11-21
tags:
  - ferramenta
  - ci-cd-deploy
destaques:
  - categoria: ci_cd_deploy
    nivel: custo-beneficio
    criterio: não verificado
  - categoria: ci_cd_deploy
    nivel: essencial
    criterio: não verificado
  - casoDeUso: automacao_de_desenvolvimento
    variacao: auto-dev-pipeline-ia
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: pipelines_de_ci_e_cd
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: pipelines_de_ci_e_cd
    variacao: cicd-deploy-gitops
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: entregar_produto_b2b
    nivel: custo-beneficio
    criterio: não verificado
---
# GitHub Actions
## Informações Básicas
- **Tipos:** PLATAFORMA, SAAS
- **Empresa/Fabricante:** [[github_inc|GitHub Inc]]
- **Website:** https://github.com/features/actions
- **Categorias:** [[ci_cd_deploy|CI-CD e deploy]]
- **Modelo de contratação:** subscription
- **Preço (USD):** US$ 0 por plano gratuito com minutos incluídos; excedente cobrado por minuto (plano Free, página oficial consultada em 2026-11-21)
- **Data de verificação:** 2026-11-21
- **Fonte do preço:** https://docs.github.com/billing/managing-billing-for-your-products/managing-billing-for-github-actions/about-billing-for-github-actions
## Descrição
CI/CD embutido no [[github|GitHub]], com minutos gratuitos e marketplace de ações.
## Quando Utilizar
- Referência da faixa melhor custo-benefício em [[ci_cd_deploy|CI-CD e deploy]].
- Escolha para o melhor equilíbrio entre custo, capacidade e esforço de adoção.
### Quando NÃO utilizar
- Quando o código não está no [[github|GitHub]].
- Quando os builds são longos e o repositório é privado: a cobrança é por minuto. Compare com executor próprio.
## Compatibilidade e Plataformas
- **Plataformas:** web, self-hosted
- **Linguagens:** agnostica
- **Porte:** freelance, pequena, media, grande
- **Segmentos:** geral
## Restrições e Especificações
- plano gratuito verificado; consumo acima do incluído é cobrado (plano gratuito com minutos incluídos; excedente cobrado por minuto)
## Alternativas
- [[woodpecker_ci|Woodpecker CI]]
- [[jenkins|Jenkins]]
- Drone CI
- CircleCI
- [[argo_cd|Argo CD]]
- [[harness|Harness]]
- Buildkite
- Octopus Deploy
## Custo e Contratação
- US$ 0 por plano gratuito com minutos incluídos; excedente cobrado por minuto (plano Free, página oficial consultada em 2026-11-21)
- **Fonte:** https://docs.github.com/billing/managing-billing-for-your-products/managing-billing-for-github-actions/about-billing-for-github-actions
## Relacionamentos
- **Empresa:** [[github_inc|GitHub Inc]]
- **Categorias:** [[ci_cd_deploy|CI-CD e deploy]]
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
