# Implementation Plan

- [x] 1. Mapa de escopo único (`IDS_SEM_PRECO` e segmentos) citado no relatório `precos:relatorio` _(R6)_
- [x] 2. `precos:frescor`: relatório por segmento com 90, 180 e 365 dias _(R4.1)_
- [x] 3. `tools/precos/mapeamento.yaml` e `precos:importar` para AWS e Azure, com os 11 produtos já gravados como prova de que o resultado é o mesmo _(R1)_
- [x] 4. `precos:propor` para SaaS: extração, descarte por moeda e promoção, proposta fora de `content/` _(R2)_
- [x] 5. Check `precos` falha para nota ou linha nova sem plano e sem motivo (só o que entra no PR; o legado fica no relatório) _(R3)_
- [x] 6. Atualização dos planos vencidos reusando 3 e 4, com conferência _(R4.2)_
  - Fechada em 2026-12-13. A atualização é feita pelas tarefas 7a (`precos:importar --atualizar`), 7c (fila com os vencidos) e 7d (workflow semanal com PR em rascunho, última execução agendada em 2026-12-07, com sucesso). Na data do fecho, `npm run precos:frescor` não mostra plano com mais de 90 dias.
- [x] 7a. `precos:importar --atualizar`: reescreve o valor, a data e a fonte do plano de mesmo nome quando a API difere em mais de 0,5% _(R1, R4.2, D12)_
- [x] 7b. `precos:sinais`: VerifiedPricing e PricePulse, com divergência, descoberta e mudança declarada, serial e com teto de buscas _(R6, D16)_
- [x] 7c. `precos:fila` e relatório em Markdown: união de vencidos, sinais e maiores sem plano, cortada em `limite`; `precos:frescor --json` _(R4, R7.2)_
- [x] 7d. Workflow `precos-automatico.yml` com cron, PR rascunho, rótulo, `pr.yml` na branch e artefato das propostas _(R7, D11, D13, D14)_
- [x] 7e. Dono liga a permissão de Actions criar PR e cadastra `VERIFIEDPRICING_KEY` (opcional) _(D14)_
- [x] 8. Fontes de apoio (modelos e licença do GitHub) no importador, sempre marcadas _(R5)_
- [x] 9. `precos:propor --navegador` com o Playwright, para páginas com JavaScript (fase 2) _(R2, D5)_
- [x] 10. Importador da GCP pela Cloud Billing Catalog API, no mesmo `mapeamento.yaml` da tarefa 3. Depende de uma chave de API que o dono gera (projeto GCP, gratuita) e guarda fora do repositório, como `~/.config/kit/gcp.env`. Até lá, os serviços da GCP seguem por `precos:propor` e conferência _(R1)_
