# Requirements: glossário de engenharia

Estado: ativa. Página, API, notas e bloco "Definição" da busca prontos em 2026-12-29. Faltam os rótulos com link, a dica do painel, a primeira menção no texto e a catraca de siglas (tarefas 9 a 15).

Aberta em 2026-12-04 a partir da avaliação holística por papel (`docs/registros/reviews/avaliacao-holistica-por-papel.md`), problema 6 da tabela "Problemas que se repetem" e item 8 da "Direção do dono". Escrita pelo agente Dev, no lugar do dev júnior da avaliação.

## Objetivo

Quem chega ao kit tropeça em palavras que ninguém explica: RACI, raia, gate, playbook, rito, artefato, SEV, IC, hotfix, SLO. A direção do dono é que todo termo de engenharia aponte para uma nota do catálogo. Esta spec faz três coisas: dá uma nota a cada termo que não tem, liga o termo à nota onde ele aparece (rótulo de interface, painel da tarefa, texto do conteúdo e busca) e impede que um termo novo entre sem nota.

## Situação medida (2026-12-04, `main` em 51a58e45)

- Não existe glossário. `lib/common/terms` é o bloqueador de termos internos do check `public-terms`, não um glossário.
- O campo `aliases` já existe em todas as notas (`baseShape` em `lib/common/schema/common.ts`) e nos itens do guia (`derived` em `lib/flows/schema/guide.ts`). A página da nota já o mostra (`site/src/common/render/entity.ts`). Ele é usado 1.343 vezes, quase todas em ferramentas, como nome alternativo.
- Os termos do modelo de fluxo não têm nota: não há nota de raia, playbook, rito, artefato (o conceito), papel (o conceito), decisão ou gate, nem da matriz RACI. Existem só as páginas de índice (`/flows/raias/`, `/flows/artefatos/`, `/flows/ritos/`, `/flows/papeis/`, `/flows/tipos-de-artefato/`). O artefato `matriz_de_papeis` registra papel principal e apoio, mas não define RACI.
- Muitos termos de engenharia já têm técnica em `content/guide/catalogos/tecnicas.yaml` (164 técnicas), só que sem o termo curto como apelido: `tec_hotfix`, `tec_rollback`, `tec_runbook`, `tec_slo_sli`, `tec_error_budget`, `tec_matriz_severidade` (SEV), `tec_blameless_postmortem`, `tec_oncall_rotation` (plantão), `tec_ci_cd`, `tec_feature_flags`, `tec_canary_release`, `tec_definition_of_ready`, `tec_criterios_aceitacao`, `tec_adrs`, `tec_code_review`, `tec_estrategia_de_branches`, `tec_teste_regressao`, `tec_cvss`, `tec_wsjf`, `tec_okrs`, `tec_teste_ab`, `tec_status_page`. Definition of Done é o artefato `definition_of_done`, e post-mortem é também o artefato `post_mortem`.
- Faltam notas para: comandante do incidente (IC), war room, triagem, causa raiz, SLA, MTTR, MVP, backlog, pull request, branch, merge, deploy, ambiente (staging), release, CVE, EPSS, KEV, LGPD e ART (trem de entregas). RTO e RPO aparecem só como texto em `fundamentals/reliability/confiabilidade_e_dr.md`.
- Rótulos de interface com jargão sem link, em `site/src/common/i18n/pt-BR.json`: `col.lane`, `col.lanes`, `f.raias`, `f.playbooks`, `s.playbooks`, `section.flows.playbooks`, `section.flows.raias`, `section.flows.artefatos`, `flow.modal.raia`, `flow.modal.artefato`, `flow.modal.rito`, `flow.modal.ritos`, `flow.modal.raci.R`, `.A`, `.C` e `.I`, `flow.legend.bifurcacao` ("gateway (decisão)"), `node.bifurcacao`, `flow.legend.subtarefa`, `flow.persp.mermaid`, `f.atuacao_de_agente`, `f.artefato_tipo`, `f.perguntas_chave`, `s.matrix.gate`, e os selos de tipo `tipo.*` (Técnica, Abordagem, Estratégia, Requisito, Subtarefa, Variável e os demais). O painel da tarefa marca R, A, C e I com `<abbr title>` (`site/src/flows/client/modal-conteudo.ts`), que não abre em toque nem por teclado.
- Valores crus na tela: `execucao`, `apoio` e `nao` em "Atuação de agente" (11, 2 e 10 páginas de `/flows/papeis/`), `acao` e `evidencia` em "Tipo de artefato" (46 e 9 ocorrências no build, por exemplo `/flows/tipos-de-artefato/tipo_artefato_acao/`).
- No texto do guia, os termos aparecem crus e em volume: "SEV" em 725 trechos, "playbook" em 635, "SLI" em 151, "hotfix" em 97, "runbook" em 83, "IC" em 42 (contagem com `grep -o` em `content/guide`, inclui partes de palavras em alguns casos).
- A busca é o Pagefind 1.6.0 (`site/src/common/scripts/search.ts`), sem opção de ranking. A avaliação viu "RACI" trazer "Raciocínio" e "gate" trazer gateways. O `pagefind.js` do build expõe `termSimilarity`, `pageLength` e `termSaturation` (conferido no arquivo gerado).
- A avaliação diz que o júnior e o suporte listaram mais de 50 termos, mas o registro guarda só a amostra do problema 6. O inventário de 75 termos em `design.md`, seção 1, foi refeito nesta spec a partir do registro, dos rótulos e do guia.

