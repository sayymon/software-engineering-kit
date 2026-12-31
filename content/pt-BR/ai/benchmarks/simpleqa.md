---
id: simpleqa
tipo: benchmark
nome: SimpleQA
aliases:
  - SimpleQA Verified
descricao: Perguntas factuais curtas com uma única resposta correta, criadas para medir alucinação.
area: busca-e-factualidade
avalia: Precisão factual em perguntas de resposta curta, separando acerto, erro e abstenção.
metodo: Um avaliador automático classifica cada resposta como correta, incorreta ou não tentada.
metrica: Percentual de respostas corretas (%), com taxa de erro e de abstenção em separado.
escala: 0 a 100; maior é melhor.
limitacoes: Cobre fatos isolados e deixa de fora raciocínio longo. Modelos com busca ligada pontuam acima dos sem busca, então confira a configuração.
saturacao: não verificado
contaminacao: Conjunto público. Vazamento não verificado.
mantenedor: OpenAI
website: https://openai.com/index/introducing-simpleqa/
dataVerificacao: 2026-11-22
funcionalidadesMedidas:
  - "[[raciocinio|Raciocínio]]"
  - "[[busca_na_web|Busca na web]]"
  - "[[avaliacao_de_qualidade|Avaliação de qualidade]]"
casosDeUso:
  - "[[pesquisa_aprofundada|Pesquisa aprofundada]]"
  - "[[chat_e_assistente_geral|Chat e assistente geral]]"
  - "[[estudo_e_aprendizado|Estudo e aprendizado]]"
modelosAvaliados:
  - "[[claude_opus_5_5|Claude Opus 5.5]]"
  - "[[gpt_5_5|GPT-5.5]]"
  - "[[gemini_3_1_pro|Gemini 3.1 Pro]]"
  - "[[claude_fable_5_2|Claude Fable 5.2]]"
  - "[[claude_haiku_4_5|Claude Haiku 4.5]]"
  - "[[claude_haiku_5_5|Claude Haiku 5.5]]"
  - "[[claude_opus_4_8|Claude Opus 4.8]]"
  - "[[claude_opus_5|Claude Opus 5]]"
  - "[[claude_sonnet_4_6|Claude Sonnet 4.6]]"
  - "[[claude_sonnet_5|Claude Sonnet 5]]"
  - "[[claude_sonnet_5_5|Claude Sonnet 5.5]]"
  - "[[deepseek_v4_1_flash|DeepSeek V4.1 Flash]]"
  - "[[deepseek_v4_pro|DeepSeek V4 Pro]]"
  - "[[gemini_3_8_flash|Gemini 3.8 Flash]]"
  - "[[gemini_4_carbon|Gemini 4 Carbon]]"
  - "[[gemini_4_hydrogen|Gemini 4 Hydrogen]]"
  - "[[gemini_4_neon|Gemini 4 Neon]]"
  - "[[glm_5_2|GLM-5.2]]"
  - "[[glm_5_3|GLM-5.3]]"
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
  - "[[muse_spark_open|Muse Spark Open]]"
  - "[[qwen3_8_27b|Qwen3.8-27B]]"
  - "[[qwen4_max|Qwen4-Max]]"
fonte_ids: [epoch_benchmarks]
margem:
  pontos: 4.1
  fonte: https://epoch.ai/benchmarks/simple-qa-verified
  data: 2026-12-29
