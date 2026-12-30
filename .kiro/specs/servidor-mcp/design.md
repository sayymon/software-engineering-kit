# Design: servidor MCP do kit

Decisões do dono:
- **2026-12-08:** o pacote é publicado no npm pela release e serve pt-BR e en.
- **Mesmo dia, depois:** o servidor roda local, sem consultar o GitHub a cada leitura, com uma ferramenta que sincroniza e outra que sugere enriquecer o kit por issue ou PR.
- **Mesmo dia, por fim:** nomes em inglês, download só do que a conversa usa, envio pela conta da pessoa e convite para dar estrela.

## Visão geral

Decisões do dono, na segunda revisão do mesmo dia:
- **Nomes e descrições em inglês:** as ferramentas têm nome e descrição em inglês.
- **Pasta local em inglês:** os arquivos locais seguem os nomes em inglês.
- **Download sob demanda:** o servidor baixa só o que a conversa usa.
- **Contribuição pela conta da pessoa:** quem envia issue ou PR é a pessoa. O servidor pode sugerir uma estrela no repositório, conforme o contexto.

```text
quem usa: cliente MCP (Claude Code, OpenCode, Kiro…)
  └─ npx sek-mcp      (stdio, local)
       cache ~/.cache/sek-mcp/<tag>/<locale>/
         ├─ manifest.json                       ← baixado na 1ª chamada do idioma (~350 KB gz): índice, relações, hash de cada arquivo
         ├─ flows.json                          ← asset único do idioma, baixado ao ler o primeiro fluxo
         ├─ guide.json                          ← asset do guia (papéis, cargos, competências, preços), na 1ª chamada que usar
         └─ fundamentals/patterns/cqrs.md       ← baixado ao ler a nota, no caminho da rota em inglês do site
       search · read_note · read_flow · get_relations   → cache; o que falta é baixado da mesma tag e conferido pelo hash
       sync                                              → troca de versão (ou baixa tudo para uso sem rede)
       suggest                                           → parecidos + issue pré-preenchida + rascunho de nota/PR
       profile                                           → perfil local (porte, papel, cargo, nível, pessoa ou agente)
       guide_demand · roleplay · assess                  → guia da demanda, simulação de papéis e aferição, a partir do kit
```

## Conteúdo sob demanda

A release publica dois tipos de asset por idioma, cada um com o seu `.sha256`:
- **`kit-manifest-<locale>-<tag>.json.gz`:** tem `format`, `version`, `items` (o índice), `relations` e `files` (as notas). Cada item da lista traz `id`, caminho local, origem e `sha256`. Ocupa cerca de 350 KB compactado (medido em 2026-12-08).
- **`kit-flows-<locale>-<tag>.json.gz`:** tem os 21 fluxos do idioma, com cerca de 720 KB compactado.

Por que os fluxos vão num asset próprio:
- eles não têm arquivo no repositório, porque nascem do YAML do guia;
- um asset por fluxo encheria a release.

O fluxo é baixado no primeiro `read_flow` e serve a todos os fluxos depois disso.

Cada nota é lida no repositório, na tag (`raw.githubusercontent.com/sayymon/software-engineering-kit/<tag>/<fonte>`):
- o arquivo da tag não muda, então o servidor não precisa perguntar se houve atualização;
- o `sha256` do manifest confere cada arquivo antes de gravar.

Uma nota lida fica no cache, e a próxima leitura dela não usa rede.

- **Primeira chamada de um idioma:** baixa só o manifest daquele idioma. Quem só usa en não baixa o pt-BR.
- **`sync`:**
  - Pergunta qual é a release mais nova, com uma chamada à API de releases do GitHub.
  - Se houver versão nova, troca o manifest. As notas da versão anterior que têm o mesmo `sha256` são reaproveitadas sem novo download.
  - Opções: `check`, que só diz se há versão nova; `version`, para uma tag específica; e `all`, que baixa todas as notas e fluxos do idioma para uso sem rede.
- **Atualização do cache:** grava numa pasta nova e troca o ponteiro `current` só no fim. Se algo falhar, o cache anterior continua valendo.
- **Versões:** a versão do pacote npm e a do conteúdo são independentes. O servidor lê os manifests com o `format` que conhece. Um `format` maior faz o `sync` recusar e pedir a atualização do pacote.
- **Em todo resultado:** vão a versão do cache e a data do último `sync`.

## Nomes em inglês

- **Ferramentas:** `search`, `read_note`, `read_flow`, `get_relations`, `sync` e `suggest`.
  - Os parâmetros também são em inglês: `query`, `type`, `locale`, `limit`, `id`, `check`, `version`, `all` e `kind`.
  - A descrição de cada ferramenta e de cada parâmetro é em inglês. É o texto que o modelo lê para escolher a ferramenta.
  - Os valores de `locale` são `pt-BR` e `en`, e o padrão é `en`.
  - Quando a nota en não tem overlay, a resposta vem em pt-BR com `fallback: true`. Hoje é o caso de todas as notas.
