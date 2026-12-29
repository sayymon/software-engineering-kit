---
id: revisao_de_codigo
tipo: caso-de-uso
nome: Revisão de código
aliases:
  - revisao-codigo
descricao: Revisar mudanças em busca de erros, riscos de segurança e melhorias.
funcionalidadesNecessarias:
  - "[[raciocinio|Raciocínio]]"
  - "[[contexto_longo|Contexto longo]]"
  - "[[geracao_de_codigo|Geração de código]]"
categorias:
  - "[[agente_codigo|Agente de código]]"
  - "[[ide_ia|IDE com IA]]"
criteriosDesempate:
  - privacidade-de-dados
  - custo
  - lock-in
criterioPadrao: privacidade-de-dados
porte:
  - freelance
  - pequena
  - media
  - grande
segmentos:
  - geral
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[desenvolvimento_de_software|Desenvolvimento de software]]"
variacoes:
  - id: revisao-pull-request
    nome: Revisão de pull request
    descricao: Comentários automáticos sobre bugs, estilo e riscos antes da revisão humana.
    funcionalidades:
      - "[[raciocinio|Raciocínio]]"
      - "[[contexto_longo|Contexto longo]]"
    parametros:
      - chave: Ambiente de execução
        valor: App no repositório ou etapa do pipeline
        fonte: editorial
      - chave: Escala típica
        valor: Todo pull request
        fonte: editorial
      - chave: Foco da revisão
        valor: Bugs, estilo e riscos
        fonte: editorial
  - id: revisao-seguranca-codigo
    nome: Revisão de segurança
    descricao: Busca de vulnerabilidades e segredos expostos no diff.
    funcionalidades:
      - "[[raciocinio|Raciocínio]]"
      - "[[geracao_de_codigo|Geração de código]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Etapa do pipeline com scanner
        fonte: editorial
      - chave: Escala típica
        valor: Todo pull request e varredura noturna
        fonte: editorial
      - chave: Foco da revisão
        valor: Vulnerabilidades e segredos expostos no diff
        fonte: editorial
  - id: revisao-qualidade-padroes
    nome: Qualidade e padrões do projeto
    descricao: Aderência a convenções, cobertura de testes e complexidade.
    funcionalidades:
      - "[[contexto_longo|Contexto longo]]"
      - "[[geracao_de_codigo|Geração de código]]"
    excecao: ""
    parametros:
      - chave: Ambiente de execução
        valor: Etapa do pipeline com regras do projeto
        fonte: editorial
      - chave: Escala típica
        valor: Todo pull request
        fonte: editorial
      - chave: Foco da revisão
        valor: Convenções, cobertura de testes e complexidade
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Revisão de código
## Descrição
Revisar mudanças em busca de erros, riscos de segurança e melhorias.
## Quando aplicar
- Pull requests
- Auditoria de trechos críticos
## Funcionalidades necessárias
- [[raciocinio|Raciocínio]] - Resolução de problemas em várias etapas, com planejamento, lógica e matemática.
- [[contexto_longo|Contexto longo]] - Janela de contexto grande o bastante para ler bases de código, contratos e longos históricos de uma vez.
- [[geracao_de_codigo|Geração de código]] - Criação de código novo a partir de descrições, exemplos ou testes.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** privacidade-de-dados. O código é ativo sensível, então importa onde ele é processado e se alimenta treino.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[desenvolvimento_de_software|Desenvolvimento de software]]
