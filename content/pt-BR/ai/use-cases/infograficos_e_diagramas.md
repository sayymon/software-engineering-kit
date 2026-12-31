---
id: infograficos_e_diagramas
tipo: caso-de-uso
nome: Infográficos e diagramas
aliases: []
descricao: Transformar dados, processos e ideias em infográficos, fluxogramas e diagramas.
funcionalidadesNecessarias:
  - "[[geracao_de_infografico|Geração de infográfico]]"
  - "[[geracao_de_texto|Geração de texto]]"
  - "[[geracao_de_codigo|Geração de código]]"
  - "[[geracao_de_imagem|Geração de imagem]]"
categorias:
  - "[[infograficos_diagramas|Infográficos e diagramas visuais]]"
  - "[[documentacao_diagramas|Documentação]]"
  - "[[diagramas|Diagramas]]"
  - "[[visualizacao_ia|Visualização com IA]]"
  - "[[estudo_base_conhecimento|Estudo e base de conhecimento]]"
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
  - design-criativo
  - escritorio-produtividade
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[design_e_imagem|Design e imagem]]"
variacoes:
  - id: diagrama-fluxograma
    nome: Fluxograma de processo
    descricao: Mapa de etapas e decisões de um processo de negócio.
    funcionalidades:
      - "[[geracao_de_infografico|Geração de infográfico]]"
      - "[[geracao_de_texto|Geração de texto]]"
    parametros:
      - chave: Uso final
        valor: Processo de negócio
        fonte: editorial
      - chave: Entregável
        valor: Mapa de etapas e decisões
        fonte: editorial
      - chave: Notação
        valor: Fluxograma ou BPMN simplificado
        fonte: editorial
  - id: diagrama-arquitetura
    nome: Diagrama de arquitetura
    descricao: Componentes, fronteiras e fluxos de um sistema.
    funcionalidades:
      - "[[geracao_de_infografico|Geração de infográfico]]"
      - "[[geracao_de_codigo|Geração de código]]"
    excecao: ""
    parametros:
      - chave: Uso final
        valor: Documentação técnica
        fonte: editorial
      - chave: Entregável
        valor: Componentes, fronteiras e fluxos do sistema
        fonte: editorial
      - chave: Notação
        valor: C4 ou diagrama como código com Mermaid
        fonte: editorial
  - id: infografico-dados
    nome: Infográfico de dados
    descricao: Números e comparações em peça visual para publicação.
    funcionalidades:
      - "[[geracao_de_infografico|Geração de infográfico]]"
      - "[[geracao_de_imagem|Geração de imagem]]"
    excecao: ""
    parametros:
      - chave: Uso final
        valor: Publicação
        fonte: editorial
      - chave: Entregável
        valor: Peça visual com números e comparações
        fonte: editorial
      - chave: Proporção
        valor: Vertical 4:5 ou horizontal 16:9
        fonte: não verificado
  - id: mapa-mental
    nome: Mapa mental
    descricao: Estrutura de ideias para estudo ou planejamento.
    funcionalidades:
      - "[[geracao_de_infografico|Geração de infográfico]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Uso final
        valor: Estudo e planejamento
        fonte: editorial
      - chave: Entregável
        valor: Estrutura radial de ideias
        fonte: editorial
      - chave: Notação
        valor: Mapa mental
        fonte: editorial
  - id: diagrama-colaborativo
    nome: Quadro colaborativo
    descricao: Sessão de equipe em quadro branco com diagramas.
    funcionalidades:
      - "[[geracao_de_infografico|Geração de infográfico]]"
      - "[[geracao_de_texto|Geração de texto]]"
    excecao: ""
    parametros:
      - chave: Uso final
        valor: Workshop de equipe
        fonte: editorial
      - chave: Entregável
        valor: Quadro compartilhado em tempo real
        fonte: editorial
      - chave: Escala típica
        valor: Equipe de 3 a 15 pessoas
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Infográficos e diagramas
## Descrição
Transformar dados, processos e ideias em infográficos, fluxogramas e diagramas.
## Quando aplicar
- Apresentação de processo ou arquitetura
- Infográfico para publicação
## Funcionalidades necessárias
- [[geracao_de_infografico|Geração de infográfico]] - Criação de infográficos e diagramas a partir de texto ou notas.
- [[geracao_de_texto|Geração de texto]] - Produção de texto livre ou orientado por instruções, de rascunhos a respostas longas.
- [[geracao_de_codigo|Geração de código]] - Criação de código novo a partir de descrições, exemplos ou testes.
- [[geracao_de_imagem|Geração de imagem]] - Criação e edição de imagens a partir de prompts e referências.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** custo. Ferramentas gratuitas e de código cobrem a maior parte dos diagramas.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[design_e_imagem|Design e imagem]]