- **Pasta local:** segue a rota em inglês do site, de modo que `/en/fundamentals/patterns/cqrs/` vira `en/fundamentals/patterns/cqrs.md`.
- **Limite medido:**
  - As pastas já estão em inglês nas rotas: `tools` (1.109 itens), `flows` (961), `fundamentals` (412) e `ai` (399), entre outras.
  - O nome do arquivo é o id da nota, e parte dos ids está em português, como `monolito_jvm_corporativo`.
  - Trocar o id muda URL e `ids.lock.json`, então fica fora desta spec. Se o dono quiser id em inglês, a decisão vai para a spec `renomeacao-software-engineering-kit` ou um ADR que revise o 0011. O manifest guarda o caminho local, então o servidor acompanha sem mudar código.
- **Repositório:** os arquivos em `content/` seguem com os nomes atuais. A pasta local é montada pelo manifest.

## Código do pacote em inglês

Decisão do dono em 2026-12-08: tudo o que fica dentro de `mcp/` é em inglês, porque o pacote é publicado para quem não lê português.
- **Em inglês:**
  - nomes de arquivo e de pasta (`format.ts`, `options.ts`, `server.ts`, `cache.ts`);
  - funções, tipos e opções (`cacheFolder`, `insideOf`, `writeAtomic`, `switchVersion`, `parseOptions`, `createServer`);
  - campos do formato dos assets (`format`, `version`, `generatedAt`, `items`, `relations`, `files`, `source`, `flows`) e do `state.json` (`current`, `syncedAt`, `starHint`).
- **Seguem a convenção do kit (português):**
  - o gerador em `tools/mcp/`, que é ferramenta interna;
  - os testes em `tests/mcp/`;
  - a API do site. O gerador traduz `tipo`, `nome`, `descricao` e `fonte` ao montar o manifest.

## Ferramentas

| Ferramenta | Entrada | Saída |
|---|---|---|
| `search` | `query`; `type`, `locale` e `limit` opcionais | Itens do índice com `id`, `type`, `name`, `description` e url do site. Os nomes que casam com a palavra inteira vêm antes dos que casam só pelo prefixo |
| `read_note` | `id`, `locale` | Front matter útil e corpo em Markdown, com cada `[[id]]` trocado por `[rótulo](url do site)`. Mostra também o caminho local |
| `read_flow` | `id` da demanda, `lane` opcional, `locale` | Raias com missão, passos, perguntas-chave, RACI, artefatos e gates, com url de cada nó |
| `get_relations` | `id`, `locale`, `limit` opcional | Arestas que saem e que chegam, com o tipo da relação |
| `sync` | `check`, `version` e `all`, opcionais | Versão anterior e nova, o que foi baixado e o tamanho, ou "up to date" |
| `suggest` | `kind` (`tool`, `technique`, `improvement`, `fix`), `title`, `description`, `sources` (url e data) e `target` (id, opcional) | Itens parecidos que já existem, o link de issue pré-preenchido e, para nota nova, o rascunho do arquivo no formato do kit |
| `profile` | `action` (`get`, `set`, `clear`) e os campos do perfil | O perfil guardado e os valores aceitos de cada campo |
| `guide_demand` | `demand` (id ou texto livre), `locale`; perfil opcional, senão o guardado | Caminho da demanda filtrado pelo perfil e as dicas de economia e otimização, com fonte e data |
| `roleplay` | `mode` (`rite`, `conversation`, `interview`), `target` (rito, papel ou cargo), `level`, `locale` | Persona, roteiro, regras para manter o papel e critérios do feedback final |
| `assess` | `action` (`checklist`, `start`, `answer`, `result`), `subject` (id de nota, ferramenta ou competência), `locale` | Checklist pelo perfil, ou a próxima pergunta com o que se espera da resposta, ou o resultado |

## Perfil, guia, papéis e aferição

Ampliação decidida pelo dono em 2026-12-08, depois das tarefas 1 a 6.

**O servidor não roda modelo.** Quem conversa, interpreta o papel e avalia a resposta é o modelo do cliente MCP. O servidor entrega o material curado do kit (persona, roteiro, perguntas, critérios e fontes), e cada resposta diz ao modelo como usá-lo. Assim, o servidor continua sem chave de API, sem rede além do GitHub do kit e sem guardar o que a pessoa responde fora da máquina.

### Asset do guia

Os dados que não estão nas notas Markdown entram num asset novo da release, `kit-guide-<locale>-<tag>.json.gz`, com `.sha256`, baixado na primeira chamada que precisar dele:
- papéis (`papeis.yaml`): missão, responsabilidades, perguntas-chave, ritos que facilitam e `atuacao_de_agente`;
- cargos (`journeys/cargos`): trilha, níveis com escopo e competência esperada, próximos passos e formatos de seleção;
- competências (`journeys/competencia_*`, `content/data/competencias.json`) e o checklist-base (`content/data/checklist-base.json`);
- variáveis de contexto (`variaveis.yaml` com `contexto: true`) e os valores aceitos;
- resumo de preços por ferramenta: plano gratuito ou aberto, menor plano pago, unidade, fonte e data, tirado de `content/data/precos`;
- pesos do decisor (`decisor.yaml`).

