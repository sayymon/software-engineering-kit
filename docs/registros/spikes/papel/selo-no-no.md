# Spike: marcar o papel nos nós do diagrama (2026-12-07)

Tarefa 3 da spec `experiencia-por-papel`. Medido no build local, demanda `bug`, visão geral (16 nós), Chromium, 1440 px.

- Funciona: acrescentar um `<g>` com círculo e letra dentro do próprio grupo SVG do nó. O selo acompanha zoom e arrasto sem camada HTML nem `::after` (que não existe em SVG).
- Esmaecer com `filter: grayscale(1)` e contorno tracejado deixa os dois grupos distinguíveis sem depender só de cor.
- Custo de aplicar: cerca de 9 ms nos 16 nós. Imagem: `selo-no-no.png`.

O contraste do nó esmaecido (4,5:1 no texto e 3:1 na borda) foi medido depois, na tarefa 6. A imagem usa letras de exemplo alternadas, não o RACI real.

## Custo na visão completa (2026-12-26)

Demanda `bug`, build local, Chromium, 1440 px. Tempo do clique no papel até a última mudança no diagrama, com 1, 2 e 3 papéis.

| Visão | Nós | Antes | Depois |
|---|---|---|---|
| `completo` | 118 | 709, 1001 e 1224 ms | 47, 27 e 28 ms |
| `completo` com subtarefas | 217 | 2204, 3990 e 4748 ms | 52, 42 e 45 ms |

Causa: `getBBox` de cada nó logo depois de desenhar o selo do anterior, o que refaz o layout a cada nó. Correção em `site/src/flows/client/lente.ts`: todas as medidas são lidas antes da primeira escrita.
