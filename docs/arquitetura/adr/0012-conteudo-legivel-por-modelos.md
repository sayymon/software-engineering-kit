# ADR 0012: Conteúdo legível por modelos de linguagem

- Status: aceita. O `llms.txt`, o campo `fonte` na API e o pacote `sek-mcp` existem (spec `servidor-mcp`); ver a revisão de 2026-12-09 no fim.
- Data da decisão: 2026-12-03, ideia do dono em 2026-12-02. Registrada em 2026-12-03.
- Escrito por: dono do projeto, com o agente

## Contexto

O kit é encontrado por engenheiros que chegam pela busca do Google, por agentes de IA, por crawlers e pela busca do GitHub. Quem chega pela busca lê o HTML. Um agente que lê o HTML paga pela interface: a página `orchestrator_workers` tem 17,7 kB de HTML para um conteúdo cuja fonte tem 3,1 kB.

Hoje o site publica, por idioma, 2.553 páginas e a API JSON do ADR 0005 (`index.json` com 2.513 itens, `graph.json` com as relações, catálogo e os 13 fluxos). A API traz metadados e relações, mas não o texto das notas. Não existe `llms.txt` nem versão `.md` das páginas.

O Markdown do repositório não serve como está para um agente: tem wikilinks `[[id]]` que só o pipeline resolve (12 na nota de exemplo) e campos internos no front matter. Cerca de 710 páginas, entre elas os fluxos, que são o núcleo do kit (ADR 0008), não têm Markdown de origem: nascem do YAML do guia. E os caminhos dos arquivos mudam com o ADR 0011.

O `llms.txt` (proposta da llmstxt.org, 2024) é um Markdown na raiz do site que serve de porta de entrada: um resumo e listas de links para o que importa, como um HATEOAS só de leitura. A proposta prevê também um `llms-full.txt` com todo o conteúdo, que no kit teria cerca de 9 MB. Mesmo por categoria o tamanho passa do contexto de um modelo: `tools/catalog` tem 2,2 MB e `fundamentals` 1,0 MB. Não foi verificado quais provedores de IA leem o `llms.txt` hoje.

## Decisão

O kit não gera uma versão `.md` de cada página. O conteúdo para modelos de linguagem chega por três caminhos, todos gerados do mesmo `SiteIndex` (ADR 0003):

1. `llms.txt` na raiz do site, só em pt-BR por enquanto: um resumo do kit, os 13 fluxos e os hubs, com o link da página, do JSON na API e do arquivo-fonte no GitHub. Traz também as instruções de leitura do repositório: um `[[id]]` se resolve pelo `index.json`, e o arquivo-fonte se lê na tag publicada.
2. A API do ADR 0005 ganha, em cada item, o caminho do arquivo-fonte no repositório. O id continua sendo a chave: quando os arquivos mudarem de pasta (ADR 0011), o índice é regerado e quem lê pelo id não quebra.
3. Um servidor MCP só de leitura, que roda na máquina de quem usa e lê a API publicada e o Markdown no GitHub na tag da última release, resolvendo os wikilinks pelo índice. As ferramentas, o pacote e a publicação são decididos na spec `servidor-mcp`.

## Opções consideradas

| Opção | Resultado |
|---|---|
| A. Nada novo: o agente lê o HTML ou a API | Descartada: o HTML custa cerca de 6 vezes o texto, e a API não tem o corpo das notas. |
| B. Apontar só para o Markdown no GitHub | Descartada sozinha: wikilinks sem resolver, fluxos sem arquivo-fonte e caminhos que mudam. Entra como fonte do MCP, com as instruções do `llms.txt`. |
| C. `.md` gerado pelo pipeline para cada página (rota com `.md`) | Descartada: 2.553 arquivos a mais por idioma e um contrato de URL a mais, para um ganho que o MCP e o GitHub entregam. Uma rota com redirect não serve: o Pages não tem redirect HTTP, e um agente que pede `.md` não segue o refresh de uma página HTML. |
| D. `llms-full.txt` com todo o conteúdo, ou um por categoria | Descartada: 9 MB no total, e até uma categoria (`tools/catalog`, 2,2 MB) passa do contexto de um modelo. |
| E. `llms.txt` como porta de entrada, caminho-fonte na API e MCP que lê a API e o GitHub | Escolhida: o agente consulta por id e recebe o conteúdo com links resolvidos, e o site não ganha arquivos novos além do `llms.txt`. |

## Consequências

- Quem cola um link num assistente ou é um crawler encontra o `llms.txt`. Quem usa um agente com o MCP consulta o kit por id, sem baixar páginas.
- O MCP é o terceiro consumidor do ADR 0005 a existir: depende dos nomes de campo estáveis da API e passa a ser afetado por toda quebra de versão dela.
- O MCP lê a tag publicada, não a `main`: vê o mesmo conteúdo que o site (ADR 0007).
- Custo: o MCP é um produto novo, com pacote publicado, versão e dependências próprias, que precisa da revisão de cadeia de suprimentos do kit.
- Custo: um agente sem o MCP que lê o GitHub precisa seguir as instruções do `llms.txt` para resolver os `[[id]]`.
- A DT-25 (`canonical` das páginas sem tradução) segue separada: atende quem chega pela busca, não os modelos.
- Condição de revisão: se os provedores de IA passarem a ler uma versão `.md` por página, a opção C pode ser reavaliada por um ADR novo.

## Revisão de 2026-12-09

A spec `servidor-mcp` mudou duas coisas desta decisão, ambas por decisão do dono em 2026-12-08:
- **O MCP não lê a API nem o GitHub ao vivo.** Ele baixa os assets da release (manifest, fluxos e guia por idioma, cada um com `.sha256`) sob demanda e guarda uma cópia local. A consequência "lê a tag publicada" continua valendo: os assets são gerados da mesma tag que o site.
- **O MCP faz mais do que ler.** Além de buscar e ler por id, ele guia uma demanda pelo perfil, simula ritos, conversas e entrevistas, afere proficiência e prepara sugestões para o kit, sempre com o conteúdo do kit como dado e nada enviado sem a pessoa.

O pacote se chama `sek-mcp`, com README em inglês em `mcp/README.md`, e é publicado no npm pela release com trusted publishing (`docs/operacao/publicacao.md`).

## Revisão de 2026-12-26

O `llms.txt` passa a ser o caminho oficial de quem não pode rodar o MCP local (decisão do dono, spec `plugin-para-agentes`). Com isso:
- **O MCP local vem primeiro**, com o comando de instalação e a lista de ferramentas gerados do código.
- **O link de fonte aponta o arquivo bruto** (`raw.githubusercontent.com`), que uma ferramenta de leitura abre sem montar a URL.
- **O JSON de cada fluxo sai da lista** e vira uma linha para programas: o do `feature` tem 832 KB, grande demais para uma conversa.