Entra no Zod do `format` 1, que ainda não foi publicado; o gerador `tools/mcp/` monta o asset e o smoke confere.

Também entram as etapas de seleção (formato, o que avaliam, como se preparar, armadilhas), as perguntas de cada rito e a autoavaliação de `competencias.json`, que o `roleplay` e o `assess` usam. Preço sem fonte `https` fica de fora.

**Teste local antes da publicação:** `npm run mcp:local` gera os três assets do build do site, monta um cache com todas as notas do repositório em `~/.cache/sek-mcp-local` (ou `--cache`), compila o pacote e mostra o comando `claude mcp add`. O servidor lê tudo do cache, sem rede.

### Perfil (`profile`)

- **Campos:**
  - `size` (porte: freelance, startup, pequena, media, grande);
  - `start` (ponto de partida: projeto_novo ou projeto_existente);
  - `jurisdiction` (texto livre, porque a variável do kit não tem lista fechada);
  - `team` (estrutura do time) e `client` (relação com o cliente), as outras duas variáveis de contexto do kit;
  - `role` (id de papel);
  - `position` e `level` (id de cargo e nível);
  - `actor` (`person` ou `agent`).

  Os valores aceitos vêm do asset do guia.
- **Onde fica:** em `profile.json` no cache, gravado com escrita atômica. É opcional: sem perfil, as ferramentas respondem para o caso geral e dizem quais campos mudariam a resposta.
- **Prioridade:** os argumentos de uma chamada valem mais que o perfil guardado, e só naquela chamada.
- **Privacidade:** o perfil não sai da máquina e `profile clear` apaga o arquivo.

### Guiar a demanda (`guide_demand`)

1. **Demanda:** um id de demanda vai direto ao fluxo. Texto livre é casado com os nomes e apelidos das demandas, e a resposta mostra a escolha e as alternativas para o modelo confirmar com a pessoa.
2. **Caminho:** o fluxo com as decisões `por_contexto` resolvidas pelo perfil:
   - as raias e passos do papel primeiro, depois os demais;
   - o RACI do papel;
   - gates obrigatórios e dispensáveis pelo porte;
   - artefatos com link;
   - técnicas e ferramentas de cada passo.
3. **Pessoa ou agente:** com `actor: agent`, a resposta destaca os passos com `alocacao` agente ou híbrida, os gates que pedem pessoa e o guia prático que vira skill. Com `person`, destaca o que dá para delegar a um agente.
4. **Economia e otimização:** sempre presente, com fonte e data em cada item; sem dado, a resposta diz "sem dado no kit" e não estima.
   - ferramentas do passo com plano gratuito ou aberto, ou com plano menor que o porte pede;
   - gates e artefatos dispensáveis pelo porte;
   - trabalho que um agente pode fazer e o custo de modelo do guia `controlar_custo_de_llm`;
   - critérios do decisor quando o passo é construir, comprar ou assinar.

- **Como ficou (tarefa 10, 2026-12-09):**
  - **Qual demanda:**
    - escolhe pelo id, pelo nome ou pela sigla, ou por uma palavra inteira do nome no texto (por exemplo "migração do banco" leva a `migracao`);
    - fora disso, devolve a lista de demandas com o propósito da raia orquestradora, para o modelo escolher com a pessoa;
    - a busca solta no propósito foi descartada: na rodada real, levou "nova funcionalidade" à demanda de apresentação.
  - **O que o porte muda:**
    - nos fluxos, o porte não muda nenhum passo (medido em 2026-12-09); as decisões `por_contexto` usam só `estrutura_do_time` e `relacao_com_cliente`;
    - o porte muda as ferramentas sugeridas e as dicas de economia, pelo `porte` que cada nota de ferramenta declara;
    - o asset do guia ganhou `toolSizes`, com o porte declarado por 526 ferramentas;
    - correspondência entre o porte do perfil e o porte da ferramenta: freelance → pessoa-fisica, startup e pequena → pequena, media → media, grande → grande;
    - ferramenta sem porte declarado continua candidata.
  - **Decisões e subtarefas condicionais:**
    - variável do perfil que satisfaz a condição: o passo mostra "no seu contexto";
    - variável do perfil que contradiz a condição: a decisão ou a subtarefa some;
    - variável que depende da própria demanda (por exemplo `tem_sla`): fica como "só quando".
  - **Pessoa ou agente:**
    - um passo é delegável quando todos os responsáveis (R) têm atuação de agente `execucao`;
    - para o agente, todo gate (decisão) pede uma pessoa;
    - o guia prático do passo aparece como skill.
  - **Economia:**
    - **ferramentas:** para cada categoria de ferramenta dos passos (até 8), mostra até 3 opções gratuitas e o plano pago mais barato que cabem no porte, ordenados por referências e sempre com fonte e data;
    - **contexto:** decisões resolvidas pelo contexto, com fonte na página do fluxo e a versão do kit;
    - **agente:** passos delegáveis, com o guia `controlar_custo_de_llm`;
    - **decisor:** critérios do decisor quando o passo fala em construir, comprar, assinar ou contratar;
    - **sem dado:** quando não há dado, diz que não há e não estima.

