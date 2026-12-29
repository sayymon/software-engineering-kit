---
id: frontiermath
tipo: benchmark
nome: FrontierMath
aliases:
  - FrontierMath Tier 1-3
  - FrontierMath Tier 4
descricao: Problemas de matemática inéditos, escritos por matemáticos, com resposta numérica verificável.
area: matematica
avalia: Raciocínio matemático de pesquisa, em quatro níveis de dificuldade (Tier 1 a 4).
metodo: Cada problema tem resposta exata verificada por código. Os problemas são inéditos e a maioria permanece privada.
metrica: Percentual de problemas resolvidos (%), por faixa de níveis.
escala: 0 a 100; maior é melhor.
limitacoes: A OpenAI financia parte do conjunto, e o acesso aos problemas é restrito, então a verificação independente depende da Epoch AI. A versão 2, de junho de 2026, corrigiu 135 problemas, então não compare com números da versão anterior.
saturacao: baixa
contaminacao: Problemas inéditos e majoritariamente privados reduzem o risco.
mantenedor: Epoch AI
website: https://epoch.ai/frontiermath
dataVerificacao: 2026-11-22
funcionalidadesMedidas:
  - "[[raciocinio|Raciocínio]]"
  - "[[comparacao_de_modelos|Comparação de modelos]]"
casosDeUso:
  - "[[raciocinio_complexo_e_matematica|Raciocínio complexo e matemática]]"
  - "[[pesquisa_aprofundada|Pesquisa aprofundada]]"
modelosAvaliados:
  - "[[gpt_5_5|GPT-5.5]]"
  - "[[gemini_3_1_pro|Gemini 3.1 Pro]]"
  - "[[claude_opus_5_5|Claude Opus 5.5]]"
  - "[[claude_fable_5_2|Claude Fable 5.2]]"
  - "[[claude_haiku_5_5|Claude Haiku 5.5]]"
  - "[[claude_opus_4_8|Claude Opus 4.8]]"
  - "[[claude_opus_5|Claude Opus 5]]"
  - "[[claude_sonnet_5|Claude Sonnet 5]]"
  - "[[claude_sonnet_5_5|Claude Sonnet 5.5]]"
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
  - "[[grok_4_6|Grok 4.6]]"
  - "[[grok_4_7|Grok 4.7]]"
  - "[[kimi_k3|Kimi K3]]"
  - "[[mistral_large_4|Mistral Large 4]]"
  - "[[muse_spark_1_3|Muse Spark 1.3]]"
  - "[[muse_spark_open|Muse Spark Open]]"
  - "[[qwen3_7_plus|Qwen3.7-Plus]]"
  - "[[qwen4_max|Qwen4-Max]]"
fonte_ids: [epoch_benchmarks]
margem:
  pontos: 7.2
  fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
  data: 2026-12-29
