# Design: glossário de engenharia

## 1. Inventário de termos

Fontes: problema 6 da avaliação, rótulos de `site/src/common/i18n/pt-BR.json`, texto de `content/guide/**` e o que o dev júnior anotou ao navegar. Conferido contra `content/guide/catalogos/*.yaml`, `content/guide/ritos.yaml`, `content/pt-BR/**` e `content/ids.lock.json` em 2026-12-04. "Apelido" quer dizer acrescentar `aliases` e `glossario: true` à nota que existe. "Nova" quer dizer criar a nota.

### 1.1 Modelo do fluxo (aparece nos rótulos de todas as páginas de fluxo)

| Termo | Apelidos | Onde aparece | Destino | Ação |
|---|---|---|---|---|
| Demanda | fluxo de demanda | `tipo.demanda`, `/flows/` | falta | nova `abordagem` `demanda_de_trabalho` |
| Raia | lane, swimlane | `col.lane`, `f.raias`, `flow.modal.raia`, legenda | falta | nova `abordagem` `raia` |
| Tarefa | | `f.tarefas`, painel | falta | nova `abordagem` `tarefa_do_fluxo` |
| Subtarefa | subtarefa condicional | `flow.legend.subtarefa`, `tipo.subtarefa` | falta | coberta no corpo de `tarefa_do_fluxo`, apelido |
| Decisão | gate, gateway, bifurcação | `flow.legend.bifurcacao`, `node.bifurcacao` | falta | nova `abordagem` `decisao_do_fluxo` |
| Playbook | | `f.playbooks`, `s.playbooks`, modal | falta | nova `abordagem` `playbook` |
| Pergunta-chave | | `f.perguntas_chave` | falta | coberta no corpo de `playbook`, apelido |
| Papel | função | `tipo.papel`, `/flows/papeis/` | falta (só as páginas de cada papel) | nova `abordagem` `papel_no_time` |
| Matriz RACI | RACI, R, A, C, I, responsável, aprova, consultado, informado | `flow.modal.raci.*` | falta (`matriz_de_papeis` é outro artefato) | nova `abordagem` `matriz_raci` |
| Rito | cerimônia | `flow.modal.rito`, `flow.modal.ritos` | falta | nova `abordagem` `rito` |
| Artefato | | `flow.modal.artefato`, `f.artefatos` | falta | nova `abordagem` `artefato_de_trabalho` |
| Tipo de artefato | | `f.artefato_tipo` | falta | coberta no corpo de `artefato_de_trabalho` |
| Variável do fluxo | variável | `tipo.variavel`, `section.flows.variaveis` | falta | nova `abordagem` `variavel_do_fluxo` |
| Técnica | | `tipo.tecnica`, `facet.tecnicas` | falta | nova `abordagem` `tecnica_de_trabalho` |
| Requisito | requisito funcional, requisito não funcional | `tipo.requisito` | falta | nova `abordagem` `requisito` (conferir colisão de id com o tipo na tarefa 1) |
| Estratégia | | `tipo.estrategia` | falta | coberta no corpo de `tecnica_de_trabalho` |
| Diagrama de processo | BPMN | perspectivas do fluxo | falta | nova `abordagem` `modelagem_de_processo`; Mermaid fica com a nota de ferramenta `mermaid` |

Os ids acima são propostas e são conferidos contra `content/ids.lock.json` na tarefa 1.

### 1.2 Dia a dia do desenvolvimento

