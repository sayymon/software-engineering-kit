---
id: aprendizado_de_ml
tipo: caso-de-uso
nome: Aprendizado de ML
aliases:
  - aprendizado-ml
descricao: Estudar e praticar aprendizado de máquina com apoio de IA.
funcionalidadesNecessarias:
  - "[[geracao_de_codigo|Geração de código]]"
  - "[[raciocinio|Raciocínio]]"
  - "[[execucao_local|Execução local]]"
categorias:
  - "[[ml_framework|Framework de ML]]"
  - "[[repositorio_modelos|Repositório de modelos]]"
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
macro: "[[pesquisa_e_conhecimento|Pesquisa e conhecimento]]"
variacoes:
  - id: ml-iniciante-notebooks
    nome: Trilha iniciante com notebooks
    descricao: Primeiros modelos com scikit-learn e explicações passo a passo.
    funcionalidades:
      - "[[geracao_de_codigo|Geração de código]]"
      - "[[raciocinio|Raciocínio]]"
    parametros:
      - chave: Linguagem ou runtime
        valor: Python com scikit-learn
        fonte: editorial
      - chave: Ambiente de execução
        valor: Notebook hospedado gratuito
        fonte: editorial
      - chave: Nível do aprendiz
        valor: Iniciante sem base de estatística
        fonte: editorial
  - id: ml-deep-learning
    nome: Deep learning prático
    descricao: Redes neurais com PyTorch ou TensorFlow e treino em GPU local ou nuvem.
    funcionalidades:
      - "[[geracao_de_codigo|Geração de código]]"
      - "[[execucao_local|Execução local]]"
    excecao: ""
    parametros:
      - chave: Linguagem ou runtime
        valor: Python com PyTorch ou TensorFlow
        fonte: editorial
      - chave: Ambiente de execução
        valor: GPU local ou na nuvem
        fonte: editorial
      - chave: Nível do aprendiz
        valor: Quem já domina o básico de ML
        fonte: editorial
  - id: ml-modelos-abertos-hub
    nome: Modelos abertos e Hugging Face
    descricao: Baixar, ajustar e publicar modelos de um repositório aberto.
    funcionalidades:
      - "[[fine_tuning|Fine-tuning]]"
      - "[[execucao_local|Execução local]]"
    excecao: ""
    parametros:
      - chave: Linguagem ou runtime
        valor: Python com biblioteca de modelos abertos
        fonte: editorial
      - chave: Ambiente de execução
        valor: Repositório aberto de modelos
        fonte: editorial
      - chave: Nível do aprendiz
        valor: Prático que ajusta e publica modelos
        fonte: editorial
tags:
  - caso-de-uso
  - ia
---
# Aprendizado de ML
## Descrição
Estudar e praticar aprendizado de máquina com apoio de IA.
## Quando aplicar
- Estudo guiado de conceitos
- Experimentos e protótipos
## Funcionalidades necessárias
- [[geracao_de_codigo|Geração de código]] - Criação de código novo a partir de descrições, exemplos ou testes.
- [[raciocinio|Raciocínio]] - Resolução de problemas em várias etapas, com planejamento, lógica e matemática.
- [[execucao_local|Execução local]] - Execução de modelos na própria máquina ou servidor, sem enviar dados a terceiros.
## Critérios de desempate
- **custo:** menor gasto total (assinatura, tokens, tempo)
- **privacidade-de-dados:** onde os dados são processados e se treinam o modelo
- **lock-in:** facilidade de trocar de fornecedor depois
- **Critério padrão deste caso:** custo. Estudo e experimentação funcionam bem com ferramentas gratuitas e modelos abertos.
## Relacionamentos
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Casos de Uso de IA
- **Macro:** [[pesquisa_e_conhecimento|Pesquisa e conhecimento]]
