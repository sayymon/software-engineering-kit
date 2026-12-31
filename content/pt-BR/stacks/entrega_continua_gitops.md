---
id: entrega_continua_gitops
tipo: stack
nome: Entrega contínua com GitOps
descricao: O repositório guarda o que deve rodar em cada ambiente, o pipeline gera e assina o artefato, e um controlador busca a mudança e corrige o ambiente sozinho.
fonte_ids:
  - opengitops
  - hashicorp_drift
exemplo: Um time com 12 serviços muda a versão de um deles por pull request. O controlador aplica, a versão nova recebe 10% do tráfego e segue quando a taxa de erro não sobe.
quando_usar:
  - Vários serviços rodam num ambiente que aceita estado declarado, como um cluster.
  - É preciso saber quem mudou cada ambiente e voltar atrás por um commit.
  - O pipeline não deve ter acesso direto à produção.
quando_evitar:
  - São poucos serviços e não há cluster. Um pipeline que publica direto resolve.
  - Ninguém no time pode cuidar do controlador quando ele parar.
  - O ambiente é mudado à mão com frequência e o time ainda não quer parar com isso.
status: rascunho
fontes: []
categorias:
  - "[[ci_cd_deploy|CI-CD e deploy]]"
  - "[[registro_de_artefatos|Registro de artefatos]]"
  - "[[containers_orquestracao|Containers e orquestração]]"
  - "[[gerenciamento_de_segredos|Gerenciamento de segredos e chaves]]"
  - "[[infraestrutura_como_codigo|Infraestrutura como código]]"
  - "[[observabilidade_apm|Observabilidade e APM]]"
aliases:
  - GitOps
  - Entrega por reconciliação
dominio: software
subdominio: Infraestrutura e entrega
linguagens:
  - agnostica
slots:
  - id: ci
    papel: Pipeline que testa, gera e assina o artefato
    categoria: "[[ci_cd_deploy|CI-CD e deploy]]"
    necessario: sempre
    maisBarata:
      - "[[woodpecker_ci|Woodpecker CI]]"
    custoBeneficio:
      - "[[github_actions|GitHub Actions]]"
    qualidadeMaxima: []
    lacuna: "qualidadeMaxima: nenhuma ferramenta do kit tem critério verificado para esta faixa."
  - id: registro
    papel: Registro de artefatos
    categoria: "[[registro_de_artefatos|Registro de artefatos]]"
    necessario: sempre
    maisBarata:
      - tabela:harbor
    custoBeneficio:
      - tabela:github-container-registry
      - tabela:docker-hub
    qualidadeMaxima: []
    lacuna: "qualidadeMaxima: nenhuma ferramenta do kit tem critério verificado para esta faixa."
  - id: controlador
    papel: Controlador que aplica o estado do repositório
    categoria: "[[ci_cd_deploy|CI-CD e deploy]]"
    necessario: sempre
    maisBarata:
      - "[[argo_cd|Argo CD]]"
      - tabela:flux-cd
    custoBeneficio: []
    qualidadeMaxima: []
    lacuna: "custoBeneficio e qualidadeMaxima: os controladores do kit são de código aberto e ficam na primeira faixa."
  - id: cluster
    papel: Ambiente que aceita estado declarado
    categoria: "[[containers_orquestracao|Containers e orquestração]]"
    necessario: sempre
    maisBarata:
      - tabela:k3s
    custoBeneficio:
      - tabela:google-gke
    qualidadeMaxima:
      - "[[amazon_eks|Amazon EKS]]"
    lacuna: ""
  - id: segredos
    papel: Segredos fora do repositório
    categoria: "[[gerenciamento_de_segredos|Gerenciamento de segredos e chaves]]"
    necessario: sempre
    maisBarata:
      - tabela:sealed-secrets
      - tabela:sops
    custoBeneficio:
      - tabela:infisical
    qualidadeMaxima:
      - "[[hashicorp_vault|HashiCorp Vault]]"
    lacuna: ""
  - id: politica
    papel: Política como código na entrada do ambiente
    categoria: "[[containers_orquestracao|Containers e orquestração]]"
    necessario: quando
    quando: "Mais de um time publica no mesmo ambiente, ou há regra que não pode depender de revisão."
    maisBarata:
      - tabela:kyverno
      - tabela:open-policy-agent
    custoBeneficio: []
    qualidadeMaxima: []
    lacuna: "custoBeneficio e qualidadeMaxima: os motores de política do kit são de código aberto e ficam na primeira faixa."
  - id: progressiva
    papel: Entrega progressiva
    categoria: "[[ci_cd_deploy|CI-CD e deploy]]"
    necessario: quando
    quando: "O serviço tem tráfego e métrica bastantes para comparar a versão nova com a atual."
    maisBarata:
      - tabela:argo-rollouts
    custoBeneficio: []
    qualidadeMaxima: []
    lacuna: "custoBeneficio e qualidadeMaxima: o kit tem uma só ferramenta com esta função."
  - id: iac
    papel: Infraestrutura fora do cluster
    categoria: "[[infraestrutura_como_codigo|Infraestrutura como código]]"
    necessario: quando
    quando: "O cluster, a rede ou o banco também precisam ser recriados a partir de código."
    maisBarata:
      - "[[opentofu|OpenTofu]]"
    custoBeneficio:
      - "[[terraform|Terraform]]"
    qualidadeMaxima:
      - "[[hcp_terraform|HCP Terraform]]"
    lacuna: ""
  - id: obs
    papel: Observabilidade da entrega
    categoria: "[[observabilidade_apm|Observabilidade e APM]]"
    necessario: sempre
    maisBarata:
      - "[[opentelemetry|OpenTelemetry]]"
    custoBeneficio:
      - "[[grafana_cloud|Grafana Cloud]]"
    qualidadeMaxima:
      - "[[datadog|Datadog]]"
    lacuna: ""