resultados:
  - modelo: "[[claude_fable_5_2|Claude Fable 5.2]]"
    valor: 94.0
    unidade: "% (SimpleQA Verified)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "claude-fable-5-2_max"
    erroPadrao: 0.8
    medidoEm: 2026-11-06
    fonte: https://epoch.ai/benchmarks/simple-qa-verified
    data: 2026-12-29
  - modelo: "[[claude_haiku_4_5|Claude Haiku 4.5]]"
    valor: 12.6
    unidade: "% (SimpleQA Verified)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "claude-haiku-4-5-20251001_32K"
    erroPadrao: 1.0
    medidoEm: 2026-08-27
    fonte: https://epoch.ai/benchmarks/simple-qa-verified
    data: 2026-12-29
  - modelo: "[[claude_haiku_5_5|Claude Haiku 5.5]]"
    valor: 23.8
    unidade: "% (SimpleQA Verified)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "claude-haiku-5-5_max"
    erroPadrao: 1.3
    medidoEm: 2026-10-09
    fonte: https://epoch.ai/benchmarks/simple-qa-verified
    data: 2026-12-29
  - modelo: "[[claude_opus_4_8|Claude Opus 4.8]]"
    valor: 53.0
    unidade: "% (SimpleQA Verified)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "claude-opus-4-8_max"
    erroPadrao: 1.6
    medidoEm: 2026-08-27
    fonte: https://epoch.ai/benchmarks/simple-qa-verified
    data: 2026-12-29
  - modelo: "[[claude_opus_5|Claude Opus 5]]"
    valor: 59.9
    unidade: "% (SimpleQA Verified)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "claude-opus-5_max"
    erroPadrao: 1.6
    medidoEm: 2026-08-10
    fonte: https://epoch.ai/benchmarks/simple-qa-verified
    data: 2026-12-29
  - modelo: "[[claude_opus_5_5|Claude Opus 5.5]]"
    valor: 72.2
    unidade: "% (SimpleQA Verified)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "claude-opus-5-5_max"
    erroPadrao: 1.4
    medidoEm: 2026-09-22
    fonte: https://epoch.ai/benchmarks/simple-qa-verified
    data: 2026-12-29
  - modelo: "[[claude_sonnet_4_6|Claude Sonnet 4.6]]"
    valor: 35.5
    unidade: "% (SimpleQA Verified)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "claude-sonnet-4-6_high"
    erroPadrao: 1.5
    medidoEm: 2026-08-10
    fonte: https://epoch.ai/benchmarks/simple-qa-verified
    data: 2026-12-29
  - modelo: "[[claude_sonnet_5|Claude Sonnet 5]]"
    valor: 33.7
    unidade: "% (SimpleQA Verified)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "claude-sonnet-5_max"
    erroPadrao: 1.5
    medidoEm: 2026-08-27
    fonte: https://epoch.ai/benchmarks/simple-qa-verified
    data: 2026-12-29
  - modelo: "[[claude_sonnet_5_5|Claude Sonnet 5.5]]"
    valor: 46.5
    unidade: "% (SimpleQA Verified)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "claude-sonnet-5-5_max"
    erroPadrao: 1.6
    medidoEm: 2026-09-29
    fonte: https://epoch.ai/benchmarks/simple-qa-verified
    data: 2026-12-29
  - modelo: "[[deepseek_v4_1_flash|DeepSeek V4.1 Flash]]"
    valor: 42.9
    unidade: "% (SimpleQA Verified)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "deepseek-v4.1-flash_max"
    erroPadrao: 1.6
    medidoEm: 2026-10-13
    fonte: https://epoch.ai/benchmarks/simple-qa-verified
    data: 2026-12-29
  - modelo: "[[deepseek_v4_pro|DeepSeek V4 Pro]]"
    valor: 47.0
    unidade: "% (SimpleQA Verified)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "deepseek-v4-pro_max"
    erroPadrao: 1.6
    medidoEm: 2026-08-27
    fonte: https://epoch.ai/benchmarks/simple-qa-verified
    data: 2026-12-29
  - modelo: "[[gemini_3_1_pro|Gemini 3.1 Pro]]"
    valor: 73.5
    unidade: "% (SimpleQA Verified)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gemini-3.1-pro-preview_high"
    erroPadrao: 1.4
    medidoEm: 2026-08-10
    fonte: https://epoch.ai/benchmarks/simple-qa-verified
    data: 2026-12-29
  - modelo: "[[gemini_3_8_flash|Gemini 3.8 Flash]]"
    valor: 69.7
    unidade: "% (SimpleQA Verified)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gemini-3.8-flash_high"
    erroPadrao: 1.5
    medidoEm: 2026-09-02
    fonte: https://epoch.ai/benchmarks/simple-qa-verified
    data: 2026-12-29
  - modelo: "[[gemini_4_carbon|Gemini 4 Carbon]]"
    valor: 77.7
    unidade: "% (SimpleQA Verified)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gemini-4-carbon_high"
    erroPadrao: 1.3
    medidoEm: 2026-11-02
    fonte: https://epoch.ai/benchmarks/simple-qa-verified
    data: 2026-12-29
  - modelo: "[[gemini_4_hydrogen|Gemini 4 Hydrogen]]"
    valor: 70.9
    unidade: "% (SimpleQA Verified)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gemini-4-hydrogen_xhigh"
    erroPadrao: 1.4
    medidoEm: 2026-11-13
    fonte: https://epoch.ai/benchmarks/simple-qa-verified
    data: 2026-12-29
  - modelo: "[[gemini_4_neon|Gemini 4 Neon]]"
    valor: 75.2
    unidade: "% (SimpleQA Verified)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gemini-4-neon_xhigh"
    erroPadrao: 1.4
    medidoEm: 2026-11-19
    fonte: https://epoch.ai/benchmarks/simple-qa-verified
    data: 2026-12-29
  - modelo: "[[glm_5_2|GLM-5.2]]"
    valor: 34.2
    unidade: "% (SimpleQA Verified)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "glm-5.2_max"
    erroPadrao: 1.5
    medidoEm: 2026-08-27
    fonte: https://epoch.ai/benchmarks/simple-qa-verified
    data: 2026-12-29
  - modelo: "[[glm_5_3|GLM-5.3]]"
    valor: 41.0
    unidade: "% (SimpleQA Verified)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "glm-5.3_max"
    erroPadrao: 1.6
    medidoEm: 2026-08-28
    fonte: https://epoch.ai/benchmarks/simple-qa-verified
    data: 2026-12-29
  - modelo: "[[gpt_5_4_mini|GPT-5.4 mini]]"
    valor: 29.4
    unidade: "% (SimpleQA Verified)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gpt-5.4-mini-2026-03-17_high"
    erroPadrao: 1.4
    medidoEm: 2026-08-27
    fonte: https://epoch.ai/benchmarks/simple-qa-verified
    data: 2026-12-29
  - modelo: "[[gpt_5_5|GPT-5.5]]"
    valor: 63.0
    unidade: "% (SimpleQA Verified)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gpt-5.5_xhigh"
    erroPadrao: 1.5
    medidoEm: 2026-08-27
    fonte: https://epoch.ai/benchmarks/simple-qa-verified
    data: 2026-12-29
  - modelo: "[[gpt_5_6_sol|GPT-5.6 Sol]]"
    valor: 69.7
    unidade: "% (SimpleQA Verified)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gpt-5.6-sol_max"
    erroPadrao: 1.5
    medidoEm: 2026-08-10
    fonte: https://epoch.ai/benchmarks/simple-qa-verified
    data: 2026-12-29
  - modelo: "[[gpt_6_1_terra|GPT-6.1 Terra]]"
    valor: 57.3
    unidade: "% (SimpleQA Verified)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gpt-6.1-terra_max"
    erroPadrao: 1.6
    medidoEm: 2026-10-26
    fonte: https://epoch.ai/benchmarks/simple-qa-verified
    data: 2026-12-29
  - modelo: "[[gpt_6_2_astra|GPT-6.2 Astra]]"
    valor: 78.5
    unidade: "% (SimpleQA Verified)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gpt-6.2-astra_max"
    erroPadrao: 1.3
    medidoEm: 2026-10-27
    fonte: https://epoch.ai/benchmarks/simple-qa-verified
    data: 2026-12-29
  - modelo: "[[gpt_6_2_sol|GPT-6.2 Sol]]"
    valor: 70.8
    unidade: "% (SimpleQA Verified)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gpt-6.2-sol_max"
    erroPadrao: 1.4
    medidoEm: 2026-11-27
    fonte: https://epoch.ai/benchmarks/simple-qa-verified
    data: 2026-12-29
  - modelo: "[[gpt_6_luna|GPT-6 Luna]]"
    valor: 41.4
    unidade: "% (SimpleQA Verified)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "gpt-6-luna_max"
    erroPadrao: 1.6
    medidoEm: 2026-09-22
    fonte: https://epoch.ai/benchmarks/simple-qa-verified
    data: 2026-12-29
  - modelo: "[[grok_4_6|Grok 4.6]]"
    valor: 49.3
    unidade: "% (SimpleQA Verified)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "grok-4.6_high"
    erroPadrao: 1.6
    medidoEm: 2026-08-27
    fonte: https://epoch.ai/benchmarks/simple-qa-verified
    data: 2026-12-29
  - modelo: "[[grok_4_7|Grok 4.7]]"
    valor: 56.0
    unidade: "% (SimpleQA Verified)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "grok-4.7_xhigh"
    erroPadrao: 1.6
    medidoEm: 2026-09-22
    fonte: https://epoch.ai/benchmarks/simple-qa-verified
    data: 2026-12-29
  - modelo: "[[kimi_k3|Kimi K3]]"
    valor: 50.6
    unidade: "% (SimpleQA Verified)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "kimi-k3_max"
    erroPadrao: 1.6
    medidoEm: 2026-08-27
    fonte: https://epoch.ai/benchmarks/simple-qa-verified
    data: 2026-12-29
  - modelo: "[[mistral_large_4|Mistral Large 4]]"
    valor: 22.4
    unidade: "% (SimpleQA Verified)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "mistral-large-4-0-oss_high"
    erroPadrao: 1.3
    medidoEm: 2026-11-02
    fonte: https://epoch.ai/benchmarks/simple-qa-verified
    data: 2026-12-29
  - modelo: "[[muse_spark_open|Muse Spark Open]]"
    valor: 56.6
    unidade: "% (SimpleQA Verified)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "Muse-Spark-Open-816B-A42B_xhigh"
    erroPadrao: 1.6
    medidoEm: 2026-10-15
    fonte: https://epoch.ai/benchmarks/simple-qa-verified
    data: 2026-12-29
  - modelo: "[[qwen3_8_27b|Qwen3.8-27B]]"
    valor: 9.7
    unidade: "% (SimpleQA Verified)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "qwen3.8-27b_xhigh"
    erroPadrao: 0.9
    medidoEm: 2026-12-01
    fonte: https://epoch.ai/benchmarks/simple-qa-verified
    data: 2026-12-29
  - modelo: "[[qwen4_max|Qwen4-Max]]"
    valor: 54.1
    unidade: "% (SimpleQA Verified)"
    origem: terceiro-independente
    quemMediu: Epoch AI
    configuracao: "qwen4-max_xhigh"
    erroPadrao: 1.6
    medidoEm: 2026-11-20
    fonte: https://epoch.ai/benchmarks/simple-qa-verified
    data: 2026-12-29
