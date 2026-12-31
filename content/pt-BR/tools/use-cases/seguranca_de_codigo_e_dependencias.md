---
id: seguranca_de_codigo_e_dependencias
tipo: caso-de-uso
nome: Segurança de código e dependências
aliases: []
descricao: Encontrar vulnerabilidades, segredos expostos e dependências arriscadas no código.
funcionalidadesNecessarias:
  - "[[avaliacao_de_qualidade|Avaliação de qualidade]]"
  - "[[edicao_de_codebase|Edição de codebase]]"
  - "[[raciocinio|Raciocínio]]"
  - "[[geracao_de_codigo|Geração de código]]"
categorias:
  - "[[seguranca_codigo|Análise estática de segurança (SAST)]]"
  - "[[sca_resposta_cve|SCA e resposta a CVE]]"
  - "[[deteccao_de_segredos|Detecção de segredos vazados]]"
  - "[[teste_dinamico_de_seguranca|Teste dinâmico de segurança (DAST)]]"
  - "[[cadeia_de_suprimentos_sbom|Cadeia de suprimentos e SBOM]]"
  - "[[varredura_de_infraestrutura|Varredura de infraestrutura como código]]"
  - "[[skills_seguranca|Skills de segurança]]"
  - "[[autenticacao_autorizacao_libs|Autenticação e autorização]]"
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
  - desenvolvimento-software
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[infraestrutura_devops_e_seguranca|Infraestrutura, DevOps e segurança]]"
variacoes:
  - id: sec-analise-estatica
    nome: Análise estática
    descricao: Padrões inseguros e falhas lógicas no código.
    funcionalidades:
      - "[[avaliacao_de_qualidade|Avaliação de qualidade]]"
      - "[[edicao_de_codebase|Edição de codebase]]"
    parametros:
      - chave: Ambiente de execução
        valor: Etapa do pipeline com análise estática
        fonte: editorial
      - chave: Escala típica
        valor: Todo pull request
        fonte: editorial
      - chave: Tipo de achado
        valor: Padrões inseguros e falhas lógicas
        fonte: editorial
  - id: sec-dependencias-sbom
    nome: Dependências e SBOM
    descricao: Vulnerabilidades conhecidas e licenças.
    funcionalidades:
      - "[[avaliacao_de_qualidade|Avaliação de qualidade]]"
      - "[[raciocinio|Raciocínio]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Etapa do pipeline com leitura de manifestos
        fonte: editorial
      - chave: Escala típica
        valor: Dependências diretas e transitivas
        fonte: editorial
      - chave: Tipo de achado
        valor: Vulnerabilidades conhecidas e licenças
        fonte: editorial
    verificadoEm: 2026-11-23
  - id: sec-segredos-vazados
    nome: Segredos vazados
    descricao: Chaves e tokens no histórico do repositório.
    funcionalidades:
      - "[[avaliacao_de_qualidade|Avaliação de qualidade]]"
      - "[[raciocinio|Raciocínio]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Hook de pré-commit e varredura do histórico
        fonte: editorial
      - chave: Escala típica
        valor: Histórico completo do repositório
        fonte: editorial
      - chave: Tipo de achado
        valor: Chaves e tokens expostos
        fonte: editorial
    verificadoEm: 2026-11-23
  - id: sec-revisao-agente
    nome: Revisão de segurança por agente
    descricao: Skills e agentes que revisam mudanças.
    funcionalidades:
      - "[[edicao_de_codebase|Edição de codebase]]"
      - "[[raciocinio|Raciocínio]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Agente de código com skills de segurança
        fonte: editorial
      - chave: Escala típica
        valor: Cada mudança relevante
        fonte: editorial
      - chave: Tipo de achado
        valor: Falhas de lógica e de configuração
        fonte: editorial
  - id: sec-autenticacao
    nome: Autenticação e autorização
    descricao: Login, sessão e controle de acesso corretos.
    funcionalidades:
      - "[[geracao_de_codigo|Geração de código]]"
      - "[[edicao_de_codebase|Edição de codebase]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Biblioteca de autenticação na aplicação
        fonte: editorial
      - chave: Escala típica
        valor: Todas as rotas protegidas
        fonte: editorial
      - chave: Tipo de achado
        valor: Login, sessão e controle de acesso
        fonte: editorial
tags:
  - caso-de-uso
  - ferramenta
---
# Segurança de código e dependências
## Descrição
Encontrar vulnerabilidades, segredos expostos e dependências arriscadas no código.
## Quando aplicar
- Repositório com dependências de terceiros
- Auditoria antes de release
## Funcionalidades necessárias
- [[avaliacao_de_qualidade|Avaliação de qualidade]] - Medição da qualidade das respostas com testes, métricas e juízes automáticos.
- [[edicao_de_codebase|Edição de codebase]] - Alteração coordenada de vários arquivos de um repositório, com leitura de contexto e execução de comandos.
- [[raciocinio|Raciocínio]] - Resolução de problemas em várias etapas, com planejamento, lógica e matemática.
- [[geracao_de_codigo|Geração de código]] - Criação de código novo a partir de descrições, exemplos ou testes.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** privacidade-de-dados. Código-fonte é ativo sensível e o envio a scanners externos exige cuidado.
## Relacionamentos
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Macro:** [[infraestrutura_devops_e_seguranca|Infraestrutura, DevOps e segurança]]
