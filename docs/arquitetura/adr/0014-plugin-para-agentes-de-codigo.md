# ADR 0014: Plugin do kit para agentes de código

- Status: aceita
- Data da decisão: 2026-12-26 (decisões do dono na spec `plugin-para-agentes`). Registrada em 2026-12-27.
- Escrito por: dono do projeto, com o agente

## Contexto

O `sek-mcp` ([ADR 0012](0012-conteudo-legivel-por-modelos.md)) entrega o conteúdo do kit a um agente, mas não diz quando consultá-lo nem em que ordem trabalhar. As plataformas de agentes passaram a aceitar plugins, que juntam skills e servidores MCP numa instalação só, com regras diferentes sobre o que cada um pode conter.

## Decisão

1. O kit distribui um plugin gratuito, o `sek`, em `plugins/sek/`, com o marketplace neste repositório (`.claude-plugin/marketplace.json`).
2. As skills guardam só procedimento. O conteúdo vem do `sek-mcp` local, em versão exata. Onde ele não roda, vem do `llms.txt`.
3. O plugin não tem hooks, agentes, comandos, telemetria nem ferramenta pré-aprovada, e o texto das skills é neutro de fornecedor. O check `plugin` do `npm run validate` cobra isso.
4. Uma skill só é publicada depois de passar nos evals de `plugins/sek/evals/`.

## Alternativas

| Opção | Avaliação |
|---|---|
| Só o `sek-mcp`, sem skills | Descartada: o agente precisa ser lembrado de consultar o kit |
| MCP remoto | Descartada: traz backend, custo e operação, e o `llms.txt` atende quem não pode rodar o local |
| Resumo do kit embutido no plugin | Descartada: mais um artefato para manter, e o `llms.txt` bastou no protótipo |
| Repositório separado | Descartada: as skills citam ferramentas e demandas que mudam junto com o kit |

## Consequências

- A mesma pasta serve ao Claude Code e ao Copilot CLI. Outras plataformas entram depois de uma instalação testada.
- A versão do `sek-mcp` no plugin sobe num PR posterior à release, porque precisa já existir no npm.
- Na primeira sessão depois da instalação, o servidor pode ainda estar baixando. A skill avisa e lê o kit em forma reduzida.
- Sem telemetria, o uso só é estimado por downloads, estrelas e issues.

## Condição de revisão

Se o claude.ai na web ou o ChatGPT não deixarem a skill ler o `llms.txt`, o MCP remoto e o resumo embutido podem ser reavaliados.
