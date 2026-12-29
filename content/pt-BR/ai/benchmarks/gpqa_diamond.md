---
id: gpqa_diamond
tipo: benchmark
nome: GPQA Diamond
aliases:
  - GPQA
  - GPQA-Diamond
descricao: Perguntas de biologia, física e química escritas por especialistas e resistentes a busca na web.
area: conhecimento
avalia: Raciocínio científico de nível de pós-graduação, em múltipla escolha.
metodo: O subconjunto Diamond reúne questões em que especialistas concordam e não especialistas erram. O modelo escolhe a alternativa; a acurácia compara com o gabarito.
metrica: Acurácia (%).
escala: 0 a 100; maior é melhor.
limitacoes: Apenas 198 questões no Diamond, então a diferença de um ponto fica dentro do ruído. Mede conhecimento em múltipla escolha, não pesquisa aberta.
saturacao: alta
contaminacao: Os autores pedem que o conjunto não apareça em corpora de treino, e a proteção depende do respeito a esse pedido. Vazamento não verificado.
mantenedor: Rein et al. (NYU e Cohere)
website: https://arxiv.org/abs/2311.12022
dataVerificacao: 2026-11-22
funcionalidadesMedidas:
  - "[[raciocinio|Raciocínio]]"
  - "[[comparacao_de_modelos|Comparação de modelos]]"
casosDeUso:
  - "[[raciocinio_complexo_e_matematica|Raciocínio complexo e matemática]]"
  - "[[estudo_e_aprendizado|Estudo e aprendizado]]"
  - "[[pesquisa_aprofundada|Pesquisa aprofundada]]"
modelosAvaliados:
  - "[[gemini_3_1_pro|Gemini 3.1 Pro]]"
  - "[[gpt_5_5|GPT-5.5]]"
  - "[[claude_sonnet_4_6|Claude Sonnet 4.6]]"
  - "[[claude_opus_5_5|Claude Opus 5.5]]"
  - "[[claude_fable_5_2|Claude Fable 5.2]]"
  - "[[claude_haiku_4_5|Claude Haiku 4.5]]"
  - "[[claude_haiku_5_5|Claude Haiku 5.5]]"
  - "[[claude_opus_4_8|Claude Opus 4.8]]"
  - "[[claude_opus_5|Claude Opus 5]]"
  - "[[claude_sonnet_5|Claude Sonnet 5]]"
  - "[[claude_sonnet_5_5|Claude Sonnet 5.5]]"
  - "[[deepseek_r1|DeepSeek R1]]"
  - "[[deepseek_v4_1_flash|DeepSeek V4.1 Flash]]"
  - "[[deepseek_v4_pro|DeepSeek V4 Pro]]"
  - "[[gemini_3_5_flash_lite|Gemini 3.5 Flash-Lite]]"
  - "[[gemini_3_8_flash|Gemini 3.8 Flash]]"
  - "[[gemini_4_carbon|Gemini 4 Carbon]]"
  - "[[gemini_4_hydrogen|Gemini 4 Hydrogen]]"
  - "[[gemini_4_neon|Gemini 4 Neon]]"
  - "[[glm_5_2|GLM-5.2]]"
  - "[[glm_5_3|GLM-5.3]]"
  - "[[glm_5_3_flash|GLM-5.3-Flash]]"
  - "[[gpt_5_4_mini|GPT-5.4 mini]]"
  - "[[gpt_5_6_sol|GPT-5.6 Sol]]"
  - "[[gpt_6_1_terra|GPT-6.1 Terra]]"
  - "[[gpt_6_2_astra|GPT-6.2 Astra]]"
  - "[[gpt_6_2_sol|GPT-6.2 Sol]]"
  - "[[gpt_6_luna|GPT-6 Luna]]"
  - "[[gpt_oss_120b|gpt-oss-120b]]"
  - "[[grok_4_6|Grok 4.6]]"
  - "[[grok_4_7|Grok 4.7]]"
  - "[[kimi_k3|Kimi K3]]"
  - "[[llama_4_maverick|Llama 4 Maverick]]"
  - "[[llama_4_scout|Llama 4 Scout]]"
  - "[[mistral_large_4|Mistral Large 4]]"
  - "[[muse_spark_open|Muse Spark Open]]"
  - "[[qwen3_7_plus|Qwen3.7-Plus]]"
  - "[[qwen3_8_27b|Qwen3.8-27B]]"
  - "[[qwen4_max|Qwen4-Max]]"
