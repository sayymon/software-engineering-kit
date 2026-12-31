# Lacunas do iniciante

Estado: rascunho.

Escrita em 2026-12-04 pelo agente Dev, no lugar do dev júnior da avaliação holística por papel (`docs/registros/reviews/avaliacao-holistica-por-papel.md`, linha "Iniciante" das lacunas e "Caminho para iniciante" em "Frente às referências"). O iniciante é persona, não papel: não entra em `papeis.yaml` nem no RACI (`.kiro/steering/product.md`). A porta de entrada, o cartão "Estou começando" e a página `/comece/` são da spec `experiencia-por-papel`. Os termos (RACI, raia, gate, playbook) são da spec `glossario-de-engenharia`. Aqui fica o conteúdo que a porta e a trilha mostram.

## O que a pessoa sentiu

Cheguei sabendo programar um pouco e querendo saber por onde começar. A Home me mostrou fluxos de 78 a 85 nós, com raia, gate e RACI sem explicação. Procurei Git, HTTP e SQL e não achei nota de nenhum. Os guias que achei (configurar Git, escrever testes, investigar bug) partem de um time pronto, com integração contínua e política da organização, e são desenhados em raias, como os fluxos. Não há uma ordem para estudar nem um jeito de saber que terminei uma etapa. As referências que eu já usava (um roadmap por papel, a documentação de referência da web, um curso gratuito com exercícios) dão ordem e prática. O kit dá o mapa do trabalho, mas não o caminho até ele.

## Situação medida (2026-12-04, `main` em 51a58e45)

- `content/pt-BR/journeys/competencia_fundamentos.yaml` lista 9 itens (lógica, estruturas de dados e algoritmos, SOLID e clean code, testes, Git, SQL e modelagem, HTTP e APIs, segurança básica, depuração sistemática) como texto. O campo `itens` do esquema `Competencia` (`lib/journeys/schema/jornadas.ts`) só aceita `nome` e `detalhe`, sem link. Nenhuma nota aponta para essa competência.
- As 6 jornadas (`jornada_*.yaml`) têm 10 linhas cada: uma etapa "Foco da jornada" e nenhum item. O esquema `Jornada` já aceita `etapas[].itens` como wikilinks, mas ninguém usa. Nenhuma jornada é para quem está começando: todas têm `perfil: Engenheiro de software`.
- Notas que existem e servem à trilha, todas com `status: rascunho` e `publico: false`:

| Assunto | Nota | Cobre o básico? |
|---|---|---|
| Testes | `fundamentals/testing/teoria_de_testes` (abordagem, 112 linhas), `tec_piramide_de_testes`, `tec_tdd`, guia `escrever_testes` | Teoria sim. O guia parte de uma suíte de time, não do primeiro teste |
| Banco de dados | `fundamentals/databases/modelagem_indices_e_transacoes` (86 linhas) | Modelagem, índices e transações. Não ensina consulta (seleção, junção, agrupamento, nulo, parâmetro) |
| Redes | `fundamentals/networking/fundamentos_de_redes` (90 linhas) | Camadas e transporte. HTTP como protocolo de aplicação (métodos, status, cabeçalhos, cache, idempotência) e o estilo REST não têm nota |
| Controle de versão | guia `configurar_git_github` (698 linhas) | Configura identidade, autenticação e proteção de branch. Não explica commit, branch, merge, rebase e conflito. Não existe nota de ferramenta `git` em `tools/catalog/` (há `github`, `gitlab` e outras) |
| Depuração | guia `investigar_bug`, `tec_reproducao_minima`, `tec_bisect`, caso de uso `depuracao_e_correcao_de_bugs` | Técnicas soltas e um guia em raias. Não há nota do método (sintoma, hipótese, experimento, conclusão) |
| Code review | `tec_code_review`, `tec_revisao_de_pr`, guia `fazer_code_review` | Só o lado de quem revisa. Nada sobre preparar o PR e receber comentários. A técnica `tec_commits_convencionais` existe |
| Design e segurança | `fundamentals/software-design/principios_de_design`, `owasp_top_10_2025`, `seguranca/seguranca_por_design` | Sim, como referência |
| Estruturas de dados e algoritmos | 19 e 47 notas | Sim |

- Os 6 guias da trilha (`configurar_ide`, `configurar_git_github`, `escrever_testes`, `investigar_bug`, `fazer_code_review`, `criar_api`) têm `preRequisitos` escritos para um time ("ambiente de integração contínua que roda a suíte", "política da organização para chaves"), sem link para fundamento.
- 17 certificações têm `nivel: fundamental`. Uma delas é de controle de versão. Nenhuma jornada as cita.

## Requisitos

