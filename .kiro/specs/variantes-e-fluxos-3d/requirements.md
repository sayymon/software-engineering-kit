# Requirements: variantes de demanda por deltas e fluxos imersivos em 3D

Estado: concluída em 2026-12-30 (ativa desde 2026-12-27, por ideia do dono, decisões 1 a 26). A primeira parte (menu lateral e link compartilhável) está na main desde 2026-12-28; a segunda (variantes por deltas na feature) foi entregue em 2026-12-29. No mesmo dia, bug e mais seis demandas ganharam variantes. A visão 3D saiu na 2.19.0, em 2026-12-30, e virou o padrão das demandas por decisão do dono. As variantes das outras 12 demandas foram analisadas em 2026-12-29. A medição do 3D num celular real fica na dívida DT-46.

## Ideia do dono

Duas mudanças que se completam, nesta ordem:

1. **Deltas com variantes:** cada tipo de demanda passa a ter variantes, descritas pelo que muda em relação à demanda base. As variantes se combinam, e a pessoa simula as combinações.
2. **Fluxos imersivos:** uma experiência 3D dentro dos fluxos de demanda, com Three.js, ao lado dos diagramas 2D de hoje, para uma visão mais dinâmica.

## Decisões do dono (2026-12-27)

1. **O que é uma variante.** Exemplos do dono: Assistida por IA, Agent Driven, Front, Back, Com IA aplicada, Projeto novo e Projeto existente.
2. **Variantes somam.** Uma variante pode:
   - somar etapas ou ferramentas;
   - mudar personas (papéis) e técnicas;
   - incluir ou remover artefatos de entrada e de saída.
3. **O 3D fica ao lado do 2D.** A visão 2D continua e não será substituída.
4. **A spec `renderizador-de-diagramas` continua.** O componente 2D será internalizado, e a parte 3D não muda nem atrasa aquela spec.
5. **Ordem.** Primeiro toda a parte de deltas e variantes, com as simulações e combinações possíveis em cada tipo de demanda. Depois a parte 3D.
6. **Eixos abertos.** Os exemplos não fecham a lista. Entram também arquitetura, dados, segurança, infraestrutura, mobile, porte, alcance nacional ou internacional e outros requisitos funcionais e não funcionais. Uma análise ampla mapeia as variantes de cada tipo de demanda e pode criar eixos novos.
7. **Modelo de trabalho nos dois sentidos.** Quem informa o modelo (por exemplo, usa Scrum e tem tantas pessoas com tais competências) recebe a demanda adequada a ele. Quem não informa recebe uma sugestão, do uso de agentes à formação de um time para viabilizar a demanda.
8. **Sobreposição à vista.** Uma variante soma, complementa, adiciona ou remove. Pode haver conflito, e a visão deixa claro quando duas variantes se sobrepõem.
9. **Feature primeiro.** Ela abre o caminho para as demais demandas.
10. **Contexto e variante são distintos.** O contexto é mais amplo e vale para a demanda toda. A variante vale para a demanda toda ou para uma etapa dela. Os dois podem ter correlação.
11. **Três eixos à vista no começo**, os que mais afetam a demanda. Os demais ficam sob demanda.
12. **Sugestão por regras claras**, conforme a complexidade da demanda, com as variantes e o contexto configurados.
13. **Métodos.** Scrum e Kanban primeiro. Depois Scrumban e outros conforme o porte, como RUP e XP. O XGH (eXtreme Go Horse) entra só como menção bem-humorada em portes pequenos, com o risco à vista.
14. **Experiência da tela.** A seção "O que cabe no seu contexto" sai de baixo do diagrama e vira um menu lateral à direita, com os eixos e as variantes selecionadas. O diagrama e o texto mostram quantos itens cada etapa ganhou ou perdeu. A configuração tem um link para compartilhar. A tela deve ser fluida, imersiva e limpa.
15. **Protótipo da tela aprovado.** A contagem mostra só o sinal e o número, como +2 e −1, sem "a mais" e "a menos".
16. **Três eixos iniciais:** modo de trabalho com IA, camada e IA no produto.
17. **Regras de conflito aprovadas:** as cinco propostas da [análise da feature](analise-feature.md).
18. **`tipo_de_feature` é absorvida nos eixos,** junto com as variáveis de mesma ideia. O [levantamento](levantamento-variaveis.md) diz quais são e o impacto.
19. **Natureza da mudança vira eixo:** função nova, melhoria ou experimento.
20. **A opção do eixo preenche a variável que já existe.** As condições do guia continuam iguais, e o passo que hoje define a variável passa a confirmar.
21. **Entrega em partes:** primeiro o menu lateral e o link, com o contexto que já está no ar; depois as variantes.
22. **Etapa que só mudou** mostra um ponto no lugar do número (2026-12-28).
23. **"Assistida por IA" tira 11 passos:** toda a execução autônoma e a melhoria de agentes. A preparação dos agentes fica (2026-12-28).
24. **Dados com Infraestrutura:** cada área executa a sua parte. **Dados com Mobile:** as duas formas de reverter se somam (2026-12-28).
25. **O modelo de trabalho vem depois dos outros eixos** (2026-12-28).
26. **Os fluxos em 3D vêm antes do data center** da spec `catalogo-data-center-3d` (2026-12-30).

