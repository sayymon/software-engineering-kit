---
id: midjourney
tipo: ferramenta
nome: Midjourney
formasDeEntrega:
  - SERVICO
empresa: "[[midjourney_inc|Midjourney Inc]]"
aliases:
  - Midjourney
categorias:
  - "[[geracao_imagem|Ferramentas de geração de imagem]]"
funcionalidades:
  - "[[geracao_de_imagem|Geração de imagem]]"
  - "[[geracao_de_video|Geração de vídeo]]"
casosDeUso:
  - "[[criacao_de_imagens|Criação de imagens]]"
  - "[[geracao_de_conteudo|Geração de conteúdo]]"
  - "[[producao_de_video|Produção de vídeo]]"
  - "[[ilustracao_e_arte_conceitual|Ilustração e arte conceitual]]"
  - "[[marketing_e_anuncios|Marketing e anúncios]]"
  - "[[edicao_e_retoque_de_foto|Edição e retoque de foto]]"
  - "[[logo_e_identidade_visual|Logo e identidade visual]]"
modelos: []
modeloContratacao:
  - subscription
plataformas:
  - web
linguagens:
  - agnostica
porte:
  - freelance
  - pequena
  - media
  - grande
segmentos:
  - geral
restricoes:
  - sem plano gratuito nem trial
  - assinatura compra tempo de GPU (Relax, Fast, Turbo), nao um numero fixo de imagens
  - imagens publicas por padrao fora do Stealth Mode (planos Pro e Mega)
  - sem modo offline
  - uso comercial regido pelo ToS
dataVerificacao: 2026-11-20
tags:
  - ferramenta
  - ia
  - geracao-imagem
  - midjourney
destaques:
  - categoria: geracao_imagem
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: criacao_de_imagens
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: edicao_e_retoque_de_foto
    variacao: preenchimento-generativo
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: ilustracao_e_arte_conceitual
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: ilustracao_e_arte_conceitual
    variacao: personagem-consistente
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: ilustracao_e_arte_conceitual
    variacao: storyboard
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: logo_e_identidade_visual
    nivel: custo-beneficio
    criterio: não verificado
  - casoDeUso: logo_e_identidade_visual
    variacao: mockups-aplicacao
    nivel: qualidade-maxima
    criterio: não verificado
  - casoDeUso: marketing_e_anuncios
    variacao: mkt-criativos
    nivel: custo-beneficio
    criterio: não verificado
---
# Midjourney

## Informações Básicas
- **Tipos:** Serviço de geração de imagem por IA
- **Empresa/Fabricante:** [[midjourney_inc|Midjourney Inc]]
- **Website:** https://www.midjourney.com
- **Categorias:** Geração de imagem
- **Modelo de contratação:** subscription (quatro planos)
- **Preço (USD):** Basic $10/mês, Standard $30/mês, Pro $60/mês, Mega $120/mês (20% de desconto no anual)
- **Data de verificação:** 2026-11-20
- **Fonte do preço:** https://www.midjourney.com/pricing

## Descrição
Serviço de geração de imagem por IA conhecido pela qualidade estética e estilo consistente. Opera pela web e pelo Discord. A assinatura compra tempo de GPU, dividido em modos Relax, Fast e Turbo, em vez de um número fixo de imagens. Versões recentes também geram vídeo curto a partir de imagens.

## Para Que Serve
Criar imagens de alta qualidade a partir de prompts de texto, para arte conceitual, materiais de marketing, ilustração e exploração visual.

### Casos de Uso
1. Arte conceitual e ilustração
2. Imagens para marketing e redes sociais
3. Exploração de estilos e moodboards
4. Geração de vídeo curto a partir de imagens

## Quando Utilizar
- Quando a prioridade é qualidade estética e estilo coeso
- Quando quer iterar rápido sobre variações visuais
- Quando produz conteúdo visual com frequência (planos com mais GPU)
- Quando precisa de privacidade de geração (Stealth nos planos Pro e Mega)

### Quando NÃO utilizar
- Quando precisa rodar local ou offline: prefira [[stable_diffusion|Stable Diffusion]]
- Quando precisa de controle fino via API própria e pipelines automatizados
- Quando o orçamento não cobre assinatura (não há plano gratuito)
- Quando o caso exige vídeo longo e editável: avalie [[runway|Runway]]

## Categorias e Funcionalidades
- **Categorias:** [[geracao_imagem|Ferramentas de geração de imagem]]
- **Funcionalidades:** [[geracao_de_imagem|Geração de imagem]], [[geracao_de_video|Geração de vídeo]]
- **Casos de uso mapeados:** [[criacao_de_imagens|Criação de imagens]], [[geracao_de_conteudo|Geração de conteúdo]], [[producao_de_video|Produção de vídeo]]
Notas atômicas e legendas em [[hub_ai_tools|Mapa de Ferramentas de IA]].

## Compatibilidade e Plataformas
- **Plataformas:** web (também via Discord)
- **Integra com:** fluxo próprio na web e no Discord; sem API pública oficial ampla
- **Requisitos:** conta Midjourney e assinatura ativa

## Restrições e Especificações
- **Context window / limites:** não aplicável; limite prático é o tempo de GPU do plano.
- **Residência de dados / privacidade:** imagens públicas por padrão; privacidade só no Stealth (Pro e Mega).
- **Offline:** não.
- **ToS / licença:** uso comercial regido pelo ToS; empresas acima de certo faturamento precisam de plano Pro ou Mega.
- **Outras restrições:** sem plano gratuito nem trial.

## Alternativas
- [[stable_diffusion|Stable Diffusion]] - open source, roda local, uso comercial livre abaixo de $1M de receita
- [[runway|Runway]] - foco em vídeo, também gera imagem
- [[gemini|Gemini]] e [[chatgpt|ChatGPT]] - geração de imagem integrada ao chat (Nano Banana, gpt-image/DALL·E)

### Vantagens sobre alternativas
- Qualidade estética de referência no mercado
- Estilo consistente e controle por parâmetros
- Comunidade grande e prompts compartilhados

### Desvantagens
- Sem plano gratuito
- Sem modo offline
- API pública limitada

## Custo e Contratação

### Planos (USD)
- **Basic:** $10/mês (cerca de 200 minutos de GPU Fast)
- **Standard:** $30/mês (15 horas de GPU Fast mais Relax ilimitado)
- **Pro:** $60/mês (30 horas de GPU Fast e Stealth Mode)
- **Mega:** $120/mês (60 horas de GPU Fast)
- **Anual:** 20% de desconto (Basic cai para cerca de $8/mês)
- **Fonte:** https://www.midjourney.com/pricing (verificado em 2026-11-20)

## Relacionamentos
- **Contexto:** Ferramentas
- **Empresa:** [[midjourney_inc|Midjourney Inc]]
- **Usado em:** Arte conceitual, marketing, ilustração
- **Alternativas:** [[stable_diffusion|Stable Diffusion]], [[runway|Runway]], [[gemini|Gemini]], [[chatgpt|ChatGPT]]
- **Mapa:** [[hub_ai_tools|Mapa de Ferramentas de IA]]