### IN1. Fundamentos que faltam
- THE kit SHALL ter uma nota `abordagem` para cada assunto da trilha sem nota: controle de versão (commit, histórico, branch, merge, rebase, conflito, tag), HTTP e REST (método, status, cabeçalho, corpo, cache, idempotência, recurso, contrato), consultas SQL (seleção, filtro, junção, agrupamento, nulo, ordenação, paginação, consulta parametrizada) e depuração sistemática (sintoma, reprodução, hipótese, experimento, conclusão, regressão).
- THE notas SHALL seguir a regra de conteúdo abstrato: sem ferramenta, empresa nem versão. SQL e HTTP são nomeados como linguagem e protocolo, sem versão de produto. A nota de controle de versão não nomeia a ferramenta.
- THE nota de consultas SQL SHALL mostrar a consulta parametrizada como forma padrão e explicar a injeção de SQL como o risco de montar a consulta com texto de quem usa.
- THE cada nota SHALL ter as seções "O mínimo para começar" (até 7 itens), "Erros comuns" e "Pratique" (decisão IN-4), além de `quando_usar`, `quando_evitar`, `exemplo` e fonte lida com data ou "não verificado".
- THE cada nota SHALL apontar para as técnicas que já existem (`tec_reproducao_minima`, `tec_bisect`, `tec_teste_regressao`, `tec_estrategia_de_branches`, `tec_commits_convencionais`), sem copiar o conteúdo delas.

### IN2. A ferramenta de controle de versão como nota concreta
- THE catálogo SHALL ter a nota de ferramenta `git`, que aponta para a nota abstrata de controle de versão e traz no corpo os comandos do dia a dia, ligados aos conceitos (decisão IN-1).
- THE nota SHALL nascer com plano em `content/data/precos` (licença livre lida por `npm run precos:licencas`) ou com o motivo em `tools/precos/sem-plano.json`.
- THE notas `github`, `gitlab` e o guia `configurar_git_github` SHALL apontar para `git`.

### IN3. Trilha de primeiros passos
- THE kit SHALL ter a jornada `jornada_primeiros_passos`, com etapas em ordem e `itens` ligados a notas que existem. Proposta de etapas:
  1. Ambiente de trabalho: `configurar_ide`, `configurar_git_github`, controle de versão, `git`.
  2. Código legível: `principios_de_design`, `analise_estatica_e_formatacao`.
  3. Testes: `teoria_de_testes`, `tec_piramide_de_testes`, `tec_tdd`, `escrever_testes`.
  4. HTTP e APIs: HTTP e REST, `fundamentos_de_redes`, `criar_api`, `integrar_api_terceiros`.
  5. Dados: consultas SQL, `modelagem_indices_e_transacoes`.
  6. Depurar: depuração sistemática, `tec_reproducao_minima`, `tec_bisect`, `investigar_bug`.
  7. Mudança revisada: pull request (nota do glossário), `tec_commits_convencionais`, preparar o PR (IN5), `tec_code_review`, `fazer_code_review`.
  8. Segurança básica: `owasp_top_10_2025`, `seguranca_por_design`, `proteger_codigo_dependencias_segredos`.
  9. A primeira demanda: o fluxo `bug`, com a lente de Dev e o caminho mínimo da `experiencia-por-papel`.
- THE cada etapa SHALL dizer, em até 4 itens verificáveis, como a pessoa sabe que terminou (decisão IN-3). Exemplo da etapa 7: "abri um PR de uma mudança só, com descrição e teste, e respondi a cada comentário".
- THE jornada SHALL citar em `certificacoes` só as certificações de nível fundamental que comprovam algo da trilha, sem recomendar compra.
- THE jornada SHALL apontar para a competência `competencia_fundamentos` no nível `fundamental` (D21), e SHALL ser a trilha, em ordem e com critério de saída, que a página `/comece/` mostra (decisão IN-2). A competência continua sendo o mapa do que se sabe em cada nível.
- THE competência SHALL ser tratada como competência, nunca como "fonte": "fonte" fica só para origem de informação (D21).

### IN4. A competência aponta para as notas
- THE item de `competencia_fundamentos` SHALL poder ter `nota` (wikilink), e cada um dos 9 itens SHALL apontar para a nota que o cobre.
- THE esquema `Competencia` SHALL aceitar `itens[].nota` opcional, e o render das Jornadas SHALL mostrar o item como link quando houver.
- THE checklist por nível SHALL ler o campo `niveis`, que a competência já tem como tipo existente (D21). Esta área só preenche o nível `fundamental`.
- WHEN um item não tem nota (lógica e resolução de problemas, hoje) THE item SHALL ficar sem link e entrar na lista de lacunas, sem link quebrado.

