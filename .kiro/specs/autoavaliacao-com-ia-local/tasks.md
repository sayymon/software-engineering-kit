# Implementation Plan

## Tasks

- [x] 1. Decisões do dono sobre a direção (2026-12-08).
- [x] 2. Protótipos locais e medições (`docs/registros/spikes/conversa-local/`).
- [x] 3. Descrição dos fluxos de demanda e assuntos derivados das categorias.
  - Feito em 2026-12-08: as 20 descrições, aprovadas pelo dono. Em 2026-12-10 os assuntos passaram a vir também das categorias: `guia.json` ganhou `assuntos` (nome e apelidos das categorias com itens) e `ler` reconhece o nome mais longo achado na fala (`assuntosDasCategorias`, testes em `tests/guia-conversa/conversa.test.ts`). Os 7 assuntos à mão ficam como grupos curados (IA, nuvem etc.) que agrupam várias categorias e vêm primeiro.
- [x] 4. Índice no build e lógica pura, com os critérios de aceite como testes.
  - Feito em 2026-12-08: lógica em `lib/common/guia/` e testes em `tests/guia-conversa/`.
  - Feito na #231 (2026-12-09): índice `guia.json` versionado no contrato da API (`tools/schema/api.ts`, `GuiaApiSchema`) e os textos das chaves `guia.*` em pt-BR e en.
  - Perfil: `level` lido do texto não traz `position`; o MCP só aceita nível com cargo, então o cargo precisa ser escolhido antes de usar o perfil lá.
- [x] 5. Consentimento, preferência e conversa; classificador em Web Worker.
  - Feito na #231 (2026-12-09): o SEK AI Bot saiu de Jornadas e está em todas as páginas (decisão do dono em 2026-12-09), com download só por ação da pessoa, preferência lembrada, apagar ao desativar e classificador em `site/src/journeys/client/guia-worker.ts`. Testes de navegador em `tests/browser/guia-do-kit.spec.ts`.
- [ ] 6. Acessibilidade, celular e medição com frases de outras pessoas.
  - Situação em 2026-12-10: os testes de navegador cobrem Esc, a posição do ícone, tela de 320 px (painel dentro da janela, sem rolagem horizontal) e teclado (foco entra no painel, Esc devolve ao ícone, `aria-live` no registro). Falta a verificação automática com ferramenta de acessibilidade (axe) e a medição com frases de outras pessoas, que depende do dono.
  - Em 2026-12-24 o axe (`@axe-core/playwright`, regras WCAG 2.2 A e AA) entrou nos testes do painel, no computador e em 320 px, da abertura à resposta com cartões, sem violação. Ele não decide contraste sobre gradiente: a conta à mão deu 3,23:1 no botão destacado. Com o aval do dono, os gradientes dos botões do site viraram `--gradiente-destaque` e `--gradiente-mcp`, com no mínimo 4,5:1 (`tests/site/contraste.test.ts`). Falta só a medição com frases de outras pessoas.
