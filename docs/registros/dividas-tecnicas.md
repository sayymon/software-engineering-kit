# Dívidas técnicas

Registro do que ficou para depois, com onde aparece, o efeito e uma proposta. Cada item tem a data em que foi observado e a evidência. Ao pagar uma dívida, mova o item para "Pagas" com a data e o commit ou PR.

Prioridade: **alta** atrapalha o trabalho diário ou pode esconder defeito; **média** custa tempo de vez em quando; **baixa** é arrumação.

## Abertas

### DT-46 · Fluidez do 3D não medida num celular real
- **Prioridade:** média
- **Observado em:** 2026-12-30, no fechamento da spec `variantes-e-fluxos-3d`
- **Evidência:** os testes simulam a tela e o toque do celular no computador, com o WebGL por software. O 3D é o padrão das demandas desde a 2.19.0, e ninguém mediu os quadros por segundo num aparelho.
- **Proposta:** o dono abre a feature num celular e observa a fluidez. Se travar, a tela estreita passa a abrir no 2D.

### DT-47 · Um teste do `sek-mcp` falha de vez em quando com a máquina ocupada
- **Prioridade:** baixa
- **Observado em:** 2026-12-30, ao juntar a `main` na branch do plugin
- **Evidência:** em `tests/mcp/feedback.test.ts`, o teste "suggest com kind step pede o alvo e recusa o que não existe" recebeu "GitHub is not reachable" do servidor local de teste. Foi uma falha em 295 testes, com a validação e o Biome rodando ao mesmo tempo. Sozinho, o arquivo passou 3 de 3 vezes. A causa não foi confirmada: `download`, em `mcp/src/network.ts`, troca qualquer erro de rede pela mesma mensagem.
- **Proposta:** mostrar o erro original no teste e confirmar a causa. A primeira suspeita é uma conexão reaproveitada que o servidor de `tests/mcp/github-falso.ts` já fechou.

### DT-45 · `npm run mcp:local` falha no Windows
- **Prioridade:** baixa
- **Observado em:** 2026-12-30, ao testar a ferramenta `feedback` com o conteúdo real
- **Evidência:** `tools/mcp/local.ts` chama `execFileSync('npm', …)`, e no Windows isso dá `spawnSync npm ENOENT`. O cache é preparado, mas o pacote não é compilado, e um `mcp/dist` antigo continua valendo sem aviso.
- **Proposta:** chamar o npm de um jeito que funcione no Windows, ou compilar pelo `tsc` direto. Até lá, rodar `npm run build -w mcp` depois.

### DT-44 · Aviso ao cliente não tem destinatário próprio
- **Prioridade:** baixa
- **Observado em:** 2026-12-29, área de suporte da spec `lacunas-por-papel`
- **Evidência:** `destinatarios` em `schema/flows.schema.json` só aceita papéis. `resposta_ao_relator` vai para o cliente, mas registra `[suporte]`, que é quem envia.
- **Proposta:** um campo para público externo (cliente, autoridade), usado também pela notificação formal do incidente.

### DT-42 · Ameaças gravadas como padrão
- **Prioridade:** média
- **Observado em:** 2026-12-29, área de arquitetura da spec `lacunas-por-papel`
- **Evidência:** 24 notas com `tipo: padrao` e `familia: distribuido-arquitetura` são ameaças ou listas de risco (`worm`, `injection`, `owasp_top_10_2025` e outras em `content/pt-BR/fundamentals/patterns`). Elas não têm problema, `tradeoffs` nem `sinais`, então nunca cumprem o critério editorial de padrão, e o critério não pode cobrar `sinais` da família.
- **Proposta:** dar a elas um tipo próprio (`ameaca`) ou uma família separada, na área de segurança da mesma spec, e então cobrar `tradeoffs` e `sinais` de todo padrão de arquitetura.

### DT-40 · O dependency-cruiser não aceita o TypeScript 7.0
- **Prioridade:** média
- **Observado em:** 2026-12-24
- **Evidência:** `npm run deps` passa, mas avisa `missing-tsc-transpiler`: a ferramenta pede `typescript` abaixo de 7.0 ou a partir de 7.1, e o repositório usa 7.0.2. Segundo o aviso, ela pode deixar de ver arquivos e dependências TypeScript, então o verde pode esconder um import proibido.
- **Proposta:** subir para o TypeScript 7.1 quando couber e conferir, com um import proibido plantado, que a checagem falha.

### DT-39 · A chave `f` do endereço do fluxo não tem leitor
- **Prioridade:** baixa
- **Observado em:** 2026-12-24
- **Evidência:** `site/src/flows/client/state.ts` lê e escreve `f` no fragmento, mas nenhum outro módulo de `site/src/flows` ou `lib/flows` usa `estado.f` (`git grep -nE "\.f\b"`). O `#f=<id>` do Ecossistema é outro estado.
- **Proposta:** tirar a chave do estado do fluxo, conferindo que links antigos com `f` continuam abrindo.

### DT-38 · Evals do `sek-mcp` sem a primeira rodada com modelo
- **Prioridade:** média
- **Observado em:** 2026-12-13, fechamento da spec `servidor-mcp`
- **Evidência:** a tarefa 14 entregou o roteiro do MCP Inspector, 36 casos e o `npm run mcp:eval`, mas o script nunca rodou com modelo: ele usa a credencial do dono e não há resultado em `private/evals-mcp/`. Não está medido se o modelo escolhe a ferramenta certa a partir das descrições.
- **Proposta:** o dono rodar `npm run mcp:eval` com a própria credencial (`-- --seco` antes, para contar tokens) e ajustar as descrições onde o acerto for baixo.