resultados:
  - modelo: "[[gpt_5_5|GPT-5.5]]"
    valor: 51.7
    unidade: "% (Tier 1 a 3)"
    origem: autodeclarado-fornecedor
    fonte: https://openai.com/index/introducing-gpt-5-5/
    data: 2026-11-22
  - modelo: "[[gpt_5_5|GPT-5.5]]"
    valor: 35.4
    unidade: "% (Tier 4)"
    origem: autodeclarado-fornecedor
    fonte: https://openai.com/index/introducing-gpt-5-5/
    data: 2026-11-22
  - modelo: "[[gemini_3_1_pro|Gemini 3.1 Pro]]"
    valor: 36.9
    unidade: "% (Tier 1 a 3)"
    origem: autodeclarado-fornecedor
    fonte: https://openai.com/index/introducing-gpt-5-5/
    data: 2026-11-22
    nota: Número de modelo de terceiro, reportado na tabela do anúncio do GPT-5.5 (OpenAI).
  - modelo: "[[claude_fable_5_2|Claude Fable 5.2]]"
    valor: 95.1
    unidade: "% (Tier 1 a 3, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "claude-fable-5-2_max"
    erroPadrao: 1.3
    medidoEm: 2026-11-06
    fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
    data: 2026-12-29
  - modelo: "[[claude_haiku_5_5|Claude Haiku 5.5]]"
    valor: 75.1
    unidade: "% (Tier 1 a 3, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "claude-haiku-5-5_max"
    erroPadrao: 2.6
    medidoEm: 2026-10-07
    fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
    data: 2026-12-29
  - modelo: "[[claude_opus_4_8|Claude Opus 4.8]]"
    valor: 80.0
    unidade: "% (Tier 1 a 3, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "claude-opus-4-8_max"
    erroPadrao: 2.4
    medidoEm: 2026-06-10
    fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
    data: 2026-12-29
  - modelo: "[[claude_opus_5|Claude Opus 5]]"
    valor: 85.6
    unidade: "% (Tier 1 a 3, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "claude-opus-5_max"
    erroPadrao: 2.1
    medidoEm: 2026-07-24
    fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
    data: 2026-12-29
  - modelo: "[[claude_opus_5_5|Claude Opus 5.5]]"
    valor: 91.2
    unidade: "% (Tier 1 a 3, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "claude-opus-5-5_max"
    erroPadrao: 1.7
    medidoEm: 2026-09-22
    fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
    data: 2026-12-29
  - modelo: "[[claude_sonnet_5|Claude Sonnet 5]]"
    valor: 65.6
    unidade: "% (Tier 1 a 3, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "claude-sonnet-5_max"
    erroPadrao: 2.8
    medidoEm: 2026-06-30
    fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
    data: 2026-12-29
  - modelo: "[[claude_sonnet_5_5|Claude Sonnet 5.5]]"
    valor: 88.8
    unidade: "% (Tier 1 a 3, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "claude-sonnet-5-5_max"
    erroPadrao: 1.9
    medidoEm: 2026-09-29
    fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
    data: 2026-12-29
  - modelo: "[[deepseek_v4_1_flash|DeepSeek V4.1 Flash]]"
    valor: 67.4
    unidade: "% (Tier 1 a 3, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "deepseek-v4.1-flash_max"
    erroPadrao: 2.8
    medidoEm: 2026-10-08
    fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
    data: 2026-12-29
  - modelo: "[[deepseek_v4_pro|DeepSeek V4 Pro]]"
    valor: 45.3
    unidade: "% (Tier 1 a 3, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "deepseek-v4-pro_max"
    erroPadrao: 3.0
    medidoEm: 2026-06-17
    fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
    data: 2026-12-29
  - modelo: "[[gemini_3_1_pro|Gemini 3.1 Pro]]"
    valor: 59.6
    unidade: "% (Tier 1 a 3, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gemini-3.1-pro-preview"
    erroPadrao: 2.9
    medidoEm: 2026-06-11
    fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
    data: 2026-12-29
  - modelo: "[[gemini_3_5_flash_lite|Gemini 3.5 Flash-Lite]]"
    valor: 26.0
    unidade: "% (Tier 1 a 3, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gemini-3.5-flash-lite_high"
    erroPadrao: 2.6
    medidoEm: 2026-08-02
    fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
    data: 2026-12-29
  - modelo: "[[gemini_3_8_flash|Gemini 3.8 Flash]]"
    valor: 68.4
    unidade: "% (Tier 1 a 3, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gemini-3.8-flash_high"
    erroPadrao: 2.8
    medidoEm: 2026-09-02
    fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
    data: 2026-12-29
  - modelo: "[[gemini_4_carbon|Gemini 4 Carbon]]"
    valor: 90.5
    unidade: "% (Tier 1 a 3, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gemini-4-carbon_high"
    erroPadrao: 1.7
    medidoEm: 2026-11-02
    fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
    data: 2026-12-29
  - modelo: "[[gemini_4_hydrogen|Gemini 4 Hydrogen]]"
    valor: 88.1
    unidade: "% (Tier 1 a 3, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gemini-4-hydrogen_xhigh"
    erroPadrao: 1.9
    medidoEm: 2026-11-13
    fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
    data: 2026-12-29
  - modelo: "[[gemini_4_neon|Gemini 4 Neon]]"
    valor: 91.2
    unidade: "% (Tier 1 a 3, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gemini-4-neon_xhigh"
    erroPadrao: 1.7
    medidoEm: 2026-11-19
    fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
    data: 2026-12-29
  - modelo: "[[glm_5_2|GLM-5.2]]"
    valor: 59.2
    unidade: "% (Tier 1 a 3, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "glm-5.2_max"
    erroPadrao: 3.0
    medidoEm: 2026-06-19
    fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
    data: 2026-12-29
  - modelo: "[[glm_5_3|GLM-5.3]]"
    valor: 68.8
    unidade: "% (Tier 1 a 3, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "glm-5.3_max"
    erroPadrao: 2.7
    medidoEm: 2026-08-25
    fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
    data: 2026-12-29
  - modelo: "[[glm_5_3_flash|GLM-5.3-Flash]]"
    valor: 55.8
    unidade: "% (Tier 1 a 3, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "glm-5.3-flash_max"
    erroPadrao: 2.9
    medidoEm: 2026-08-27
    fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
    data: 2026-12-29
  - modelo: "[[gpt_5_4_mini|GPT-5.4 mini]]"
    valor: 51.2
    unidade: "% (Tier 1 a 3, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gpt-5.4-mini-2026-03-17_xhigh"
    erroPadrao: 3.0
    medidoEm: 2026-06-12
    fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
    data: 2026-12-29
  - modelo: "[[gpt_5_5|GPT-5.5]]"
    valor: 85.3
    unidade: "% (Tier 1 a 3, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gpt-5.5_xhigh"
    erroPadrao: 2.1
    medidoEm: 2026-06-11
    fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
    data: 2026-12-29
  - modelo: "[[gpt_5_6_sol|GPT-5.6 Sol]]"
    valor: 89.1
    unidade: "% (Tier 1 a 3, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gpt-5.6-sol_max"
    erroPadrao: 1.8
    medidoEm: 2026-07-09
    fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
    data: 2026-12-29
  - modelo: "[[gpt_6_1_terra|GPT-6.1 Terra]]"
    valor: 90.9
    unidade: "% (Tier 1 a 3, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gpt-6.1-terra_max"
    erroPadrao: 1.7
    medidoEm: 2026-10-26
    fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
    data: 2026-12-29
  - modelo: "[[gpt_6_2_astra|GPT-6.2 Astra]]"
    valor: 92.6
    unidade: "% (Tier 1 a 3, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gpt-6.2-astra_max"
    erroPadrao: 1.6
    medidoEm: 2026-10-27
    fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
    data: 2026-12-29
  - modelo: "[[gpt_6_2_sol|GPT-6.2 Sol]]"
    valor: 92.6
    unidade: "% (Tier 1 a 3, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gpt-6.2-sol_max"
    erroPadrao: 1.6
    medidoEm: 2026-11-27
    fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
    data: 2026-12-29
  - modelo: "[[gpt_6_luna|GPT-6 Luna]]"
    valor: 78.9
    unidade: "% (Tier 1 a 3, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gpt-6-luna_max"
    erroPadrao: 2.4
    medidoEm: 2026-09-22
    fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
    data: 2026-12-29
  - modelo: "[[grok_4_6|Grok 4.6]]"
    valor: 66.0
    unidade: "% (Tier 1 a 3, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "grok-4.6_xhigh"
    erroPadrao: 2.8
    medidoEm: 2026-08-14
    fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
    data: 2026-12-29
  - modelo: "[[grok_4_7|Grok 4.7]]"
    valor: 53.0
    unidade: "% (Tier 1 a 3, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "grok-4.7_xhigh"
    erroPadrao: 3.0
    medidoEm: 2026-09-22
    fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
    data: 2026-12-29
  - modelo: "[[kimi_k3|Kimi K3]]"
    valor: 72.2
    unidade: "% (Tier 1 a 3, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "kimi-k3_max"
    erroPadrao: 2.7
    medidoEm: 2026-07-17
    fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
    data: 2026-12-29
  - modelo: "[[mistral_large_4|Mistral Large 4]]"
    valor: 58.6
    unidade: "% (Tier 1 a 3, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "mistral-large-4-0_high"
    erroPadrao: 2.9
    medidoEm: 2026-10-12
    fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
    data: 2026-12-29
  - modelo: "[[muse_spark_1_3|Muse Spark 1.3]]"
    valor: 74.4
    unidade: "% (Tier 1 a 3, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "muse-spark-1.3_xhigh"
    erroPadrao: 2.6
    medidoEm: 2026-09-16
    fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
    data: 2026-12-29
  - modelo: "[[muse_spark_open|Muse Spark Open]]"
    valor: 69.8
    unidade: "% (Tier 1 a 3, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "Muse-Spark-Open-816B-A42B_xhigh"
    erroPadrao: 2.7
    medidoEm: 2026-10-15
    fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
    data: 2026-12-29
  - modelo: "[[qwen3_7_plus|Qwen3.7-Plus]]"
    valor: 34.4
    unidade: "% (Tier 1 a 3, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "qwen3.7-plus_none"
    erroPadrao: 2.8
    medidoEm: 2026-08-29
    fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
    data: 2026-12-29
  - modelo: "[[qwen4_max|Qwen4-Max]]"
    valor: 78.6
    unidade: "% (Tier 1 a 3, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "qwen4-max_xhigh"
    erroPadrao: 2.4
    medidoEm: 2026-11-20
    fonte: https://epoch.ai/benchmarks/frontiermath-tiers-1-3-v2
    data: 2026-12-29
  - modelo: "[[claude_fable_5_2|Claude Fable 5.2]]"
    valor: 100.0
    unidade: "% (Tier 4, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "claude-fable-5-2_max"
    erroPadrao: 0.0
    medidoEm: 2026-11-06
    fonte: https://epoch.ai/benchmarks/frontiermath-tier-4-v2
    data: 2026-12-29
  - modelo: "[[claude_haiku_5_5|Claude Haiku 5.5]]"
    valor: 46.3
    unidade: "% (Tier 4, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "claude-haiku-5-5_max"
    erroPadrao: 7.9
    medidoEm: 2026-10-07
    fonte: https://epoch.ai/benchmarks/frontiermath-tier-4-v2
    data: 2026-12-29
  - modelo: "[[claude_opus_4_8|Claude Opus 4.8]]"
    valor: 56.1
    unidade: "% (Tier 4, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "claude-opus-4-8_max"
    erroPadrao: 7.8
    medidoEm: 2026-06-10
    fonte: https://epoch.ai/benchmarks/frontiermath-tier-4-v2
    data: 2026-12-29
  - modelo: "[[claude_opus_5|Claude Opus 5]]"
    valor: 73.2
    unidade: "% (Tier 4, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "claude-opus-5_max"
    erroPadrao: 7.0
    medidoEm: 2026-07-24
    fonte: https://epoch.ai/benchmarks/frontiermath-tier-4-v2
    data: 2026-12-29
  - modelo: "[[claude_opus_5_5|Claude Opus 5.5]]"
    valor: 95.0
    unidade: "% (Tier 4, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "claude-opus-5-5_max"
    erroPadrao: 4.1
    medidoEm: 2026-09-22
    fonte: https://epoch.ai/benchmarks/frontiermath-tier-4-v2
    data: 2026-12-29
  - modelo: "[[claude_sonnet_5|Claude Sonnet 5]]"
    valor: 29.3
    unidade: "% (Tier 4, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "claude-sonnet-5_max"
    erroPadrao: 7.2
    medidoEm: 2026-06-30
    fonte: https://epoch.ai/benchmarks/frontiermath-tier-4-v2
    data: 2026-12-29
  - modelo: "[[claude_sonnet_5_5|Claude Sonnet 5.5]]"
    valor: 80.5
    unidade: "% (Tier 4, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "claude-sonnet-5-5_max"
    erroPadrao: 6.3
    medidoEm: 2026-09-29
    fonte: https://epoch.ai/benchmarks/frontiermath-tier-4-v2
    data: 2026-12-29
  - modelo: "[[deepseek_v4_1_flash|DeepSeek V4.1 Flash]]"
    valor: 26.8
    unidade: "% (Tier 4, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "deepseek-v4.1-flash_max"
    erroPadrao: 7.0
    medidoEm: 2026-10-08
    fonte: https://epoch.ai/benchmarks/frontiermath-tier-4-v2
    data: 2026-12-29
  - modelo: "[[deepseek_v4_pro|DeepSeek V4 Pro]]"
    valor: 2.4
    unidade: "% (Tier 4, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "deepseek-v4-pro_max"
    erroPadrao: 2.4
    medidoEm: 2026-06-17
    fonte: https://epoch.ai/benchmarks/frontiermath-tier-4-v2
    data: 2026-12-29
  - modelo: "[[gemini_3_1_pro|Gemini 3.1 Pro]]"
    valor: 26.8
    unidade: "% (Tier 4, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gemini-3.1-pro-preview"
    erroPadrao: 7.0
    medidoEm: 2026-06-11
    fonte: https://epoch.ai/benchmarks/frontiermath-tier-4-v2
    data: 2026-12-29
  - modelo: "[[gemini_3_5_flash_lite|Gemini 3.5 Flash-Lite]]"
    valor: 0.0
    unidade: "% (Tier 4, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gemini-3.5-flash-lite_high"
    erroPadrao: 0.0
    medidoEm: 2026-08-02
    fonte: https://epoch.ai/benchmarks/frontiermath-tier-4-v2
    data: 2026-12-29
  - modelo: "[[gemini_3_8_flash|Gemini 3.8 Flash]]"
    valor: 22.0
    unidade: "% (Tier 4, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gemini-3.8-flash_high"
    erroPadrao: 6.5
    medidoEm: 2026-09-02
    fonte: https://epoch.ai/benchmarks/frontiermath-tier-4-v2
    data: 2026-12-29
  - modelo: "[[gemini_4_carbon|Gemini 4 Carbon]]"
    valor: 95.1
    unidade: "% (Tier 4, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gemini-4-carbon_high"
    erroPadrao: 3.4
    medidoEm: 2026-11-02
    fonte: https://epoch.ai/benchmarks/frontiermath-tier-4-v2
    data: 2026-12-29
  - modelo: "[[gemini_4_hydrogen|Gemini 4 Hydrogen]]"
    valor: 87.8
    unidade: "% (Tier 4, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gemini-4-hydrogen_xhigh"
    erroPadrao: 5.2
    medidoEm: 2026-11-13
    fonte: https://epoch.ai/benchmarks/frontiermath-tier-4-v2
    data: 2026-12-29
  - modelo: "[[gemini_4_neon|Gemini 4 Neon]]"
    valor: 97.6
    unidade: "% (Tier 4, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gemini-4-neon_xhigh"
    erroPadrao: 2.4
    medidoEm: 2026-11-19
    fonte: https://epoch.ai/benchmarks/frontiermath-tier-4-v2
    data: 2026-12-29
  - modelo: "[[glm_5_2|GLM-5.2]]"
    valor: 29.3
    unidade: "% (Tier 4, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "glm-5.2_max"
    erroPadrao: 7.2
    medidoEm: 2026-06-19
    fonte: https://epoch.ai/benchmarks/frontiermath-tier-4-v2
    data: 2026-12-29
  - modelo: "[[glm_5_3|GLM-5.3]]"
    valor: 29.3
    unidade: "% (Tier 4, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "glm-5.3_max"
    erroPadrao: 7.2
    medidoEm: 2026-08-25
    fonte: https://epoch.ai/benchmarks/frontiermath-tier-4-v2
    data: 2026-12-29
  - modelo: "[[glm_5_3_flash|GLM-5.3-Flash]]"
    valor: 17.1
    unidade: "% (Tier 4, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "glm-5.3-flash_max"
    erroPadrao: 5.9
    medidoEm: 2026-08-27
    fonte: https://epoch.ai/benchmarks/frontiermath-tier-4-v2
    data: 2026-12-29
  - modelo: "[[gpt_5_4_mini|GPT-5.4 mini]]"
    valor: 9.8
    unidade: "% (Tier 4, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gpt-5.4-mini-2026-03-17_xhigh"
    erroPadrao: 4.7
    medidoEm: 2026-06-12
    fonte: https://epoch.ai/benchmarks/frontiermath-tier-4-v2
    data: 2026-12-29
  - modelo: "[[gpt_5_5|GPT-5.5]]"
    valor: 72.5
    unidade: "% (Tier 4, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gpt-5.5_xhigh"
    erroPadrao: 7.1
    medidoEm: 2026-06-11
    fonte: https://epoch.ai/benchmarks/frontiermath-tier-4-v2
    data: 2026-12-29
  - modelo: "[[gpt_5_6_sol|GPT-5.6 Sol]]"
    valor: 82.9
    unidade: "% (Tier 4, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gpt-5.6-sol_max"
    erroPadrao: 5.9
    medidoEm: 2026-07-09
    fonte: https://epoch.ai/benchmarks/frontiermath-tier-4-v2
    data: 2026-12-29
  - modelo: "[[gpt_6_1_terra|GPT-6.1 Terra]]"
    valor: 92.7
    unidade: "% (Tier 4, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gpt-6.1-terra_max"
    erroPadrao: 4.1
    medidoEm: 2026-10-26
    fonte: https://epoch.ai/benchmarks/frontiermath-tier-4-v2
    data: 2026-12-29
  - modelo: "[[gpt_6_2_astra|GPT-6.2 Astra]]"
    valor: 100.0
    unidade: "% (Tier 4, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gpt-6.2-astra_max"
    erroPadrao: 0.0
    medidoEm: 2026-10-27
    fonte: https://epoch.ai/benchmarks/frontiermath-tier-4-v2
    data: 2026-12-29
  - modelo: "[[gpt_6_2_sol|GPT-6.2 Sol]]"
    valor: 95.1
    unidade: "% (Tier 4, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gpt-6.2-sol_max"
    erroPadrao: 3.4
    medidoEm: 2026-11-27
    fonte: https://epoch.ai/benchmarks/frontiermath-tier-4-v2
    data: 2026-12-29
  - modelo: "[[gpt_6_luna|GPT-6 Luna]]"
    valor: 56.1
    unidade: "% (Tier 4, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gpt-6-luna_max"
    erroPadrao: 7.8
    medidoEm: 2026-09-22
    fonte: https://epoch.ai/benchmarks/frontiermath-tier-4-v2
    data: 2026-12-29
  - modelo: "[[grok_4_6|Grok 4.6]]"
    valor: 31.7
    unidade: "% (Tier 4, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "grok-4.6_xhigh"
    erroPadrao: 7.4
    medidoEm: 2026-08-14
    fonte: https://epoch.ai/benchmarks/frontiermath-tier-4-v2
    data: 2026-12-29
  - modelo: "[[grok_4_7|Grok 4.7]]"
    valor: 17.1
    unidade: "% (Tier 4, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "grok-4.7_xhigh"
    erroPadrao: 5.9
    medidoEm: 2026-09-22
    fonte: https://epoch.ai/benchmarks/frontiermath-tier-4-v2
    data: 2026-12-29
  - modelo: "[[kimi_k3|Kimi K3]]"
    valor: 39.0
    unidade: "% (Tier 4, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "kimi-k3_max"
    erroPadrao: 7.7
    medidoEm: 2026-07-17
    fonte: https://epoch.ai/benchmarks/frontiermath-tier-4-v2
    data: 2026-12-29
  - modelo: "[[mistral_large_4|Mistral Large 4]]"
    valor: 26.8
    unidade: "% (Tier 4, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "mistral-large-4-0_high"
    erroPadrao: 7.0
    medidoEm: 2026-10-12
    fonte: https://epoch.ai/benchmarks/frontiermath-tier-4-v2
    data: 2026-12-29
  - modelo: "[[muse_spark_1_3|Muse Spark 1.3]]"
    valor: 46.3
    unidade: "% (Tier 4, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "muse-spark-1.3_max"
    erroPadrao: 7.9
    medidoEm: 2026-09-18
    fonte: https://epoch.ai/benchmarks/frontiermath-tier-4-v2
    data: 2026-12-29
  - modelo: "[[muse_spark_open|Muse Spark Open]]"
    valor: 31.7
    unidade: "% (Tier 4, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "Muse-Spark-Open-816B-A42B_xhigh"
    erroPadrao: 7.4
    medidoEm: 2026-10-15
    fonte: https://epoch.ai/benchmarks/frontiermath-tier-4-v2
    data: 2026-12-29
  - modelo: "[[qwen4_max|Qwen4-Max]]"
    valor: 53.7
    unidade: "% (Tier 4, v2)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "qwen4-max_xhigh"
    erroPadrao: 7.9
    medidoEm: 2026-11-20
    fonte: https://epoch.ai/benchmarks/frontiermath-tier-4-v2
    data: 2026-12-29
