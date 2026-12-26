# Requirements: experiência por papel

Estado: concluída em 2026-12-26. Aprovada pelo dono em 2026-12-07 (ver "Decisões do dono em 2026-12-07"). Os filtros por contexto (tarefa 15) seguiram para a spec `passos-por-contexto`.

Aberta em 2026-12-04 a partir da avaliação holística por papel (`docs/registros/reviews/avaliacao-holistica-por-papel.md`), problema 1 da tabela "Problemas que se repetem" e item 3 da "Direção do dono". Escrita pelo agente Designer, com a visão de PM e do iniciante.

## Objetivo

O kit responde "como o processo é modelado", e quem chega pergunta "o que eu faço agora". Seis dos treze papéis (Dev, Tech Lead, PM, SRE, Suporte e Designer) disseram que o fluxo mostra o processo inteiro sem dizer onde a pessoa entra.

Esta spec dá ao kit uma lente de papel. A pessoa escolhe o papel uma vez, e o kit passa a mostrar o fluxo, o Catálogo e as Jornadas a partir dele: os passos dela em ordem, as decisões que são dela, as ferramentas que ela usa e o que estudar. Quem está começando ganha uma porta própria.

Nada disso pede conta, backend ou dado pessoal. O papel vive na URL e, se o navegador deixar, no armazenamento local.

## O que existe hoje (verificado em 2026-12-04)

- **Dado de papel já existe e está completo.** Cada nó e cada subtarefa de `api/flows/<id>.json` traz `raci` com R, A, C e I (`lib/flows/api.ts`, `LetrasRaciSchema`). Cada decisão do guia pode ter `papel` (quem decide). Os papéis vêm de `content/guide/catalogos/papeis.yaml` (16 papéis).
- **Ninguém usa esse dado para filtrar.** A página da demanda (`site/src/flows/render/flow.ts`, `ilhaDoDiagrama`) tem só o seletor de demanda (`#flow-demanda`), as abas de view e o resumo da raia (Faz, Aprova, Consulta). O fragmento da URL (`site/src/flows/client/state.ts`) tem `no`, `view`, `exp`, `sub`, `raias`, `persp` e uma chave opaca `f` sem leitor.
- **A página do papel é uma lista de backlinks.** `/pt-BR/flows/papeis/<id>/` mostra descrição, responsabilidades, `Atuação de agente execucao` (valor cru), skills e "Referenciado por": 44 tarefas do QA em ordem alfabética, misturando as 12 demandas, sem letra RACI e sem ordem de execução.
- **O tamanho do problema, por demanda.** Passos em que o papel é R ou A (tarefas mais subtarefas) e decisões que são dele, lidos do build de 2026-12-04:

| Papel | Feature | Bug | Incidente | Segurança | Documentação |
|---|---|---|---|---|---|
| PM | 94 passos, 4 decisões | 24, 2 | 15, 1 | 15, 0 | 5, 1 |
| Dev | 55, 0 | 63, 1 | 24, 0 | 33, 0 | 11, 0 |
| QA | 63, 0 | 50, 6 | 0, 0 | 15, 0 | 2, 0 |
| SRE | 44, 1 | 40, 0 | 69, 14 | 27, 0 | 0, 0 |
| Designer | 10, 0 | 2, 0 | 0, 0 | 0, 0 | 0, 0 |
| RTE | 0 em todas as demandas (só aparece nos ritos) | | | | |

  O diagrama da feature tem 219 nós (72 tarefas). A lente de papel corta para 25 a 32 tarefas, e mesmo assim o PM na feature continua com 94 passos: só a lente não basta, e por isso entra o caminho mínimo (requisito 4).