instancias: []
condicoes:
  time_maturidade:
    favorece:
      - "Time que já revisa tudo por pull request e tem quem cuide do cluster."
    contra:
      - "Time sem ninguém para operar o cluster e o controlador."
    preferir:
      - "[[api_serverless_edge|API serverless e edge]]"
    porque: "A plataforma publica a partir do repositório, sem cluster para cuidar."
  escala_volume:
    favorece:
      - "Muitos serviços e ambientes, em que mudar um por um à mão não escala."
    contra:
      - "Um ou dois serviços: o controlador dá mais trabalho do que poupa."
    preferir:
      - "[[monolito_web_relacional|Monolito web com banco relacional]]"
    porque: "Um pipeline comum publica um serviço só, com um passo."
  orcamento:
    favorece:
      - "As peças centrais são de código aberto."
    contra:
      - "O cluster e o controlador custam máquina e gente, mesmo sem tráfego."
    preferir:
      - "[[api_serverless_edge|API serverless e edge]]"
    porque: "Com pouco uso, paga-se só pelas chamadas feitas."
  latencia:
    favorece:
      - "A forma de entregar não entra no caminho da requisição."
    contra:
      - "A mudança leva o tempo do ciclo do controlador para chegar ao ambiente."
    preferir: []
    semAlternativa: "Trocar de arquétipo não muda isso. Se o ciclo pesa, avise o controlador a cada commit."
  compliance_dados:
    favorece:
      - "O histórico do repositório mostra quem mudou o quê, quando e quem aprovou."
    contra:
      - "O histórico guarda para sempre o que entrou nele. Segredo ou dado pessoal ali é vazamento."
    preferir: []
    semAlternativa: "Outra stack não resolve: segredo e dado pessoal ficam fora do repositório em qualquer arquétipo."
  prazo_entrega:
    favorece:
      - "Depois de pronto, um serviço novo entra copiando uma pasta."
    contra:
      - "Montar controlador, registro e política toma tempo antes da primeira entrega."
    preferir:
      - "[[monolito_web_relacional|Monolito web com banco relacional]]"
    porque: "Dá para entregar já com um pipeline simples e adotar GitOps quando os serviços crescerem."
  lock_in:
    favorece:
      - "O estado fica em arquivos seus, e as peças têm código aberto."
    contra:
      - "Os arquivos seguem o formato do orquestrador e do controlador escolhidos."
    preferir: []
    semAlternativa: "Este eixo não aponta para outro arquétipo: a troca de controlador reaproveita a maior parte dos arquivos."
outrosArquetipos:
  - stack: "[[api_serverless_edge|API serverless e edge]]"
    quando: Não há cluster e a plataforma já publica a partir do repositório.
  - stack: "[[monolito_web_relacional|Monolito web com banco relacional]]"
    quando: É um serviço só, e um pipeline comum dá conta da publicação.