tags:
  - benchmark
  - ia
---
# FrontierMath
## Descrição
Problemas de matemática inéditos, escritos por matemáticos, com resposta numérica verificável. Mantido por Epoch AI. Página oficial: https://epoch.ai/frontiermath
## O que avalia
Raciocínio matemático de pesquisa, em quatro níveis de dificuldade (Tier 1 a 4).
## Como funciona (método e métrica)
- **Método:** Cada problema tem resposta exata verificada por código. Os problemas são inéditos e a maioria permanece privada.
- **Métrica:** Percentual de problemas resolvidos (%), por faixa de níveis.
- **Escala:** 0 a 100; maior é melhor.
## Limitações
A OpenAI financia parte do conjunto, e o acesso aos problemas é restrito, então a verificação independente depende da Epoch AI. A versão 2, de junho de 2026, corrigiu 135 problemas, então não compare com números da versão anterior.
## Saturação e contaminação
- **Saturação:** baixa. O Tier 4 marca 35,4% no melhor caso lido.
- **Contaminação:** Problemas inéditos e majoritariamente privados reduzem o risco.
## Resultados
Cada linha vem do campo `resultados` (consulta em 2026-11-22: 3 pontuações lidas, 1 `não verificado`). Origem `autodeclarado-fornecedor` indica número publicado pelo próprio fornecedor ou por quem mede um concorrente. Valores `não verificado` registram consulta sem pontuação oficial legível.

## Como usar na escolha de modelo
A pontuação ainda separa bem os modelos, então ela serve para ordenar candidatos. Compare apenas a mesma condição de teste. Combine com os benchmarks da mesma área (matematica) e com uma avaliação própria, porque cada fornecedor escolhe quais testes publicar.
## Relacionamentos
- **Funcionalidades medidas:** [[raciocinio|Raciocínio]], [[comparacao_de_modelos|Comparação de modelos]]
- **Casos de uso:** [[raciocinio_complexo_e_matematica|Raciocínio complexo e matemática]], [[pesquisa_aprofundada|Pesquisa aprofundada]]
- **Modelos avaliados:** [[gpt_5_5|GPT-5.5]], [[gemini_3_1_pro|Gemini 3.1 Pro]], [[claude_opus_5_5|Claude Opus 5.5]]
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
