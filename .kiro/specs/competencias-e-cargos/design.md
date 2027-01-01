# Design: competências e cargos

Estado do design: proposta inicial de 2027-01-01. Muda conforme as [decisões do dono](requirements.md#decisões-para-o-dono).

## Ideia em uma frase

O cargo pede competências, a competência pede três pilares, e a trilha é a diferença entre onde a pessoa está e aonde quer chegar.

## Modelo de dados proposto

```mermaid
flowchart LR
  cargo["Cargo e nível"] -- pede, com nível esperado --> comp["Competência"]
  comp -- depende de --> comp
  comp --> con["Conhecimento: notas e fontes"]
  comp --> pra["Prática: exercício ou projeto"]
  comp --> dom["Domínio: evidências"]
  cert["Certificação e formação"] -- comprova ou ensina --> comp
  jornada["Jornada curada"] -- ordena --> comp
```

| Dado | Hoje | Proposta |
|---|---|---|
| Item de competência | Texto dentro de `competencia_*.yaml` | Nota própria com id, `prerequisitos`, `notas`, `categorias` e níveis |
| Nível | Evidências por mapa | `conhecimento[]`, `pratica[]` e `evidencias[]` por item |
| Cargo | `competenciaEsperada` geral | `competencias[]` com item, nível, fonte e marca de leitura do kit |
| Prática | Não existe | Nota `pratica`: enunciado, entrega, critérios, duração e links |
| Certificação | `habilidadesRelacionadas` vazio | Aponta para os itens e diz qual pilar comprova |

O esquema fica em `lib/journeys/schema/jornadas.ts`. `competenciaEsperada` continua até todos os níveis terem o mapa, para não quebrar o `sek-mcp`.

## Cálculo da trilha

1. Juntar as competências do destino com o nível esperado.
2. Tirar o que a origem já pede ou o que a pessoa marcou como dominado.
3. Incluir os pré-requisitos que faltam.
4. Ordenar por pré-requisito e, no empate, pela ordem da jornada curada.
5. Em cada item, mostrar os três pilares e o motivo de ele estar ali.

É uma função pura em `lib/journeys/`, testada sem navegador e usada também pelo `sek-mcp`.

## Experiência proposta

| Momento | O que a pessoa vê |
|---|---|
| Chegada | O SEK Bot treinador pergunta de onde ela parte e aonde quer ir, por botões |
| Mapa | As trilhas como caminhos no piso. O ponto atual e o destino ficam acesos, com as competências entre eles |
| Estação | Cada competência é uma estação com três partes: estudar, praticar e demonstrar |
| Progresso | A estação acende uma parte por vez e só fica completa com as três |
| Chegada ao cargo | Resumo para baixar, com as evidências da própria pessoa |

O cenário reaproveita a oficina de peças, o robô e os níveis de qualidade do data center, em página separada e carregada à parte. A lista em HTML vem primeiro e é a versão completa.

## Riscos

| Risco | Resposta |
|---|---|
| O conteúdo é o trabalho grande, e não a tela | Uma trilha por vez, com relatório de cobertura |
| Links externos mudam | Verificação com data e o conferidor de links que o kit já usa nas fontes |
| O mapa virar opinião | Fonte por cargo e marca de leitura do kit |
| A pessoa ler o resultado como certificado | Texto na tela e regra no requisito 5 |
| A cena chegar antes do conteúdo | A fase 3D só começa com a primeira trilha publicada |
