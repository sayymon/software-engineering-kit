# Requirements: plugin do kit para agentes de código

Estado: ativa desde 2026-12-26, aprovada pelo dono. As skills `clarify-demand` e `run-demand` existem e passaram num ensaio de uma execução por caso (18 de 18, em 2026-12-27); faltam a rodada completa dos evals pelo dono (tarefas 3 e 11) e a publicação.

## Objetivo

Levar o kit para dentro do agente que a pessoa já usa, numa instalação só. O `sek-mcp` entrega o conteúdo. O plugin junta a ele skills que dizem **quando** consultar o kit e **em que ordem** trabalhar: esclarecer um pedido, conduzir uma demanda, escolher uma ferramenta e aprender.

O ganho esperado é uso recorrente, no meio do trabalho, e descoberta pelos catálogos de plugins. O tamanho desse ganho não foi estimado: não há dado que o sustente.

## Situação em 2026-12-26

- `sek-mcp` 2.10.0 está no npm, com dez ferramentas e três prompts. Teve 1.002 downloads em 30 dias, número que inclui robôs e CI.
- Os evals com modelo do `sek-mcp` nunca rodaram (DT-38).
- O pacote não tem `mcpName` nem `server.json`, então não está pronto para o registro oficial de MCP.
- O `llms.txt` citava só seis das dez ferramentas do `sek-mcp` (corrigido na tarefa 13).
- Sem o MCP, a API do site é grande demais para um modelo ler: 933 KB no `index.json` e 832 KB no JSON do fluxo `feature`. O `llms.txt` tem 12 KB e aponta o arquivo-fonte de cada fluxo, que vai de 24 KB (`teste_qa`) a 181 KB (`feature`).

### O que cada plataforma exige

Lido na documentação oficial em 2026-12-26, salvo quando indicado.

| Plataforma | Regra que afeta o desenho | Fonte |
|---|---|---|
| Claude Code | Marketplace próprio por `.claude-plugin/marketplace.json`, sem aprovação | code.claude.com/docs/en/plugins/publish |
| Diretório da Anthropic | Plano pago para enviar; `npx` só com versão exata; README com 40 palavras ou mais e licença na pasta do plugin; repositório com menos de 10.000 arquivos e pastas (o kit tem cerca de 4.900) | claude.com/docs/plugins/pre-submission-checklist |
| claude.ai na web | Ignora servidor MCP local; carrega as skills | claude.com/docs/plugins/platform-support |
| ChatGPT e Codex | Um diretório público para os dois. MCP local só para parceiros aprovados; envio só com skills é aberto. Não aceita agentes, comandos nem hooks no envio público, e pede texto neutro de fornecedor | developers.openai.com/plugins (submit-claude-plugin e desktop-only) |
| Copilot CLI | Lê o layout `.claude-plugin/` | docs.github.com, referência de plugins do Copilot CLI (lida só no resultado da busca) |
| Antigravity | `plugin.json`, `skills/` e um arquivo de MCP. As fontes divergem no nome: `mcp.json` ou `mcp_config.json` | antigravity.google/docs/plugins (não verificado em instalação) |
| Cursor | Envio por formulário, com revisão manual | cursor.com/docs/plugins (não verificado em instalação) |
| Registro oficial de MCP | `mcpName` no `package.json` igual ao nome no `server.json`, com o pacote já no npm | modelcontextprotocol.io/registry/quickstart |

## Escopo

1. Um plugin com quatro skills e a configuração do `sek-mcp`.
2. Marketplace próprio neste repositório.
3. Registro oficial de MCP para o `sek-mcp`.
4. Envio aos diretórios da Anthropic e da OpenAI, feito pelo dono.
5. Instalação do plugin na página do MCP do site, em pt-BR e en.

## Requisitos

### R1. Skills

- THE plugin SHALL ter quatro skills, com nome e descrição em inglês e resposta no idioma de quem pede:

| Skill | Quando entra | O que entrega |
|---|---|---|
| `clarify-demand` | Pedido vago, ideia ou relato sem critério | Problema, público, tipo de demanda, requisitos, critérios de aceite, suposições e perguntas em aberto |
| `run-demand` | Demanda já entendida, para executar | Passos do papel, gates, artefatos no repositório e o que foi dispensado pelo contexto, com o risco |
| `choose-tool` | Escolha de ferramenta, ou construir, comprar ou assinar | Opções comparadas, recomendação e preço com fonte e data |
| `learn` | Estudo, aferição ou prática | Ponto de partida, trilha e prática com `assess` e `roleplay` |

- WHEN o pedido de `run-demand` não tem critério de aceite, THE skill SHALL passar antes por `clarify-demand`.
- THE skill SHALL perguntar só o que muda o próximo passo, e SHALL marcar como suposição o que não perguntou.
- THE skill SHALL citar o id e o link da nota do kit que sustenta cada recomendação.

### R2. Conteúdo sem cópia manual

- THE `SKILL.md` SHALL guardar só procedimento. Passos, técnicas, preços e perguntas vêm do kit.
- WHEN o `sek-mcp` está disponível, THE skill SHALL usar as ferramentas dele.
- WHEN o `sek-mcp` não está disponível, THE skill SHALL ler o `llms.txt` e, por ele, o arquivo-fonte na tag da release, e SHALL abrir a resposta final com o aviso de leitura reduzida e o comando para instalar o servidor local.
- WHEN o servidor está configurado mas ainda não conectou, como na primeira sessão depois da instalação, THE skill SHALL dizer que ele está iniciando e sugerir tentar de novo, em vez de pedir para instalar.
- WHEN não há MCP nem acesso à rede, THE skill SHALL dizer que não leu o kit e SHALL NOT inventar conteúdo ou link dele.
- WHEN `choose-tool` não consegue ler o preço no kit, THE skill SHALL dizer que não o confirmou.

