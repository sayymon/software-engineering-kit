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
| 1 | O cartão do passo é um **botão HTML** posicionado pela câmera. O WebGL desenha só o cenário: plataformas, ligações e luz | Texto dentro do WebGL | O texto aparece inteiro e nítido, o teclado e o leitor de tela funcionam, e a lente, o contexto e as variantes agem sem código novo |
| 2 | A posição é **calculada, e não simulada**: coluna pela ordem no fluxo, linha pela raia | Simulação de forças | O mesmo passo fica sempre no mesmo lugar, e o cálculo tem teste sem navegador |
| 3 | O que sai com a variante **desce e apaga**, no mesmo lugar | Refazer o desenho | A pessoa vê o que mudou sem perder a referência, como no 2D |
| 4 | O 3D é **carregado só quando a pessoa escolhe** | Carregar com a página | Quem fica no 2D não baixa o Three.js |
| 5 | Sem WebGL, a página volta ao 2D com um aviso | Tela vazia | Ninguém perde o conteúdo |
| 6 | O 2D continua sendo o padrão (a confirmar) | Abrir em 3D | O dono decidiu que o 3D fica ao lado |

## Câmera

- **Abrir:** a câmera mostra a raia inteira, ou o começo do fluxo na Visão geral.
- **Andar:** arrastar gira, a roda com Ctrl aproxima, e Tab leva a câmera ao passo focado.
- **Menos movimento:** a câmera pula direto, sem animação.

## Limites de peso e fluidez

| Medida | Limite |
|---|---|
| JavaScript a mais na página de quem não abre o 3D | 5 kB com gzip |
| JavaScript ao abrir o 3D | 200 kB com gzip |
| Cartões visíveis ao mesmo tempo | 150; além disso, a raia longe vira só o nome |
| Quadros por segundo no celular | 30, medido num aparelho real pelo dono |

A cena só é redesenhada quando algo muda. Parada, ela não gasta bateria.

## Como verificar

- **Posição:** nenhum cartão em cima de outro, em todas as demandas (teste sem navegador).
- **Paridade:** as mesmas vistas mostram os mesmos `data-id` no 2D e no 3D.
- **Navegador:** abrir um passo por clique e por teclado, trocar de raia, aplicar uma variante, ficar sem WebGL e pedir menos movimento.
- **Acessibilidade:** o axe passa na página com o 3D aberto.

## Fora desta entrega

- Som, avatar e realidade virtual.
- O decisor em 3D.