- **Catálogo.** A faceta `papeis` existe (`lib/catalog/facets/declaradas.ts`), mas só as 33 skills a preenchem. Nenhuma das 605 ferramentas tem papel. A faceta `faixaPreco` é calculada pela API do catálogo (`site/src/catalog/render/catalog-api.ts`), o que mostra o caminho para uma faceta derivada.
- **Correlação ferramenta, caso de uso e papel, derivável hoje.** Os fluxos citam 34 categorias de fluxo (`cf_*`), cada uma ligada a uma categoria do Catálogo (`catalogo`) e a ferramentas diretas (`ferramentas`). Cruzando com o RACI do passo que cita a categoria: 163 das 605 ferramentas ganham papel (158 pela categoria, 88 diretas) e 55 dos 131 casos de uso. Ficam sem papel 442 ferramentas e 141 das 175 categorias de ferramenta, que nenhum passo cita.
- **Jornadas.** São 6 jornadas e 4 competências em `content/pt-BR/journeys/`, todas com `publico: false`. As jornadas têm 10 linhas cada e um `perfil` em texto livre ("Engenheiro de software"). Nenhuma tem papel. As 45 certificações têm `paraQuem` em texto livre.
- **Iniciante.** Não há porta. A competência `competencia_fundamentos` lista Git, HTTP, SQL, testes e depuração como texto, sem link. Não existem notas de fundamento para Git, HTTP nem SQL (conferido no `content/ids.lock.json`). Existem `configurar_git_github` (guia), `fazer_code_review` e `depuracao_e_correcao_de_bugs`.

## Requisitos

### 1. Escolher o papel e lembrar dele
- THE kit SHALL oferecer a escolha do papel em quatro lugares: a Home, a página da demanda (ao lado do seletor de demanda), o Catálogo e as Jornadas. Em todos, o controle SHALL ser um `<select>` nativo com rótulo visível "Papel" e a opção "Todos os papéis", que desliga a lente.
- THE papel escolhido SHALL ir para a URL como `papel=<id do guia>` (por exemplo `#papel=qa`), para que um link copiado reproduza a mesma visão.
- WHEN o navegador permitir, THE kit SHALL guardar o papel no armazenamento local, com chave de nome próprio, no mesmo padrão da perspectiva (`site/src/flows/client/perspectiva.ts`). A precedência SHALL ser: papel válido na URL, depois o guardado, depois nenhum. Um papel desconhecido na URL SHALL valer como nenhum.
- WHEN a pessoa troca de demanda no seletor, THE papel SHALL continuar escolhido.
- THE lente ativa SHALL ser visível em toda página onde vale, com o nome do papel e um jeito de desligá-la num clique.
- THE kit SHALL funcionar sem conta e sem backend, e nenhum dado sobre a escolha SHALL sair do navegador.

### 2. Página do papel como ponto de partida
- THE página `/flows/papeis/<id>/` SHALL deixar de ser uma lista de backlinks e passar a responder "o que eu faço", nesta ordem: o que o papel faz (descrição e responsabilidades), meus passos por demanda, decisões que são minhas, o que recebo e o que entrego, ferramentas que uso, técnicas, skills, o que estudar (jornadas, competências e certificações) e ritos de que participo.
- THE seção "meus passos por demanda" SHALL listar, por demanda na ordem do guia (`ordem_das_demandas`), as tarefas em que o papel é R ou A, em ordem de execução (requisito 3.4), com a letra (Faz ou Aprova) e o link para o passo no fluxo já com a lente (`/flows/<demanda>/#papel=<id>&no=<id do passo>`). Demandas sem passo do papel SHALL aparecer numa linha só, "sem passos seus", e não como seção vazia.
- THE página SHALL funcionar sem JavaScript e ser imprimível em lista linear (folha de estilo de impressão), porque é também a versão sem diagrama dos passos.
- THE "Referenciado por" atual SHALL continuar na página, recolhido e no fim.
- THE campo `atuacao_de_agente` SHALL aparecer com rótulo legível ("Agente executa", "Agente apoia", "Só pessoas"), nunca com o valor cru.
- THE papel sem passo em nenhuma demanda (hoje o RTE) SHALL ter a página com o texto que diz onde ele atua (ritos), sem lista vazia.

