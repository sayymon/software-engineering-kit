# Requirements: referências e concorrentes

Estado: concluída.

Aberta em 2026-12-04 a partir de `docs/registros/reviews/avaliacao-holistica-por-papel.md`, item 1 da "Direção do dono": levantar o diferencial de cada concorrente e referência, avaliar o que trazer para o kit e cadastrar todos no catálogo, como fonte. O levantamento está em `levantamento.md`, nesta pasta.

## Objetivo

Toda referência que o kit usa ou contra a qual se compara vira uma fonte cadastrada uma vez só, com tipo, link, data de consulta e quem a cita. A página da fonte mostra o que ela entrega e onde o kit a usa. As notas, as técnicas e os fluxos apontam para a fonte pelo id, em vez de repetir título e link.

Problema que resolve:

- O catálogo de fontes (`content/guide/catalogos/fontes.yaml`) está vazio, e o tipo `fonte-guia` só aceita livro, artigo e curso.
- As notas repetem a mesma fonte no front matter: o livro `clrs` aparece em 67 notas, cada uma com título, link e data própria. Uma correção de link exige 67 edições.
- As técnicas do guia têm `fonte_ids`, mas não têm a que apontar.
- As referências citadas pelas personas (sites, guias, frameworks, ferramentas) não cabem nos três tipos atuais.

Métrica de sucesso: as 50 referências do levantamento cadastradas, cada uma com pelo menos um item que a cita ou marcada como "comparação" (sem citação ainda); nenhuma fonte duplicada entre o catálogo e o front matter das notas; 0 fontes com data de consulta vencida sem aviso no relatório.

## Requisitos

### 1. Fonte como item do catálogo
- THE kit SHALL ter um catálogo único de fontes em `content/guide/catalogos/fontes.yaml`, com um registro por fonte e id estável travado em `content/ids.lock.json`.
- THE campo `fonte_tipo` SHALL aceitar `livro`, `artigo`, `curso`, `site`, `guia`, `framework`, `norma`, `newsletter`, `ferramenta` e `comparador`. Os três valores atuais SHALL continuar válidos.
- THE registro SHALL ter `id`, `fonte_tipo`, `titulo`, `publicador`, `link` (https), `consultado_em` (data ISO), `acesso` (`livre`, `pago`, `misto` ou "não verificado"), `licenca` (texto ou "não verificado"), `status_revisao` e `proxima_revisao`. `edicao` SHALL ser obrigatório para `livro`, `norma` e `framework` com versão.
- THE registro SHALL poder ter `descricao` (o que a fonte entrega), `diferencial` (o que ela faz melhor que o kit) e `uso_no_kit` (por que o kit a cita). São campos traduzíveis.
- WHEN a fonte é também uma ferramenta do catálogo (por exemplo, a página de status ou o hub de modelos) THE registro SHALL apontar para a nota da ferramenta pelo campo `ferramenta`, e não duplicar a nota.
- WHEN a página não pôde ser conferida THE campo afetado SHALL ficar "não verificado", e a fonte SHALL continuar cadastrada.

### 2. Papel da fonte
- THE registro SHALL ter `papel_no_kit`: `citada` (algum item a usa como evidência) ou `comparacao` (o kit se compara com ela, sem usá-la como evidência ainda).
- THE registro SHALL ter `papeis` com os ids de `content/guide/catalogos/papeis.yaml` das áreas a que serve, para a visão por papel da spec `experiencia-por-papel`.
- THE fonte marcada `comparacao` SHALL levar `diferencial` preenchido.

### 3. Ligação às notas, técnicas e fluxos
- THE notas de `content/pt-BR/**` SHALL citar fontes do catálogo por `fonte_ids`. O bloco `fontes:` inline SHALL continuar aceito só para fonte que nenhuma outra nota usa.
- THE técnicas, padrões, abordagens e estratégias do guia SHALL resolver `fonte_ids` contra o catálogo, como o check `checarFontes` já prevê.
- THE nós e subtarefas dos fluxos SHALL poder citar fontes por `fonte_ids`.
- THE página da fonte SHALL mostrar "Referenciado por", calculado a partir de quem aponta para ela. O campo `itens` do registro SHALL sair ou virar só derivado, para não haver duas listas da mesma relação.
- WHEN uma fonte do catálogo e uma fonte inline têm o mesmo link THE `validate` SHALL falhar e indicar a migração.