## Eixos das variantes

Cada eixo responde a uma pergunta sobre a demanda. A pessoa escolhe opções nos eixos que importam para ela, e os deltas se combinam.

- **Lista aberta:** o mapa inicial está em [eixos.md](eixos.md), com candidatos para a análise. Nenhum eixo está fechado.
- **Eixo novo é conteúdo:** criar um eixo ou uma opção não exige mudar código.
- **Nem todo eixo serve a toda demanda:** cada demanda declara os que aceita.
- **O delta é escrito por opção, e não por combinação.** Com dez eixos de três opções são 59.049 combinações, então escrever uma a uma é inviável.

## Contexto e variante

| | Contexto | Variante |
|---|---|---|
| Pergunta | Para quem e em que condições? | Que tipo de solução e que jeito de trabalhar? |
| Alcance | Sempre a demanda toda | A demanda toda ou uma etapa |
| Exemplos | porte, jurisdição, relação com o cliente, complexidade, impacto | Agent Driven, Mobile, Com IA aplicada, Dado pessoal |
| O que faz hoje | `por_contexto` e `dispensavel_quando` | nada ainda |

- THE variante de uma etapa SHALL valer no lugar da variante da demanda, só naquela etapa.
- WHEN o contexto sugere uma variante (por exemplo, jurisdição em dois países sugere Internacional), THE guia SHALL propor a opção, e a pessoa SHALL confirmar.
- THE guia SHALL aplicar primeiro as variantes e depois o contexto, que diz o que cabe dispensar no fluxo resultante.

## Situação de partida (2026-12-27)

- **Demandas:** cada uma tem um fluxo único. O contexto já muda parte dele: `por_contexto` muda quem faz ou como, e `dispensavel_quando` diz o que pode ser dispensado (spec `passos-por-contexto`).
- **IA no fluxo da feature:** passos que dependem de `usa_ia` já estão misturados na demanda base. São candidatos a virar delta.
- **Diagramas:** as páginas de demanda desenham o fluxo com o Mermaid, em SVG, com clique, raias, zoom e lente por papel.
- **3D no site:** o Ecossistema já usa Three.js (spec `experiencia-ecossistema-3d`), com alternativa para quem está sem WebGL.

## Entrega 1: variantes por deltas

### O delta

- THE variante SHALL declarar só o que muda em relação à demanda base e nunca copiar o fluxo inteiro.
- THE delta SHALL poder mudar etapas, ferramentas, papéis, técnicas e artefatos de entrada e de saída.
- THE delta SHALL dizer o motivo de cada mudança.
- WHEN a demanda base muda, THE variante SHALL receber a mudança sem edição manual, e o `npm run validate` SHALL falhar se um delta apontar para um item que não existe mais.
- THE variante SHALL NOT tirar um passo marcado como `indispensavel`.
- WHEN um delta remove um artefato, THE `npm run validate` SHALL falhar se um passo que continua no fluxo ainda precisar dele.

### Combinações