### DT-37 · Fontes não lidas sobre IA e carreira por papel
- **Prioridade:** baixa
- **Observado em:** 2026-12-13, fechamento da spec `ia-e-carreira-por-papel`
- **Evidência:** `docs/registros/pesquisas/ia-e-carreira-por-papel.md`. O relatório original do WEF e a OECD recusam leitura automatizada; o relatório completo do DORA 2025 pede formulário com dados pessoais; não foi achado dado brasileiro de emprego por ocupação de software (o do Código Fonte TV é percepção, em amostra por conveniência). Nada publicado depende dessas fontes. O número do WEF ficou de fora por ter sido lido só pela imprensa.
- **Proposta:** ler os relatórios a partir de cópias baixadas pelo dono e incorporar na revisão de 6 meses das notas.

### DT-36 · `sek-mcp` diz só "GitHub answered 403" quando a cota da API acaba
- **Prioridade:** média
- **Observado em:** 2026-12-10, primeira publicação do `sek-mcp` (spec `servidor-mcp`, tarefa 19)
- **Evidência:** a API do GitHub sem token aceita 60 requisições por hora por IP; esgotada, o `sync` e as leituras respondem só "sek-mcp: GitHub answered 403" (`mcp/src/network.ts`), sem dizer que é limite nem quando volta. Aconteceu duas vezes no mesmo dia ao testar o pacote publicado.
- **Proposta:** com 403 ou 429 e `x-ratelimit-remaining: 0`, dizer que é o limite da API do GitHub e a hora de `x-ratelimit-reset`, lembrando que a cópia local segue servindo o que já foi baixado; avaliar ler `GITHUB_TOKEN` do ambiente, se houver, para subir o limite.

### DT-35 · Teste do SEK AI Bot sem o Hugging Face instável
- **Prioridade:** baixa
- **Observado em:** 2026-12-09, PR #248
- **Evidência:** em `tests/browser/guia-do-kit.spec.ts`, "com o Hugging Face fora do ar, avisa, oferece tentar de novo e segue funcionando pelos botões e pelo texto" falhou duas vezes seguidas (com o retry) esperando "Não entendi" depois de "xyz abc qwerty"; o mesmo código passou no PR #249 e na repetição do job do #248 (300 de 300).
- **Proposta:** esperar a resposta da primeira pergunta antes de enviar a segunda e conferir a última mensagem do log, em vez do log inteiro.

### DT-34 · Servir o `.wasm` do bot comprimido, se o Pages não comprimir
- **Prioridade:** baixa
- **Observado em:** 2026-12-09, ADR 0013
- **Evidência:** `ort-wasm-simd-threaded.asyncify.wasm` tem 26,9 MB brutos, 6,6 MB com gzip e 3,9 MB com brotli. Não foi medido se o GitHub Pages comprime `.wasm`.
- **Proposta:** medir a resposta do site publicado (`content-encoding`); se vier sem compressão, avaliar servir uma cópia em brotli.

### DT-33 · `onnxruntime-web` em versão de desenvolvimento
- **Prioridade:** baixa
- **Observado em:** 2026-12-09, ADR 0013
- **Evidência:** o Transformers.js 4.3.2 exige `onnxruntime-web` `1.31.0-dev.20260914-8d85527a0`, uma versão de desenvolvimento (`tools/site/guia/package-lock.json`).
- **Proposta:** reavaliar quando o Dependabot trouxer uma versão estável compatível.

### DT-32 · Dois testes da Home instáveis sob a suíte completa
- **Prioridade:** baixa
- **Observado em:** 2026-12-09, spec `autoavaliacao-com-ia-local`
- **Evidência:** em `tests/browser/home.spec.ts`, na suíte completa, falhou uma vez "a cena ativa fica legível logo depois de pular pelo indicador" (o diálogo de preferências abriu por cima do indicador) e, noutra execução, "os termos ficam livres do seletor de idioma e uns dos outros" (dois termos se cruzaram). Isolados, passaram 3 de 3 e 8 de 8.
- **Proposta:** marcar o diálogo de preferências como já visto no preparo do teste e tornar a posição dos termos determinística durante o teste.

### DT-06 · Medição de desempenho regrava um arquivo versionado
- **Prioridade:** baixa
- **Observado em:** 2026-11-29
- **Evidência:** `tests/browser/performance.spec.ts` grava `docs/registros/spikes/fluxos/baseline.json` a cada execução. Desde a spec `testes-por-area` ele só roda com `KIT_MEDIR=1`.
- **Proposta:** gravar a medição fora do repositório (ou em `private/`) e só atualizar o baseline com um comando explícito.

### DT-07 · Specs de spike dependem de pacotes fora do repositório
- **Prioridade:** baixa
- **Observado em:** 2026-11-29
- **Evidência:** `tests/browser/spike/s5.spec.ts` e `s6.spec.ts` exigem `@dagrejs/dagre` e `mermaid@11.17.2` instalados numa pasta temporária. Fora da execução padrão desde a spec `testes-por-area`.
- **Proposta:** decidir se os spikes ainda servem. Se sim, documentar a preparação num script. Se não, arquivá-los.

