# Implementation Plan

As tarefas marcadas com **(dono)** dependem de conta, credencial ou julgamento do dono.

## Fase 0: decisões e base

- [x] 1. **(dono)** Revisar a spec e decidir os itens 1 a 6 do `requirements.md`; confirmar o ajuste no PRD. _(R3)_ Feito em 2026-12-26.
- [x] 2. Protótipo descartável: uma skill mínima no Claude Code e no Copilot CLI, com `sek-mcp` e só com `llms.txt`. _(R2, R5)_ Feito em 2026-12-26; resultado no `requirements.md`.
- [ ] 3. **(dono)** Rodar `npm run mcp:eval` e ajustar as descrições das ferramentas. Paga a DT-38. _(critérios de aceite)_

## Fase 1: primeira entrega

- [x] 4. Casos de eval de `clarify-demand` e `run-demand`, escritos antes das skills. _(critérios de aceite)_ Feito em 2026-12-27: 19 casos em `plugins/sek/evals/`, `npm run plugin:eval` e um ensaio com a skill do protótipo.
- [x] 5. ADR da distribuição por plugin. Feito em 2026-12-27.
- [x] 6. `without-mcp.md`, a partir do texto do protótipo. _(R2)_ Feito em 2026-12-27.
- [x] 7. `plugins/sek/` com manifesto, `.mcp.json`, README e licença, e o `marketplace.json`; pastas novas no `REUSE.toml`. _(R4, R5)_ Feito em 2026-12-27.
- [x] 8. Skill `clarify-demand`. _(R1 a R4)_ Feito em 2026-12-27.
- [x] 9. Skill `run-demand`. _(R1 a R4)_ Feito em 2026-12-27.
- [x] 10. Check `plugin` no `npm run validate`, com testes numa área de `tests/areas.ts`. _(R2, R4)_ Feito em 2026-12-27.
- [ ] 11. **(dono)** Rodar os evals e a comparação às cegas. Ajustar ou retirar a skill que não vencer.

## Fase 2: publicação

- [x] 12. `mcpName`, `server.json` e publicação no registro de MCP pela release. _(escopo 3)_ Feito em 2026-12-29, no job `publish-registry`; a primeira publicação sai na release seguinte a este PR.
- [x] 13. `llms.txt`: listar as dez ferramentas a partir do código, dar o comando de instalação do MCP local e orientar a leitura sem ele, inclusive a de fluxos grandes. Pode sair antes, num PR próprio. _(R2)_ Feito em 2026-12-26, com a revisão do ADR 0012.
- [ ] 14. Instalação do plugin na página do MCP, nos dois idiomas, e nos READMEs. _(R5)_ Espera a tarefa 11: skill que não vence a comparação não é publicada.
- [x] 15. Passo do plugin no `docs/operacao/publicacao.md`, com a subida de versão depois da release. Feito em 2026-12-29.
- [ ] 16. **(dono)** Registrar a linha de base das medidas. _(R6)_
- [ ] 17. **(dono)** Testar a skill no claude.ai na web e no ChatGPT, confirmar as contas e enviar ao diretório da Anthropic e, só com skills, ao da OpenAI.

## Fase 3: completar

- [ ] 18. Skills `choose-tool` e `learn`, com evals antes. _(R1)_
- [ ] 19. **(dono)** Medir em 30 e 90 dias e decidir sobre Cursor e Antigravity. _(R6)_

## Encerramento

- [ ] 20. `npm run validate`, `npm test`, `npm run build` e `npm run smoke`; atualizar o `Estado:` e rodar `npm run specs`.
