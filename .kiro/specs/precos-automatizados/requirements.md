# Requirements Document

Estado: concluída em 2026-12-13 (ativa desde 2026-12-02, aprovada pelo dono, decisões no design). Nasce da dívida DT-21 e do fecho da spec `precos-refinados`.

## Introduction

A spec `precos-refinados` levou a cobertura de preço a 73% (1066 de 1455 produtos) com leitura manual das páginas oficiais. Esta spec define como manter e ampliar esse dado com menos trabalho manual, sem perder a regra de ouro: só entra valor com fonte lida e data, e o que não foi confirmado fica "não verificado".

## Linha de base

Medida em 2026-12-02 na `main`:

- Cobertura: 1066 com plano e 389 não verificados, fora skills, repositórios do GitHub, sites úteis e hardware (`lib/content/cobertura-precos.ts`).
- Fontes com API oficial e sem chave: AWS Price List e Azure Retail Prices. GCP Cloud Billing exige chave gratuita. SaaS não tem API pública.
- Uma sonda nas páginas `/pricing` de 329 produtos achou valor em dólar em 65, com leitura ruidosa. Páginas localizadas em reais (Stripe, DocuSign), promocionais (Mailchimp, BigCommerce), renderizadas por JavaScript (Datadog) ou que respondem 403 (Mistral, Midjourney, Perplexity) não servem à leitura automática simples.
- O check `precos` avisa depois de 180 dias, mas nada reabre a pesquisa.

## Requirements

### Requirement 1: Importadores de API oficial
1. THE importador de AWS e Azure SHALL ler as APIs oficiais, usando uma tabela de mapeamento `produto -> serviço, filtro e unidade`, e SHALL gravar o plano com região, dimensão, fonte e data.
2. WHEN o valor da API mudar, THE importador SHALL propor a mudança em um diff revisável e SHALL nunca gravar direto na `main`.
3. IF o filtro não retornar exatamente uma dimensão, THEN THE importador SHALL falhar para aquele produto e listá-lo, sem escolher por conta própria.

### Requirement 2: Proposta de plano para SaaS com conferência humana
1. THE rotina SHALL, para um produto sem plano, buscar a página de preço oficial, extrair candidatos (nome do plano, valor, período) e gravar uma proposta fora de `content/`, sem alterar o catálogo.
2. THE proposta SHALL trazer a URL, a data, o trecho lido e a moeda detectada, e SHALL descartar páginas em moeda diferente de dólar ou com preço promocional marcado.
3. THE revisão SHALL ser humana: só uma pessoa converte a proposta em arquivo de plano.

### Requirement 3: Nota nova nasce com pesquisa de preço
1. WHEN uma nota de ferramenta ou uma linha de tabela for criada, THE processo SHALL abrir a pesquisa de plano para ela, ou marcá-la "não verificado" com o motivo.
2. THE check `precos` SHALL falhar (e portanto bloquear o merge) para nota ou linha criada no PR sem plano e sem motivo registrado; o legado sem plano continua só no relatório.

### Requirement 4: Frescor e atualização
1. THE relatório de frescor SHALL agrupar por segmento os planos com mais de 90, 180 e 365 dias, com os produtos mais referenciados primeiro.
2. THE atualização SHALL reusar os importadores (R1) e a proposta (R2) para os planos vencidos, sem apagar o plano antigo até a conferência.

### Requirement 5: Fontes de apoio
1. THE fonte de apoio (OpenRouter, models.dev, LiteLLM, licença do GitHub) SHALL ser aceita, sempre marcada na `observacao`, para modelos e para produtos de código aberto sem camada paga.
2. THE preço de roteamento do OpenRouter SHALL NOT ser tratado como preço do fabricante de um modelo de pesos abertos.

### Requirement 6: Agregadores como sinal, não como fonte
1. THE agregador de preços (ComparEdge, PricePulse, SaaS Price Watch e semelhantes) SHALL servir para descobrir produtos novos e para sinalizar que um preço mudou, e SHALL NOT ser a fonte do valor gravado.
2. WHEN um agregador sinalizar mudança ou produto novo, THE rotina SHALL abrir a pesquisa na página oficial (R2) e SHALL registrar o sinal na proposta.
3. THE uso de cada agregador SHALL respeitar a licença dele; dado marcado "restrito" ou "só para exibição" NÃO SHALL ser copiado para `content/` (CC BY 4.0).

### Requirement 7: Rotina agendada no GitHub
1. THE workflow agendado (cron) SHALL rodar o relatório de frescor e a consulta aos sinais, e SHALL abrir um PR em rascunho com as propostas, nunca fazer merge.
2. IF um importador ou a proposta falhar para um produto, THEN THE PR SHALL listar o produto e o motivo.
3. THE workflow SHALL usar só o `GITHUB_TOKEN` da própria execução; chaves de terceiros (se houver) SHALL vir de segredos do repositório.

### Requirement 8: Escopo da contagem
1. THE lista de itens fora da contagem (segmentos e ids) SHALL ficar em um só lugar e SHALL ser citada no relatório.