checklist:
  - id: amb.ambiente_reproduzivel
    dominio: "ambiente local"
    titulo: "Reproduzir o ambiente local com um comando"
    verificacao: "Uma pessoa nova no projeto consegue rodar a aplicação e os testes a partir de um clone limpo, seguindo apenas o que está no repositório."
    nivel: essencial
    slots: []
    depende: []
  - id: amb.dependencias_travadas
    dominio: "ambiente local"
    titulo: "Travar as dependências"
    verificacao: "As dependências diretas e transitivas ficam registradas em arquivo versionado, e o build usa exatamente esse conjunto."
    nivel: essencial
    slots: []
    depende: []
  - id: amb.config_por_ambiente
    dominio: "ambiente local"
    titulo: "Separar configuração por ambiente"
    verificacao: "Valores que mudam entre ambientes chegam por configuração externa ao código, e o mesmo artefato roda em todos os ambientes."
    nivel: recomendado
    slots: []
    depende: []
  - id: repo.protecao_branch_principal
    dominio: "repositório"
    titulo: "Proteger a branch principal"
    verificacao: "Merge na branch principal só acontece por pull request com revisão e CI verde."
    nivel: essencial
    slots: []
    depende: []
  - id: repo.convencao_commits
    dominio: "repositório"
    titulo: "Combinar uma convenção de commits e de branches"
    verificacao: "Existe um padrão escrito de mensagens de commit e de nomes de branch, e a revisão aponta desvios."
    nivel: recomendado
    slots: []
    depende: []
  - id: repo.codeowners
    dominio: "repositório"
    titulo: "Definir responsáveis por área do código"
    verificacao: "Cada área crítica do repositório tem responsáveis nomeados que entram automaticamente na revisão."
    nivel: recomendado
    slots: []
    depende: []
  - id: cicd.pipeline_ci
    dominio: "CI/CD"
    titulo: "Rodar build, testes e análise a cada mudança"
    verificacao: "Todo pull request dispara um pipeline que compila, executa os testes e roda a análise estática, e o resultado bloqueia o merge."
    nivel: essencial
    slots:
      - ci
    depende: []
  - id: cicd.artefato_imutavel
    dominio: "CI/CD"
    titulo: "Publicar um artefato imutável por mudança"
    verificacao: "Cada build gera um artefato identificado por um hash ou tag que nunca é sobrescrito, e o deploy promove esse mesmo artefato entre ambientes."
    nivel: essencial
    slots:
      - ci
      - registro
    depende: []
  - id: cicd.deploy_automatizado
    dominio: "CI/CD"
    titulo: "Automatizar o deploy"
    verificacao: "Colocar uma mudança em produção é uma ação de pipeline repetível, sem passos manuais fora do registro."
    nivel: essencial
    slots:
      - controlador
    depende: []
  - id: iac.infra_versionada
    dominio: "infraestrutura como código"
    titulo: "Descrever a infraestrutura em código"
    verificacao: "Toda infraestrutura de produção é criada a partir de arquivos versionados, e uma mudança manual no console é revertida ou incorporada ao código."
    nivel: essencial
    slots:
      - iac
    depende: []
  - id: iac.estado_remoto_protegido
    dominio: "infraestrutura como código"
    titulo: "Guardar o estado da infraestrutura em local compartilhado e protegido"
    verificacao: "O estado da infraestrutura fica em armazenamento remoto com controle de acesso, histórico e bloqueio contra aplicações simultâneas."
    nivel: essencial
    slots:
      - iac
    depende: []
  - id: iac.plano_revisado
    dominio: "infraestrutura como código"
    titulo: "Revisar o plano antes de aplicar"
    verificacao: "Cada mudança de infraestrutura mostra o plano de alterações no pull request, e uma pessoa revisora o aprova antes da aplicação."
    nivel: recomendado
    slots:
      - iac
    depende: []
  - id: obs.logs_estruturados
    dominio: "observabilidade"
    titulo: "Emitir logs estruturados com correlação"
    verificacao: "Os logs saem em formato estruturado e carregam um identificador de requisição que liga os eventos de uma mesma chamada."
    nivel: essencial
    slots: []
    depende: []
  - id: obs.metricas_sinais_ouro
    dominio: "observabilidade"
    titulo: "Medir latência, tráfego, erros e saturação"
    verificacao: "Cada serviço expõe métricas de latência, volume de requisições, taxa de erro e uso de recursos, com painel acessível ao time."
    nivel: essencial
    slots:
      - obs
    depende: []
  - id: obs.alertas_acionaveis
    dominio: "observabilidade"
    titulo: "Criar alertas acionáveis ligados a objetivos de nível de serviço"
    verificacao: "Cada alerta aponta para um objetivo de nível de serviço e para um procedimento de resposta, e alertas sem ação são removidos."
    nivel: recomendado
    slots:
      - obs
    depende: []
  - id: seg.segredos_fora_do_codigo
    dominio: "segurança"
    titulo: "Guardar segredos fora do repositório"
    verificacao: "Nenhum segredo vive no código ou no histórico do repositório, e uma varredura automática bloqueia o commit ou o merge quando encontra um."
    nivel: essencial
    slots:
      - segredos
    depende: []
  - id: seg.menor_privilegio
    dominio: "segurança"
    titulo: "Aplicar o menor privilégio"
    verificacao: "Cada pessoa, serviço e pipeline tem apenas as permissões de que precisa, e as permissões são revisadas em ciclos definidos."
    nivel: essencial
    slots: []
    depende: []
  - id: seg.varredura_dependencias
    dominio: "segurança"
    titulo: "Varrer dependências e imagens em busca de vulnerabilidades"
    verificacao: "O pipeline lista vulnerabilidades conhecidas em dependências e imagens e bloqueia a publicação acima de um limite combinado."
    nivel: essencial
    slots: []
    depende: []
  - id: custo.orcamento_alertas
    dominio: "custos"
    titulo: "Definir orçamento e alertas de gasto"
    verificacao: "Existe um orçamento por ambiente com alerta automático quando o gasto previsto passa do limite combinado."
    nivel: essencial
    slots: []
    depende: []
  - id: custo.etiquetas_de_custo
    dominio: "custos"
    titulo: "Etiquetar recursos por dono e finalidade"
    verificacao: "Todo recurso pago carrega etiquetas de dono e de finalidade, o que permite atribuir cada custo a um responsável."
    nivel: recomendado
    slots: []
    depende: []
  - id: dados.migracoes_versionadas
    dominio: "dados e migrações"
    titulo: "Versionar as migrações de dados"
    verificacao: "Mudanças de esquema entram por migrações versionadas, aplicadas por pipeline e compatíveis com a versão anterior da aplicação."
    nivel: essencial
    slots: []
    depende: []
  - id: dados.backup_restauracao_testada
    dominio: "dados e migrações"
    titulo: "Testar a restauração de backups"
    verificacao: "Existe backup automático dos dados críticos, e a restauração é exercitada com resultado registrado em ciclos definidos."
    nivel: essencial
    slots: []
    depende: []
  - id: teste.piramide_de_testes
    dominio: "testes e qualidade"
    titulo: "Cobrir o comportamento com testes automatizados em camadas"
    verificacao: "O comportamento crítico tem testes unitários, de integração e de ponta a ponta, e o pipeline executa todos antes do merge."
    nivel: essencial
    slots: []
    depende: []
  - id: teste.dados_de_teste_isolados
    dominio: "testes e qualidade"
    titulo: "Isolar os dados de teste"
    verificacao: "Os testes criam e descartam seus próprios dados e rodam em qualquer ordem sem depender de estado compartilhado."
    nivel: recomendado
    slots: []
    depende: []
  - id: rel.rollback_ensaiado
    dominio: "release e rollback"
    titulo: "Ensaiar o rollback"
    verificacao: "Voltar para a versão anterior é um procedimento documentado e ensaiado, e a equipe sabe o tempo que ele leva."
    nivel: essencial
    slots: []
    depende: []
  - id: rel.liberacao_gradual
    dominio: "release e rollback"
    titulo: "Liberar mudanças de forma gradual"
    verificacao: "Mudanças de risco chegam a uma parcela do tráfego ou atrás de uma chave de funcionalidade antes de atingir todo mundo."
    nivel: recomendado
    slots:
      - progressiva
    depende: []
  - id: doc.readme_operacional
    dominio: "documentação e decisões"
    titulo: "Manter um README operacional"
    verificacao: "O README explica o propósito do sistema, como rodar, testar e implantar, e quem procurar em caso de dúvida."
    nivel: essencial
    slots: []
    depende: []
  - id: doc.registro_decisoes
    dominio: "documentação e decisões"
    titulo: "Registrar decisões de arquitetura"
    verificacao: "Cada decisão com impacto duradouro vira um registro curto com contexto, alternativas consideradas e consequência."
    nivel: recomendado
    slots: []
    depende: []
  - id: ops.runbooks_incidente
    dominio: "operação e incidentes"
    titulo: "Escrever runbooks para os incidentes previstos"
    verificacao: "Os cenários de falha mais prováveis têm um procedimento passo a passo que uma pessoa de plantão consegue seguir."
    nivel: essencial
    slots: []
    depende: []
  - id: ops.revisao_pos_incidente
    dominio: "operação e incidentes"
    titulo: "Fazer revisão pós-incidente sem culpados"
    verificacao: "Todo incidente relevante gera uma revisão escrita com causas, linha do tempo e ações de melhoria acompanhadas até o fim."
    nivel: recomendado
    slots: []
    depende: []
  - id: cicd.estado_no_repositorio
    dominio: "CI/CD"
    titulo: "Guardar o estado desejado no repositório"
    verificacao: "O que roda em cada ambiente está descrito em arquivos versionados, e a mudança só entra por pull request revisado."
    nivel: essencial
    slots:
      - controlador
    depende: []
  - id: cicd.agente_busca_o_estado
    dominio: "CI/CD"
    titulo: "Deixar o controlador buscar a mudança"
    verificacao: "O pipeline publica o artefato e muda o repositório, e não tem credencial para alterar o ambiente."
    nivel: essencial
    slots:
      - ci
      - controlador
    depende: []
  - id: seg.artefato_assinado
    dominio: "segurança"
    titulo: "Assinar o artefato e conferir a assinatura"
    verificacao: "O pipeline assina cada artefato, e o ambiente recusa o que chega sem assinatura válida."
    nivel: recomendado
    slots:
      - ci
      - registro
      - politica
    depende: []
  - id: seg.politica_na_entrada
    dominio: "segurança"
    titulo: "Recusar na entrada o que fere a política"
    verificacao: "Uma regra versionada barra a configuração proibida antes de ela rodar, e tem teste do caso que passa e do que falha."
    nivel: recomendado
    slots:
      - politica
    depende: []
  - id: ops.diferenca_vira_alerta
    dominio: "operação e incidentes"
    titulo: "Avisar quando o ambiente difere do repositório"
    verificacao: "Diferença que continua depois da reconciliação gera alerta com dono, e a correção vai para o repositório."
    nivel: essencial
    slots:
      - controlador
      - obs
    depende: []
  - id: rel.volta_por_commit
    dominio: "release e rollback"
    titulo: "Voltar revertendo o commit"
    verificacao: "Reverter o commit leva o ambiente à versão anterior, e o time já ensaiou esse caminho."
    nivel: essencial
    slots:
      - controlador
      - registro
    depende: []