### Assumir papéis (`roleplay`)

- **Modos:**
  - `rite`: refinamento, planning, daily, review, retrospectiva, post-mortem, PI Planning e outros ritos dos fluxos e notas do kit, com pauta, papéis presentes e saídas esperadas;
  - `conversation`: o modelo faz o gestor, QA, tech lead, superior ou stakeholder, a partir da missão e das perguntas-chave do papel;
  - `interview`: entrevista para um cargo e nível, nos formatos de `selecao` do cargo (técnica, comportamental STAR, system design, revisão de código, case de produto), com a competência esperada do nível.
- **Resposta:** persona (quem é, o que cobra, o que preocupa), roteiro em etapas, regras para o modelo manter o papel e não dar a resposta pronta, e os critérios do feedback final com link para as notas.
- **Prompts MCP:** os mesmos modos também ficam expostos como prompts do protocolo (`simulate_rite`, `simulate_conversation`, `mock_interview`), que os clientes mostram como comandos.
- **Como ficou (tarefa 11, 2026-12-09):**
  - **Rito:**
    - o modelo faz os presentes (facilitador, apoio e consultados), menos o papel da pessoa;
    - roteiro: premissas, perguntas do rito e saídas com link;
    - o modelo planta uma vez uma das armadilhas do rito ("evitar"), para ver se a pessoa percebe;
    - o feedback segue o "esperado" e as técnicas do rito.
  - **Conversa:**
    - persona: a descrição e as responsabilidades do papel;
    - perguntas: as perguntas-chave dos passos em que o papel responde (R ou A), ordenadas pelo tema; sem demanda, só as que dividem uma palavra com o tema;
    - na rodada real, um gerente perguntado sobre promoção trouxe as perguntas de criação de unidade, e por isso entrou o filtro por tema, com palavras vazias;
    - com gerente ou mentor, entra o degrau do perfil e o próximo nível, que é o `next` do nível ou, sem ele, o nível seguinte da escada.
  - **Entrevista:**
    - etapa de seleção do cargo, com formato, exemplos (ou, sem eles, o que a etapa avalia), armadilhas e critérios;
    - o nível vem do perfil, e a empresa é fictícia: uma raiz inventada mais a palavra do segmento, estável pelos argumentos para a pessoa poder repetir, com o aviso de renomear se coincidir com uma real.
- **Empresa da simulação:** a entrevista e as conversas acontecem numa empresa fictícia do mesmo segmento e porte que a pessoa escolher (por exemplo, fintech de crédito de porte grande, seguradora média, varejo online startup), decisão do dono em 2026-12-08.
  - O nome é inventado a partir do segmento e não deriva de marca real: nada de anagrama ou trocadilho de empresa existente. Uma marca reconhecível faria o modelo atribuir à empresa real um processo seletivo e uma cultura que o kit não verificou.
  - O cenário (produto, sistemas, desafios do time) vem do segmento e do porte, e o processo seletivo é o do cargo de mercado do kit.
  - Se a pessoa quiser se preparar para uma empresa real, ela conta o que sabe da vaga, e o modelo usa só isso, marcado como informação dela.
- **Limites:** nenhuma persona representa pessoa real.

### Aferir proficiência (`assess`)

