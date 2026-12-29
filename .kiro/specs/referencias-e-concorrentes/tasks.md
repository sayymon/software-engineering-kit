# Implementation Plan

## Tasks

- [x] 1. Decisões 1 a 5 do design aceitas em lote (D19), revisão no PR; registrar no `requirements.md` o que o PR mudar. _Requirements 1, 2, 7_
- [x] 2. Schema de `fonte-guia` com os tipos novos e os campos `publicador`, `consultado_em`, `edicao`, `acesso`, `licenca`, `papel_no_kit`, `papeis`, `ferramenta`, `descricao`, `diferencial` e `uso_no_kit`; `itens` removido; `Fonte` inline com o mesmo enum; contrato JSON regenerado e `contrato-de-conteudo.md` atualizado. _Requirements 1, 2, 8_
  - 2.1 Teste de schema: cada `fonte_tipo` aceito; `edicao` exigida para livro e norma; `diferencial` exigido em `comparacao`.
- [x] 3. `fonte_ids` resolvido no catálogo para notas, técnicas, padrões, abordagens, estratégias, nós, subtarefas, ritos e artefatos; check `licenses` aceitando o catálogo. _Requirement 3_
- [x] 4. Check `nivel`: `fonte-guia` como concreto; nota abstrata aponta para fonte só por `fonte_ids`; linha nova em `.kiro/steering/conteudo-agnostico.md`. Teste com nota abstrata plantada citando fonte no corpo. _Requirement 4_
- [x] 5. Check `fontes` no `validate` (datas, duplicidade no catálogo e com o inline, `ferramenta` e `papeis` resolvidos, aviso de vencida). Self-test com casos plantados. _Requirement 5_
- [x] 6. `npm run fontes:links` em `tools/fontes/links.ts`, relatório em `private/`, `--gravar` só em 301 e 308; linha em `AGENTS.md`; teste com servidor local falso. _Requirement 5_
- [x] 7. Página da fonte e faceta `fonte_tipo` no catálogo, com "Referenciado por", selo de comparação e rótulos do i18n. Teste de navegador da área do catálogo. _Requirements 2, 3_
- [x] 8. As 50 referências de `levantamento.md` no catálogo, com ids travados por `npm run ids:lock`, dados de 2026-12-04 e "não verificado" no resto; overlay `en` dos campos traduzíveis. _Requirements 6, 8_
  - 8.1 Ligar cada referência `citada` aos itens que a usam (técnicas, nós, notas), conforme a coluna "Trazer".
  - 8.2 Snyk Learn com `status_revisao: pendente` e aviso de descontinuação.
- [x] 9. Issues `lacuna` para os "Trazer" sem spec (trilha do iniciante, benchmark como dado, entrada "alternativa a X"). _Requirement 6_
- [x] 10. Migração das fontes inline repetidas (fase 2): script de uma vez, relatório de conflitos resolvido à mão, build com as mesmas fontes nas mesmas páginas, script removido. _Requirement 7_
- [x] 11. No fim: `Estado: concluída` e `npm run specs`. _Requirement 8_

## O que mudou na entrega (2026-12-29)

- Tarefa 3: nós e subtarefas do fluxo não ganharam `fonte_ids`. Nenhuma das 50 referências precisou, e a técnica do nó já cita a fonte. Entra quando houver um caso.
- Tarefa 5: o check achou 12 notas com cópia das fontes OWASP Top 10 e NIST SSDF. Elas já citam o catálogo.
- Tarefa 8: `alternativeto`, `freecodecamp`, `g2` e `mdn_web_docs` já eram ids de ferramenta; a referência usa o sufixo `_site` e aponta para a ferramenta. O carregador passou a aceitar tradução de item do guia em `content/en/<caminho>.yaml`.
- Tarefa 9: a trilha do iniciante (#308) e as notas de benchmark já existem. Ficou aberta só a issue #316, a entrada "alternativa a X".

- Tarefa 10: 71 fontes repetidas saíram de 206 notas para o catálogo, que ficou com 121. Um script comparou os links de 354 notas antes e depois: só mudou o endereço do artigo "Building effective agents", que tinha dois e ficou com o oficial. Sete ids eram a mesma fonte com outro nome e foram unidos. O script não entrou no repositório.

As tarefas 2 a 5 vêm antes da 8. A 6 e a 7 são independentes entre si. A 10 depende da decisão 1 e vem por último.
