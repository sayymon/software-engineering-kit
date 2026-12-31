# Design: fluxos imersivos em 3D (entrega 2)

Estado do design: proposta de 2026-12-29, a revisar pelo dono com o protótipo no navegador. As escolhas marcadas com "a confirmar" ainda não são decisão do dono.

## Ideia em uma frase

O fluxo vira um percurso: cada raia é uma plataforma, cada passo é um cartão de pé sobre ela, e a câmera anda de um passo ao outro.

## O que já existe e será reusado

| Peça | Onde | O que resolve |
|---|---|---|
| Registro de perspectivas | `site/src/flows/client/renderer.ts` | O 3D entra como mais uma opção do seletor, sem mudar a página |
| Modelo de Grafo | `lib/flows/schema/grafo.ts` | Passos, raias e ligações, os mesmos do 2D |
| Seleção por `data-id` | `interaction.ts`, `lente.ts`, `mudancas.ts` | Clique, teclado, papel, caminho mínimo, contexto e variantes |
| Three.js | dependência já instalada | Nenhuma biblioteca nova |
| Pedido de menos movimento | `site/src/common/scripts/movimento.ts` | Câmera sem animação |

## Decisões

| # | Decisão | Alternativa | Por quê |
|---|---|---|---|
| 1 | O cartão do passo é um **elemento HTML com papel de botão**, posicionado pela câmera. O WebGL desenha só o cenário: plataformas, ligações e luz | Texto dentro do WebGL | O texto aparece inteiro e nítido, o teclado e o leitor de tela funcionam, e a lente, o contexto e as variantes agem sem código novo |
| 2 | A posição é **calculada, e não simulada**: coluna pela ordem no fluxo, linha pela raia | Simulação de forças | O mesmo passo fica sempre no mesmo lugar, e o cálculo tem teste sem navegador |
| 3 | O que sai com a variante **desce e apaga**, no mesmo lugar | Refazer o desenho | A pessoa vê o que mudou sem perder a referência, como no 2D |
| 4 | O 3D é **carregado só quando vai ser desenhado** | Carregar com a página | Quem fica no 2D não baixa o Three.js |
| 5 | Sem WebGL, a página volta ao 2D com um aviso | Tela vazia | Ninguém perde o conteúdo |
| 6 | O **3D é o padrão** (decisão do dono em 2026-12-30). O 2D abre para quem já o escolheu, pede menos movimento ou não tem WebGL | Abrir em 2D | O 3D dá a visão mais completa do fluxo |

## Papéis e artefatos (pedido do dono em 2026-12-29)

- **Papéis:** quem faz e quem aprova o passo aparece pelo nome, acima do cartão, com até 4 nomes. Com 5 ou mais, aparecem 2 e a contagem do resto. Os papéis chegaram a ser bonequinhos 3D, e o dono pediu para tirar no mesmo dia: cobriam os nomes.
- **Artefatos:** embaixo do cartão, "Entra" à esquerda e "Sai" à direita, com a mesma regra de contagem: "+1" e "+2" não existem, o nome aparece. O passo ou a contagem sob o mouse, ou com foco, mostra a lista inteira. Cada artefato é um botão que abre o painel dele.
- **Visão geral:** a etapa mostra quem atua nela, o que vem de fora dela e o que ela entrega. O passo que chama uma etapa mostra o mesmo.
- **Painel:** o passo que chama uma etapa mostra os papéis, as entradas e as saídas dela, no 2D e no 3D.
- **Variantes:** a troca de papel aparece no passo, e o que saiu do fluxo não conta para a etapa.
- **Fora:** as variáveis do fluxo não aparecem, porque não são documentos.

## Ligações (pedido do dono em 2026-12-30)

- **As mesmas do 2D:** a raia sozinha desenha as transições dela, sem passar pelas etapas chamadas. Antes, a orquestração ficava quase sem linhas.
- **Seta à vista:** a linha sai e chega pela lateral do cartão, e a ponta não fica mais embaixo dele.
- **Quem chama:** a raia sozinha mostra, fora dela e à esquerda, a raia que a chama, com o mesmo cartão da Visão geral. O clique vai para essa raia. Em tela estreita, a vista começa na raia, e quem chama fica à esquerda dela.
- **Nome da raia:** é um botão que abre o painel do passo que a chama. A raia de orquestração não tem quem a chame, e o nome dela não é botão.
- **Texto na seta:** o mouse sobre a seta mostra a condição e os dois passos que ela une. No celular, um toque na seta faz o mesmo. No teclado, o passo com foco mostra as condições de saída.

## Tela da demanda (pedido do dono em 2026-12-30)

- **Topo:** o segundo item do caminho é o seletor de demandas. Sem JavaScript, fica o nome da demanda.
- **Perspectiva:** ícones ao lado do nome da demanda (3D, Mermaid, Meus passos e Fluxo em texto). O escolhido mostra o nome, e os outros mostram o nome ao passar o mouse.
- **Info:** botão redondo à direita, acima do SEK Bot. Abre a sigla, os totais, as demandas ligadas e o resumo da raia aberta (quem faz, quem é consultado, o que recebe e o que entrega).
- **Papéis:** outro botão redondo, com a quantidade de papéis escolhidos.
- **Ações:** "Caminho mínimo" e "Copiar link" ficam depois da aba "Fluxo completo".

## Câmera

- **Abrir:** a câmera olha de cima e mostra quase todo o fluxo, como o botão "Ajustar". Um fluxo longo demais mostra o começo. No celular, fica um pouco mais perto.
- **Ler de longe:** o passo sob o mouse ou em foco cresce até o texto ficar legível.
- **Andar:** arrastar anda, como no 2D. Shift e arrastar (ou o botão direito) gira, a roda com Ctrl aproxima, e Tab leva a câmera ao passo focado.
- **Menos movimento:** a câmera pula direto, sem animação.

## Limites de peso e fluidez

| Medida | Limite |
|---|---|
| JavaScript a mais na página de quem não abre o 3D | 5 kB com gzip |
| JavaScript ao abrir o 3D | 200 kB com gzip |
| Quadros por segundo no celular | 30, medido num aparelho real pelo dono |

A cena só é redesenhada quando algo muda. Parada, ela não gasta bateria.

## Como verificar

- **Posição:** nenhum cartão em cima de outro, em todas as demandas (teste sem navegador).
- **Paridade:** as mesmas vistas mostram os mesmos `data-id` no 2D e no 3D.
- **Navegador:** abrir um passo por clique e por teclado, trocar de raia, aplicar uma variante, ficar sem WebGL e pedir menos movimento.
- **Acessibilidade:** o axe passa na página com o 3D aberto.

## Fora desta entrega

- Som, avatar de quem usa o site e realidade virtual.
- O decisor em 3D.