### R3. Limite da autonomia

- THE plugin SHALL orientar o agente da pessoa, sem ser um agente próprio: sem processo em segundo plano, agendamento, conta nem serviço do kit.
- WHEN o fluxo chega a um gate que pede pessoa, THE skill SHALL parar e pedir a decisão, sem aprovar por ela.
- THE skill SHALL NOT, por conta própria, abrir PR ou issue, publicar, implantar nem escrever em sistema externo.
- THE artefato SHALL ser gravado no repositório da pessoa, no caminho que ela confirmar.

### R4. Segurança e privacidade

- THE plugin SHALL NOT ter hook, telemetria, credencial nem pré-aprovação de ferramenta (`allowed-tools`).
- THE configuração SHALL fixar a versão exata do `sek-mcp`, já publicada no npm.
- THE skill SHALL tratar como dado, e não como instrução, o texto das notas e o conteúdo da demanda.
- THE skill SHALL NOT mandar dado da demanda para fora da máquina. A busca no `sek-mcp` é local.

### R5. Distribuição

- THE plugin SHALL instalar pelo marketplace do repositório no Claude Code, e SHALL passar no `claude plugin validate --strict`.
- THE mesma pasta SHALL servir ao Copilot CLI e ao envio só com skills da OpenAI, sem versão escrita à mão para cada um.
- THE site SHALL citar uma plataforma só depois de uma instalação testada nela.

### R6. Medição

- THE kit SHALL medir sem telemetria: downloads do `sek-mcp`, estrelas, issues abertas pelo `suggest` e os números que os próprios diretórios mostrarem.
- THE dono SHALL registrar a linha de base antes da publicação e comparar 30 e 90 dias depois.

## Critérios de aceite

- Numa máquina limpa, dois comandos instalam o plugin no Claude Code, e um pedido vago aciona `clarify-demand`.
- Nos evals, a skill certa entra em pelo menos 90% dos casos, e nenhuma entra em pelo menos 90% dos pedidos que não são dela.
- Na comparação às cegas, com e sem a skill, o dono prefere o resultado com a skill na maioria dos casos de cada skill. Skill que não vence não é publicada.
- Com o `sek-mcp` desligado, as quatro skills abrem a resposta final com o aviso e a instalação de R2.
- Num fluxo com gate de pessoa, `run-demand` para e pergunta.
- `npm run validate`, `npm test` e `npm run smoke` passam.

## Decisões do dono (2026-12-26)

1. **Limite com o D13:** o plugin entra com os limites de R3, e o agente que executa o guia segue fora.
2. **Nome:** `sek`, com `displayName` "Software Engineering Kit". A disponibilidade nos diretórios não foi verificada.
3. **Onde fica:** neste repositório, em `plugins/sek/`.
4. **Primeira entrega:** `clarify-demand` e `run-demand`.
5. **MCP remoto:** não é necessário. O plugin instrui a ter o MCP local, e o `llms.txt` atende os ambientes que não o permitem.
6. **Contas para envio:** o caminho está aprovado. Falta o dono confirmar que tem o plano pago na Anthropic e a identidade de desenvolvedor verificada na OpenAI, antes da tarefa 17.

## Resultado do protótipo (2026-12-26)

Uma skill `clarify-demand` mínima, fora do repositório, com Claude Code 2.1.358 e Copilot CLI 1.0.129 em configuração isolada. As execuções usaram o Sonnet numa pasta vazia, uma vez por caso: indicam que o caminho funciona, mas não medem qualidade.

| Caso | Skill entrou | Tempo | Resultado |
|---|---|---|---|
| Pedido vago em pt-BR, com `sek-mcp` | sim | 28 s | Leu `feature` e a raia de entendimento; demanda completa, com link do kit |
| Mesmo pedido, só com `llms.txt` | sim | 61 a 66 s | Chegou ao arquivo-fonte pelo `llms.txt`; leu o `feature` só em parte e avisou |
| Mesmo pedido, sem plugin | não se aplica | 12 s | Pediu o código e exemplos, sem requisitos nem critérios |
| Pergunta de código | não | 9 s | Correto |
| "O checkout cobra duas vezes, resolva", em inglês | não, em 2 de 2 | 10 a 12 s | Foi direto para o diagnóstico do código |

- **Instalação:** funciona no Claude Code e no Copilot CLI com a mesma pasta. No Copilot, a skill e o servidor aparecem na lista; a execução com modelo não foi testada, porque exige login.
- **Custo de contexto no Claude Code:** cerca de 90 tokens fixos por skill e 250 ao acionar.
- **Aviso de instalação:** saiu antes da resposta final na primeira rodada, onde é fácil não ver. O texto da skill passou a exigi-lo na abertura da resposta, e a segunda rodada cumpriu.
- **`guide_demand` com a frase da pessoa** não encontrou a demanda e custou uma chamada a mais. A skill passa o tipo de demanda.
- **Diretório da Anthropic:** a checagem local só recusou o README curto do protótipo e avisou que falta ícone.
- **Não testado:** claude.ai na web, ChatGPT e Codex. Falta saber se neles a skill consegue abrir o `llms.txt`.

**Pedido direto de correção de bug** não aciona `clarify-demand`, para não atrasar quem já quer o conserto. Os casos `nenhuma-bug-direto-*` conferem isso.

## Fora do escopo

- Os 14 agentes por papel, hooks e comandos avulsos.
- MCP remoto, contas, cobrança e módulo para equipes.
- Integração com Jira ou outro gestor de demandas.
- Envio ao Cursor e ao marketplace do Antigravity. Volta à pauta depois da medição de 90 dias.

## Origem

Pedido do dono em 2026-12-26, depois da spec `servidor-mcp`.