### 3. Lente de papel no fluxo da demanda
- WHEN um papel está escolhido na página da demanda, THE diagrama SHALL destacar os nós em que o papel é R ou A e esmaecer os demais. Nó em que o papel só é C ou I SHALL ter marca própria, diferente de R e A e de "fora do papel".
- THE destaque SHALL usar forma e texto além da cor: uma letra (R, A) junto ao nó e um nome acessível que diz "você faz" ou "você aprova".
- WHEN a lente está ativa, THE legenda do diagrama SHALL explicar cada marca por extenso: R é "você faz", A é "você aprova", a marca de consultado ou informado e o nó esmaecido, que não é com a pessoa. (Pedido do dono em 2026-12-07.)
- THE abas de raia SHALL mostrar quantos passos do papel cada raia tem. THE resumo da raia (Faz, Aprova, Consulta) SHALL marcar o papel escolhido.
- THE página SHALL ganhar a vista "Meus passos": uma lista ordenada (`<ol>`) das tarefas do papel, agrupada por raia na ordem em que a orquestração chama as raias e, dentro da raia, pela ordem do nó no grafo. Cada item SHALL trazer a raia, o passo, a letra, a condição quando houver (`quando`), o que recebe e o que entrega, e dois botões: abrir o painel do passo e mostrar no diagrama.
- THE vista "Meus passos" SHALL listar também as decisões cujo `papel` é o escolhido, como "Você decide", na posição em que acontecem.
- THE vista "Meus passos" SHALL ter estado na URL e entrar no histórico, como as views de hoje (Voltar desfaz).
- THE perspectiva Texto SHALL seguir a mesma lente: os passos do papel marcados em texto.
- THE painel da tarefa (modal) SHALL marcar, na seção de papéis, a linha do papel escolhido.
- WHEN o papel não tem passo na demanda aberta, THE página SHALL dizer isso e sugerir as demandas em que ele tem passos, com o número de cada uma.

### 4. Caminho mínimo
- THE kit SHALL oferecer, por demanda, o caminho mínimo: os passos sem os quais a demanda não chega ao desfecho principal, sem os ramos condicionais e de exceção.
- THE caminho mínimo SHALL vir do guia, não de uma heurística escondida no site. O campo e a regra de derivação ficam para a decisão do dono (seção "Decisões para o dono", item 3).
- WHEN o caminho mínimo e um papel estão escolhidos juntos, THE "Meus passos" SHALL mostrar a interseção dos dois.
- THE check do `npm run validate` SHALL falhar quando o caminho mínimo de uma demanda citar um nó que não existe ou não ligar o início ao desfecho principal.

### 5. Lente de papel no Catálogo
- THE Catálogo SHALL ter o seletor de papel na barra principal, ao lado da busca. Ele SHALL ser um atalho da faceta `papeis`, sem criar um terceiro sistema de filtro.
- THE API do catálogo SHALL calcular `papeis` para ferramentas, categorias, casos de uso e técnicas a partir dos fluxos, como já calcula `faixaPreco` (regra no requisito 6). As skills SHALL manter o `papeis` declarado na nota.
- WHEN um papel está escolhido, THE lista SHALL mostrar primeiro um grupo "Usadas nos seus passos", ordenado pelo número de passos do papel que citam o item, e depois o resto filtrado pela faceta.
- THE cartão e o detalhe da ferramenta SHALL mostrar "Usada por" (papéis) e "Para" (casos de uso), cada papel com o motivo: em qual passo de qual demanda, por qual categoria.
- THE página do caso de uso SHALL listar os papéis que o têm e as ferramentas que o atendem, agrupadas pelo papel quando houver.

### 6. Correlação ferramenta, caso de uso e papel
- THE correlação SHALL ser derivada no build e nunca declarada à mão na nota da ferramenta: papel de um item é o conjunto dos papéis R ou A dos nós e subtarefas que citam o item. Para ferramenta, "citar" é estar em `ferramentas` de uma categoria de fluxo do passo ou ter na nota uma categoria que o passo cita (pelo `catalogo` da categoria de fluxo). Para caso de uso e categoria, é ter uma categoria citada. Para técnica, é estar em `tecnicas` do passo.
- THE derivação SHALL guardar o motivo (demanda, passo, categoria) para que o site mostre por que uma ferramenta é de um papel.
- THE ids SHALL seguir uma regra só: a URL usa o id do guia (`seguranca`), e a faceta do catálogo usa o id da entidade (`seguranca_papel`, regra de `lib/flows/guide/entities.ts`). A conversão SHALL existir em um lugar só.
- THE `npm run relatorio:fluxos` SHALL ganhar uma seção de lacunas da correlação: categorias do Catálogo que nenhum passo cita, ferramentas sem papel derivado e casos de uso de engenharia sem papel. A seção só informa. Nada falha por ela.
- THE casos de uso fora da engenharia (por exemplo os de pessoa física e de comércio) SHALL ficar sem papel, e isso não é lacuna.