| Termo | Apelidos | Destino | Ação |
|---|---|---|---|
| Pull request | PR, merge request, MR | falta | nova `abordagem` `pull_request` |
| Branch | ramo | `tec_estrategia_de_branches` | apelido |
| Desenvolvimento em tronco | trunk, trunk-based | `tec_trunk_based_development` | apelido |
| Merge | integrar, rebase | falta | coberto em `pull_request`, apelido |
| Code review | revisão de código, CR | `tec_code_review` | apelido |
| CI/CD | integração contínua, entrega contínua, pipeline | `tec_ci_cd` | apelido |
| Deploy | implantação | falta | nova `abordagem` `implantacao` |
| Deploy gradual | rollout | `tec_deploy_gradual` | apelido |
| Canary | canário | `tec_canary_release` | apelido |
| Feature flag | sinalizador, toggle | `tec_feature_flags` | apelido |
| Rollback | reversão | `tec_rollback` | apelido |
| Hotfix | correção urgente | `tec_hotfix` | apelido |
| Release | versão, lançamento | falta | coberta em `implantacao`, apelido |
| Ambiente | staging, homologação, produção | falta | nova `abordagem` `ambientes` |
| Regressão | teste de regressão | `tec_teste_regressao` | apelido |
| Bisect | bisseção | `tec_bisect` | apelido |
| Reprodução mínima | repro | `tec_reproducao_minima` | apelido |
| Spec | especificação | `tec_spec_driven_development` | apelido |
| ADR | registro de decisão | `tec_adrs` | apelido |
| DoR | Definition of Ready | `tec_definition_of_ready` | apelido |
| DoD | Definition of Done | artefato `definition_of_done` | apelido |
| Critérios de aceite | critério de aceitação | `tec_criterios_aceitacao` | apelido |
| Backlog | | falta | nova `abordagem` `backlog` |
| Spike | | demanda `spike` (fluxo) | apelido no fluxo, se `derived` aceitar; senão nota `abordagem` curta |
| Dívida técnica | | demanda `divida_tecnica` | idem |
| IaC | infraestrutura como código | falta como conceito | nova `abordagem` `infraestrutura_como_codigo` |
| Stakeholder | interessado | papel `stakeholder` | apelido |

### 1.3 Incidente e confiabilidade

| Termo | Apelidos | Destino | Ação |
|---|---|---|---|
| Severidade | SEV, SEV1, SEV2, SEV3 | `tec_matriz_severidade` | apelido |
| Comando do incidente | IC, comandante do incidente | falta | nova `tecnica` `tec_comando_do_incidente` |
| War room | sala de crise | falta | coberta em `tec_comando_do_incidente`, apelido |
| Plantão | on-call | `tec_oncall_rotation` | apelido |
| Triagem | | falta | nova `tecnica` `tec_triagem` |
| Runbook | | `tec_runbook` | apelido |
| Post-mortem | postmortem, blameless | `tec_blameless_postmortem` (o artefato `post_mortem` é o documento) | apelido na técnica |
| Causa raiz | RCA | falta (`tec_ishikawa` é um método) | nova `tecnica` `tec_analise_de_causa_raiz` |
| Linha do tempo do incidente | timeline | `tec_linha_do_tempo` | apelido |
| Página de status | status page | `tec_status_page` | apelido |
| SLO e SLI | SLO, SLI | `tec_slo_sli` | apelido |
| SLA | acordo de nível de serviço | falta | nova `abordagem` `sla` |
| Orçamento de erro | error budget | `tec_error_budget` | apelido |
| MTTR | tempo de recuperação | falta | nova `abordagem` `metricas_de_incidente` (MTTR, MTTD, MTTA) |
| RTO e RPO | | `confiabilidade_e_dr` | apelido |

### 1.4 Segurança

| Termo | Apelidos | Destino | Ação |
|---|---|---|---|
| CVE | vulnerabilidade conhecida | falta | nova `abordagem` `cve` |
| CVSS | | `tec_cvss` | apelido |
| EPSS | | falta | nova `abordagem` `priorizacao_de_vulnerabilidades` (EPSS e KEV); coordenar com as lacunas de Segurança |
| KEV | | falta | coberto na nota acima |
| SAST, DAST, SCA | | `sast_dast_sca` | apelido |
| SBOM | | `sbom_provenance` | apelido |
| OWASP Top 10 | | `owasp_top_10_2025` | apelido |
| LGPD | proteção de dados pessoais | falta | nova `abordagem` `protecao_de_dados_pessoais`; a lei é citada como exceção de referência com edição |

### 1.5 Produto e escala

| Termo | Apelidos | Destino | Ação |
|---|---|---|---|
| OKR | | `tec_okrs` | apelido |
| MVP | produto mínimo viável | falta | nova `abordagem` `mvp` |
| Teste A/B | A/B | `tec_teste_ab` | apelido |
| WSJF | | `tec_wsjf` | apelido |
| PI Planning | PI | rito `rito_pi_planning` | apelido |
| I&A | Inspect and Adapt | rito `rito_inspect_adapt` | apelido |
| ART | trem de entregas | falta | nova `abordagem` `trem_de_entregas`; coordenar com as lacunas de Escala |
| RTE | | papel `rte` | apelido |

Total: 75 termos. 28 notas novas (13 do modelo do fluxo, 5 do dia a dia, 5 de incidente, 3 de segurança e 2 de produto e escala), mais spike e dívida técnica se o item do fluxo não aceitar apelido. O resto vira apelido em nota que existe.