### 4. Regra agnóstica
- THE nota abstrata SHALL poder citar fonte de empresa em `fonte_ids`, como a exceção `fontes` de `.kiro/steering/conteudo-agnostico.md` já permite.
- THE texto, o diagrama e os campos de relação da nota abstrata SHALL continuar sem nome de fornecedor. O título da fonte aparece só no bloco de fontes da página.
- THE registro de fonte SHALL ser tratado como nível "concreto" pelo check `nivel`: pode apontar para ferramenta, e nota abstrata pode apontar para ele só por `fonte_ids`.
- THE campos `descricao`, `diferencial` e `uso_no_kit` SHALL seguir o check `estilo` (sem travessões e sem emojis).

### 5. Link e data
- THE `validate` SHALL conferir, sem rede: link com https, `consultado_em` em ISO e não no futuro, `proxima_revisao` depois de `consultado_em`, `edicao` presente quando exigida, `ferramenta` resolvida, e nenhum id duplicado.
- THE kit SHALL ter um comando `npm run fontes:links` que acessa cada link, segue redirecionamentos e grava em `private/` um relatório com status, destino final e fontes vencidas. Ele não roda no `validate` (que funciona offline) e não grava em `content/` sem `--gravar`.
- WHEN `proxima_revisao` passou THE relatório SHALL listar a fonte. O `validate` SHALL só avisar, não falhar.
- WHEN um link redireciona de forma permanente THE relatório SHALL propor o novo link, e `--gravar` SHALL atualizar `link` e `consultado_em`.

### 6. Cadastro das referências do levantamento
- THE 50 referências de `levantamento.md` SHALL entrar no catálogo, com o que foi conferido em 2026-12-04 e "não verificado" no resto.
- THE referência que anuncia o fim (Snyk Learn, fora do ar depois de 2027-01-15 segundo a própria página) SHALL entrar com `status_revisao: pendente` e um aviso em `uso_no_kit`, e nenhuma nota nova SHALL citá-la.
- THE recomendações "Trazer" do levantamento que não têm spec SHALL virar issues com o rótulo `lacuna`.

### 7. Migração das fontes inline
- THE fontes inline repetidas em duas ou mais notas SHALL migrar para o catálogo, com as notas passando a citar só o id.
- THE migração SHALL manter o mesmo id quando ele já existe (`clrs`, `mit6006`, `book_gof` e os demais), para não quebrar `fonte_ids` nem o check de licenças.
- THE build SHALL mostrar as mesmas fontes nas mesmas páginas antes e depois da migração, conferido por comparação do build.

### 8. Regras comuns
- THE cada grupo de requisitos SHALL entrar com `npm run validate`, a suíte completa e o smoke verdes.
- THE overlay `en` SHALL traduzir só `descricao`, `diferencial` e `uso_no_kit`. Título, publicador e link ficam fora do overlay.

## Fora do escopo

- Trazer o conteúdo das referências (templates, técnicas, trilhas). Cada "Trazer" do levantamento vai para a spec indicada na tabela de oportunidades ou vira issue.
- Os selos e a lista "a evitar": spec dedicada de selos `recomendacao-e-selos` (D18, D28), que considera também fontes externas que mapeiam o que foi usado e o que não foi (como o radar de tecnologia do levantamento, item 12). Esta spec só cadastra essas fontes. "Fonte" fica só para origem de informação (D21).
- Preço de referência paga (assinaturas e cursos citados): segue `precos-refinados` e `precos-revisao-dos-mecanismos`, se o dono decidir que fonte paga entra no comparador.
- Benchmark de modelos como dado estruturado. O levantamento o deixa sem dono.
- Afiliação com qualquer referência: segue a política do PRD.