### DT-08 · Skills sem técnicas
- **Prioridade:** baixa
- **Observado em:** 2026-11-29
- **Evidência:** `npm run validate` avisa `no tecnicas` em `content/pt-BR/ai/skills/ask_matt.md`, `docx.md`, `pdf.md`, `pptx.md` e `xlsx.md`.
- **Proposta:** ligar cada skill às técnicas que ela aplica, ou registrar por que não há.

### DT-27 · Referências `tabela:` em stacks sem nota
- **Prioridade:** média
- **Observado em:** 2026-12-02, spec `lacunas-do-catalogo-e-fundamentos` (tarefa 8.7)
- **Evidência:** `grep -ro 'tabela:' content/pt-BR | wc -l` retorna 310, contra 337 no início da spec. As stacks com mais referências são `agente_ferramentas_memoria`, `app_rag_producao` e `pipeline_dados_batch`/`pipeline_dados_streaming`.
- **Proposta:** priorizar as ferramentas referenciadas em mais stacks, criar a nota atômica e trocar `tabela:<id>` por `[[id|Nome]]`; o restante fica no backlog.

### DT-09 · A área de testes Fluxos concentra o tempo do navegador
- **Prioridade:** baixa
- **Observado em:** 2026-11-29
- **Evidência:** `npm run test:area -- fluxos` levou 146 s, com 128 dos 180 testes de navegador (2,3 min). As outras áreas levaram de 7 s a 44 s.
- **Proposta:** dividir a área em subáreas (diagrama, ilha e modal, cena) em `tests/areas.ts`, ou paralelizar mais os specs que medem ordem e sobreposição em todas as demandas.

### DT-11 · Critério de modelo "flagship"
- **Prioridade:** média
- **Observado em:** 2026-11-29, spec `home-cenas-e-mapas`
- **Evidência:** o mapa "Modelos de IA" da home leva a `ai/models/`, agrupado por família. As notas de modelo não têm campo que marque o principal de cada família, então um "mapa de modelos flagship" não tem como ser montado só com o conteúdo.
- **Proposta:** decidir o critério (campo editorial `flagship: true` com fonte e data, ou regra derivada como o mais recente ativo de cada família) e montar o mapa.

### DT-13 · Destaques das ferramentas sem critério definido
- **Prioridade:** média
- **Observado em:** 2026-11-30, spec `revisao-editorial-agnostica`
- **Evidência:** as faixas das categorias (`custoBeneficio`, `qualidadeMaxima`, `essenciais`) dizem quais ferramentas foram escolhidas, mas não por qual critério.
- **Efeito:** os destaques migrados para as ferramentas ficam com o critério "não verificado", e a pessoa leitora não sabe por que a ferramenta foi destacada.
- **Proposta:** spec própria para definir os critérios por destaque e por categoria, e então revisar os destaques pendentes.
- **Atualização 2026-12-07 (fase 1 de `recomendacao-e-selos`):** o efeito visível foi encerrado. Os selos saíram da tela (interruptor `selosVisiveis` em `lib/catalog/selos.ts`, sempre falso) e o dado segue nas notas, na tabela, nas stacks e na API. Continua pendente o dado: critério e evidência dos destaques.
- **Atualização 2026-12-05 (D44):** a spec `recomendacao-e-selos` cuida disso. Depois de a tela inicial do catálogo religar (meta inicial de 33%, D43), fazer uma rodada para classificar mais destaques e dobrar a meta para pelo menos 66%. A revisão dos selos das ferramentas pode ser disparada pelos mecanismos de frescor e de preços (DT-21), ou ter um mecanismo próprio que rode uma vez por semana, de forma contínua. A escolha entre os dois fica para a spec.

### DT-14 · Esquemas JSON gerados estão desatualizados
- **Prioridade:** baixa
- **Observado em:** 2026-11-30
- **Evidência:** `npm run schema:gen` na `main` acrescenta `diagrama` em `schema/json/{decisao,demanda,no,tarefa}.json` (campo da v2.1.0).
- **Proposta:** regenerar e criar um teste que compare o gerado com o versionado.

### DT-16 · Orçamentos de desempenho sem asserção no CI
- **Prioridade:** média
- **Observado em:** 2026-12-01, fase 0 da spec `arquitetura-e-organizacao` (tarefa 4.3 de `experiencia-home-imersiva`, 6.2 e 6.3 de `experiencia-ecossistema-3d`, 11.2 e 11.3 de `experiencia-fluxos-catalogo`)
- **Evidência:** os limites estão escritos (`docs/registros/reviews/home-imersiva-orcamento.md`: 60 kB de JavaScript inicial, 450 kB adiado, 10 kB de `jornadas.json`, 3,0 s no primeiro quadro), mas só o payload principal do Ecossistema tem teste (`tests/browser/ecossistema.spec.ts`). `performance.spec.ts` só mede com `KIT_MEDIR=1` (DT-06). Não há medição de quadros por segundo registrada.
- **Proposta:** asserções de tamanho (gzip) da home, do Ecossistema e dos Fluxos num teste que roda no CI; tempo e quadros por segundo seguem como medição manual registrada em `docs/`.

### DT-17 · Integridade de i18n e de arestas sem teste
- **Prioridade:** média
- **Observado em:** 2026-12-01, fase 0 da spec `arquitetura-e-organizacao` (tarefas 10.1, 10.3 e 10.4 de `experiencia-fluxos-catalogo`)
- **Evidência:** não há teste que compare as chaves de `site/src/i18n/pt-BR.json` e `en.json`, nem teste de simetria das arestas de `api/graph.json` (a origem aparece em "Referenciado por" do destino). Dado volátil novo (certificação, tabelas do Catálogo) não tem conferência de fonte e data.
- **Proposta:** teste unitário de paridade das chaves de i18n e teste de simetria das arestas sobre o build.