- THE demanda SHALL declarar quais eixos e opções aceita.
- THE pessoa SHALL poder deixar um eixo sem resposta, e um eixo sem resposta SHALL NOT mudar o fluxo.
- THE eixo SHALL dizer se aceita uma opção ou várias (por exemplo, Front e Mobile na mesma demanda).
- THE resultado SHALL ser o mesmo em qualquer ordem de escolha.
- THE `npm run validate` SHALL comparar os deltas dois a dois e listar os que tocam o mesmo item.
- THE testes SHALL cobrir cada opção sozinha, todos os pares de opções e os perfis de exemplo de cada demanda, e conferir que o fluxo vai do início ao fim.

### Sobreposição e conflito

Dois deltas que tocam o mesmo item estão em um destes casos:

| Caso | Exemplo | O que acontece |
|---|---|---|
| Soma | Duas variantes pedem técnicas diferentes no mesmo passo | Entram as duas, com a origem de cada uma |
| Repetição | Duas variantes pedem o mesmo artefato | Entra uma vez, com as duas origens |
| Conflito com regra | Uma remove o passo e a outra depende dele | Vale a regra declarada, e a página explica |
| Conflito sem regra | Duas variantes dão papéis diferentes a quem decide | A página mostra as duas opções e a pessoa decide |

- THE regra SHALL seguir uma ordem geral: um passo `indispensavel` sempre fica, e quem precisa de um passo vence quem o dispensa.
- WHEN duas variantes se sobrepõem, THE página SHALL marcar o item no diagrama e na lista, com as variantes envolvidas, o caso e o resultado.
- THE `npm run validate` SHALL falhar se um conflito não tiver regra nem estiver marcado como decisão da pessoa.

### Simulação

- THE página da demanda SHALL deixar a pessoa escolher uma opção por eixo e ver o fluxo resultante.
- THE página SHALL mostrar o que mudou em relação à base, com o motivo: o que entrou, o que saiu e o que mudou.
- THE página SHALL mostrar de qual variante veio cada mudança.
- THE página SHALL deixar comparar duas combinações da mesma demanda.
- THE simulação SHALL funcionar nos diagramas 2D atuais, sem depender da entrega 2.
- THE `guide_demand` do sek-mcp SHALL aceitar as mesmas opções e entregar o mesmo fluxo resultante que o site mostra.

### Tela da demanda

**Menu lateral**

- THE página SHALL ter um menu à direita do diagrama com duas partes: contexto e variantes.
- THE menu SHALL mostrar três eixos no começo e os demais num "Mais eixos", e SHALL listar no topo as opções escolhidas, cada uma removível com um clique.
- THE menu SHALL substituir a seção "O que cabe no seu contexto", mantendo motivo, risco, recomendação e fonte de cada passo dispensável.
- THE menu SHALL poder ser recolhido, para o diagrama ocupar a largura toda.
- WHEN a tela é estreita, THE menu SHALL abrir por um botão, como um painel que sobe de baixo, sem cobrir o diagrama por padrão.

**Contagem por etapa**

- THE visão do diagrama e a visão em texto SHALL mostrar em cada etapa quantos itens entraram, saíram e mudaram com a seleção atual.
- THE contagem SHALL separar o que veio das variantes do que o contexto permite dispensar.
- THE contagem SHALL mostrar só o sinal e o número (por exemplo, +2 e −1), sem depender da cor, e SHALL ter o texto completo para leitor de tela.
- WHEN a pessoa abre a etapa, THE página SHALL mostrar passo a passo o que mudou e qual variante causou.
- WHEN nada está selecionado, THE página SHALL mostrar o fluxo base, sem contagem nem marca.

**Link compartilhável**

- THE endereço da página SHALL guardar contexto, variantes, aba e visão, no mesmo fragmento que a página já usa.
- THE página SHALL ter um botão "Copiar link", que confirma a cópia.
- WHEN alguém abre o link, THE página SHALL mostrar a mesma configuração, sem depender de nada salvo no navegador.
- WHEN o link traz uma opção que não existe mais, THE página SHALL ignorar só essa opção e avisar.
- THE link SHALL NOT levar a composição do time (pessoas e competências), que fica só no navegador.

**Fluidez e limpeza**