- **`checklist`:** itens de competência pelo perfil, a partir das competências esperadas do cargo e nível e do checklist-base, cada um com a nota do kit que o ensina.
- **`start`:** monta uma avaliação de uma ferramenta, conceito ou competência a partir da nota do kit (seções, armadilhas, relações), em três níveis (fundamental, intermediário, avançado), e devolve a primeira pergunta.
- **Quem julga:** o modelo do cliente, comparando a resposta com o que o kit diz que se espera; o servidor só fornece o mecanismo (decisão do dono em 2026-12-08).
- **`answer`:** recebe a avaliação que o modelo fez da resposta da pessoa (acertou, parcial ou errou), guarda e devolve a próxima pergunta, mais funda se acertou ou de revisão se errou. Cada pergunta traz o que se espera da resposta, para o modelo avaliar pelo kit e não pela própria opinião.
- **`result`:** o nível alcançado e as lacunas, cada uma com a nota para estudar, comparado com a competência esperada do cargo e nível do perfil. Chamado antes da última pergunta, quando a pessoa quer parar, encerra a avaliação com o parcial: só os níveis completos contam como alcançados, o nível interrompido aparece com a nota das perguntas respondidas e o histórico marca `partial`. Achado num teste no Claude Code em 2026-12-08. Na comparação com o perfil, nível esperado que não chegou a ser perguntado aparece como "not assessed yet", e nível sem material no kit é informado; "not reached yet" fica para nível avaliado abaixo do esperado; se a aferição terminou sozinha num nível abaixo, a frase diz em qual nível parou e que o esperado não foi perguntado.
- **Guarda:** o histórico fica em `assessments.json` no cache, só na máquina, sem telemetria. A pessoa pode apagar com `profile clear`.
- **Como ficou (tarefa 12, 2026-12-08):**
  - **Assuntos:** nota do kit (ferramenta, padrão, algoritmo, guia), técnica do guia (que não tem nota Markdown e entrou no asset do guia) ou área de competência.
  - **Perguntas, no máximo duas por nível:**
    - fundamental: o que é e um exemplo;
    - intermediário: quando usar, quando evitar e alternativas;
    - avançado: como aplicar, seções técnicas da nota (trade-offs, pseudocódigo, contramedidas), casos de uso ligados e técnicas ou padrões que o assunto apoia.
  - **Pergunta casada com o material (achado no teste no Claude Code, 2026-12-08):** cada pergunta só pede o que o material responde.
    - Sem exemplo na nota, a pergunta é "em que tipo de projeto ou cenário costuma ser usado", com os casos de uso como opções.
    - "Quando evitar" só existe com critérios escritos na nota, e as alternativas viram pergunta própria ("cite ao menos uma").
    - Em gabarito de lista (casos de uso, alternativas), uma opção bem explicada basta, e o texto avisa isso ao modelo.
    - Por isso, nota de ferramenta de catálogo costuma ter uma pergunta só no intermediário.
  - **A aferição enriquece o kit (decidido pelo dono em 2026-12-08):**
    - **Além do gabarito:** `answer` aceita `beyond_kit`, um resumo curto, escrito pelo modelo, de um ponto correto que a pessoa trouxe e o gabarito não tem.
      - O veredicto não muda.
      - A resposta da ferramenta orienta o modelo a perguntar se a pessoa quer propor o ponto e, com o sim, a chamar `suggest` (`kind: improvement`, `target`: o assunto), com fonte quando houver.
      - O resumo não é guardado: só passa pela conversa.
    - **Nível sem material:** o `start` e o `result` convidam a pessoa a contribuir com esse nível pelo mesmo caminho.
    - **Curadoria:** continua no kit. A sugestão vira issue com o rótulo `via-mcp`, passa por revisão e precisa de fonte.
    - **O que fica fora:** o modelo não pontua contra opinião própria quando o kit não tem gabarito. A nota continua comparável entre pessoas.
    - **Spec própria:** o relatório de notas com banco raso e o enriquecimento delas ficam na spec `afericao-enriquece-kit`.
  - **Pontuação:** correto vale 1, parcial vale 0,5 e errado vale 0. O nível é alcançado com 75%, e a avaliação para no primeiro nível não alcançado. Nível sem material no kit é pulado e informado.
  - **Frases de faixa do catálogo:** frases como "Referência da faixa…", repetidas em mais de cem notas de ferramenta, não viram resposta esperada. Sem exemplo na nota, os casos de uso fazem esse papel.
  - **Sugestão de assunto no checklist:** só quando o nome da nota é exatamente o item ou uma habilidade do detalhe. A área inteira também é oferecida como assunto. A ligação curada entre item de competência e nota é a DT-31.
  - **Retomada (decidida pelo dono em 2026-12-08, achada no teste no Claude Code):** `start` ganha `mode` (`auto`, `resume`, `restart`).
    - Em `auto`, se o assunto tem sessão aberta com resposta ou um resultado parcial ou abaixo do topo, a ferramenta não abre sessão: descreve onde parou e pede ao modelo que pergunte à pessoa se retoma ou recomeça.
    - `resume` continua a sessão aberta; de um resultado, abre sessão nova com os veredictos guardados (todos, se foi parcial; só os dos níveis alcançados, se parou num nível), então a pessoa refaz só a partir do nível não alcançado.
    - Validade: 90 dias e a mesma versão do kit. Fora disso, `auto` e `resume` recomeçam do zero e dizem por quê, porque as perguntas podem ter mudado.
    - Para isso o histórico guarda a versão do kit e os veredictos (id da pergunta, nível, veredicto), nunca a resposta. Sessões abertas do mesmo assunto são descartadas quando uma nova começa.
  - **Resposta só em texto:** a resposta das ferramentas vai só em texto, sem `structuredContent`. No Claude Code, a resposta com as duas partes chegou ao modelo só com os dados, e as perguntas se perdiam. Os dados ficam em `_meta` (`sek-mcp/data`) para testes e integrações.

## Contribuição (`suggest`)

O servidor não guarda credencial nem escreve no GitHub. A ferramenta prepara a contribuição, e quem envia é a pessoa, com a própria conta.

1. **Antes de sugerir:** procura no índice nomes e apelidos parecidos. Se já existir, devolve o item e pergunta se a sugestão é uma correção dele.
2. **Issue:** devolve o link `github.com/sayymon/software-engineering-kit/issues/new?template=content_suggestion.yml&…` com tipo, título, alvo e proposta preenchidos.
   - As fontes vão com data, e o que não foi confirmado fica "não verificado".
   - O link fica abaixo de 8 KB. Se o texto passar disso, ele é cortado com aviso.