## Requisitos

### 1. Todo termo de engenharia tem uma nota
- THE kit SHALL ter uma nota do catálogo para cada termo do inventário (`design.md`, seção 1). Termo que já tem nota recebe o apelido na nota existente. Termo sem nota ganha uma nota nova do tipo certo.
- THE nota nova SHALL usar um tipo que já existe, conforme a recomendação da decisão 1: `tecnica` em `tecnicas.yaml` para prática (triagem, análise de causa raiz, comando do incidente) e `abordagem` em `content/pt-BR/fundamentals/` para conceito (matriz RACI, raia, SLA, MTTR). Papel novo em `papeis.yaml` não nasce desta spec: o comandante do incidente é uma atribuição dentro da resposta, não um papel do RACI.
- THE regra "um conceito, uma nota" SHALL valer: o termo nunca ganha uma segunda nota que repete a técnica ou o artefato. Siglas e sinônimos vão em `aliases` da nota que já define o conceito (SEV em `tec_matriz_severidade`, plantão e on-call em `tec_oncall_rotation`).
- THE nota de termo SHALL seguir a regra de conteúdo abstrato (`.kiro/steering/conteudo-agnostico.md`): sem ferramenta, empresa nem versão. Termo que é nome de produto (Mermaid) aponta para a nota da ferramenta, que já existe, e não entra como conceito.
- THE nota nova SHALL ter `descricao` de uma frase, com até 160 caracteres, porque ela vira a dica da interface. A explicação longa vai no corpo ou no `como_aplicar`.
- THE nota nova SHALL citar ao menos uma fonte lida, com data, ou marcar "não verificado".
- THE id novo SHALL entrar em `content/ids.lock.json` por `npm run ids:lock`.

### 2. O termo é marcado e o apelido é único
- THE nota que define um termo do glossário SHALL declarar `glossario: true`. O campo entra, opcional, em `baseShape` e em `derived`.
- THE `aliases` de uma nota com `glossario: true` SHALL ser únicos entre todas as notas do glossário, e nenhum apelido SHALL ser igual ao `nome` de outra nota do glossário, comparando sem caixa e sem acento.
- WHEN um termo tem sentidos diferentes conforme o contexto (gate como decisão do fluxo e como portão de orçamento do Decisor) THE apelido SHALL ficar com o sentido do fluxo, e o outro sentido SHALL ser citado no corpo da nota.

### 3. Página do glossário
- THE site SHALL ter a página `/[locale]/glossario/`, gerada a partir das notas com `glossario: true`, em ordem alfabética, com nome, siglas, a `descricao` e o link para a nota.
- THE página SHALL agrupar as entradas por letra e ter o índice de letras no topo, funcionando sem JavaScript.
- THE vocabulário próprio do kit (destaque, perspectiva, atuação de agente, Decisor, "não verificado") SHALL ficar numa seção "Como ler o kit" da mesma página, com texto de interface em pt-BR e en, e sem nota do catálogo (decisão 2).
- WHEN a nota de destino de um termo, de um link do glossário ou de uma dica estiver em `rascunho` THE interface SHALL mostrar o selo de estado de curadoria da D16 ("Rascunho"), o mesmo componente da spec `sessao-editorial`, ao lado da definição curta, sem aviso paralelo. O link continua ativo. Recomendação do Designer sem aprovação explícita do dono, para revisão no PR (decisão 6).
- THE página SHALL entrar no rodapé e no `docs/produto/mapa-do-site.md`.

### 4. O rótulo da interface aponta para a nota
- THE kit SHALL manter um mapa de rótulo para termo (`site/src/common/i18n/termos.ts`): chave de i18n para id de nota do glossário.
- WHEN a página mostra um rótulo do mapa (cabeçalho de coluna, título de seção, selo de tipo, legenda do diagrama) THE rótulo SHALL ser um link para a nota do termo.
- WHEN o rótulo é denso e repetido (letras R, A, C e I no painel da tarefa, legenda do diagrama) THE rótulo SHALL abrir a dica com a `descricao` e o link "Ver no glossário", por teclado, toque e mouse. O `<abbr title>` sai.
- THE dica SHALL cumprir a WCAG 2.2 AA: abre com Enter ou Espaço, fecha com Esc, não some quando o ponteiro passa para dentro dela (1.4.13) e tem nome acessível.
- THE selos de tipo (`tipo.*`) SHALL apontar para a nota do conceito do tipo (técnica, abordagem, rito, artefato, papel, requisito e os demais).

