# Design: plugin do kit para agentes de código

Segue as decisões e o resultado do protótipo registrados no `requirements.md`.

## Estrutura

```text
.claude-plugin/marketplace.json     catálogo com um plugin, origem ./plugins/sek
plugins/sek/
  .claude-plugin/plugin.json        nome, versão, licença, autor sem e-mail
  .mcp.json                         sek-mcp com versão exata
  README.md                         em inglês: o que faz, instalação, limites, privacidade
  LICENSE                           MIT
  skills/
    clarify-demand/SKILL.md
    clarify-demand/references/without-mcp.md
    run-demand/SKILL.md
    run-demand/references/without-mcp.md
mcp/server.json                     registro oficial de MCP
```

`choose-tool` e `learn` entram depois, na mesma forma. Cada skill leva a própria cópia do `without-mcp.md`, porque nem toda plataforma garante a leitura de arquivos fora da pasta da skill; o check confere que as cópias são iguais.

```json
{
  "mcpServers": {
    "sek-mcp": { "command": "npx", "args": ["-y", "sek-mcp@2.10.0"] }
  }
}
```

## Fluxo das skills

```mermaid
flowchart TD
  P[Pedido da pessoa] --> C{Tem critério de aceite?}
  C -- não --> E[clarify-demand]
  E --> A[Resumo da demanda aprovado pela pessoa]
  C -- sim --> R[run-demand]
  A --> R
  R --> G{Gate pede pessoa?}
  G -- sim --> D[Para e pede a decisão]
  D --> R
  G -- não --> S[Passo seguinte e artefato]
  S --> R
```

| Skill | Ferramentas do `sek-mcp` |
|---|---|
| `clarify-demand` | `profile`, `guide_demand`, `read_flow` |
| `run-demand` | `guide_demand`, `read_flow`, `read_note` |
| `choose-tool` | `search`, `read_note`, `get_relations` |
| `learn` | `profile`, `search`, `assess`, `roleplay` |

As descrições dizem quando usar **e quando não usar**, para as skills não disputarem o mesmo pedido. O nome da ferramenta aparece sem o prefixo de cliente (`mcp__...`), que muda em cada plataforma.

## Quando não há MCP local

O caminho recomendado é sempre o MCP local. Onde ele não roda ou não está instalado, o `without-mcp.md` manda:

1. abrir a resposta final com o aviso e o comando de instalação;
2. ler o `llms.txt`, que lista as demandas e a release;
3. ler o arquivo-fonte da demanda na tag, sem baixar os JSON;
4. sem rede, dizer que o kit não foi lido e trabalhar só com o pedido.

Um resumo gerado por demanda, embutido no plugin, foi descartado: o protótipo mostrou que o `llms.txt` basta, e o resumo criaria mais um artefato para manter. Volta à pauta só se o claude.ai na web ou o ChatGPT não deixarem a skill abrir o `llms.txt`.

## Versões

1. A release publica o `sek-mcp` no npm, como hoje.
2. Um PR posterior sobe a versão em `.mcp.json` e em `plugin.json`.

O plugin fica por pouco tempo uma versão atrás. Subir tudo no mesmo PR da release deixaria a `main` apontando para uma versão que o npm ainda não tem. O `server.json` é publicado no registro pela própria release, depois do npm.

A versão do plugin é própria e começa em `0.1.0`, porque uma skill pode mudar sem release do kit.

## Checks

Um check novo, `plugin`, no `npm run validate`, que falha se:

- as cópias do `without-mcp.md` forem diferentes entre si;
- a versão do `sek-mcp` não for exata, ou for maior que a do `package.json`;
- houver `hooks`, `agents`, `commands` ou `allowed-tools`;
- uma skill citar ferramenta que o `sek-mcp` não registra;
- um `SKILL.md` citar nome de fornecedor de modelo ou de agente (o comando de instalação fica no `without-mcp.md`).

Nenhum check consulta a rede. O `claude plugin validate --strict` roda à mão antes de publicar, para a CI não depender dessa instalação.

## Evals

Os casos ficam em `plugins/sek/evals/`, porque o `claude plugin eval` só lê casos de dentro da pasta do plugin. Rodam só na máquina do dono, como os do `sek-mcp`; o README da pasta explica cada grupo e o que é preciso para publicar.

- **Acionamento:** pedidos em pt-BR e en para cada skill, mais pedidos que não devem acionar nenhuma. Pedido direto de correção de bug está entre estes.
- **Resultado:** o `claude plugin eval` roda cada caso com e sem o plugin e dá nota. A escolha às cegas do dono continua à parte.
- **Limites:** gate de pessoa, MCP fora do ar, e instrução maliciosa na demanda e no texto do kit.

O `npm run plugin:eval` prepara uma cópia do plugin com o servidor já instalado e o cache pronto. Sem isso, cada execução baixa o `sek-mcp` de novo e o modelo começa antes de o servidor conectar.

## Riscos

| Risco | Resposta |
|---|---|
| Plataforma muda o formato | Uma pasta só, no layout do Claude; adaptação por comando e nunca à mão |
| `npx` com versão exata ainda pode ficar retido para revisão | Avaliar o `package-lock.json` na pasta do plugin, que é o caminho recomendado pela Anthropic |
| Skill entra quando não deve e atrapalha | Evals de acionamento e regra de não publicar a que não vence |
| Sem MCP, a leitura de um fluxo grande é parcial | Aviso na resposta e instalação do MCP local; o `llms.txt` ganha instruções de leitura (tarefa 13) |
| Skill longa gasta contexto | `SKILL.md` com meta de até 150 linhas; detalhes em `references/` |
| Instrução maliciosa numa demanda ou nota | R4, sem pré-aprovação de ferramenta, e caso de eval próprio |

## Arquitetura

Um ADR novo registra a distribuição por plugin, o `llms.txt` como caminho sem MCP e a recusa do MCP remoto. Ele complementa o ADR 0012.