### IN5. Preparar o PR e receber review
- THE catálogo SHALL ter a técnica `tec_preparar_pull_request`, do lado de quem abre: mudança pequena e de um assunto, descrição com o porquê e como validar, teste junto, revisão própria do diff antes de pedir, resposta a cada comentário, e quando conversar ao vivo.
- THE técnica SHALL ter `como_aplicar`, `resultado_esperado` e o checklist do esquema que a área Tech Lead propõe (TL1), e SHALL apontar para `tec_code_review` sem repetir o lado de quem revisa.
- THE guia `fazer_code_review` SHALL ganhar a etapa de quem abre o PR, ligada à técnica.

### IN6. Guias da trilha legíveis para quem começa
- THE 6 guias da trilha SHALL ter, em `preRequisitos`, o conhecimento necessário com link para a nota de fundamento, separado do que o time precisa ter pronto.
- THE cada guia da trilha SHALL ter no corpo uma seção curta "Se é a primeira vez", com o menor caminho para quem trabalha sozinho num repositório de estudo, antes das raias.
- THE guias SHALL entrar no topo da fila da revisão editorial (frente 5 da avaliação) para sair de `rascunho` antes da página `/comece/` ir ao ar.

### IN7. Regras comuns
- THE ids novos SHALL entrar em `content/ids.lock.json` por `npm run ids:lock`.
- THE notas novas SHALL ter overlay `en` de `nome` e `descricao`, porque a trilha aparece nos dois idiomas.
- THE cada grupo de tarefas SHALL entrar com `npm run validate` (inclusive `nivel` e `estilo`), a suíte completa, o build e o smoke verdes.

## Desenho

- Pastas: controle de versão em `content/pt-BR/fundamentals/version-control/controle_de_versao.md` (pasta nova, entra no `hub_fundamentals`); HTTP e REST em `fundamentals/networking/http_e_rest.md`; consultas SQL em `fundamentals/databases/consultas_sql.md`; depuração em `fundamentals/code-quality/depuracao_sistematica.md`. Ids conferidos contra o lock na tarefa IN-a.
- `git` em `content/pt-BR/tools/catalog/git.md`, com `categorias: [[controle_versao_colaboracao]]`, `casosDeUso` e o link para a nota abstrata.
- Esquemas, mudanças opcionais e só por acréscimo: `itens[].nota` em `Competencia` e `etapas[].pronto_quando` (lista de texto) em `Jornada`, ambos em `lib/journeys/schema/jornadas.ts`, com os JSON Schemas regerados. `pronto_quando` entra em `JORNADA_TRANSLATABLE` pelo campo `etapas`, que já é traduzível.
- A seção "Pratique" das notas abstratas descreve o exercício sem ferramenta ("crie dois ramos que mudam a mesma linha e resolva o conflito"). O passo a passo com comandos fica na nota `git` e nos guias.
- Fontes candidatas, a ler e datar na escrita: a documentação de referência da web para HTTP, o livro aberto de controle de versão da comunidade da ferramenta (na nota `git`), o capítulo de solução de problemas do livro de SRE (já usado em `investigar_bug`) e as práticas de revisão de código publicadas por grandes times de engenharia. O que não for lido fica "não verificado".
- O conteúdo da página `/comece/` (ordem dos blocos, cartões) é da `experiencia-por-papel`. Esta área entrega a jornada, as notas e a competência ligadas.

## Decisões para o dono

- **IN-1. Onde mora Git.** Decidido em 2026-12-05: opção A (lote aprovado, D19), com revisão no PR.
  - A. Nota abstrata "Controle de versão" e nota de ferramenta `git`, que aponta para ela.
  - B. Só o guia `configurar_git_github`, ampliado com os conceitos.
  - Recomendação: A. Respeita a regra de conteúdo agnóstico, e o guia continua sendo sobre configurar. B mistura conceito e configuração num guia de 698 linhas.
- **IN-2. Origem da trilha.** Decidido em 2026-12-05: D21, opção A com ajuste. A trilha é a jornada `jornada_primeiros_passos`, que aponta para `competencia_fundamentos` no nível `fundamental`; a competência é tipo existente, com `niveis`, e o checklist por nível usa esse campo. O texto "continua sendo o mapa" da opção A vale como está, e o design da `experiencia-por-papel` lê a jornada e a competência no nível `fundamental`.
  - A. A jornada nova `jornada_primeiros_passos`, em ordem e com critério de saída. A competência ganha links, mas continua sendo o mapa.
  - B. A competência `competencia_fundamentos`, com os itens ligados, como o design da `experiencia-por-papel` (seção 8) prevê hoje.
  - Recomendação: A. A competência é um mapa sem ordem nem critério de saída, e a jornada já tem etapas com wikilinks no esquema. Se o dono aceitar, o design da `experiencia-por-papel` passa a ler a jornada.