### 5. Campos com valor de enum
- THE rótulo do campo que mostra valor de enum ("Atuação de agente", "Tipo de artefato") SHALL apontar para a nota do termo ou para a seção "Como ler o kit" (requisito 4).
- THE tradução dos valores crus (`execucao`, `apoio`, `nao`, `acao`, `evidencia`) por chaves de i18n é o defeito D23 da spec `correcoes-da-avaliacao` e não é refeita aqui. Esta spec depende dela para a página do papel não mostrar valor cru ao lado do link.

### 6. O termo no texto do conteúdo
- WHEN uma página renderiza texto do conteúdo (corpo da nota, `descricao`, `exemplo`, rótulo de playbook, texto da subtarefa) THE primeira menção de cada termo do glossário SHALL virar link para a nota, no build (decisão 4).
- THE ligação automática SHALL casar palavra inteira, com caixa exata para siglas de até 5 letras (IC, SEV, SLO) e sem caixa para os demais termos. Ela SHALL ignorar código, títulos, links existentes e a própria página da nota.
- THE painel da tarefa SHALL fazer o mesmo no cliente, lendo o endpoint do requisito 7.
- THE conteúdo em `content/` SHALL ficar como está: a ligação não grava wikilink nos arquivos.

### 7. Endpoint do glossário
- THE API SHALL ganhar `api/glossario.json` (versão 1), com id, nome, aliases, `descricao` e url de cada termo, nos dois idiomas, com schema em `schema/api/` e entrada em `tools/schema/api.ts`.
- THE mudança SHALL ser só por acréscimo, conforme a política do ADR 0005. O `docs/arquitetura/api.md` SHALL registrar o endpoint.

### 8. A busca acha o termo
- WHEN a consulta casa, sem caixa e sem acento, com o nome ou um apelido de um termo do glossário THE página de busca SHALL mostrar antes dos resultados um bloco "Definição" com o nome, a `descricao` e o link para a nota.
- THE nota com `glossario: true` SHALL subir no ranking do Pagefind: o nome e os apelidos SHALL ir num elemento com `data-pagefind-weight` alto.
- THE limiar de relevância e o bônus para o termo inteiro são os defeitos D09 e D10 da spec `correcoes-da-avaliacao`. Esta spec só acrescenta o bloco "Definição" e o peso, e os testes das duas specs SHALL usar a mesma lista de consultas de referência.
- THE busca SHALL ter testes de navegador: "RACI" mostra a definição da matriz RACI antes de qualquer resultado e não traz "Raciocínio" em primeiro; "gate" mostra a definição de decisão; "SEV" mostra a matriz de severidade; "IC" mostra comandante do incidente.

### 9. Termo novo sem nota não entra
- THE `validate` SHALL ganhar o check `glossario`, que falha quando: um id do mapa de rótulos não existe ou não tem `glossario: true`; uma chave do mapa não existe em pt-BR ou en; um apelido se repete (requisito 2); a `descricao` de um termo passa de 160 caracteres ou falta.
- THE check SHALL falhar quando um texto de interface (`site/src/common/i18n/*.json`) contém um termo do glossário como palavra inteira e a chave não está no mapa nem na lista de exceções do próprio mapa, com o motivo.
- THE check SHALL contar as siglas (2 a 6 maiúsculas, palavra inteira) dos textos do guia (`content/guide/**`) e dos rótulos que não são apelido de nenhuma nota do glossário nem estão na lista de siglas comuns aceitas (por exemplo API, URL, HTML). THE contagem SHALL funcionar como catraca: o número só pode cair, e a base fica em `tools/validate/glossario-base.json` (decisão 3).
- THE `npm run relatorio:nivel` SHALL listar, à parte, os termos do glossário escritos sem link no corpo das notas, como já faz com nomes de notas.

### 10. Regras comuns
- THE textos novos de interface SHALL existir em pt-BR e en.
- THE `descricao` e o corpo das notas novas SHALL ter overlay `en` para os termos dos rótulos (requisito 4), porque a dica aparece nos dois idiomas. As demais podem nascer só em pt-BR.
- THE testes novos SHALL entrar em uma área de `tests/areas.ts`.
- THE cada grupo de tarefas SHALL entrar com `npm run validate`, a suíte completa, o build e o smoke verdes.

## Decisões para o dono