3. **PR:** para nota nova, devolve o rascunho do arquivo:
   - caminho em `content/pt-BR/...`, onde o conteúdo do kit nasce;
   - front matter validado pelo Zod do tipo;
   - corpo sem travessão nem emoji.
   
   Vem junto o roteiro: fork, branch, `npm run validate` e PR em Conventional Commits. O agente de quem usa segue o roteiro com a conta da pessoa e o ok dela. O MCP não executa `git` nem `gh`.
4. **Template:** o `content_suggestion.yml` ganha a opção "New tool or technique / Nova ferramenta ou técnica" e o campo `origin`, que o link preenche com `sek-mcp`. O rótulo `via-mcp` saiu da URL em 2026-12-30: a documentação do GitHub prevê 404 para quem não pode rotular. O campo marca a origem para todos, e o rótulo entra na triagem.

| Opção para abrir issue ou PR | Resultado |
|---|---|
| A. Link pré-preenchido e rascunho do arquivo; a pessoa envia | Escolhida pelo dono: sem credencial no servidor, com revisão humana antes de publicar |
| B. O servidor chama `gh` da máquina | Descartada: o servidor passaria a executar comandos e escrever em nome da pessoa |
| C. Token do GitHub em variável de ambiente | Descartada: credencial no servidor, contra a política de segredos do kit |

## Convite para dar estrela

O servidor pode lembrar a pessoa de dar estrela no repositório quando o kit ajudou. Quem dá a estrela é a pessoa, porque o servidor não tem conta nem token.

- **Quando aparece:** só depois de um uso que deu certo e indica valor, e com espaçamento:
  - um `read_flow` respondido;
  - um `suggest` montado;
  - a primeira `sync` concluída.
  
  Antes disso, a pessoa precisa ter feito pelo menos 10 chamadas que deram certo, e o convite aparece no máximo uma vez a cada 30 dias. Nunca aparece em erro, em `search` ou em resposta vazia.
- **Forma:** um campo `hint` separado do conteúdo, em inglês, e a ferramenta pede ao modelo que repasse o convite só se fizer sentido na conversa. O texto é "If the kit helped, a star at github.com/sayymon/software-engineering-kit helps other engineers find it."
- **Desligar:** com `--no-star-hint`. O servidor também para de mostrar depois de 3 convites.
- **Privacidade:**
  - O contador fica num arquivo local do cache, com chamadas, data do último convite e convites mostrados.
  - Nada sai da máquina: sem telemetria e sem chamada ao GitHub para saber se a pessoa já deu estrela.

## Campo `fonte` na API

O `index.json` ganha, em cada item, o campo opcional `fonte` com o caminho do arquivo:
- uma nota aponta para o `.md`;
- um item gerado do guia aponta para o YAML;
- uma entidade derivada sem arquivo não leva o campo.

No `en`, aponta para o overlay quando ele existe e para o pt-BR quando não existe. É um campo novo, então o endpoint segue na v1. O manifest usa o `fonte` como origem (campo `source` de `files`) do download. O servidor só acha uma nota pelo índice, nunca por um caminho vindo do agente.

## `llms.txt`

O build gera o `llms.txt` na raiz do site, com:
- o resumo do kit;
- os fluxos e hubs, cada um com link da página, do JSON e da fonte no GitHub na tag;
- as instruções de leitura (`[[id]]` pelo `index.json`, arquivo pelo `fonte`);
- a instalação do MCP.

O smoke confere o arquivo e os links internos.

## Pacote npm

- **Pasta:** `mcp/` neste repositório, com `package.json` próprio, `name: sek-mcp`, `bin` e SPDX MIT. O nome `sek-mcp` (Software Engineering Kit), escolhido pelo dono, estava livre no npm em 2026-12-08.
- **Dependências:** só `@modelcontextprotocol/sdk` (1.32.2, MIT, versão exata) e `zod`. Gzip, `fetch` e `crypto` vêm do Node 22.
- **Workspace:** o `mcp/` é um workspace do npm da raiz, com um lock só. O `npm ci`, o `npm audit` e o dependency-review da CI passam a cobrir o pacote sem passo novo.
  - O SDK traz 86 pacotes, entre eles Express e Hono, usados no transporte HTTP que o servidor não usa (medido em 2026-12-08).
  - O pacote fica `private` até a tarefa 17, e o `llms.txt` e a página do MCP só aparecem quando ele deixar de ser.
- **Estado local:** fica no cache, no `state.json`, com a versão atual, a data do último `sync` e o contador do convite. Nenhum dado pessoal vai para ele.
- **Cache:**
  - Fica em `$XDG_CACHE_HOME` ou `~/.cache` no Linux e no macOS, e em `%LOCALAPPDATA%` no Windows.
  - Pode ser trocado por `--cache <pasta>` na linha de comando do cliente. Não é lido de variável de ambiente.
- **Transporte:** stdio. Um servidor HTTP remoto fica fora do escopo.

## Segurança

