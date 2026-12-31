# Diagramas C4

O kit em quatro diagramas, do mais amplo ao mais detalhado, no [modelo C4](https://c4model.com/). Conferidos na versão 2.11.0. Os arquivos são SVG, em `docs/imagens/c4/`: atualize o texto direto neles quando a arquitetura mudar.

Cores: azul para pessoas, lilás para partes do kit, rosa para dados e cinza para sistemas externos.

## Contexto

Quem usa o kit e com o que ele conversa.

![Pessoas usam o kit pelo site ou por um agente de código; o GitHub publica o site a cada release e o npm distribui o sek-mcp](../imagens/c4/contexto.svg)

## Contêineres

Na máquina de quem usa roda só um servidor local. O resto é conteúdo estático e aberto.

![O agente carrega o plugin e chama o sek-mcp, que lê o cache local e baixa o que falta da release; o conteúdo passa pelo build e gera a release e o site](../imagens/c4/conteineres.svg)

## Componentes do `sek-mcp`

As ferramentas ficam sobre um só módulo de conteúdo, que decide entre o cache e a release e confere o SHA-256.

![O servidor registra as ferramentas de leitura, guia de demanda, prática, contribuição e atualização, todas sobre o módulo de conteúdo](../imagens/c4/componentes.svg)

## Em uso

De um pedido vago a um trabalho conduzido. O losango marca a decisão que fica com a pessoa.

![A pessoa pede, o agente usa a skill clarify-demand e a ferramenta guide_demand, a pessoa responde e aprova, e a skill run-demand conduz um passo por vez](../imagens/c4/dinamico.svg)

O código de cada parte está em [componentes.md](componentes.md), e as camadas e tecnologias em [visao-geral.md](visao-geral.md).
