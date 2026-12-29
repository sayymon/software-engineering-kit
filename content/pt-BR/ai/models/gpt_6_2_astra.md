---
id: gpt_6_2_astra
tipo: modelo
nome: GPT-6.2 Astra
aliases: []
familia: GPT
empresa: "[[openai|OpenAI]]"
lancamento: 2026-11-17
status: ativo
idModeloApi: gpt-6.2-astra
contextoTokens: 1050000
saidaMaxTokens: 128000
modalidadesEntrada:
  - texto
  - imagem
modalidadesSaida:
  - texto
precoEntradaUSD: 8
precoSaidaUSD: 40
precoCacheUSD: 0.4
licenca: Proprietária
disponibilidade:
  - api
  - assinatura
ferramentas:
  - "[[chatgpt|ChatGPT]]"
categorias:
  - "[[modelo_fundacional|Modelo fundacional]]"
funcionalidades:
  - "[[raciocinio|Raciocínio]]"
  - "[[geracao_de_codigo|Geração de código]]"
  - "[[edicao_de_codebase|Edição de codebase]]"
  - "[[tool_use_funcionalidade|Tool use]]"
  - "[[multimodal|Multimodal]]"
  - "[[contexto_longo|Contexto longo]]"
  - "[[uso_de_computador|Uso de computador]]"
casosDeUso:
  - "[[raciocinio_complexo_e_matematica|Raciocínio complexo e matemática]]"
  - "[[agentes_autonomos_de_longa_duracao|Agentes autônomos de longa duração]]"
  - "[[programacao_em_par|Programação em par]]"
  - "[[analise_de_documentos_e_imagens|Análise de documentos e imagens]]"
  - "[[pesquisa_aprofundada|Pesquisa aprofundada]]"
  - "[[analise_de_sentimento|Análise de sentimento]]"
  - "[[atendimento_e_suporte|Atendimento e suporte]]"
  - "[[classificacao_e_extracao_em_alto_volume|Classificação e extração em alto volume]]"
  - "[[contratos_e_documentos_juridicos|Contratos e documentos jurídicos]]"
  - "[[depuracao_e_correcao_de_bugs|Depuração e correção de bugs]]"
  - "[[geracao_de_conteudo|Geração de conteúdo]]"
  - "[[redacao_e_copywriting|Redação e copywriting]]"
  - "[[traducao_de_textos|Tradução de textos]]"
benchmarks: []
dataVerificacao: 2026-11-20
fontePreco: https://developers.openai.com/api/docs/pricing
tags:
  - modelo
  - ia
  - llm
destaques:
  - categoria: modelo_fundacional
    nivel: qualidade-maxima
    criterio: não verificado
  - casoDeUso: analise_de_documentos_e_imagens
    variacao: analise-grafico-tabela-imagem
    nivel: qualidade-maxima
    criterio: não verificado
  - casoDeUso: analise_de_sentimento
    nivel: qualidade-maxima
    criterio: não verificado
  - casoDeUso: analise_de_sentimento
    variacao: sentimento-atendimento
    nivel: qualidade-maxima
    criterio: não verificado
  - casoDeUso: analise_de_sentimento
    variacao: sentimento-redes-sociais
    nivel: qualidade-maxima
    criterio: não verificado
  - casoDeUso: atendimento_e_suporte
    variacao: suporte-qualidade-sentimento
    nivel: qualidade-maxima
    criterio: não verificado
  - casoDeUso: classificacao_e_extracao_em_alto_volume
    variacao: classif-extracao-documentos
    nivel: qualidade-maxima
    criterio: não verificado
  - casoDeUso: contratos_e_documentos_juridicos
    variacao: contrato-revisao-clausulas
    nivel: qualidade-maxima
    criterio: não verificado
  - casoDeUso: depuracao_e_correcao_de_bugs
    variacao: bug-causa-raiz
    nivel: qualidade-maxima
    criterio: não verificado
  - casoDeUso: geracao_de_conteudo
    variacao: roteiro-script
    nivel: qualidade-maxima
    criterio: não verificado
  - casoDeUso: raciocinio_complexo_e_matematica
    nivel: qualidade-maxima
    criterio: não verificado
  - casoDeUso: redacao_e_copywriting
    variacao: redacao-tecnica
    nivel: qualidade-maxima
    criterio: não verificado
  - casoDeUso: traducao_de_textos
    variacao: traducao-localizacao-software
    nivel: qualidade-maxima
    criterio: não verificado
---
# GPT-6.2 Astra
## Informações Básicas
- **Família:** GPT
- **Empresa:** [[openai|OpenAI]]
- **Lançamento:** 2026-11-17
- **Status:** ativo
- **ID na API:** gpt-6.2-astra
- **Disponibilidade:** api, assinatura
## Descrição
Modelo mais capaz da [[openai|OpenAI]] para os projetos mais difíceis: constrói e revisa software, usa computador e trabalha com documentos, do início ao fim.

Janela de 1.050.000 tokens; acima de 272 mil tokens de entrada o preço de entrada dobra e a saída custa 1,5 vez. Modo Fast custa o dobro e Batch custa metade.
## Especificações
- **Janela de contexto:** 1.050.000 tokens
- **Saída máxima:** 128.000 tokens
- **Modalidades de entrada:** texto, imagem
- **Modalidades de saída:** texto
- **Licença:** Proprietária
## Preço (USD por 1M tokens)
- **Entrada:** US$ 8,00
- **Saída:** US$ 40,00
- **Cache:** US$ 0,40
- **Fonte:** https://developers.openai.com/api/docs/pricing (verificado em 2026-11-20)
## Quando Utilizar
- Projetos de engenharia complexos de ponta a ponta
- Raciocínio e codificação exigentes
- Agentes que delegam trabalho a subagentes (beta de multiagente na Responses API)
### Quando NÃO utilizar
- Cargas de alto volume (use Luna ou Terra)
- Casos sem raciocínio: o esforço de raciocínio não pode ser desligado
## Casos de uso e funcionalidades
- **Casos de uso:** [[raciocinio_complexo_e_matematica|Raciocínio complexo e matemática]], [[agentes_autonomos_de_longa_duracao|Agentes autônomos de longa duração]], [[programacao_em_par|Programação em par]], [[analise_de_documentos_e_imagens|Análise de documentos e imagens]], [[pesquisa_aprofundada|Pesquisa aprofundada]]
- **Funcionalidades:** [[raciocinio|Raciocínio]], [[geracao_de_codigo|Geração de código]], [[edicao_de_codebase|Edição de codebase]], [[tool_use_funcionalidade|Tool use]], [[multimodal|Multimodal]], [[contexto_longo|Contexto longo]], [[uso_de_computador|Uso de computador]]
- **Categorias:** [[modelo_fundacional|Modelo fundacional]]
## Alternativas
- [[claude_fable_5_2|Claude Fable 5.2]] - alternativa de outro fornecedor
- [[gemini_4_carbon|Gemini 4 Carbon]] - alternativa de outro fornecedor
- [[gpt_6_2_sol|GPT-6.2 Sol]] - mesma família
## Relacionamentos
- **Empresa:** [[openai|OpenAI]]
- **Ferramentas:** [[chatgpt|ChatGPT]]
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Modelos de IA