Estado em 2026-12-05: as decisões 1 a 5 seguem a recomendação do agente como direção aceita em lote (D19), com revisão no PR (as 1, 2, 4 e 5 mudam o que a pessoa vê ou o esquema e voltam ao dono se o PR as alterar). A decisão 6 tem recomendação harmonizadora do Designer, sem aprovação explícita do dono. As opções originais ficam como histórico.

1. **Tipo da nota de termo.** Direção aceita em lote (D19), opção (a). (a) Usar os tipos que existem (`tecnica`, `abordagem`, `papel`) e marcar com `glossario: true`. (b) Criar o tipo `termo`, com nota curta que aponta para a técnica ou o artefato. (c) Arquivo único `content/guide/catalogos/glossario.yaml` com termo, apelidos e id de destino. **Recomendo (a):** um conceito, uma nota. O tipo `termo` (b) cria uma segunda nota para Hotfix ao lado de `tec_hotfix`, e o arquivo (c) separa o apelido do conceito que ele nomeia, o que é fácil de esquecer ao renomear.
2. **Vocabulário próprio do kit.** Direção aceita em lote (D19), opção (a). (a) Seção "Como ler o kit" na página do glossário, como texto de interface. (b) Notas de catálogo também para destaque, perspectiva, atuação de agente e Decisor. **Recomendo (a):** esses termos descrevem o kit, não a engenharia. Nota abstrata sobre o próprio kit mistura os níveis.
3. **Força do check de termos.** Direção aceita em lote (D19), opção (b) para o conteúdo e estrito para os rótulos. (a) Estrito: qualquer sigla sem nota falha. (b) Catraca: o número de siglas sem nota só pode cair. (c) Só relatório. **Recomendo (b)** para o conteúdo e estrito para os rótulos de interface, que são poucos e mudam por código. (a) para o conteúdo travaria todo PR até o fim do inventário.
4. **Ligação no texto do conteúdo.** Direção aceita em lote (D19), opção (b). (a) Só rótulos e página do glossário. (b) Primeira menção ligada no build, sem tocar `content/`. (c) Gravar wikilinks nos arquivos, como `relatorio:nivel -- --ligar`. **Recomendo (b):** cobre os milhares de menções no guia sem um PR gigante, e a regra muda num lugar só. (c) poluiria o YAML do guia, cujo texto livre hoje não é lido como wikilink.
5. **Dica na interface.** Direção aceita em lote (D19), opção (b). (a) Só link para a nota. (b) Link nos rótulos comuns e dica (popover acessível) nos rótulos densos do painel e da legenda. (c) Dica em todos. **Recomendo (b):** o link basta onde há espaço, e a dica evita sair do painel no meio de uma tarefa.
6. **Publicação das notas de destino.** Recomendação harmonizadora do Designer, sem aprovação explícita do dono, para revisão no PR: opção (a), com o aviso de rascunho sendo o selo de estado de curadoria da D16 (o mesmo componente, sem aviso paralelo). Link e dica mostram o selo "Rascunho" ao lado da definição curta quando a nota de destino estiver em rascunho. Quase todas as técnicas estão com `status: rascunho` e `publico: false` (problema 3 da avaliação). (a) O glossário liga mesmo assim, com o aviso de rascunho que a spec editorial definir. (b) Só liga nota publicada. **Recomendo (a):** a definição curta ajuda já, e a spec editorial (frente 5) cuida da revisão. As notas novas desta spec nascem em rascunho, com fonte, e só levam o selo "Curado" se passarem por um lote da `sessao-editorial` (a frase anterior, que as dava como revisadas, cede à D16).

## Fora do escopo

- Limiar da busca ("xyzzyqwe" traz 47 resultados), ordem do termo inteiro antes do prefixo, trecho do resultado e tema da página de busca. São os defeitos D09 a D13 da spec `correcoes-da-avaliacao`. Esta spec só acrescenta o bloco "Definição" e o peso das notas de termo.
- Tradução dos valores de enum na tela. É o defeito D23 da mesma spec.
- Ids crus nas setas do diagrama e slugs crus nas notas de padrão. São defeitos da lista do QA.
- Revisão editorial das técnicas que já existem (como aplicar, checklist, recomendação padrão). Fica com as lacunas por papel e com a spec editorial. Aqui elas só ganham `aliases` e `glossario: true`, e a `descricao` é encurtada quando passa de 160 caracteres.
- Modelos de artefato (post-mortem, comunicado, PRD). Ficam com a spec de artefatos.
- A porta do iniciante e a lente de papel. Ficam com a spec `experiencia-por-papel`, que usa as notas criadas aqui para os cinco termos da página de entrada (demanda, raia, tarefa, papel, artefato).
- Tradução para en de todas as notas novas. Só as dos rótulos (requisito 10) entram.