- **Rede:** lista fechada de destinos:
  - `api.github.com/repos/sayymon/software-engineering-kit/releases`;
  - os downloads de asset do mesmo repositório (`github.com/.../releases/download/` e o redirecionamento para `release-assets.githubusercontent.com` ou `objects.githubusercontent.com`), com a lista conferida a cada redirecionamento;
  - `raw.githubusercontent.com/sayymon/software-engineering-kit/<tag do manifest>/`, onde a tag vem do manifest e não do agente.
- **Limites e integridade:**
  - Há limite de 30 s por requisição, de 10 MB por manifest e de 1 MB por nota.
  - Todo arquivo tem o `sha256` conferido antes de ser gravado.
  - O manifest é conferido pelo `.sha256` da release e validado pelo Zod do `format`.
- **Entrada do agente:**
  - O `id` passa por `^[a-z0-9_-]{1,120}$` e precisa existir no manifest. O caminho lido e o gravado vêm sempre do manifest, nunca da entrada.
  - O caminho local é normalizado e precisa ficar dentro da pasta do cache.
  - `locale`, `type`, `kind` e `format` vêm de listas fechadas.
  - As URLs em `sources` precisam ser `https`, e o servidor não as abre.
  - Textos têm limite de tamanho.
  - `--cache` precisa ser um caminho absoluto.
- **Hosts de asset do GitHub:** `release-assets.githubusercontent.com` e `objects.githubusercontent.com` não pertencem só ao repositório. Por isso valem apenas como destino de um redirecionamento, nunca como endereço inicial (`redirectOnly`, revisão da tarefa 13).
- **Prompts:** os argumentos têm os mesmos limites das ferramentas (id, tamanho e lista de segmentos), porque entram no texto que o modelo lê.
- **Credencial:** nenhuma. Nenhuma variável de ambiente é lida para autenticar.
- **Erros:** mensagem curta, sem stack, caminho absoluto nem corpo de resposta.
- **Saída:** o conteúdo do kit é dado. O README avisa que é texto para o modelo ler, não instrução. O `hint` da estrela vai separado do conteúdo.
- **Cadeia de suprimentos:** o pacote npm sai por trusted publishing com `--provenance` e SBOM. Os assets saem com `sha256`, publicados pelo mesmo workflow da release.

## Publicação

O `release.yml` ganha duas mudanças:
1. **Assets de conteúdo:** o job `verify` gera `kit-manifest-<locale>-<tag>.json.gz` e `kit-flows-<locale>-<tag>.json.gz`, com o `.sha256` de cada um. O job `release` anexa todos à release com o `gh release create` que já existe.
2. **Job `publish-mcp`:** depende de `verify` e tem `permissions: id-token: write, contents: read`. Ele faz build do `mcp/` e roda `npm version <tag> --no-git-tag-version` e `npm publish --provenance --access public`. Uma pré-release publica com `--tag next`.

O dono configura o trusted publisher no npm uma vez. O passo fica em `docs/operacao/publicacao.md`.

Como ficou, em 2026-12-09:
- **Documentação do npm:** foi lida para conferir o desenho.
  - O trusted publishing pede npm 11.5.1 ou mais novo. O job fixa a versão 11.21.3, porque o Node 22 traz o npm 10.
  - Com trusted publishing, a provenance sai automática e o `--provenance` não é necessário.
  - O publisher é configurado nas configurações de um pacote que já existe. Por isso a primeira versão é publicada à mão pelo dono.
  - Uma configuração que não publica em 2 dias expira.
- **Pacote privado:** enquanto o `package.json` do `mcp/` estiver marcado como `private`, o `publish-mcp` pula todos os passos.
- **Ordem dos jobs:** o `deploy-pages` espera o `publish-mcp`. Assim o site nunca anuncia um pacote que não está no npm.
- **SBOM:** é CycloneDX, gerado com `npm sbom --workspace mcp`, e só traz a árvore de dependências do pacote.

## Evals

Os testes provam que cada ferramenta responde certo quando é chamada. O eval mede se o modelo escolhe a ferramenta certa, com os argumentos certos, a partir da descrição em inglês. Opção C, decidida pelo dono em 2026-12-08, que roda só na máquina dele:

- **Roteiro manual com o MCP Inspector** (`npx @modelcontextprotocol/inspector`, ferramenta oficial do protocolo), a cada mudança de nome, descrição ou schema de ferramenta:
  - listar as dez ferramentas e os três prompts e ler as descrições;
  - chamar cada uma com uma entrada boa e uma ruim.
  
  O roteiro fica em `mcp/evals/README.md`.
- **Eval com modelo, antes de cada publicação:** `mcp/evals/` tem de 30 a 40 casos, com pelo menos três para cada ferramenta nova (`guide_demand`, `roleplay`, `assess`, `profile`).
  - Cada caso é um pedido em linguagem natural, em pt-BR e em inglês, com a ferramenta e os argumentos esperados. Exemplo: "como o kit conduz um incidente SEV1?" espera `read_flow` com `incidente`.
  - O script entrega as ferramentas do servidor a um modelo Claude, registra a primeira chamada de cada caso e imprime a taxa de acerto e os erros.
  - Não roda na CI e não entra no `npm test`.
  - A chave de API vem do ambiente da máquina do dono (`ANTHROPIC_API_KEY`), nunca do repositório. O script não grava a chave nem a imprime.
  - Os resultados com data ficam em `docs/registros/` quando servirem de evidência para mudar uma descrição.