### 1.6 Vocabulário do kit (sem nota, decisão 2)

Destaque (essencial, custo-benefício, qualidade máxima), perspectiva, atuação de agente (não, apoio, execução), Decisor, portão de orçamento (`s.matrix.gate`), "não verificado", caso de uso, funcionalidade, saturação, contaminação. Vão para a seção "Como ler o kit" de `/glossario/`, com chaves `glossario.kit.<termo>` em pt-BR e en. Caso de uso, funcionalidade e categoria já são tipos do catálogo com página de índice, e a seção aponta para elas.

## 2. Esquema

- `lib/common/schema/common.ts`: `glossario: z.boolean().optional()` em `baseShape`. O `derived` de `lib/flows/schema/guide.ts` herda.
- Nenhum campo novo para o termo: o nome é `nome`, as siglas e os sinônimos são `aliases`, a definição curta é `descricao`.
- `aliases` não é campo traduzível (`BASE_TRANSLATABLE` só tem `nome`, `descricao` e `body`). Por isso os apelidos guardam siglas e os nomes em inglês de uso comum (lane, gate, on-call), e o overlay `en` traduz o `nome`. A busca e a ligação automática usam `nome` do idioma mais `aliases`.

## 3. Índice derivado

`lib/common/glossario/index.ts` (sem Zod e sem `node:*`, para servir ao navegador):

```ts
export type Termo = { id: string; nome: string; aliases: string[]; descricao: string; url: string };
export function chaveDeBusca(s: string): string; // NFKD, sem marcas, minúsculas
export function indexar(termos: Termo[]): Map<string, Termo>; // nome e apelidos -> termo; colisão lança erro
export function ligarPrimeiraMencao(texto: string, idx: Map<string, Termo>, ja: Set<string>, pular?: string): Array<string | Termo>;
```

- A lista de termos sai das entidades com `glossario: true` no build (`site/src/common/render/`), e vira `api/glossario.json`.
- `ligarPrimeiraMencao` casa palavra inteira, com caixa exata para siglas de até 5 letras e sem caixa para o resto, e não liga o termo da própria página (`pular`). Devolve pedaços, e o render monta os links escapando o texto.
- A função normalizadora reaproveita a lógica de `normalize` de `lib/common/terms` (NFKD, sem marcas). Se o import puxar `node:fs` para o navegador, a função é extraída para `lib/common/texto/`.

## 4. Interface

Ajuste na implementação (2026-12-29): a dica das letras abre no próprio painel, por botão, sem `popover`. No meio do texto só viram link as siglas, os nomes de duas palavras ou mais e o jargão listado em `lib/common/glossario/index.ts`; as palavras comuns ligadas em todo parágrafo atrapalhariam a leitura. A regra 4 do check segue o mesmo critério e também cobra o rótulo que é um termo inteiro. A base da catraca guarda a lista das siglas.

- `site/src/common/i18n/termos.ts`: `export const TERMOS: Record<string, string>` (chave de i18n para id) e `export const SEM_TERMO: Record<string, string>` (chave para motivo, por exemplo `"home.scene.apresentacao": "texto de cena"`).
- Render do servidor: um helper `rotulo(ctx, chave)` devolve o texto com link quando a chave está em `TERMOS`. Os pontos de troca são os cabeçalhos de coluna e de seção de `site/src/flows/render/`, os selos de tipo de `site/src/common/render/entity.ts` e a legenda do diagrama.
- Painel da tarefa (`site/src/flows/client/modal-conteudo.ts`): as letras R, A, C e I viram `<button aria-expanded>` que abre a dica com a `descricao` de `matriz_raci` e o link. A dica usa o atributo `popover` do HTML com fallback para `<details>` (suporte do `popover` nos navegadores: não verificado nesta spec, conferir na tarefa 5 com a matriz de navegadores do projeto). A legenda do diagrama segue o mesmo componente.
- Valores de enum: a tradução é o D23 da `correcoes-da-avaliacao`. Aqui só o rótulo do campo entra em `TERMOS`.
- Ligação no conteúdo: o render do corpo e dos campos de texto chama `ligarPrimeiraMencao` com um `Set` por página. No painel, a ilha lê `api/glossario.json` uma vez e aplica ao texto do nó aberto.

## 5. Página `/[locale]/glossario/`

