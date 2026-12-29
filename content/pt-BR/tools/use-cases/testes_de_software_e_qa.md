---
id: testes_de_software_e_qa
tipo: caso-de-uso
nome: Testes de software e QA
aliases: []
descricao: Garantir qualidade com testes unitários, de integração, de ponta a ponta e de carga.
funcionalidadesNecessarias:
  - "[[avaliacao_de_qualidade|Avaliação de qualidade]]"
  - "[[geracao_de_codigo|Geração de código]]"
  - "[[uso_de_computador|Uso de computador]]"
  - "[[tracing|Tracing]]"
  - "[[edicao_de_codebase|Edição de codebase]]"
categorias:
  - "[[frameworks_testes|Frameworks de testes]]"
  - "[[testes_qa|Testes e QA]]"
  - "[[agente_codigo|Agente de código]]"
  - "[[testes_carga_desempenho|Testes de carga e desempenho]]"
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
  - desenvolvimento-software
  - software-saas
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[desenvolvimento_de_software|Desenvolvimento de software]]"
variacoes:
  - id: teste-unitario
    nome: Testes unitários
    descricao: Casos rápidos por função e módulo.
    funcionalidades:
      - "[[geracao_de_codigo|Geração de código]]"
      - "[[avaliacao_de_qualidade|Avaliação de qualidade]]"
    excecao: ""
    parametros:
      - chave: Linguagem ou runtime
        valor: Linguagem do projeto
        fonte: editorial
      - chave: Ambiente de execução
        valor: Processo local rápido
        fonte: editorial
      - chave: Escala típica
        valor: Milhares de casos em segundos
        fonte: editorial
  - id: teste-integracao
    nome: Testes de integração
    descricao: Serviço com banco e filas reais em contêiner.
    funcionalidades:
      - "[[geracao_de_codigo|Geração de código]]"
      - "[[avaliacao_de_qualidade|Avaliação de qualidade]]"
    excecao: ""
    parametros:
      - chave: Linguagem ou runtime
        valor: Linguagem do projeto com biblioteca de contêineres
        fonte: editorial
      - chave: Ambiente de execução
        valor: Contêineres com banco e fila reais
        fonte: editorial
      - chave: Escala típica
        valor: Centenas de cenários
        fonte: editorial
  - id: teste-e2e-navegador
    nome: Testes de ponta a ponta
    descricao: Fluxos de usuário no navegador.
    funcionalidades:
      - "[[uso_de_computador|Uso de computador]]"
      - "[[avaliacao_de_qualidade|Avaliação de qualidade]]"
    parametros:
      - chave: Linguagem ou runtime
        valor: JavaScript ou TypeScript no teste
        fonte: editorial
      - chave: Ambiente de execução
        valor: Navegador real, local ou no CI
        fonte: editorial
      - chave: Escala típica
        valor: Dezenas de fluxos críticos
        fonte: editorial
      - chave: Navegadores suportados
        valor: Chromium, Firefox e WebKit, além de Chrome e Edge, no Playwright
        fonte: https://playwright.dev/docs/browsers
    verificadoEm: 2026-11-22
  - id: teste-carga
    nome: Testes de carga
    descricao: Capacidade e gargalos sob tráfego.
    funcionalidades:
      - "[[avaliacao_de_qualidade|Avaliação de qualidade]]"
      - "[[tracing|Tracing]]"
    excecao: ""
    parametros:
      - chave: Linguagem ou runtime
        valor: Scripts em JavaScript no k6
        fonte: https://grafana.com/docs/k6/latest/
      - chave: Ambiente de execução
        valor: Gerador de carga local ou na nuvem
        fonte: editorial
      - chave: Escala típica
        valor: Milhares de usuários virtuais
        fonte: editorial
    verificadoEm: 2026-11-22
  - id: teste-gerado-ia
    nome: Testes gerados por IA
    descricao: Casos de teste e dados sintéticos sugeridos por agente.
    funcionalidades:
      - "[[geracao_de_codigo|Geração de código]]"
      - "[[edicao_de_codebase|Edição de codebase]]"
    excecao: ""
    parametros:
      - chave: Linguagem ou runtime
        valor: Linguagem do projeto
        fonte: editorial
      - chave: Ambiente de execução
        valor: Agente no terminal com execução dos testes
        fonte: editorial
      - chave: Escala típica
        valor: Cobertura ampliada em módulos sem teste
        fonte: editorial
tags:
  - caso-de-uso
  - ferramenta
---
# Testes de software e QA
## Descrição
Garantir qualidade com testes unitários, de integração, de ponta a ponta e de carga.
## Quando aplicar
- Serviço com pipeline de CI
- Aplicação web com fluxos críticos
## Funcionalidades necessárias
- [[avaliacao_de_qualidade|Avaliação de qualidade]] - Medição da qualidade das respostas com testes, métricas e juízes automáticos.
- [[geracao_de_codigo|Geração de código]] - Criação de código novo a partir de descrições, exemplos ou testes.
- [[uso_de_computador|Uso de computador]] - Operação de interfaces gráficas por captura de tela, cliques e digitação.
- [[tracing|Tracing]] - Registro detalhado de cada chamada de modelo e ferramenta, com tempo, custo e entrada e saída.
- [[edicao_de_codebase|Edição de codebase]] - Alteração coordenada de vários arquivos de um repositório, com leitura de contexto e execução de comandos.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** custo. Ferramentas de teste de código aberto cobrem a maior parte dos cenários.
## Relacionamentos
- **Mapa:** [[hub_tools|Mapa de Ferramentas de Engenharia]]
- **Macro:** [[desenvolvimento_de_software|Desenvolvimento de software]]
