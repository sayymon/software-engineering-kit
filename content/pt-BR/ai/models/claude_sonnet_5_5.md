---
id: claude_sonnet_5_5
tipo: modelo
nome: Claude Sonnet 5.5
aliases: []
familia: Claude
empresa: "[[anthropic|Anthropic]]"
lancamento: 2026-09-28
status: ativo
idModeloApi: claude-sonnet-5-5
contextoTokens: 1000000
saidaMaxTokens: 128000
modalidadesEntrada:
  - texto
  - imagem
modalidadesSaida:
  - texto
precoEntradaUSD: 2
precoSaidaUSD: 10
precoCacheUSD: 0.1
licenca: Proprietária
disponibilidade:
  - api
  - assinatura
ferramentas:
  - "[[claude|Claude AI]]"
  - "[[claude_code|Claude-Code]]"
  - "[[kiro_ide|Kiro-IDE]]"
  - "[[cursor|Cursor]]"
  - "[[github_copilot|GitHub Copilot]]"
categorias:
  - "[[modelo_fundacional|Modelo fundacional]]"
funcionalidades:
  - "[[geracao_de_texto|Geração de texto]]"
  - "[[raciocinio|Raciocínio]]"
  - "[[geracao_de_codigo|Geração de código]]"
  - "[[edicao_de_codebase|Edição de codebase]]"
  - "[[tool_use_funcionalidade|Tool use]]"
  - "[[multimodal|Multimodal]]"
  - "[[saida_estruturada|Saída estruturada]]"
  - "[[contexto_longo|Contexto longo]]"
  - "[[uso_de_computador|Uso de computador]]"
casosDeUso:
  - "[[chat_e_assistente_geral|Chat e assistente geral]]"
  - "[[programacao_em_par|Programação em par]]"
  - "[[refatoracao_de_codigo|Refatoração de código]]"
  - "[[revisao_de_codigo|Revisão de código]]"
  - "[[construcao_de_agentes|Construção de agentes]]"
  - "[[geracao_de_conteudo|Geração de conteúdo]]"
  - "[[redacao_e_copywriting|Redação e copywriting]]"
  - "[[contratos_e_documentos_juridicos|Contratos e documentos jurídicos]]"
  - "[[depuracao_e_correcao_de_bugs|Depuração e correção de bugs]]"
  - "[[analise_de_documentos_e_imagens|Análise de documentos e imagens]]"
  - "[[analise_de_sentimento|Análise de sentimento]]"
  - "[[atendimento_e_suporte|Atendimento e suporte]]"
  - "[[automacao_de_desenvolvimento|Automação de desenvolvimento]]"
  - "[[automacao_de_processos|Automação de processos]]"
  - "[[classificacao_e_extracao_em_alto_volume|Classificação e extração em alto volume]]"
  - "[[raciocinio_complexo_e_matematica|Raciocínio complexo e matemática]]"
  - "[[traducao_de_textos|Tradução de textos]]"
benchmarks:
  - "[[terminal_bench_2_0|Terminal-Bench 2.0]]"
dataVerificacao: 2026-11-20
fontePreco: https://platform.claude.com/docs/en/about-claude/pricing
tags:
  - modelo
  - ia
  - llm
destaques:
  - categoria: modelo_fundacional
    nivel: custo-beneficio
    criterio: não verificado
  - categoria: modelo_fundacional
    nivel: essencial
    criterio: não verificado
  - casoDeUso: analise_de_documentos_e_imagens
    variacao: analise-grafico-tabela-imagem
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: analise_de_sentimento
    nivel: custo-beneficio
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
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: classificacao_e_extracao_em_alto_volume
    variacao: classif-moderacao-conteudo
    nivel: qualidade-maxima
    criterio: não verificado
  - casoDeUso: contratos_e_documentos_juridicos
    variacao: contrato-revisao-clausulas
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: depuracao_e_correcao_de_bugs
    variacao: bug-causa-raiz
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: geracao_de_conteudo
    variacao: roteiro-script
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: raciocinio_complexo_e_matematica
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: raciocinio_complexo_e_matematica
    variacao: raciocinio-depuracao-logica
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: redacao_e_copywriting
    variacao: redacao-tecnica
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: traducao_de_textos
    variacao: traducao-localizacao-software
    nivel: custo-beneficio
    criterio: não verificado
---
# Claude Sonnet 5.5
## Informações Básicas
- **Família:** [[claude|Claude]]
- **Empresa:** [[anthropic|Anthropic]]
- **Lançamento:** 2026-09-28
- **Status:** ativo
- **ID na API:** claude-sonnet-5-5
- **Disponibilidade:** api, assinatura
## Descrição
Melhor combinação de velocidade e inteligência da linha: bom para o dia a dia de programação, agentes e conteúdo, por um quinto do preço do Fable.

Cache de leitura custa 5% do preço de entrada neste modelo. Desde o Claude 4.7 o tokenizador gera cerca de 30% mais tokens para o mesmo texto, o que afeta o custo real.
## Especificações
- **Janela de contexto:** 1.000.000 tokens
- **Saída máxima:** 128.000 tokens
- **Modalidades de entrada:** texto, imagem
- **Modalidades de saída:** texto
- **Licença:** Proprietária
## Preço (USD por 1M tokens)
- **Entrada:** US$ 2,00
- **Saída:** US$ 10,00
- **Cache:** US$ 0,10
- **Fonte:** https://platform.claude.com/docs/en/about-claude/pricing (verificado em 2026-11-20)
## Quando Utilizar
- Programação em par e revisão de código no dia a dia
- Agentes com muitas chamadas, onde custo e latência importam
- Geração de conteúdo e análise de documentos
### Quando NÃO utilizar
- Problemas de raciocínio extremo (use Opus 5.5 ou Fable 5.2)
- Volume massivo de tarefas triviais (use Haiku 5.5)
## Casos de uso e funcionalidades
- **Casos de uso:** [[chat_e_assistente_geral|Chat e assistente geral]], [[programacao_em_par|Programação em par]], [[refatoracao_de_codigo|Refatoração de código]], [[revisao_de_codigo|Revisão de código]], [[construcao_de_agentes|Construção de agentes]], [[geracao_de_conteudo|Geração de conteúdo]], [[construcao_de_agentes|Construção de agentes]]
- **Funcionalidades:** [[geracao_de_texto|Geração de texto]], [[raciocinio|Raciocínio]], [[geracao_de_codigo|Geração de código]], [[edicao_de_codebase|Edição de codebase]], [[tool_use_funcionalidade|Tool use]], [[multimodal|Multimodal]], [[saida_estruturada|Saída estruturada]], [[contexto_longo|Contexto longo]], [[uso_de_computador|Uso de computador]]
- **Categorias:** [[modelo_fundacional|Modelo fundacional]]
## Alternativas
- [[claude_opus_5_5|Claude Opus 5.5]] - mesma família
- [[gpt_6_2_sol|GPT-6.2 Sol]] - alternativa de outro fornecedor
- [[gemini_4_hydrogen|Gemini 4 Hydrogen]] - alternativa de outro fornecedor
## Relacionamentos
- **Empresa:** [[anthropic|Anthropic]]
- **Ferramentas:** [[claude|Claude AI]], [[claude_code|Claude-Code]], [[kiro_ide|Kiro-IDE]], [[cursor|Cursor]], [[github_copilot|GitHub Copilot]]
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
- **Índice:** Modelos de IA
