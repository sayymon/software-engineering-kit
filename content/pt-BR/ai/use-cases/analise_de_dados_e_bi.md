---
id: analise_de_dados_e_bi
tipo: caso-de-uso
nome: Análise de dados e BI
aliases: []
descricao: Explorar dados, criar indicadores e painéis e responder perguntas de negócio.
funcionalidadesNecessarias:
  - "[[saida_estruturada|Saída estruturada]]"
  - "[[geracao_de_codigo|Geração de código]]"
  - "[[geracao_de_infografico|Geração de infográfico]]"
  - "[[raciocinio|Raciocínio]]"
  - "[[edicao_de_codebase|Edição de codebase]]"
categorias:
  - "[[bi_dashboards|BI e dashboards]]"
  - "[[planilhas_analise_dados|Planilhas e análise de dados]]"
  - "[[playgrounds_utilitarios_online|Playgrounds e utilitários online]]"
  - "[[frameworks_analise_dados|Frameworks de análise de dados]]"
  - "[[warehouse_lakehouse|Data warehouse e lakehouse]]"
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
  - dados-analytics
  - servicos-profissionais
nicho: ""
nivel: caso
eixo: tarefa
macro: "[[dados_e_analytics|Dados e analytics]]"
variacoes:
  - id: bi-painel-executivo
    nome: Painel executivo
    descricao: Indicadores centrais com atualização periódica.
    funcionalidades:
      - "[[geracao_de_infografico|Geração de infográfico]]"
      - "[[saida_estruturada|Saída estruturada]]"
    parametros:
      - chave: Linguagem ou runtime
        valor: SQL e ferramenta de painel
        fonte: editorial
      - chave: Escala típica
        valor: Dezenas de indicadores atualizados todo dia
        fonte: editorial
      - chave: Público do resultado
        valor: Diretoria e gestores
        fonte: editorial
  - id: bi-exploracao-linguagem-natural
    nome: Exploração em linguagem natural
    descricao: Perguntas em português sobre as tabelas.
    funcionalidades:
      - "[[raciocinio|Raciocínio]]"
      - "[[saida_estruturada|Saída estruturada]]"
    excecao: ""
    parametros:
      - chave: Linguagem ou runtime
        valor: Pergunta em português traduzida para SQL
        fonte: editorial
      - chave: Escala típica
        valor: Poucas tabelas bem descritas
        fonte: editorial
      - chave: Público do resultado
        valor: Analista de negócio sem SQL
        fonte: editorial
  - id: bi-notebook-analise
    nome: Notebook de análise
    descricao: Código, gráficos e narrativa no mesmo documento.
    funcionalidades:
      - "[[geracao_de_codigo|Geração de código]]"
      - "[[geracao_de_infografico|Geração de infográfico]]"
    excecao: ""
    parametros:
      - chave: Linguagem ou runtime
        valor: Python ou R em células
        fonte: editorial
      - chave: Escala típica
        valor: Um estudo por notebook
        fonte: editorial
      - chave: Público do resultado
        valor: Time de dados e quem revisa a análise
        fonte: editorial
  - id: bi-dataframes
    nome: Análise com dataframes
    descricao: Transformações e estatística em código.
    funcionalidades:
      - "[[geracao_de_codigo|Geração de código]]"
      - "[[edicao_de_codebase|Edição de codebase]]"
    excecao: ""
    parametros:
      - chave: Linguagem ou runtime
        valor: Python com dataframes
        fonte: editorial
      - chave: Escala típica
        valor: Dados que cabem em memória ou em cluster
        fonte: editorial
      - chave: Público do resultado
        valor: Cientista e engenheiro de dados
        fonte: editorial
  - id: bi-warehouse-consulta
    nome: Consulta em data warehouse
    descricao: SQL sobre grandes volumes.
    funcionalidades:
      - "[[saida_estruturada|Saída estruturada]]"
      - "[[geracao_de_codigo|Geração de código]]"
    excecao: ""
    parametros:
      - chave: Linguagem ou runtime
        valor: SQL analítico no warehouse
        fonte: editorial
      - chave: Escala típica
        valor: Bilhões de linhas
        fonte: editorial
      - chave: Público do resultado
        valor: Toda a empresa por consulta e painel
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Análise de dados e BI
## Descrição
Explorar dados, criar indicadores e painéis e responder perguntas de negócio.
## Quando aplicar
- Painel de resultados da empresa
- Análise exploratória com perguntas em linguagem natural
## Funcionalidades necessárias
- [[saida_estruturada|Saída estruturada]] - Respostas que seguem um esquema, como JSON validado, para uso direto por programas.
- [[geracao_de_codigo|Geração de código]] - Criação de código novo a partir de descrições, exemplos ou testes.
- [[geracao_de_infografico|Geração de infográfico]] - Criação de infográficos e diagramas a partir de texto ou notas.
- [[raciocinio|Raciocínio]] - Resolução de problemas em várias etapas, com planejamento, lógica e matemática.
- [[edicao_de_codebase|Edição de codebase]] - Alteração coordenada de vários arquivos de um repositório, com leitura de contexto e execução de comandos.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** custo. BI cobra por usuário e consulta, então o custo por analista decide.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[dados_e_analytics|Dados e analytics]]