### 7. Lente de papel nas Jornadas
- THE schemas de jornada e de certificação (`lib/journeys/schema/jornadas.ts`) SHALL ganhar o campo opcional `papeis` (wikilinks para notas de papel). O `perfil` em texto livre SHALL sair da jornada depois da migração.
- THE ilha das Jornadas SHALL ter o seletor de papel. Com um papel escolhido, ela SHALL mostrar o que é do papel e, separado, o que vale para todos (itens sem `papeis`, como fundamentos e soft skills).
- THE página do papel SHALL listar as jornadas, competências e certificações do papel (requisito 2).
- THE 6 jornadas e as 45 certificações que existem SHALL receber `papeis` numa passada editorial. Certificação sem papel claro fica sem o campo, e nada é inventado.

### 8. Porta do iniciante
- THE Home SHALL ter, na primeira cena, a pergunta "Qual é o seu papel?" com um cartão por papel que tem passos e um cartão "Estou começando". Cada cartão de papel SHALL levar à página do papel.
- THE cartão "Estou começando" SHALL levar a uma página de entrada que mostra, nesta ordem: o kit em cinco termos (demanda, raia, tarefa, papel, artefato), cada um com link para a nota que o define; uma demanda pequena para percorrer primeiro, já com a lente de Dev e o caminho mínimo; a trilha de fundamentos; e as páginas de papel para escolher depois.
- THE iniciante SHALL ser tratado como persona, não como papel: ele não entra em `papeis.yaml` e não aparece no RACI (`.kiro/steering/product.md`, "Persona e papel são conceitos diferentes").
- THE trilha de fundamentos SHALL apontar para notas que existem. Item sem nota (hoje Git, HTTP e SQL) SHALL aparecer como lacuna visível, sem link quebrado, e virar issue com o rótulo `lacuna`.

### 9. Acessibilidade
- THE lente SHALL cumprir a WCAG 2.2 nível AA. Em especial: nada é comunicado só por cor (1.4.1); o texto de um nó esmaecido mantém contraste de 4,5:1 e a borda, de 3:1 (1.4.3 e 1.4.11), porque o nó esmaecido continua clicável; a mudança de lente é anunciada numa região viva ("Foco em QA: 25 passos nesta demanda") (4.1.3); a ordem de foco segue a ordem da lista (2.4.3).
- THE vista "Meus passos" SHALL ser a alternativa acessível do diagrama com lente, navegável só por teclado e legível por leitor de tela.
- THE lente SHALL respeitar `prefers-reduced-motion`: trocar o papel não anima o diagrama.
- WHEN a tela tem até 48rem de largura e um papel está escolhido, THE página da demanda SHALL abrir a vista "Meus passos" antes do diagrama, porque o diagrama abre a 25% de escala no celular (avaliação, "Defeitos concretos").
- THE paleta da marca de papel SHALL ser distinguível nos três tipos de daltonismo mais comuns, conferida com simulação.

### 10. Medição
- THE spec SHALL medir, antes da primeira mudança e depois da última, quantas interações separam a Home da lista ordenada dos passos de um papel numa demanda, e quantos nós a pessoa vê até achar o primeiro passo dela. Os casos são: Dev no bug, QA na feature, SRE no incidente e PM na feature.
- THE medição SHALL rodar no projeto de medição do Playwright (`KIT_MEDIR=1`, lista `MEDICAO` em `tests/areas.ts`) e gravar o resultado em `docs/registros/spikes/papel/`.
- THE meta SHALL ser chegar à lista ordenada em até 2 interações a partir da Home. Hoje a lista ordenada não existe: o mais perto são 3 cliques (Home, Fluxos, Papéis, papel) até uma lista alfabética de todas as demandas.

### 11. Regras comuns
- THE textos novos SHALL existir em pt-BR e em en (`site/src/common/i18n/`).
- THE contrato da API SHALL mudar só por acréscimo: valores novos em `facetas.papeis` do `catalog.json` e campos opcionais. Nenhuma versão nova de endpoint.
- THE cada grupo de tarefas SHALL entrar com `npm run validate`, a suíte completa, o smoke e a área de navegador afetada verdes.
- THE `docs/produto/mapa-do-site.md` SHALL registrar a página de entrada do iniciante e o novo papel da página do papel.

## Decisões para o dono