tags:
  - benchmark
  - ia
---
# SimpleQA
## Descrição
Perguntas factuais curtas com uma única resposta correta, criadas para medir alucinação. Mantido por OpenAI. Página oficial: https://openai.com/index/introducing-simpleqa/
## O que avalia
Precisão factual em perguntas de resposta curta, separando acerto, erro e abstenção.
## Como funciona (método e métrica)
- **Método:** Um avaliador automático classifica cada resposta como correta, incorreta ou não tentada.
- **Métrica:** Percentual de respostas corretas (%), com taxa de erro e de abstenção em separado.
- **Escala:** 0 a 100; maior é melhor.
## Limitações
Cobre fatos isolados e deixa de fora raciocínio longo. Modelos com busca ligada pontuam acima dos sem busca, então confira a configuração.
## Saturação e contaminação
- **Saturação:** não verificado. Nenhuma pontuação oficial dos modelos foi lida nesta consulta.
- **Contaminação:** Conjunto público. Vazamento não verificado.
## Resultados
Cada linha vem do campo `resultados` (consulta em 2026-11-22: 0 pontuações lidas, 3 `não verificado`). Origem `autodeclarado-fornecedor` indica número publicado pelo próprio fornecedor ou por quem mede um concorrente. Valores `não verificado` registram consulta sem pontuação oficial legível.

## Como usar na escolha de modelo
Sem pontuações oficiais legíveis, trate o benchmark como referência de método e rode o teste você mesmo antes de decidir. Combine com os benchmarks da mesma área (busca-e-factualidade) e com uma avaliação própria, porque cada fornecedor escolhe quais testes publicar.
## Relacionamentos
- **Funcionalidades medidas:** [[raciocinio|Raciocínio]], [[busca_na_web|Busca na web]], [[avaliacao_de_qualidade|Avaliação de qualidade]]
- **Casos de uso:** [[pesquisa_aprofundada|Pesquisa aprofundada]], [[chat_e_assistente_geral|Chat e assistente geral]], [[estudo_e_aprendizado|Estudo e aprendizado]]
- **Modelos avaliados:** [[claude_opus_5_5|Claude Opus 5.5]], [[gpt_5_5|GPT-5.5]], [[gemini_3_1_pro|Gemini 3.1 Pro]]
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
