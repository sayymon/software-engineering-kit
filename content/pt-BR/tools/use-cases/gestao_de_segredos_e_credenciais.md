---
id: gestao_de_segredos_e_credenciais
tipo: caso-de-uso
nome: Gestão de segredos e credenciais
aliases: []
descricao: Guardar, rotacionar e entregar segredos a pessoas e aplicações com segurança.
funcionalidadesNecessarias:
  - "[[integracao_de_apis|Integração de APIs]]"
  - "[[automacao_de_workflow|Automação de workflow]]"
  - "[[memoria_persistente|Memória persistente]]"
  - "[[busca_semantica|Busca semântica]]"
  - "[[deploy_gerenciado|Deploy gerenciado]]"
categorias:
  - "[[senhas_segredos|Gerenciador de senhas]]"
  - "[[deteccao_de_segredos|Detecção de segredos vazados]]"
  - "[[gerenciamento_de_segredos|Gerenciamento de segredos e chaves]]"
  - "[[autenticacao_identidade|Autenticação e identidade]]"
  - "[[seguranca_codigo|Segurança de código]]"
criteriosDesempate:
  - custo
  - privacidade-de-dados
  - lock-in
criterioPadrao: privacidade-de-dados
porte:
  - freelance
  - pequena
  - media
  - grande
segmentos:
  - seguranca
  - devops-infra
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[infraestrutura_devops_e_seguranca|Infraestrutura, DevOps e segurança]]"
variacoes:
  - id: segredos-gestor-pessoal
    nome: Gerenciador de senhas pessoal
    descricao: Cofre com autenticação forte e compartilhamento.
    funcionalidades:
      - "[[memoria_persistente|Memória persistente]]"
      - "[[busca_semantica|Busca semântica]]"
    parametros:
      - chave: Ambiente de execução
        valor: Aplicativo e extensão de navegador
        fonte: editorial
      - chave: Escala típica
        valor: Uma pessoa ou uma família
        fonte: editorial
      - chave: Objetivo de segurança
        valor: Senhas fortes e compartilhamento
        fonte: editorial
  - id: segredos-cofre-aplicacao
    nome: Cofre para aplicações
    descricao: Segredos injetados em tempo de execução.
    funcionalidades:
      - "[[deploy_gerenciado|Deploy gerenciado]]"
      - "[[integracao_de_apis|Integração de APIs]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Serviço de cofre integrado ao deploy
        fonte: editorial
      - chave: Escala típica
        valor: Dezenas de serviços
        fonte: editorial
      - chave: Objetivo de segurança
        valor: Segredos injetados em tempo de execução
        fonte: editorial
    verificadoEm: 2026-11-23
  - id: segredos-rotacao
    nome: Rotação de credenciais
    descricao: Troca periódica e revogação rápida.
    funcionalidades:
      - "[[automacao_de_workflow|Automação de workflow]]"
      - "[[integracao_de_apis|Integração de APIs]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Cofre com rotação automática
        fonte: editorial
      - chave: Escala típica
        valor: Credenciais de banco e de API
        fonte: editorial
      - chave: Objetivo de segurança
        valor: Troca periódica e revogação rápida
        fonte: editorial
    verificadoEm: 2026-11-23
  - id: segredos-identidade
    nome: Identidade e acesso
    descricao: Login único e MFA para a equipe.
    funcionalidades:
      - "[[integracao_de_apis|Integração de APIs]]"
      - "[[automacao_de_workflow|Automação de workflow]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Provedor de identidade da empresa
        fonte: editorial
      - chave: Escala típica
        valor: Toda a equipe
        fonte: editorial
      - chave: Objetivo de segurança
        valor: Login único e MFA
        fonte: editorial
  - id: segredos-auditoria-leaks
    nome: Detecção de vazamento
    descricao: Busca de segredos em commits e logs.
    funcionalidades:
      - "[[avaliacao_de_qualidade|Avaliação de qualidade]]"
      - "[[raciocinio|Raciocínio]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Hook de commit e etapa do pipeline
        fonte: editorial
      - chave: Escala típica
        valor: Histórico completo do repositório
        fonte: editorial
      - chave: Objetivo de segurança
        valor: Chaves e tokens expostos
        fonte: editorial
tags:
  - caso-de-uso
  - ferramenta
---
# Gestão de segredos e credenciais
## Descrição
Guardar, rotacionar e entregar segredos a pessoas e aplicações com segurança.
## Quando aplicar
- Equipe com chaves de API e senhas
- Aplicação em produção com credenciais
## Funcionalidades necessárias
- [[integracao_de_apis|Integração de APIs]] - Conexão de modelos e agentes a APIs e serviços de terceiros.
- [[automacao_de_workflow|Automação de workflow]] - Execução automática de processos entre sistemas, com gatilhos e ações.
- [[memoria_persistente|Memória persistente]] - Retenção de informações entre sessões para manter contexto de longo prazo.
- [[busca_semantica|Busca semântica]] - Recuperação de itens por similaridade de significado, em vez de palavras exatas.
- [[deploy_gerenciado|Deploy gerenciado]] - Hospedagem de modelos e agentes em serviço gerenciado, com escala e monitoramento.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** privacidade-de-dados. Segredos são o dado mais sensível e o local de guarda decide o risco.
## Relacionamentos
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Macro:** [[infraestrutura_devops_e_seguranca|Infraestrutura, DevOps e segurança]]