1. **Onde mora a experiência do papel.** (a) Enriquecer a página que existe, `/flows/papeis/<id>/`. (b) Criar uma área nova `/papeis/<id>/` no menu global. **Recomendo (a):** a rota e os ids já existem, o fluxo já aponta para ela e nada quebra. O menu ganha só um link para o índice dos papéis.
2. **Lembrar o papel.** (a) Só na URL. (b) URL e armazenamento local, com a URL vencendo. **Recomendo (b):** é o mesmo padrão da perspectiva, o papel muda pouco na vida da pessoa e a URL continua mandando quando um link é compartilhado.
3. **De onde vem o caminho mínimo.** (a) Declarado no guia: cada demanda marca o desfecho principal (um `fim` da orquestradora, por exemplo `bug_orq_e4` "Bug corrigido, verificado e fechado"), e o caminho é derivado como o trajeto do início até ele, sem subtarefas com `quando`. (b) Declarado nó a nó (`essencial: true`). (c) Heurística no site, sem dado novo. **Recomendo (a):** um campo por demanda, o resto derivado e conferido pelo `validate`. (b) custa centenas de marcações, e (c) esconde uma decisão editorial no código.
4. **Papel na Home: antes ou depois dos fluxos.** (a) A pergunta do papel abre a Home, antes da cena dos fluxos. (b) Ela fica depois dos fluxos, como atalho. **Recomendo (a):** a avaliação mostra que quem chega não sabe por onde entrar, e o papel é a resposta mais curta. A cena 3D segue logo abaixo.
5. **Quais papéis aparecem no seletor.** (a) Todos os 16. (b) Só os que têm ao menos um passo R ou A na demanda aberta, com os demais num grupo "Só consultado ou informado". **Recomendo (b)** no fluxo e (a) na Home e no Catálogo.
6. **Lugar do iniciante.** (a) Página nova `/comece/`. (b) Seção da Home. **Recomendo (a)**, com o cartão na Home apontando para ela: a página precisa de espaço e de URL própria para ser compartilhada.
7. **Ferramenta fora de qualquer passo.** (a) Fica sem papel até um passo citar a categoria dela. (b) A nota pode declarar `papeis` à mão. **Recomendo (a):** o papel derivado sempre tem motivo auditável. As 442 ferramentas sem papel viram lista no relatório e entram na spec de lacunas por papel.

## Decisões do dono incorporadas em 2026-12-05

Fonte: `docs/registros/decisoes-do-dono-2026-12-05.md`. Os sete itens de "Decisões para o dono" acima guardam as opções e as recomendações originais; o que mudou está aqui.