- WHEN a pessoa muda uma opção, THE diagrama, a contagem e o texto SHALL mudar juntos, sem recarregar a página nem perder aba, zoom ou posição.
- THE mudança SHALL ter uma transição curta, que não acontece para quem pede menos movimento.
- THE página SHALL mostrar primeiro o diagrama e o menu, e o resto sob demanda.
- WHEN não há JavaScript, THE página SHALL continuar listando as regras em texto.

### Modelo de trabalho nos dois sentidos

- WHEN a pessoa informa o modelo de trabalho (método, cadência, quantidade de pessoas, papéis e competências), THE guia SHALL adequar a demanda a ele: ritos, divisão das tarefas, tamanho das entregas e quem faz, aprova e apoia.
- WHEN o modelo informado não cobre um papel ou uma competência que a demanda exige, THE guia SHALL mostrar a lacuna, o risco e as saídas: agente, capacitação, contratação, parceiro ou redução de escopo.
- WHEN a pessoa não informa o modelo, THE guia SHALL sugerir um a partir da demanda e do contexto, com pelo menos uma alternativa e o motivo de cada uma.
- THE sugestão SHALL poder combinar pessoas e agentes, e SHALL dizer que papéis continuam humanos.
- THE sugestão SHALL levar à demanda `formacao_de_time` quando o caminho for montar ou aumentar um time.
- THE guia SHALL apresentar a sugestão como recomendação, com a fonte, e a decisão SHALL continuar sendo do time.
- THE composição do time informada SHALL usar papéis e competências, sem nome nem dado pessoal, e SHALL ficar só no navegador ou na máquina da pessoa.

## Entrega 2: fluxos imersivos em 3D

- THE página da demanda SHALL oferecer o fluxo em 3D ao lado da visão 2D, gerado do mesmo modelo de grafo, sem conteúdo próprio.
- THE visão 2D SHALL continuar completa, com tudo o que oferece sem o 3D.
- THE experiência 3D SHALL permitir abrir um passo, trocar de raia, ver o papel, o caminho mínimo e os passos dispensáveis no contexto.
- WHEN a pessoa troca de variante, THE cena SHALL mostrar o delta: o que entra, o que sai e o que muda.
- THE texto dos passos SHALL aparecer inteiro em qualquer escala de tela.
- WHEN não há WebGL ou JavaScript, ou a pessoa pede menos movimento, THE página SHALL abrir na visão 2D ou em texto.
- THE navegação SHALL funcionar por teclado e ter alternativa em texto para leitor de tela.
- THE peso e a fluidez SHALL ter um orçamento medido, inclusive no celular, e o 3D SHALL ser carregado só quando a pessoa pedir.

## Em aberto para a segunda parte

1. **`estrutura_do_time` perde os valores de agentes?** Recomendação: sim, numa etapa própria, traduzindo o perfil já salvo no sek-mcp.

## Próximos passos

1. [x] Análise ampla da feature: [analise-feature.md](analise-feature.md).
2. [x] Revisão da análise pelo dono: eixos iniciais e conflitos.
3. [x] Revisão do protótipo da tela pelo dono (aprovado) e [levantamento das variáveis](levantamento-variaveis.md).
4. [x] Modelo de trabalho no papel: os dois sentidos, com um time Scrum informado e com uma demanda sem time. [Exercício](modelo-de-trabalho.md).
5. [x] Primeira parte da entrega 1: menu lateral e link. [Design](design.md) e [tarefas](tasks.md).
6. [x] Segunda parte da entrega 1: variantes, com a feature. [Design](design-variantes.md) e [tarefas](tasks.md) aprovados. As demais demandas repetem a análise depois, começando por bug.
7. [x] Entrega 2: [design](design-3d.md), revisado pelo dono no navegador e publicado na 2.19.0.

## Specs ligadas

- `passos-por-contexto`: regras de dispensa e passos indispensáveis.
- `renderizador-de-diagramas`: segue o próprio caminho para internalizar o componente 2D.
- `experiencia-ecossistema-3d`: Three.js no site e alternativa sem WebGL.
- `experiencia-fluxos-catalogo` e `fluxo-de-demanda`: experiência atual das páginas de demanda.
