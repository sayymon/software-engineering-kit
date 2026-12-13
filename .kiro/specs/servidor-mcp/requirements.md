# Servidor MCP do kit

Estado: concluída em 2026-12-13 a pedido do dono, com a primeira rodada dos evals com modelo na dívida DT-38. Ativa desde 2026-12-08, aprovada pelo dono (pacote `sek-mcp`). Rascunho em 2026-12-03, decidido pelo dono como direção no ADR 0012. Em 2026-12-08 o dono decidiu distribuição (npm, pela release) e idiomas (pt-BR e en), e depois trocou a leitura pela tag por uma cópia local baixada sob demanda, com ferramenta de sincronização, nomes em inglês, uma ferramenta para sugerir enriquecer o kit por issue ou PR e convite para dar estrela no repositório; design e tarefas para revisão. Em 2026-12-08, depois das tarefas 1 a 6, o dono ampliou o escopo: o servidor guia qualquer demanda pelo perfil de quem usa, com dicas de economia, assume papéis para simular ritos, conversas e entrevistas, afere proficiência de forma interativa e ganha uma página no site, ao lado do Ecossistema 3D (escopos 9 a 13).

## Contexto

O kit quer ser consultado por agentes de IA sem que eles baixem páginas HTML ([ADR 0012](../../../docs/arquitetura/adr/0012-conteudo-legivel-por-modelos.md)). A API estática do ADR 0005 tem o índice (2.513 itens), as relações e os 13 fluxos, mas não o texto das notas. O texto está no Markdown do repositório público, com wikilinks `[[id]]` que só se resolvem pelo índice.

## Escopo

1. Ferramentas do servidor (`search`, `read_note`, `read_flow`, `get_relations`, `sync`, `suggest`): buscar por nome ou tipo, ler uma nota pelo id com os links resolvidos, ler um fluxo com raias, passos e perguntas-chave, e listar as relações de um id.
2. Fonte: cópia local do conteúdo de uma release, baixada sob demanda (manifest do idioma na primeira chamada, cada nota e os fluxos ao ler), com caminhos em inglês, e trocada de versão pela ferramenta `sync`; nunca a `main`. O que já está no cache não usa rede.
3. Campo do caminho-fonte em cada item do `index.json`, com o schema da Fase 5 da spec `arquitetura-e-organizacao`.
4. O `llms.txt` com fluxos e hubs e as instruções de leitura do repositório.
5. Pacote e publicação: nome, registro, versão, assinatura e como o dono publica.
6. Segurança: sem token nem credencial, rede só para o GitHub do kit e só para o que falta no cache, conteúdo baixado com `sha256` conferido, e entrada do agente tratada como não confiável.
7. Contribuição: a ferramenta `suggest` procura itens parecidos e prepara a issue (link pré-preenchido) ou o rascunho do PR para nova ferramenta, técnica, melhoria ou correção; quem envia é a pessoa, com a própria conta. O servidor pode convidar a dar estrela no repositório depois de um uso útil, com frequência limitada e opção de desligar, sem telemetria.
8. Idioma das ferramentas: nomes, parâmetros e descrições em inglês.
9. Perfil de quem usa: porte da empresa, ponto de partida, jurisdição, papel, cargo e nível, e se quem consulta é uma pessoa ou um agente. O perfil é opcional, fica só na máquina e vale para todas as ferramentas que o usam.
10. Guiar qualquer demanda (`guide_demand`): o caminho da demanda pelo fluxo do kit filtrado pelo perfil, com o que cabe ao papel, as técnicas, as ferramentas e os artefatos, e sempre com dicas de economia e otimização tiradas dos dados do kit, com fonte e data.
11. Assumir papéis (`roleplay`): simular ritos (refinamento, planning, daily, review, retrospectiva, post-mortem, PI Planning), conversas com gestor, QA, superior ou stakeholder, e entrevistas pelo cargo e nível, com roteiro, critérios e feedback no fim, tudo curado do kit.
12. Aferir proficiência (`assess`): checklist de competências pelo perfil e avaliação interativa de uma ferramenta, conceito ou competência, uma pergunta por vez, com o resultado guardado só na máquina. Uma aferição interrompida ou com nível não alcançado pode ser retomada por até 90 dias, na mesma versão do kit (decidido pelo dono em 2026-12-08).
13. Página do MCP no site: selo `MCP` no cabeçalho, ao lado do `3D`, e página em pt-BR e en com o que o servidor entrega, a instalação passo a passo por cliente, cada ferramenta com exemplo, casos de uso, vantagens, limites e privacidade.

## Critérios de aceite

- Um agente com o servidor instalado lê uma nota e um fluxo pelo id e recebe links que funcionam.
- O servidor lê só conteúdo de release, funciona sem rede para o que já está no cache (e para tudo depois de `sync --all`) e não precisa de credencial.
- `suggest` devolve um link de issue que abre o template do kit preenchido, e um rascunho de nota que passa no `npm run validate`.
- O `llms.txt` é gerado no build e verificado pelo smoke.
- `guide_demand` devolve, para a mesma demanda, caminhos diferentes para porte `freelance` e porte `grande`, e para pessoa e agente, e toda dica de economia traz fonte e data.
- `roleplay` devolve persona, roteiro e critérios tirados do kit para um rito, uma conversa e uma entrevista de um cargo e nível, sem inventar empresa real.
- `assess` conduz uma avaliação de uma nota do kit pergunta a pergunta e guarda o resultado só no cache local.
- `start` de um assunto já avaliado oferece retomar ou recomeçar: quem parou no meio continua da próxima pergunta, quem não passou num nível refaz a partir daquele nível. Resultado com mais de 90 dias ou de outra versão do kit recomeça do zero.
- A aferição alimenta o kit sem guardar nada do nosso lado. Um ponto correto que a pessoa traz e o gabarito não tem, e um nível sem material no kit, viram convite para a `suggest`. A pessoa aprova o resumo e envia a issue ela mesma. A nota da aferição continua calculada só contra o que o kit documenta (decidido pelo dono em 2026-12-08).
- A página do MCP aparece no site, nos dois idiomas, só depois que o pacote for publicado, e lista as ferramentas com as descrições do próprio código.
- `npm run validate`, `npm test` e `npm run smoke` passam.

## Origem

ADR 0012, decidido pelo dono em 2026-12-03.