- **Público (D1, decidido em 2026-12-05).** Engenheiros de software primeiro. Quem constrói com IA (vibe coders) vem depois, como caminho até "vibe engineer". A porta do iniciante (requisito 8) segue como persona, e o conteúdo de engenharia manda na ordem do que aparece.
- **Contexto do fluxo (D14, decidido em 2026-12-05).** O filtro da demanda lê `porte`, `ponto_de_partida`, `jurisdicao` e `estrutura_do_time`, além do papel (D4). O eixo `profundidade` deixou de existir e `usa_ia` não é variável: cada tarefa traz as duas formas, manual e com IA (D17). A implementação das variáveis está no PR #152 da sessão novas-demandas (branch `feat/contexto-de-atuacao`, aberto), que relata também `relacao_com_cliente`, `por_contexto` no gateway e a sobreposição de `modelo_de_trabalho` com `estrutura_do_time` (P7). Não verificado por esta sessão: confirmar no PR antes de ligar a interface.
- **Vocabulário de `porte` (D3, P6).** Freelance, startup, pequena, média e grande empresa. Cerca de 650 notas usam outro vocabulário (`pessoa-fisica`, `pequena`, `media`, `grande`); o filtro precisa de um só. **Decidido em 2026-12-05 (D52): A.** Migrar as notas, trocando `pessoa-fisica` por `freelance` (mecânico, PR próprio), e o `validate` passa a exigir o vocabulário da variável. Regra provisória aprovada pelo dono: enquanto nenhuma nota for marcada `startup`, quem escolhe startup vê as notas de `pequena`, até a classificação.
- **P7 (D52): manter `modelo_de_trabalho` e `estrutura_do_time` como eixos separados.** O primeiro diz o que o time faz, o segundo como pessoas e agentes dividem os papéis. A diferença vai nas descrições, e a fronteira é revista na spec de cargos.
- **Experiência (D20, decidido em 2026-12-05).** A imersão da Home é mantida. O catálogo fica mais limpo, com menus laterais (por exemplo "referenciado por") e foco no que é útil a quem lê. Categoria e ferramenta mostram o como fazer (guias). O perfil e as preferências da pessoa decidem o que aparece e o que vem primeiro.
- **Níveis de competência (D21, decidido em 2026-12-05).** A trilha do iniciante é a jornada `jornada_primeiros_passos`, que aponta para `competencia_fundamentos` no nível `fundamental`. A interface lê o campo `niveis` da competência para o checklist por nível. Nomes e quantidade de níveis acima de avançado (staff, depois especialista ou principal) ficam para a spec de cargos. "Fonte" fica só para origem de informação.
- **Seletor de papéis, decisão 5 (D32, decidido em 2026-12-05).** O papel DPO só aparece no seletor quando o `porte` é média ou grande. Nos demais portes as tarefas de privacidade aparecem direto para o engenheiro. O seletor lê os papéis dos dados e não usa constante de total: os "16" e "12" fixos desta spec ficam velhos com D15 e D24 (quatro papéis de escala sem agente e o DPO).
- **Curadoria (D16, D18).** O estado de curadoria aparece como selo, rascunho ou curado. Os selos de recomendação de ferramenta saem da tela por enquanto, então o Catálogo por papel não depende deles.
- **Pergunta do papel na Home, decisão 4 (sem aprovação explícita do dono).** Recomendação do Designer em `docs/registros/visao-conflitos-2026-12-05.md`, ainda para revisão no PR: ler a opção (a) como "dentro da cena 1" (cena de apresentação, HTML estático, sem bloco novo acima das cenas), mantendo as quatro cenas e a rolagem normal, o que respeita a imersão (D20). A redação da decisão 4 acima ("abre a Home, antes da cena dos fluxos") fica como histórico até o dono aceitar. Falta conferir em teste visual que a grade não empurra título e cena 3D para fora da primeira tela.
- **Itens LOTE e itens com recomendação (D19).** Aceitos como direção, com revisão no PR: decisão 3 (caminho mínimo, `desfecho_principal`, também confirmada em C5). As decisões 1, 2, 4, 5, 6 e 7 tinham recomendação e foram classificadas como DONO no levantamento (`docs/registros/lote-de-decisoes-pendentes-2026-12-05.md`); a recomendação da spec vale como direção de trabalho e nada que mude esquema ou o que a pessoa vê é tratado como decidido além do que está acima. Nos 17 itens do levantamento que têm recomendação aceita em bloco, vale o mesmo.

## Decisões do dono em 2026-12-07

Valem sobre o texto anterior desta spec, inclusive sobre o requisito 8 e sobre a recomendação do Designer para a decisão 4.

- **Decisões 1, 2 e 7:** aceitas as recomendações (página do papel em `/flows/papeis/<id>/`; URL e armazenamento local, com a URL vencendo; ferramenta sem passo fica sem papel).
- **Decisão 4:** a Home não ganha grade nem seletor na primeira cena. A pergunta do papel é um popup (requisito 12).
- **Decisão 6:** a porta de quem está começando é uma página pronta, `/comece/`, aceita com a entrada por "Comece por aqui" na seção "Mapas do kit" da Home (requisito 13), sem cartão na primeira cena.

### 12. Popup de primeira visita e preferências
- WHEN a pessoa está na primeira tela do site e não há preferência guardada, THE kit SHALL abrir, cerca de 10 segundos depois, um popup que pergunta o papel.
- THE popup SHALL poder ser fechado e ignorado, sem bloquear a página nem tirar o foco do que a pessoa está fazendo, e fecha com Esc.
- THE popup SHALL aparecer só quando a informação não foi preenchida, ou quando o kit passar a precisar de uma informação nova que ainda não foi respondida.
- THE cabeçalho SHALL ter, ao lado da escolha de idioma, um ícone de engrenagem que abre as preferências de visualização do kit, na Home e nas páginas internas.
- THE preferências SHALL ficar só no navegador. Sem armazenamento disponível, o kit funciona igual e o popup não insiste na mesma visita.
- Premissa do agente, para o dono revisar: fechar o popup conta como resposta "ignorar" e ele não volta sozinho; a engrenagem continua disponível. A primeira versão das preferências tem só o papel.