### DT-18 · Catálogo de segurança sem testes estruturais nem revisão humana
- **Prioridade:** média
- **Observado em:** 2026-12-01, fase 0 da spec `arquitetura-e-organizacao` (tarefas 3.6, 4.1 e 4.4 de `security-context-catalog`)
- **Evidência:** as quatro listas OWASP (`fundamentals/patterns/owasp_*`) têm 10 itens cada, mas nada testa a completude das tabelas, a tag primária única, as fontes e datas, nem que RBAC aponta para `[[middleware]]` e não para `[[chain_of_responsibility|Middleware]]`. A revisão humana do conteúdo não foi registrada.
- **Proposta:** teste estrutural das notas de segurança (área de conteúdo) e uma revisão humana registrada em `docs/registros/reviews/`.

### DT-19 · Notas sem atalho para o Ecossistema 3D
- **Prioridade:** baixa
- **Observado em:** 2026-12-01, fase 0 da spec `arquitetura-e-organizacao` (tarefa 5.5 de `experiencia-ecossistema-3d`)
- **Evidência:** a página `/ecossistema/` abre pelo menu e aceita foco pelo endereço (`#f=<id>`, `lib/ecossistema/estado.ts`), mas as páginas de nota e de demanda não têm o link "Ver no ecossistema" que abre o grafo já centrado nelas.
- **Proposta:** link `…/ecossistema/#f=<id>` no cabeçalho da nota e da demanda, só para ids que existem no payload do Ecossistema.

### DT-23 · Comentários `eslint-disable` sem ESLint
- **Prioridade:** baixa
- **Observado em:** 2026-12-02, ADR 0010
- **Evidência:** 17 comentários `eslint-disable` em `lib`, `site/src`, `tools` e `tests` (14 de `@typescript-eslint/no-explicit-any`, 2 de `no-control-regex`, 1 de `no-explicit-any` na linha seguinte). O kit nunca teve ESLint, então eles não fazem efeito e confundem quem lê.
- **Proposta:** remover os de `no-explicit-any` (a regra está desligada no Biome) e trocar os de `no-control-regex` por `biome-ignore` com o motivo, quando já não existir.

### DT-24 · Duas formas de carregar o Mermaid
- **Prioridade:** média
- **Observado em:** 2026-12-02, ADR 0004
- **Evidência:** as 12 páginas de fluxo carregam a build ESM dividida (entrada de 11,7 kB gzip e os pedaços sob demanda). As 48 páginas com diagrama estático (`site/src/components/Diagram.astro`: 11 de padrões, guias e outras) carregam o arquivo único vendorizado, de 1,66 MB gzip, que cresceu 70% na subida para o Mermaid 12. São duas cópias da mesma versão para manter, travadas por sha256 (`tests/vendor/mermaid.test.ts`).
- **Proposta:** levar o `Diagram.astro` ao carregador ESM dos fluxos (`site/src/flow-app/mermaid-loader.ts`), com o mesmo SVG, `securityLevel: 'strict'` e o `<pre>` sem JavaScript. Depois, medir e decidir se o arquivo único segue como reserva ou sai do repositório. A spec `renderizador-de-diagramas` pode tornar esta dívida desnecessária.