fonte_ids: [epoch_benchmarks]
margem:
  pontos: 5.4
  fonte: https://epoch.ai/benchmarks/gpqa-diamond
  data: 2026-12-29
resultados:
  - modelo: "[[gemini_3_1_pro|Gemini 3.1 Pro]]"
    valor: 94.3
    unidade: "% (sem ferramentas)"
    origem: autodeclarado-fornecedor
    fonte: https://deepmind.google/models/model-cards/gemini-3-1-pro/
    data: 2026-11-22
  - modelo: "[[gpt_5_5|GPT-5.5]]"
    valor: 93.6
    unidade: "% (sem ferramentas)"
    origem: autodeclarado-fornecedor
    fonte: https://openai.com/index/introducing-gpt-5-5/
    data: 2026-11-22
  - modelo: "[[claude_sonnet_4_6|Claude Sonnet 4.6]]"
    valor: 89.9
    unidade: "% (sem ferramentas)"
    origem: autodeclarado-fornecedor
    fonte: https://deepmind.google/models/model-cards/gemini-3-1-pro/
    data: 2026-11-22
    nota: Número de modelo de terceiro, reportado na tabela do model card do Gemini 3.1 Pro (Google).
  - modelo: "[[claude_fable_5_2|Claude Fable 5.2]]"
    valor: 96.0
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "claude-fable-5-2-fallback_max"
    erroPadrao: 1.3
    medidoEm: 2026-11-06
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[claude_haiku_4_5|Claude Haiku 4.5]]"
    valor: 71.2
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "claude-haiku-4-5-20251001_32K"
    erroPadrao: 3.2
    medidoEm: 2025-10-22
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[claude_haiku_5_5|Claude Haiku 5.5]]"
    valor: 89.6
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "claude-haiku-5-5_max"
    erroPadrao: 2.0
    medidoEm: 2026-10-09
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[claude_opus_4_8|Claude Opus 4.8]]"
    valor: 91.0
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "claude-opus-4-8_max"
    erroPadrao: 1.9
    medidoEm: 2026-06-07
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[claude_opus_5|Claude Opus 5]]"
    valor: 93.9
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "claude-opus-5_max"
    erroPadrao: 1.5
    medidoEm: 2026-07-24
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[claude_opus_5_5|Claude Opus 5.5]]"
    valor: 94.1
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "claude-opus-5-5-fallback_max"
    erroPadrao: 1.5
    medidoEm: 2026-09-22
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[claude_sonnet_4_6|Claude Sonnet 4.6]]"
    valor: 87.4
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "claude-sonnet-4-6_32K"
    erroPadrao: 2.0
    medidoEm: 2026-02-20
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[claude_sonnet_5|Claude Sonnet 5]]"
    valor: 90.5
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "claude-sonnet-5_xhigh"
    erroPadrao: 1.8
    medidoEm: 2026-07-01
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[claude_sonnet_5_5|Claude Sonnet 5.5]]"
    valor: 95.6
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "claude-sonnet-5-5_max"
    erroPadrao: 1.4
    medidoEm: 2026-09-29
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[deepseek_r1|DeepSeek R1]]"
    valor: 69.2
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "DeepSeek-R1"
    erroPadrao: 3.1
    medidoEm: 2025-05-26
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[deepseek_v4_1_flash|DeepSeek V4.1 Flash]]"
    valor: 89.8
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "deepseek-v4.1-flash_max"
    erroPadrao: 1.7
    medidoEm: 2026-10-09
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[deepseek_v4_pro|DeepSeek V4 Pro]]"
    valor: 90.9
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "deepseek-v4-pro_high"
    erroPadrao: 2.0
    medidoEm: 2026-08-06
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[gemini_3_1_pro|Gemini 3.1 Pro]]"
    valor: 94.4
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gemini-3.1-pro-preview_high"
    erroPadrao: 1.6
    medidoEm: 2026-08-06
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[gemini_3_5_flash_lite|Gemini 3.5 Flash-Lite]]"
    valor: 83.3
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gemini-3.5-flash-lite_high"
    erroPadrao: 2.7
    medidoEm: 2026-08-06
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[gemini_3_8_flash|Gemini 3.8 Flash]]"
    valor: 95.4
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gemini-3.8-flash_high"
    erroPadrao: 1.4
    medidoEm: 2026-09-02
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[gemini_4_carbon|Gemini 4 Carbon]]"
    valor: 96.5
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gemini-4-carbon_high"
    erroPadrao: 1.2
    medidoEm: 2026-11-02
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[gemini_4_hydrogen|Gemini 4 Hydrogen]]"
    valor: 96.8
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gemini-4-hydrogen_xhigh"
    erroPadrao: 1.2
    medidoEm: 2026-11-13
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[gemini_4_neon|Gemini 4 Neon]]"
    valor: 96.3
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gemini-4-neon_xhigh"
    erroPadrao: 1.3
    medidoEm: 2026-11-19
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[glm_5_2|GLM-5.2]]"
    valor: 91.9
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "glm-5.2_max"
    erroPadrao: 1.6
    medidoEm: 2026-06-24
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[glm_5_3|GLM-5.3]]"
    valor: 90.9
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "glm-5.3_max"
    erroPadrao: 1.6
    medidoEm: 2026-08-24
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[glm_5_3_flash|GLM-5.3-Flash]]"
    valor: 90.2
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "glm-5.3-flash_max"
    erroPadrao: 1.7
    medidoEm: 2026-08-26
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[gpt_5_4_mini|GPT-5.4 mini]]"
    valor: 86.9
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gpt-5.4-mini-2026-03-17_xhigh"
    erroPadrao: 2.4
    medidoEm: 2026-08-07
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[gpt_5_5|GPT-5.5]]"
    valor: 94.0
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gpt-5.5-pre-release_xhigh"
    erroPadrao: 1.5
    medidoEm: 2026-04-24
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[gpt_5_6_sol|GPT-5.6 Sol]]"
    valor: 93.5
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gpt-5.6-sol_max"
    erroPadrao: 1.6
    medidoEm: 2026-07-09
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[gpt_6_1_terra|GPT-6.1 Terra]]"
    valor: 94.3
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gpt-6.1-terra_max"
    erroPadrao: 1.5
    medidoEm: 2026-10-26
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[gpt_6_2_astra|GPT-6.2 Astra]]"
    valor: 96.8
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gpt-6.2-astra_max"
    erroPadrao: 1.2
    medidoEm: 2026-10-27
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[gpt_6_2_sol|GPT-6.2 Sol]]"
    valor: 96.2
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gpt-6.2-sol_max"
    erroPadrao: 1.3
    medidoEm: 2026-11-27
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[gpt_6_luna|GPT-6 Luna]]"
    valor: 90.5
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gpt-6-luna_max"
    erroPadrao: 1.9
    medidoEm: 2026-09-22
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[gpt_oss_120b|gpt-oss-120b]]"
    valor: 75.8
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gpt-oss-120b_high"
    erroPadrao: 2.7
    medidoEm: 2025-12-11
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[grok_4_6|Grok 4.6]]"
    valor: 94.0
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "grok-4.6_high"
    erroPadrao: 1.4
    medidoEm: 2026-08-12
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[grok_4_7|Grok 4.7]]"
    valor: 92.7
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "grok-4.7_xhigh"
    erroPadrao: 1.6
    medidoEm: 2026-09-22
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[kimi_k3|Kimi K3]]"
    valor: 93.1
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "kimi-k3_max"
    erroPadrao: 1.5
    medidoEm: 2026-07-16
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[llama_4_maverick|Llama 4 Maverick]]"
    valor: 67.0
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "Llama-4-Maverick-17B-128E-Instruct-FP8"
    erroPadrao: 2.8
    medidoEm: 2025-04-08
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[llama_4_scout|Llama 4 Scout]]"
    valor: 51.8
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "Llama-4-Scout-17B-16E-Instruct"
    erroPadrao: 3.2
    medidoEm: 2025-04-08
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[mistral_large_4|Mistral Large 4]]"
    valor: 90.2
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "mistral-large-4-0-oss_high"
    erroPadrao: 1.8
    medidoEm: 2026-11-02
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[muse_spark_open|Muse Spark Open]]"
    valor: 88.6
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "Muse-Spark-Open-816B-A42B_xhigh"
    erroPadrao: 1.9
    medidoEm: 2026-10-15
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[qwen3_7_plus|Qwen3.7-Plus]]"
    valor: 87.9
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "qwen3.7-plus"
    erroPadrao: 2.3
    medidoEm: 2026-08-07
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[qwen3_8_27b|Qwen3.8-27B]]"
    valor: 89.2
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "qwen3.8-27b_xhigh"
    erroPadrao: 2.0
    medidoEm: 2026-12-01
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
  - modelo: "[[qwen4_max|Qwen4-Max]]"
    valor: 94.0
    unidade: "%"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "qwen4-max_xhigh"
    erroPadrao: 1.6
    medidoEm: 2026-11-20
    fonte: https://epoch.ai/benchmarks/gpqa-diamond
    data: 2026-12-29