padroes:
  - "[[least_privilege|Menor privilégio]]"
  - "[[secrets_management|Gestão de segredos]]"
  - "[[dependency_supply_chain_security|Segurança de dependências e supply chain]]"
casosDeUso:
  - "[[pipelines_de_ci_e_cd|Pipelines de CI e CD]]"
variacoes:
  - cicd-deploy-gitops
  - cicd-promocao-de-artefato
ferramentas:
  - "[[woodpecker_ci|Woodpecker CI]]"
  - "[[github_actions|GitHub Actions]]"
  - tabela:harbor
  - tabela:github-container-registry
  - tabela:docker-hub
  - "[[argo_cd|Argo CD]]"
  - tabela:flux-cd
  - tabela:k3s
  - tabela:google-gke
  - "[[amazon_eks|Amazon EKS]]"
  - tabela:sealed-secrets
  - tabela:sops
  - tabela:infisical
  - "[[hashicorp_vault|HashiCorp Vault]]"
  - tabela:kyverno
  - tabela:open-policy-agent
  - tabela:argo-rollouts
  - "[[opentofu|OpenTofu]]"
  - "[[terraform|Terraform]]"
  - "[[hcp_terraform|HCP Terraform]]"
  - "[[opentelemetry|OpenTelemetry]]"
  - "[[grafana_cloud|Grafana Cloud]]"
  - "[[datadog|Datadog]]"
dataVerificacao: 2026-12-30
tags:
  - stack
---
# Entrega contínua com GitOps
<!-- stack:gen -->
## Relacionamentos
- **Hub:** [[hub_stacks|Mapa de Stacks de Engenharia]], [[hub_tools|Mapa de Ferramentas de Engenharia]] e [[hub_patterns|Mapa de Padrões de Engenharia]]