- `site/src/pages/[locale]/glossario.astro`, HTML estático, `data-layer="glossario"` para o filtro da busca.
- Seções por letra com `id` de âncora, índice de letras no topo, cada entrada como `<dt>` (nome e siglas) e `<dd>` (`descricao` e link).
- Seção final "Como ler o kit" com as chaves `glossario.kit.*`.
- Link no rodapé (`site/src/common/components/Footer.astro`) e linha nova em `docs/produto/mapa-do-site.md`.

## 6. Busca

- `site/src/common/scripts/search.ts`: antes de chamar o Pagefind, busca a consulta normalizada no índice de `api/glossario.json`. Se casar com nome ou apelido, monta o bloco "Definição" (`<section aria-labelledby>`) acima da lista. O bloco não conta no "{n} resultados".
- Peso: a página de nota com `glossario: true` põe nome e apelidos num elemento `data-pagefind-weight="10"` oculto visualmente. O valor final é medido na tarefa 6.
- Ranking e limiar: ficam com os defeitos D09 e D10 da `correcoes-da-avaliacao`, que podem usar `ranking` (`termSimilarity`, presente no `pagefind.js` 1.6.0 do build). O bloco "Definição" não depende deles: ele casa pelo índice do glossário, antes do Pagefind.

## 7. Check `glossario`

`tools/validate/checks/glossario.ts`:

1. Monta o índice com `indexar`; colisão de apelido falha com as duas notas.
2. Toda nota com `glossario: true` tem `descricao` de 1 a 160 caracteres.
3. Toda chave de `TERMOS` e `SEM_TERMO` existe em `pt-BR.json` e `en.json`, e todo id de `TERMOS` aponta para nota com `glossario: true`.
4. Para cada chave de i18n fora dos dois mapas, procura termos do índice como palavra inteira no valor pt-BR. Achou: falha com a chave e o termo.
5. Catraca: conta siglas (`/\b[A-Z][A-Z0-9&/]{1,5}\b/`) nos textos de `content/guide/**` que não são apelido nem estão em `SIGLAS_COMUNS` (API, URL, HTML, CSS, JSON, SQL, HTTP, UI, PDF e outras, com a lista no próprio check). Se o total passar de `tools/validate/glossario-base.json`, falha e lista as novas. Se cair, avisa para atualizar a base.

O `--self-test` do validate ganha um caso plantado para 1, 3 e 4.

`tools/relatorio-nivel/nomes.ts`: `TIPOS_ALVO` passa a incluir as notas com `glossario: true`, para a lista de nomes sem link mostrar termos escritos crus no corpo das notas.

## 8. Notas novas

- Conceitos do fluxo (seção 1.1): pasta nova `content/pt-BR/fundamentals/processo/`, tipo `abordagem`, entrando no `hub_fundamentals`. Cada nota diz o que o termo é na engenharia em geral (raia vem da modelagem de processos, RACI da gestão de responsabilidades) e não descreve o site do kit.
- Práticas (triagem, causa raiz, comando do incidente): em `content/guide/catalogos/tecnicas.yaml`, com `como_aplicar` e `resultado_esperado`.
- Conceitos de entrega, confiabilidade, segurança e produto: na pasta de fundamentos da área (`reliability/`, `seguranca/`, `product/`, `code-quality/` ou `platform-engineering/`).
- Toda nota nova com `fontes` lidas (por exemplo o guia de modelagem de processos de referência, o livro de SRE, o catálogo de vulnerabilidades conhecidas exploradas e o glossário do NIST), cada uma com data, ou "não verificado".

## 9. Testes

| Teste | Área |
|---|---|
| `tests/site/glossario.test.ts`: `indexar` (colisão, caixa, acento), `ligarPrimeiraMencao` (palavra inteira, sigla com caixa, código, própria página) | `common` |
| `tests/governance/glossario.test.ts`: check `glossario` com casos plantados | `conteudo` |
| `glossario.spec.ts`: página `/glossario/` sem JS, índice de letras, contagem igual ao número de notas marcadas; busca por RACI, gate, SEV e IC com o bloco "Definição" primeiro | `common` (navegador) |
| Painel da tarefa: letra R abre a dica por teclado e toque, Esc fecha, foco volta | `flows` (navegador) |

Áreas conferidas em `tests/areas.ts` em 2026-12-04. Os arquivos novos entram nas listas da área, senão `tests/areas.test.ts` falha.