tags:
  - benchmark
  - ia
---
# GPQA Diamond
## Descrição
Perguntas de biologia, física e química escritas por especialistas e resistentes a busca na web. Mantido por Rein et al. (NYU e Cohere). Página oficial: https://arxiv.org/abs/2311.12022
## O que avalia
Raciocínio científico de nível de pós-graduação, em múltipla escolha.
## Como funciona (método e métrica)
- **Método:** O subconjunto Diamond reúne questões em que especialistas concordam e não especialistas erram. O modelo escolhe a alternativa; a acurácia compara com o gabarito.
- **Métrica:** Acurácia (%).
- **Escala:** 0 a 100; maior é melhor.
## Limitações
Apenas 198 questões no Diamond, então a diferença de um ponto fica dentro do ruído. Mede conhecimento em múltipla escolha, não pesquisa aberta.
## Saturação e contaminação
- **Saturação:** alta. Três fornecedores reportam entre 93,6% e 94,3%.
- **Contaminação:** Os autores pedem que o conjunto não apareça em corpora de treino, e a proteção depende do respeito a esse pedido. Vazamento não verificado.
## Resultados
Cada linha vem do campo `resultados` (consulta em 2026-11-22: 3 pontuações lidas, 1 `não verificado`). Origem `autodeclarado-fornecedor` indica número publicado pelo próprio fornecedor ou por quem mede um concorrente. Valores `não verificado` registram consulta sem pontuação oficial legível.

## Como usar na escolha de modelo
Os melhores modelos ficam perto do teto, então use o benchmark para descartar modelos fracos e confirme a escolha final em testes com os seus dados. Combine com os benchmarks da mesma área (conhecimento) e com uma avaliação própria, porque cada fornecedor escolhe quais testes publicar.
## Relacionamentos
- **Funcionalidades medidas:** [[raciocinio|Raciocínio]], [[comparacao_de_modelos|Comparação de modelos]]
- **Casos de uso:** [[raciocinio_complexo_e_matematica|Raciocínio complexo e matemática]], [[estudo_e_aprendizado|Estudo e aprendizado]], [[pesquisa_aprofundada|Pesquisa aprofundada]]
- **Modelos avaliados:** [[gemini_3_1_pro|Gemini 3.1 Pro]], [[gpt_5_5|GPT-5.5]], [[claude_sonnet_4_6|Claude Sonnet 4.6]], [[claude_opus_5_5|Claude Opus 5.5]]
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