- **IN-3. Critério de saída por etapa.** Decidido em 2026-12-05: opção A, aceita como direção (D19, grupo com recomendação e sem conflito). Muda o esquema `Jornada`: sinalizar no PR.
  - A. Campo `pronto_quando` na etapa da jornada.
  - B. Texto livre na `descricao` da etapa.
  - Recomendação: A. Vira lista verificável na interface e serve às outras jornadas quando forem preenchidas.
- **IN-4. Prática dentro do kit.** Decidido em 2026-12-05: opção A, com B como complemento, aceita como direção (D19, grupo com recomendação e sem conflito). Seção nova visível nas notas: sinalizar no PR.
  - A. Seção "Pratique" com um exercício curto em cada nota da trilha.
  - B. Só apontar para cursos e exercícios externos, como fonte.
  - Recomendação: A, com B como complemento. A prática foi o que mais faltou na comparação com as referências de iniciante, e um exercício curto não exige plataforma.

## Tarefas

- [x] IN-a. Decisões IN-1 a IN-4 respondidas em 2026-12-05 (D19 e D21). Ids propostos conferidos no `content/ids.lock.json`. _Requirements IN1 a IN4_
- [x] IN-b. Esquemas: `itens[].nota` em `Competencia` e `etapas[].pronto_quando` em `Jornada`, com teste da área `journeys` e JSON Schema regerado. _Requirements IN3, IN4_
- [x] IN-c. Notas `controle_de_versao` e `git` (com plano por `precos:licencas` ou motivo em `sem-plano.json`), links de `github`, `gitlab` e `configurar_git_github`. _Requirements IN1, IN2_
- [x] IN-d. Notas `http_e_rest` e `consultas_sql`, com a consulta parametrizada como padrão. _Requirement IN1_
- [x] IN-e. Nota `depuracao_sistematica`, ligada às técnicas e ao guia `investigar_bug`. _Requirement IN1_
- [x] IN-f. Técnica `tec_preparar_pull_request` e a etapa de quem abre o PR no guia `fazer_code_review`, depois do esquema de checklist da área Tech Lead (TL-b). _Requirement IN5_
- [x] IN-g. `competencia_fundamentos` com `nota` em cada item que tem nota. _Requirement IN4_
- [x] IN-h. Jornada `jornada_primeiros_passos` com as 9 etapas, `pronto_quando`, certificações de nível fundamental e o apontamento para `competencia_fundamentos` no nível `fundamental` (D21). _Requirement IN3_
- [x] IN-i. `preRequisitos` e "Se é a primeira vez" nos 6 guias da trilha; os guias entram na fila da revisão editorial. _Requirement IN6_
- [x] IN-j. Overlay `en` de `nome` e `descricao` das notas novas e da jornada. _Requirement IN7_

Entregue em 2026-12-29. Notas de escrita: a técnica da IN-f entrou com `como_aplicar` e `resultado_esperado`, e o checklist entra quando a área Tech Lead criar o campo (TL-b); a etapa 7 da jornada ainda não aponta para a nota de pull request, que nasce na `glossario-de-engenharia`. O overlay `en` cobre nome, descrição e as etapas da jornada; o corpo das notas segue em português.

IN-b vem antes de IN-g e IN-h. IN-c, IN-d e IN-e vêm antes de IN-h. IN-f espera TL-b. A etapa 7 da jornada usa a nota de pull request da `glossario-de-engenharia` (tarefa 6 dela). A etapa 9 espera o caminho mínimo da `experiencia-por-papel`.

## Fora do escopo

- A página `/comece/`, o cartão "Estou começando" e a lente de papel. Ficam com a `experiencia-por-papel`.
- O glossário e os links de jargão. Ficam com a `glossario-de-engenharia`.
- Preencher as outras 6 jornadas, que hoje têm só a etapa de foco. A jornada de QA está na área QA; as demais ficam para as áreas de cada papel.
- Conteúdo de linguagem de programação específica. A trilha é de fundamentos; a linguagem entra por guia ou stack.
- Níveis acima de avançado (staff e especialista, em algumas empresas principal) e os nomes e a quantidade de níveis do esquema: D21 deixa para a spec de cargos, em conjunto. Esta área cobre só o nível `fundamental`.
- Soft e hard skills como competências por papel: seguem em sincronia com a futura spec de cargos (D21).
- Progresso salvo e marcação de etapa feita. O site continua estático (`docs/produto/prd.md`).
