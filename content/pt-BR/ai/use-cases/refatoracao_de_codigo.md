---
id: refatoracao_de_codigo
tipo: caso-de-uso
nome: Refatoração de código
aliases:
  - refatoracao-codigo
descricao: Reestruturar código existente preservando o comportamento.
funcionalidadesNecessarias:
  - "[[edicao_de_codebase|Edição de codebase]]"
  - "[[geracao_de_codigo|Geração de código]]"
  - "[[contexto_longo|Contexto longo]]"
categorias:
  - "[[agente_codigo|Agente de código]]"
  - "[[ide_ia|IDE com IA]]"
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
  - geral
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[desenvolvimento_de_software|Desenvolvimento de software]]"
variacoes:
  - id: refator-renomear-extrair
    nome: Renomear e extrair em larga escala
    descricao: Mudanças mecânicas em muitos arquivos com compilação como verificação.
    funcionalidades:
      - "[[edicao_de_codebase|Edição de codebase]]"
      - "[[geracao_de_codigo|Geração de código]]"
    parametros:
      - chave: Linguagem ou runtime
        valor: Qualquer linguagem com compilador ou analisador
        fonte: editorial
      - chave: Escala típica
        valor: Centenas de arquivos
        fonte: editorial
      - chave: Verificação principal
        valor: Compilação e testes existentes
        fonte: editorial
  - id: refator-legado-testes
    nome: Legado sem testes
    descricao: Testes de caracterização antes de alterar o código antigo.
    funcionalidades:
      - "[[geracao_de_codigo|Geração de código]]"
      - "[[contexto_longo|Contexto longo]]"
    excecao: ""
    parametros:
      - chave: Linguagem ou runtime
        valor: Linguagem do sistema legado
        fonte: editorial
      - chave: Escala típica
        valor: Um módulo de cada vez
        fonte: editorial
      - chave: Verificação principal
        valor: Testes de caracterização antes da mudança
        fonte: editorial
  - id: refator-migrar-linguagem-framework
    nome: Migrar linguagem ou framework
    descricao: Conversão incremental com paridade de comportamento.
    funcionalidades:
      - "[[edicao_de_codebase|Edição de codebase]]"
      - "[[contexto_longo|Contexto longo]]"
      - "[[raciocinio|Raciocínio]]"
    excecao: ""
    parametros:
      - chave: Linguagem ou runtime
        valor: Linguagem ou framework de origem e destino
        fonte: editorial
      - chave: Escala típica
        valor: Migração incremental por módulo
        fonte: editorial
      - chave: Verificação principal
        valor: Paridade de comportamento entre as versões
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Refatoração de código
## Descrição
Reestruturar código existente preservando o comportamento.
## Quando aplicar
- Limpeza de dívida técnica
- Migração de padrões e bibliotecas
## Funcionalidades necessárias
- [[edicao_de_codebase|Edição de codebase]] - Alteração coordenada de vários arquivos de um repositório, com leitura de contexto e execução de comandos.
- [[geracao_de_codigo|Geração de código]] - Criação de código novo a partir de descrições, exemplos ou testes.
- [[contexto_longo|Contexto longo]] - Janela de contexto grande o bastante para ler bases de código, contratos e longos históricos de uma vez.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** custo. Refatorações geram muitas chamadas, então o gasto total de tokens e tempo conduz o desempate.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[desenvolvimento_de_software|Desenvolvimento de software]]