### DT-28 · dependency-cruiser sem compilador TypeScript compatível
- **Prioridade:** média
- **Observado em:** 2026-12-07, ao pagar a DT-01
- **Evidência:** `npm run deps` termina com "no dependency violations found (460 modules, 1656 dependencies cruised)", mas avisa `missing-tsc-transpiler`: o dependency-cruiser 18.8.0 aceita TypeScript `>=2.0.0 <7.0.0 || >=7.1.0 <8.0.0`, e o projeto usa 7.0.2 (desde o PR #6). Com isso, a ferramenta pode deixar de ver fontes e imports TypeScript, o que enfraquece as regras de fronteira (ADR 0008). O `deps` não roda na CI, por isso o aviso passou. Em 2026-12-07, o 7.1 está em release candidate (`7.1.1-rc`).
- **Proposta:** subir o TypeScript para 7.1 quando sair a versão estável, conferir que o aviso some e que as violações continuam zeradas, e então pôr `npm run deps` no job `build-test`.

### DT-29 · Conteúdo do painel do fluxo sem `lang` nas páginas en
- **Prioridade:** baixa
- **Observado em:** 2026-12-08, spec `correcoes-da-avaliacao` (D15)
- **Evidência:** em `/en/flows/*`, as abas das raias, o diagrama, o resumo das raias e o título do painel do nó levam `lang="pt-BR"`. O corpo do painel (subtarefas, perguntas, técnicas, artefatos) mistura rótulos da interface em inglês com textos do guia em português, sem marcação. `npm run relatorio:i18n` conta 7.315 textos do guia sem tradução.
- **Proposta:** marcar com `lang="pt-BR"` cada texto que vem da API do guia nos módulos `site/src/flows/client/modal-*.ts`, ou traduzir o guia com um overlay `en`.

### DT-30 · Lote catálogo da avaliação sem correção
- **Prioridade:** média
- **Observado em:** 2026-12-04, conferido em 2026-12-07; fica aberto no fechamento da spec `correcoes-da-avaliacao` (2026-12-08)
- **Evidência:** em `.kiro/specs/correcoes-da-avaliacao/defeitos.md`:
  - D19: o Catálogo mostra dois totais, 2315 itens contra 1955 do `api/catalog.json`.
  - D20: a faceta `categorias` tem 178 valores e não segue os grupos da barra lateral.
  - D25 e D26: a página de categoria lista toda ferramenta que aponta para ela (Kiro IDE em infraestrutura como código; Postman e linguagens em clientes HTTP).
- **Proposta:** a do `design.md` da spec, no "Lote catálogo":
  - um total só;
  - faceta igual aos grupos da barra;
  - lista da categoria só pelo campo `categorias`, com os outros links sob "Citada em".

## Pagas

### DT-43 · Manutenção e migração não passam pelos testes de segurança
- **Prioridade:** média
- **Observado em:** 2026-12-29, área de segurança da spec `lacunas-por-papel`
- **Evidência:** `content/guide/demandas/chore.yaml` e `migracao.yaml` não chamam a raia `com_seg`. Atualizar dependência é uma manutenção típica, e a análise de dependências só aparece no pipeline preparado em outra demanda. Feature, bug, infraestrutura e segurança já chamam a raia.
- **Proposta:** decisão 7 de `areas/seguranca.md`: chamar `com_seg` nas duas demandas, ou só a parte de código, dependências e segredos na manutenção.
- **Paga em:** 2026-12-30, branch `feat/categorias-de-seguranca`. As duas demandas perguntam se a mudança mexe em dependência, acesso ou dado e, se sim, chamam `com_seg` (D64).

### DT-41 · Sessões simultâneas do `sek-mcp` falham com o cache vazio
- **Prioridade:** alta
- **Observado em:** 2026-12-27, ensaio dos evals do plugin (spec `plugin-para-agentes`, tarefa 4)
- **Evidência:** com o `sek-mcp` 2.10.0 no Windows, quatro servidores que chamam `guide_demand` juntos sobre um cache vazio: em três de três tentativas, só um respondeu e os outros devolveram `sek-mcp: internal error`. Com o cache pronto, os quatro respondem. O `prune` de `mcp/src/cache.ts` apaga toda pasta `.v*.tmp-*`, inclusive a que outro processo ainda está preparando, e o `switchVersion` apaga e renomeia a pasta final sem trava. Atinge quem abre duas sessões logo depois de instalar ou de atualizar.
- **Proposta:** apagar só pasta temporária antiga, aceitar a versão que outro processo já deixou pronta e cobrir com um teste de processos concorrentes.
- **Paga em:** 2026-12-27, PR #292. As sessões juntam os arquivos na pasta da versão em vez de trocá-la, e a limpeza só apaga pasta temporária com mais de 24 horas. Testes em `tests/mcp/cache.test.ts`. O usuário recebe a correção na release seguinte à 2.10.0.

### DT-25 · Páginas sem tradução se declaram em inglês
- **Prioridade:** média
- **Observado em:** 2026-12-02, ADR 0009
- **Evidência:** `/en/ai/tools/kiro_cli/` (e as 2.554 páginas em inglês sem overlay) declara `<html lang="en">`, aparece no `hreflang` como versão em inglês e não tem `canonical`, mas o texto está em português. Buscadores veem conteúdo duplicado com o idioma errado, e leitores de tela pronunciam o texto como inglês.
- **Proposta:** na página com `fallback`, marcar o bloco de texto com `lang="pt-BR"`, apontar o `canonical` para a versão pt-BR e tirar a página do `hreflang`. Um teste do build confere a regra numa página traduzida e numa sem tradução.
- **Paga em:** 2026-12-25, branch `feat/seo-indexacao`, spec `seo-e-indexacao`. O bloco de texto já tinha `lang="pt-BR"`; entraram o `canonical` e o `hreflang`, com testes em `tests/site/seo.test.ts` e checagem no smoke.

### DT-31 · Competências sem ligação curada com as notas
- **Prioridade:** baixa
- **Observado em:** 2026-12-08, spec `servidor-mcp` (tarefa 12)
- **Evidência:** os itens de `content/pt-BR/journeys/competencia_*.yaml` têm só `nome` e `detalhe`. O `assess checklist` do sek-mcp sugeria a nota de cada item pela busca por palavra inteira, e pares saíam errados ("Testes" em `integracao_de_apis`, "HTTP e APIs" em `semantic_caching`, "Arquitetura" em `cell_based_architecture`, achados num teste no Claude Code). Agora só sugere quando o nome da nota é exatamente o item ou uma habilidade do detalhe, e 23 dos 32 itens ficam sem sugestão.
- **Proposta:** campo opcional `nota` (wikilink) em cada item de competência, preenchido com revisão humana. O gerador do asset do guia leva o id, e o `assess` usa esse id antes da busca.

### DT-01 · CI roda só as áreas afetadas pelo PR
- **Prioridade:** média
- **Observado em:** 2026-11-29, spec `testes-por-area` (Requisito 4, fora do escopo)
- **Efeito:** todo PR roda a suíte de navegador inteira (cerca de 3 min e 180 testes), mesmo quando mexe numa área só.
- **Proposta:** no workflow de PR, mapear os caminhos alterados para as áreas de `tests/areas.ts` e rodar `npm run test:area -- <área>` só para elas. A suíte completa roda antes do merge na `main`. Mudança em `lib/`, `schema/`, `content/`, `site/src/layouts/` ou `site/src/styles/` vale como "todas as áreas".
- **Paga em:** 2026-12-07, branch `ci/navegador-por-area`. O job `browser` do `pr.yml` passa a lista de arquivos do PR para `tools/test-area/afetadas.ts`, que devolve as áreas e as roda com `--project`. Um contexto (`site/src/<área>/` ou `lib/<área>/`) alcança a própria área e as áreas cujo contexto o importa, direta ou indiretamente. O grafo é lido do repositório, porque a regra `contexto-por-api` (ADR 0008) permite import pelo `index.ts`; em 2026-12-07, `experience` importa `catalog`, e `catalog` e `flows` importam um ao outro. Partes compartilhadas (`site/src/common`, `layouts`, `pages`, `lib/common`, `lib/kit`, esquemas e configuração) rodam tudo, e o disparo manual (`workflow_dispatch`) roda a suíte inteira. Exemplos: mudança em `site/src/journeys/` roda 6 de 235 testes; em `site/src/catalog/`, 209. Testes em `tests/arquitetura/areas-afetadas.test.ts`.

### DT-12 · Testes dos termos animados são instáveis
- **Prioridade:** média
- **Observado em:** 2026-11-30
- **Evidência:** `clicar em um termo abre a página dele` (`tests/browser/home.spec.ts`) falhou 2 de 10 repetições na `main` (c97e30a): o clique abre a página de outro termo, porque os termos se movem entre a escolha e o clique.
- **Também:** `Fluxos com a cena da home` (`tests/browser/fluxos-cena.spec.ts`) falhou 1 de 8 repetições na branch de segurança: um termo a mais coberto por outro (29 clicáveis, mínimo 30).
- **Também (2026-12-02):** no primeiro CI com navegador (PR #43), `Fluxos com a cena da home` falhou nas duas tentativas com 21 clicáveis de 24 (mínimo 22), num runner de 1280x720. O mínimo passou a ser 80% dos visíveis.
- **Também (2026-12-01):** `escolher a Perspectiva guarda no localStorage e mantém View, Subtarefas e Nó (19.4)` (`tests/browser/perspectiva.spec.ts`) falhou 1 vez na suíte completa e passou em 5 de 5 repetições, na branch e na base.
- **Também (2026-12-02):** `links only to routes that exist, in both locales` (`tests/site/jornadas.test.ts`, vitest) falhou 1 vez na suíte completa e passou isolado, na branch e na `main`.
- **Também (vindo da DT-05):** `tests/browser/fluxos-cena.spec.ts` (termos clicáveis da Área Fluxos) falhou uma vez na área `fluxos` em 2026-11-29 e passou em 3 repetições seguidas.
- **Também (vindo da DT-05):** `tests/browser/flow-ilha.spec.ts` ("URLs antigas com visao viram alias da Visão geral") falhou por tempo na suíte completa em 2026-11-30, com a máquina carregada (6,3 min), e passou em 15 execuções seguidas sozinho.
- **Pago em parte (2026-12-07):** o teste da home saiu daqui com a DT-05.
- **Proposta:** usar nos testes que sobram o mesmo padrão da DT-05: escolher o ponto e clicar com o mouse, registrar no próprio clique o que foi clicado e repetir a tentativa inteira com `toPass`.
- **Paga em:** 2026-12-07, branch `fix/testes-animados-instaveis`. Cada teste citado foi repetido com `--repeat-each=12 --workers=6`, carga maior que a do runner. Só `Fluxos com a cena da home` reproduziu: os termos visíveis ficaram de um lado só (`lados` 1, mínimo 2), em 1 de 24. A medida era feita uma única vez, 1,2 s depois de mexer o mouse, e com a máquina carregada os primeiros quadros chegam tarde. Agora a disposição é medida até se cumprir (`toPass`, 20 s), e a falha caiu para 1 em cerca de 300 execuções; o caso que resta não foi capturado, e a CI repete uma vez o teste que falha. Os demais não reproduziram: perspectiva (19.4) 24 de 24, ilha de fluxos (URLs antigas) 24 de 24 e `tests/site/jornadas.test.ts` 15 de 15. O teste da home foi pago com a DT-05.

### DT-21 · Preço e atualização de planos sem rotina automática
- **Prioridade:** média
- **Observado em:** 2026-12-02, fecho da spec `precos-refinados`
- **Evidência:** cobertura em 72% (1055 de 1455 produtos, fora skills, repositórios, sites úteis e hardware). Só nuvem tem API oficial de preço (AWS Price List, Azure Retail Prices, GCP Cloud Billing com chave). Para SaaS, uma sonda nas páginas `/pricing` achou valor em dólar em 65 de 329 páginas, mas com leitura ruidosa. Os planos não se atualizam sozinhos: o check `precos` só avisa depois de 180 dias.
- **Proposta:** (1) rotina por categoria que, ao criar uma nota de ferramenta, abre a pesquisa de plano com a fonte oficial e a data; (2) importador das APIs de AWS e Azure com tabela de mapeamento produto para dimensão, regravando o plano e a data; (3) conferência de uma pessoa antes do merge para SaaS; (4) relatório de frescor por segmento.
- **Atualização 2026-12-05 (D44):** os mecanismos de frescor e de preços podem também disparar a revisão do selo da ferramenta (ver DT-13). Alternativa: rotina própria semanal e contínua. A decisão fica na spec `recomendacao-e-selos`.
- **Paga em:** 2026-12-07, conferida contra o repositório; o registro não tinha sido atualizado. (1) O `npm run validate` falha para ferramenta sem plano nem motivo em `tools/precos/sem-plano.json`, e `npm run precos:propor` lê a página oficial e grava a proposta. (2) `npm run precos:importar` lê as APIs de AWS, Azure e GCP pelo `tools/precos/mapeamento.yaml`. (3) O workflow `precos-automatico` roda toda segunda (`.github/workflows/precos-automatico.yml`, PRs #84 e #87) e abre um PR em rascunho para uma pessoa conferir; a última execução foi em 2026-12-07, com sucesso. (4) `npm run precos:frescor`. A cobertura passou de 72% para 76% (1133 de 1498 produtos), sem plano com mais de 180 dias. O que sobra tem dono: tarefa 6 da spec `precos-automatizados` (planos vencidos), spec `precos-revisao-dos-mecanismos` (rascunho) e o gatilho do selo na spec `recomendacao-e-selos` (D44).

### DT-05 · Teste instável: "clicar em um termo abre a página dele"
- **Prioridade:** média
- **Observado em:** 2026-11-29
- **Evidência:** `tests/browser/home.spec.ts` falhou uma vez na suíte completa e passou ao rodar sozinho. Os termos que flutuam são sorteados a cada visita (`site/src/home/termos.ts`, `Math.random`), e com a máquina carregada o termo escolhido pode estar em transição.
- **Proposta:** esperar um termo com opacidade estável antes do clique, ou fixar a semente do sorteio nos testes.
- **Causa (2026-12-07):** duas, ambas no teste. Os termos mudam de posição a cada quadro, e o `click()` do localizador espera o elemento parar. E um termo sorteado troca de nome e de `href` a cada 2,2 s (`site/src/common/palco/termos.ts`), então o clique abria a página de outro termo. Reproduzido com `--repeat-each=12 --workers=6`: 2 de 12 falharam, abrindo `/pt-BR/fundamentals/algorithms/n_rainhas/` quando o esperado era `/pt-BR/fundamentals/techniques/tec_retrospectiva/`.
- **Paga em:** 2026-12-07, branch `fix/teste-termo-instavel`: o teste passa o mouse sobre o termo (o que segura a renovação, como para uma pessoa) e clica no ponto com `page.mouse`. O `href` é gravado no próprio clique, num ouvinte de captura que escreve no `sessionStorage`, e a tentativa inteira se repete com `toPass` se a navegação não começar em 5 s. Resultado: 60 de 60 repetições passaram sob a mesma carga.

### DT-10 · Código da home antiga sem uso
- **Prioridade:** baixa
- **Observado em:** 2026-11-29, spec `home-cenas-e-mapas`
- **Evidência:** as cenas de catálogo e jornadas da home passaram a desenhar ícones. `layoutCatalogo` (`lib/common/palco/layouts.ts`), `layoutJornadas` (`lib/common/palco/layouts-cena.ts`), `carregarCatalogo` e `carregarJornadas` (`site/src/experience/home/dados.ts`) e o endpoint `api/home/jornadas.json` ficaram sem uso no site, só com testes.
- **Proposta:** confirmar que o Ecossistema 3D não precisa deles e remover funções, testes e endpoint juntos.
- **Paga em:** 2026-12-04, spec `arrumacao-pos-arquitetura` (grupo 3): saíram o endpoint, `construirJornadas` e o `JornadasHomeSchema`, `site/src/experience/home/dados.ts` inteiro (também o `carregarFluxo`, sem importador), `layoutCatalogo` e o layout antigo da cena de jornadas (`layoutJornadas` e seus desenhos), com os testes.

### DT-26 · Sem comando para regerar as saídas gravadas do guia
- **Prioridade:** média
- **Observado em:** 2026-12-04, tarefa 3.4 da spec `arquitetura-e-organizacao` (guia de engenharia)
- **Evidência:** toda mudança intencional no YAML do guia faz falhar 4 testes de paridade (`tests/guide/catalogos.test.ts` e `tests/guide/oracle-parity.test.ts`) até que `tests/guide/expected/` seja atualizado. Não há comando no repositório. Os PRs da spec `fluxos-e-casos-de-uso` (#124, #126 e #127) regeram os arquivos com um teste Vitest temporário, não commitado, e mudam mais de 10 mil linhas por PR. Sem a ordenação de chaves e o indent de 1 espaço, o diff vira formatação.
- **Proposta:** `npm run guide:expected`, que regera `parity.json`, `defects-*.json`, `rules-planted.json` e `rastreio.json` no formato estável e imprime um resumo do diff (o que mudou por demanda e por coleção). A sessão que enriquece o guia já tem o script e pode trazê-lo para `tools/`.
- **Paga em:** 2026-12-04, PR #134: `npm run guide:expected` (`tools/guide/expected.sh` e `tests/guide/regen-expected.test.ts`, que só escreve com `GUIDE_EXPECTED=1`), registrado no `AGENTS.md`.

### DT-20 · Ciclos de `import type`
- **Prioridade:** baixa
- **Observado em:** 2026-12-02, tarefa 1.4 da spec `arquitetura-e-organizacao`
- **Evidência:** `npm run deps` aponta 5 avisos `sem-ciclo-de-tipo`. Quatro em `site/src/flow-app`: `renderer.ts` importa `perspectives/mermaid.ts`, `perspectives/texto.ts` e `expansao.ts`, que importam de volta os tipos `EstadoDiagrama`, `InstanciaRenderizador` e `Renderizador`. Um em `lib/guide`: `index.ts` reexporta `rastreio.ts`, que usa `validate/dados.ts`, que importa o tipo `GuideDoc` de `index.ts`. Nenhum existe em tempo de execução.
- **Proposta:** mover os tipos compartilhados para um arquivo próprio (`flow-app/tipos.ts` e `lib/guide/tipos.ts`) e passar `sem-ciclo-de-tipo` para erro. Cabe na Fase 4.
- **Paga em:** 2026-12-04, tarefa 4.6 da spec `arquitetura-e-organizacao` (PR #113): o contrato do renderizador foi para `site/src/flows/client/contrato.ts`, o cache de SVG para `cache-svg.ts`, e `lib/flows/guide/validate/dados.ts` importa `GuideDoc` de `../load`. `sem-ciclo-de-tipo` e as outras 9 regras são erro, com 0 violações em 445 módulos.

### DT-22 · Grupo `semUnidade` da classificação de preço sem uso
- **Prioridade:** baixa
- **Observado em:** 2026-12-02, tarefa 7 da spec `precos-refinados`
- **Evidência:** `lib/content/classificacao-preco.ts` ainda agrupa itens "pago sem unidade", mas a classe `pago` só nasce com unidade desde que o campo antigo saiu.
- **Proposta:** remover o grupo, a chave de texto da página de categoria e o teste.
- **Paga em:** 2026-12-02, PR do lote 4 da spec `precos-refinados`.

### DT-15 · Testes de navegador fora do CI
- **Prioridade:** alta
- **Observado em:** 2026-12-01, fase 0 da spec `arquitetura-e-organizacao` (tarefas 11.1, 11.4 e 11.5 de `experiencia-fluxos-catalogo`)
- **Evidência:** `.github/workflows/pr.yml` roda `validate`, `npm test`, `build` e `smoke`, mas não `npm run test:browser`. Os 201 testes de navegador só rodam quando alguém os executa localmente antes do PR. A matriz de sobreposição de rótulos de todas as demandas (`label-overlap.spec.ts`) também não roda agendada.
- **Proposta:** job de Playwright no `pr.yml` (`npx playwright install --with-deps chromium` e `npm run test:browser`), obrigatório para o merge; com a DT-01, rodar só as áreas afetadas. A matriz completa de sobreposição em um workflow agendado, não obrigatório.
- **Paga em:** 2026-12-02, job `browser` no `pr.yml` (build com base na raiz, Chromium e `npm run test:browser`, cerca de 7 minutos) e `browser` em `REQUIRED_CHECKS` de `tools/github/apply-settings.sh`. Uma nova tentativa só no CI. Rodar só as áreas afetadas segue com a DT-01.

### DT-03 · `npm run preview` encerra antes de ficar pronto
- **Prioridade:** média
- **Observado em:** 2026-11-29
- **Evidência:** `npm run preview` responde "Preview server process exited before becoming ready". Funciona com `KIT_ROOT=$PWD node node_modules/astro/bin/astro.mjs preview --root $PWD/site --host 127.0.0.1 --port <porta>`, que é como o smoke chama. Não foi isolado qual dos três (`KIT_ROOT`, `--root` absoluto ou `--host`) falta.
- **Proposta:** isolar a causa e corrigir o script `preview` em `package.json`.
- **Paga em:** 2026-12-02, fase 1 da spec `arquitetura-e-organizacao`: a causa era o `--root` relativo, que o processo de fundo do Astro 7 resolve a partir de outra pasta. `npm run preview` passa o caminho absoluto (`tools/preview/abrir.ts`), e `npm run preview:stop` encerra o servidor.

### DT-02 · O smoke deixa um `astro preview` rodando
- **Prioridade:** média
- **Observado em:** 2026-11-29
- **Evidência:** `tools/preview/smoke.ts` encerra com `server.kill('SIGTERM')`, mas o Astro 7 deixa o servidor de preview rodando em segundo plano, numa porta aleatória e com um arquivo de trava. O próximo `astro preview` ou `npm run smoke` falha com "Preview server already running".
- **Proposta:** chamar `astro preview stop --root site` no fim do smoke, ou passar `--ignore-lock` e encerrar o processo que o Astro informa.
- **Paga em:** 2026-12-02, fase 1 da spec `arquitetura-e-organizacao`: o smoke chama `astro preview stop` antes de subir e ao terminar, então dois smokes seguidos passam sem processo sobrando.

### DT-04 · Erros de tipo no `tsc` do site
- **Prioridade:** média
- **Observado em:** 2026-11-29
- **Evidência:** `npx tsc --noEmit -p site` acusa, entre outros: falta de tipos de `d3-force-3d` (`lib/ecossistema/layout.ts`), `ids` ausente em `EngineDoCatalogo` (`site/src/catalog-app/contexto.ts` e `island.ts`) e `IntersectionObserver` em `Window` (`site/src/catalog-app/island.ts`). O build não roda o `tsc`, então nada falha.
- **Proposta:** corrigir os tipos e incluir `tsc --noEmit -p site` no `validate` ou no CI.
- **Paga em:** 2026-12-02, fase 1 da spec `arquitetura-e-organizacao`: 27 erros corrigidos (entre eles um bug real: a recuperação de navegação da ilha de Fluxos usava `win` fora de escopo e o `try/catch` escondia o `ReferenceError`), e o check `tipos` do `validate` roda `tsc --noEmit` na raiz e no site.
