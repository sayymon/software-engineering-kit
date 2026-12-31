---
id: pipelines_de_ci_e_cd
tipo: caso-de-uso
nome: Pipelines de CI e CD
aliases: []
descricao: Integrar, testar e entregar código em produção com pipelines confiáveis.
funcionalidadesNecessarias:
  - "[[automacao_de_workflow|Automação de workflow]]"
  - "[[integracao_de_apis|Integração de APIs]]"
  - "[[edicao_de_codebase|Edição de codebase]]"
  - "[[raciocinio|Raciocínio]]"
  - "[[deploy_gerenciado|Deploy gerenciado]]"
categorias:
  - "[[ci_cd_deploy|CI-CD e deploy]]"
  - "[[registro_de_artefatos|Registro de artefatos]]"
  - "[[revisao_codigo_pr|Revisão de código e PR]]"
  - "[[feature_flags_experimentacao|Feature flags e experimentação]]"
  - "[[paas_aplicacoes|PaaS de aplicações]]"
  - "[[build_lint_formatacao|Build, lint e formatação]]"
criteriosDesempate:
  - custo
  - privacidade-de-dados
  - lock-in
criterioPadrao: custo
porte:
  - freelance
  - pequena
  - media
  - grande
segmentos:
  - devops-infra
  - desenvolvimento-software
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[infraestrutura_devops_e_seguranca|Infraestrutura, DevOps e segurança]]"
variacoes:
  - id: cicd-pipeline-build
    nome: Pipeline de build e teste
    descricao: Compilar, testar e publicar artefato a cada commit.
    funcionalidades:
      - "[[automacao_de_workflow|Automação de workflow]]"
      - "[[integracao_de_apis|Integração de APIs]]"
    parametros:
      - chave: Ambiente de execução
        valor: Runner hospedado ou próprio
        fonte: editorial
      - chave: Escala típica
        valor: Todo commit
        fonte: editorial
      - chave: Definição do pipeline
        valor: Arquivo YAML em .github/workflows no GitHub Actions
        fonte: https://docs.github.com/en/actions/writing-workflows/about-workflows
    verificadoEm: 2026-11-22
  - id: cicd-deploy-gitops
    nome: Entrega com GitOps
    descricao: Estado desejado em Git e sincronização automática.
    funcionalidades:
      - "[[automacao_de_workflow|Automação de workflow]]"
      - "[[integracao_de_apis|Integração de APIs]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Cluster com controlador de sincronização
        fonte: editorial
      - chave: Escala típica
        valor: Estado desejado versionado em Git
        fonte: editorial
      - chave: Gatilho
        valor: Merge na branch principal
        fonte: editorial
  - id: cicd-promocao-de-artefato
    nome: Publicar e promover artefatos
    descricao: Guardar o que o pipeline gerou e levar o mesmo artefato de um ambiente ao outro, sem compilar de novo.
    funcionalidades:
      - "[[automacao_de_workflow|Automação de workflow]]"
      - "[[integracao_de_apis|Integração de APIs]]"
    parametros:
      - chave: Identidade do artefato
        valor: Versão ou resumo criptográfico que não muda entre ambientes
        fonte: editorial
      - chave: Quem publica
        valor: Só o pipeline, com credencial própria
        fonte: editorial
  - id: cicd-revisao-pr
    nome: Revisão de pull request
    descricao: Comentários automáticos de qualidade e risco.
    funcionalidades:
      - "[[edicao_de_codebase|Edição de codebase]]"
      - "[[raciocinio|Raciocínio]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Etapa do pipeline com revisor automático
        fonte: editorial
      - chave: Escala típica
        valor: Todo pull request
        fonte: editorial
      - chave: Gatilho
        valor: Abertura de pull request
        fonte: editorial
  - id: cicd-feature-flags
    nome: Feature flags e rollout
    descricao: Liberação gradual e reversão sem deploy.
    funcionalidades:
      - "[[automacao_de_workflow|Automação de workflow]]"
      - "[[integracao_de_apis|Integração de APIs]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Serviço de flags com SDK
        fonte: editorial
      - chave: Escala típica
        valor: Liberação gradual por porcentagem
        fonte: editorial
      - chave: Gatilho
        valor: Mudança de flag sem deploy
        fonte: editorial
  - id: cicd-ambientes-efemeros
    nome: Ambientes efêmeros
    descricao: Ambiente de teste por pull request.
    funcionalidades:
      - "[[deploy_gerenciado|Deploy gerenciado]]"
      - "[[automacao_de_workflow|Automação de workflow]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Plataforma de deploy por branch
        fonte: editorial
      - chave: Escala típica
        valor: Um ambiente por pull request
        fonte: editorial
      - chave: Gatilho
        valor: Abertura de pull request com ambiente de teste
        fonte: editorial
tags:
  - caso-de-uso
  - ferramenta
---
# Pipelines de CI e CD
## Descrição
Integrar, testar e entregar código em produção com pipelines confiáveis.
## Quando aplicar
- Pipeline de aplicação web
- Entrega contínua com rollback
## Funcionalidades necessárias
- [[automacao_de_workflow|Automação de workflow]] - Execução automática de processos entre sistemas, com gatilhos e ações.
- [[integracao_de_apis|Integração de APIs]] - Conexão de modelos e agentes a APIs e serviços de terceiros.
- [[edicao_de_codebase|Edição de codebase]] - Alteração coordenada de vários arquivos de um repositório, com leitura de contexto e execução de comandos.
- [[raciocinio|Raciocínio]] - Resolução de problemas em várias etapas, com planejamento, lógica e matemática.
- [[deploy_gerenciado|Deploy gerenciado]] - Hospedagem de modelos e agentes em serviço gerenciado, com escala e monitoramento.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** custo. Minutos de pipeline se acumulam e o custo mensal pesa em equipes pequenas.
## Relacionamentos
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Macro:** [[infraestrutura_devops_e_seguranca|Infraestrutura, DevOps e segurança]]