## Página do MCP no site

- **Onde:** selo `MCP` no cabeçalho, ao lado do `3D` (`site/src/common/components/Header.astro`), no mesmo estilo, levando a `/<locale>/mcp/` em pt-BR e en.
- **Conteúdo:**
  1. o que é e o que entrega;
  2. instalação passo a passo, com um bloco copiável por cliente (Claude Code, Claude Desktop, Cursor, Kiro, OpenCode) e como conferir;
  3. cada ferramenta com o que faz, um pedido de exemplo e o que volta;
  4. casos de uso: guiar uma demanda pelo perfil, simular um rito, preparar uma entrevista, aferir uma ferramenta, sugerir algo ao kit;
  5. vantagens e limites: local, sob demanda, sem rede depois do `sync all`, conferido por sha256, sem conta, sem modelo no servidor;
  6. privacidade: perfil e avaliações só na máquina, sem telemetria, convite de estrela e `--no-star-hint`;
  7. quem faz o quê, em destaque: o servidor só fornece o mecanismo e o material do kit. Quem conversa, interpreta os papéis e julga as respostas é o modelo do cliente que a pessoa já usa. O kit não recebe nem guarda nada: nenhuma resposta, perfil ou resultado sai da máquina.
- **Fonte única:** nomes e descrições das ferramentas são lidos do pacote (`mcp/src/tools/*`), então a página acompanha o código.
- **Quando aparece:** a mesma regra do `llms.txt` (`mcpPublicado()`). Antes da publicação, nem o selo nem a página são gerados.
- **Como ficou (tarefa 16):**
  - **Regra de publicação:** fica em `site/src/common/mcp.ts`, usada pelo `llms.txt` e pela página.
  - **`KIT_MCP_PAGINA=1`:** liga o selo e a página num build local, para ver e testar antes da primeira publicação. A CI e o site publicado não usam a variável.
  - **Fonte única:** nomes e descrições vêm de `mcp/src/catalog.ts`, e um teste confere o catálogo contra o que o servidor lista pelo protocolo.
  - **Idiomas:** o texto da página é do site, em pt-BR e en. A descrição que o modelo lê aparece em inglês, num bloco recolhido.
  - **Blocos de instalação:** seguem o formato que o repositório já usa em `.mcp.json`, `.kiro/settings/mcp.json` e `opencode.json`.

## Testes

Área nova `mcp` em `tests/areas.ts`:
- **Unidade:**
  - wikilinks, busca, fluxo, relações, validação de entrada e caminho local em inglês;
  - convite de estrela: só depois de 10 chamadas, espaçamento de 30 dias, teto de 3 e `--no-star-hint`;
  - `suggest`: link abaixo de 8 KB, rascunho que passa no schema e item parecido encontrado.
- **Download sob demanda:** os testes usam um servidor HTTP local de fixture e cobrem:
  - primeira chamada baixando só o manifest do idioma;
  - nota baixada uma vez e lida do cache depois;
  - `sha256` errado, que recusa;
  - `sync` com reaproveitamento de notas iguais;
  - `format` maior, que recusa;
  - falha no meio, que mantém o cache;
  - `sync --all`.
- **Integração:** cliente do SDK por stdio chama as dez ferramentas e os três prompts, com nomes e descrições em inglês.
- **Abuso:**
  - um id com `../`;
  - um caminho do manifest que sai do cache;
  - um `--cache` relativo;
  - uma URL fora da lista;
  - uma resposta acima do limite;
  - um erro sem stack.
- **Smoke:** `llms.txt`, campo `fonte` e os manifests gerados pelo build valendo contra o Zod do `format` 1, com o hash de cada arquivo batendo com o repositório.

## Riscos

- **Cache velho:** quem não sincroniza fica com conteúdo antigo. Todo resultado mostra a versão e a data, e `sync` com `check` diz se há versão nova.
- **Limite do GitHub sem token:** a API dá 60 chamadas por hora por IP. O `sync` faz uma chamada, e as notas vêm do raw, que não foi verificado quanto a limite. Uma conversa lê poucas notas, e cada nota é baixada uma vez por versão.
- **Primeiro uso sem rede:** sem cache, nada funciona. A mensagem pede rede para o primeiro `sync`, e `sync --all` prepara o uso sem rede.
- **Convite de estrela insistente:** o convite tem regras de frequência e teto, e o `--no-star-hint` desliga. Se aparecer reclamação, o padrão passa a ser desligado.
- **Sugestões de baixa qualidade:** o rótulo `via-mcp` separa essas issues, e o template exige fonte. O kit não aceita conteúdo sem fonte.
