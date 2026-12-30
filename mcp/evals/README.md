# Evals do sek-mcp

Duas verificações que ficam fora da CI e do `npm test` (spec `servidor-mcp`, tarefa 14, opção C do dono). Os testes provam que cada ferramenta responde certo quando é chamada; estas verificações medem se um modelo **escolhe** a ferramenta certa, com os argumentos certos, só pelo nome e pela descrição em inglês.

Esta pasta não vai para o npm: o pacote publica só `dist` e o `README.md`.

## 1. Roteiro manual com o MCP Inspector

A cada mudança de nome, descrição ou schema de ferramenta. Não precisa de chave de API.

```bash
npm run build -w mcp
npx @modelcontextprotocol/inspector node mcp/dist/index.js
```

O Inspector abre no navegador. Nele:

1. **Tools, List Tools:** confira as onze ferramentas (`search`, `read_note`, `read_flow`, `get_relations`, `sync`, `suggest`, `profile`, `assess`, `guide_demand`, `roleplay`, `feedback`) e leia cada descrição como um modelo leria: diz quando usar e quando não usar?
2. **Prompts, List Prompts:** confira os três prompts (`simulate_rite`, `simulate_conversation`, `mock_interview`) e os argumentos de cada um.
3. **Uma entrada boa e uma ruim por ferramenta:**

| Ferramenta | Entrada boa | Entrada ruim (espera erro claro) |
|---|---|---|
| `sync` | `{ "check": true }` | `{ "version": "nao-existe" }` |
| `search` | `{ "query": "circuit breaker" }` | `{ "query": "" }` |
| `read_note` | `{ "id": "cqrs" }` | `{ "id": "nao_existe" }` |
| `read_flow` | `{ "id": "incidente" }` | `{ "id": "incidente", "lane": "nao_existe" }` |
| `get_relations` | `{ "id": "sharding" }` | `{ "id": "nao_existe" }` |
| `suggest` | `{ "kind": "tool", "title": "Bruno", "description": "Cliente de API open source." }` (só monta a sugestão, não envia nada) | `{ "kind": "tool", "title": "x", "description": "curta" }` |
| `profile` | `{ "action": "get" }` | `{ "action": "set", "size": "gigante" }` |
| `assess` | `{ "action": "checklist" }` | `{ "action": "answer" }` (sem sessão) |
| `guide_demand` | `{ "demand": "bug", "role": "dev" }` | `{ "demand": "x" }` |
| `feedback` | `{ "action": "note", "kind": "helped", "target": "cqrs", "text": "A nota foi clara." }` (grava no cache; apague com `discard`) | `{ "action": "note", "kind": "helped", "target": "nao_existe", "text": "Teste." }` |
| `roleplay` | `{ "mode": "rite", "rite": "rito_retrospectiva" }` | `{ "mode": "interview", "segment": "nao_existe" }` |

A entrada ruim deve voltar com uma frase que diga o que corrigir, nunca derrubar o servidor. Há dois jeitos certos: erro de validação do schema (texto vazio, valor fora da lista) ou orientação em texto ("The kit has no item with id nao_existe. Use search to find the id."). Conferido em 2026-12-10 com o servidor da 2.7.2, menos o `sync` com versão inexistente, que depende da rede.

## 2. Eval com modelo, antes de cada publicação

`casos.json` tem 39 pedidos em pt-BR e em inglês, pelo menos três por ferramenta e dois em que nenhuma ferramenta deve ser chamada. Cada caso traz a ferramenta esperada na primeira chamada e os argumentos que precisam bater; `aceitas` lista outras primeiras chamadas razoáveis, contadas à parte. A correção está em `avaliar.ts`, com testes em `tests/mcp/evals.test.ts`.

O script `rodar.ts` sobe o servidor de `mcp/dist`, entrega as onze ferramentas a um modelo Claude com um prompt de sistema neutro, manda cada pedido e registra a primeira chamada. Ele imprime o acerto exato, o acerto com as aceitas, os erros com o motivo, os tokens e o custo estimado. O resultado completo vai para `private/evals-mcp/` (fora do git).

### Credencial

O script usa a credencial do ambiente e nunca a imprime nem grava. Num terminal seu (não cole a chave na conversa):

```bash
ant auth login   # ou defina ANTHROPIC_API_KEY
```

### Rodar

```bash
npm run build -w mcp
npm run mcp:eval -- --seco          # só conta os tokens de um pedido; não gasta nada
npm run mcp:eval                    # os 39 casos em claude-opus-5-5, esforço medium, 4 em paralelo
npm run mcp:eval -- --casos read-flow-sev1,guide-incidente
npm run mcp:eval -- --esforco low --paralelo 1
```

Opções: `--modelo <id>` (padrão `claude-opus-5-5`), `--esforco low|medium|high|xhigh|max` (padrão `medium`, o padrão do modelo), `--casos id1,id2`, `--paralelo n` (padrão 4) e `--seco`.

### Custo

Cada pedido manda as onze ferramentas (alguns milhares de tokens). As ferramentas e o prompt de sistema vão para o cache no primeiro caso e são lidos do cache nos outros, a um vigésimo do preço da entrada. O `--seco` mostra o tamanho do pedido antes de gastar; o script imprime o custo estimado no fim, pelos preços de `claude-opus-5-5` lidos em 2026-12-10 (US$ 4 por milhão de tokens de entrada, US$ 20 de saída, US$ 0,20 de leitura do cache).

### Recusa e fallback

O pedido usa o fallback do servidor (`fallbacks: "default"`): se o modelo recusar por política, outro modelo responde. O script marca esses casos, porque misturam modelos no placar. Uma recusa sem fallback conta como erro, com a categoria.

### O que fazer com o resultado

- Um erro que se repete aponta para uma descrição ambígua: ajuste a descrição em `mcp/src/tools/`, rode de novo e compare.
- Quando o resultado servir de evidência para mudar uma descrição, registre-o com data em `docs/registros/`.