### 13. Comece por aqui
- THE seção "Mapas do kit" da Home SHALL ter a entrada "Comece por aqui", que leva à página pronta `/comece/` com os blocos do requisito 8.

### 17. "Referenciado por" em tabela, em todas as notas (pedido do dono em 2026-12-08)
- WHEN a nota tem 10 referências ou mais, THE seção SHALL vir recolhida, com tabela de nome, tipo e descrição, filtro por tipo, busca por nome e "Ver mais" de 20 em 20. Abaixo disso, continuam os cartões.
- THE seção SHALL funcionar sem JavaScript (tabela inteira) e empilhar no celular.

### 18. Caminho do topo e tipos de artefato (pedido do dono em 2026-12-08)
- THE caminho do topo de uma nota SHALL ligar a área e a listagem da pasta dela, quando houver.
- THE nota de tipo de artefato SHALL agrupar os relacionados por subtipo.

### 19. Página de Jornadas (pedido do dono em 2026-12-08)
- THE topo SHALL ter só a busca; filtros no botão flutuante "Filtros" à direita e os grupos em "Categorias" à esquerda.
- THE resumo da área e a autoavaliação em caixas SHALL sair; a autoavaliação volta pela spec `autoavaliacao-com-ia-local`.

### 20. IA e o seu papel
- THE página do papel SHALL abrir espaço para a seção "IA e o seu papel", cujo conteúdo e regras são da spec `ia-e-carreira-por-papel`.

### 16. Nome do papel no lugar de "você" (pedido do dono em 2026-12-07)
- THE lente, a legenda, os selos e "Meus passos" SHALL dizer o nome do papel ("Dev faz", "QA aprova") no lugar de "você". Isso substitui o "você faz" dos requisitos 3 e 15.

### 15. Cor por papel, visão em texto e RACI na decisão (pedidos do dono em 2026-12-07)
- WHEN há mais de um papel selecionado, THE nó SHALL ter um selo por papel que participa, com a cor do papel e a letra, sem sigla, até três e depois `+n`. O nome fica na legenda, na dica e no texto para leitor de tela.
- THE perspectiva em texto SHALL receber as mesmas marcas e ser legível sobre o fundo da página.
- THE modal de decisão SHALL mostrar o RACI abaixo das perguntas-chave.

### 14. Seleção por vários papéis, cargo ou área (proposta do dono, aprovada em 2026-12-07)
- THE preferências SHALL poder guardar mais de um papel, um cargo ou uma área inteira (trilha de cargos, como dados, IA ou segurança), e a lente SHALL usar a união dos papéis da seleção.
- THE seleção guardada SHALL ser uma lista de papéis. Cargo e área são atalhos que marcam os papéis, e a pessoa ajusta. O cargo marca os papéis que declara; a área marca os papéis presentes em pelo menos metade dos seus cargos.
- THE URL SHALL continuar reproduzindo a mesma visão, com `papel=` e os ids separados por vírgula (premissa do agente).
- Já pronto: `lib/flows/papel.ts` recebe um conjunto de papéis.

## Fora do escopo

- Conteúdo novo das lacunas por papel (templates de artefato, modo plantão, trilha completa de fundamentos com notas de Git, HTTP e SQL, jornadas por papel além das 6 existentes). Esta spec entrega o mecanismo e mostra as lacunas. O conteúdo fica com a spec das lacunas (frente 9 da avaliação) e com a de artefatos (frente 4).
- Glossário e links de jargão (RACI, gate, playbook). A porta do iniciante usa as notas que a frente 8 criar e, até lá, as que já existem.
- Modo plantão do SRE (checklist sem JS para incidente). A página do papel imprimível cobre parte, mas o modo plantão tem requisitos próprios.
- Tradução do conteúdo do guia para en. Só os textos de interface entram aqui.
- Progresso salvo, marcação de passo feito, conta de usuário.
- Endpoint novo de papel na API e uso pelo servidor MCP.
- A chave opaca `f` do fragmento do fluxo, que não tem leitor. Ela fica como está, e a dívida é registrada se a tarefa 2 confirmar que não tem uso.
