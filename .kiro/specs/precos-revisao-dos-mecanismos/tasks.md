# Implementation Plan

## Tasks

### Fase 0: exploração

- [x] 1. `npm run relatorio:precos -- --mecanismos` (e `--json`) com as cinco perguntas do design, reproduzindo os números da linha de base de 2026-12-04. Teste na área de preços. _Requirement 1_ **Feito em 2026-12-29.** Os números de 2026-12-04 foram reproduzidos, com o crescimento do dado e duas leituras mais estritas anotadas no registro.
- [x] 2. Conferência na página oficial da amostra de 30 produtos: medida, período, planos públicos e custo à parte, com fonte e data; o que não abrir fica "não verificado". _Requirement 1_ **Feito em 2026-12-29.** 30 lidos; `snowflake` recusou a leitura por programa, e `firecrawl` e `iubenda` abriram em outra moeda.
- [x] 3. Registro `docs/registros/reviews/precos-exploracao.md` com os números, a amostra e a proposta para as decisões 4 e 6 (as 1 a 3 já têm direção em D19 e D29 e a 5 foi adiada pela D28). Revisão do dono. _Requirement 1_ **Feito em 2026-12-29.** Registro escrito. A revisão do dono sobre as decisões 1, 4 e 6 libera as tarefas seguintes.

### Fase 1: modelo

- [ ] 4. Schema de plano com a unidade em lista fechada `<medida>-<periodo>` (D19), `sob-consulta`, `cobertura` e `aParte`; `mes` sozinho fora. Schemas JSON regerados. _Requirements 2, 4, 5, 6_
- [ ] 5. Migração de uma vez dos 1536 planos, com o relatório antes e depois; script apagado no mesmo PR. _Requirement 7_
- [ ] 6. Check `precos`: observação que carrega medida falha; só gratuito com contratação paga avisa; plano pago sem nome e plano único sem `cobertura` avisam; categoria da lista do requisito 6 sem componente à parte avisa. Casos plantados no `--self-test`. _Requirements 2, 4, 5, 6_

### Fase 2: comparação e exibição

- [ ] 7. `classificar` e `agruparPorPreco` com as classes novas, a chave `<medida>-<periodo>` (lista fechada, D19) e o plano principal declarado. _Requirements 3, 4_
- [ ] 8. Página de categoria (recebe D27 e D28 da `correcoes-da-avaliacao`: mesmo item em várias faixas e termo único para preço zero): ordenação sem selo "menor preço" (D28), bloco "Não comparável", freemium sob consulta separado. Faixa "mais barata" revista. _Requirement 3_
- [ ] 9. Faceta `faixaPreco`: só assinatura em faixas, "por uso" para o resto, sem fallback de `modeloContratacao`. _Requirements 3, 4_
- [ ] 10. Página da ferramenta: medida e período, sob consulta, custo à parte, lista parcial. Textos em pt-BR e en. _Requirements 5, 6_
- [ ] 11. API do catálogo com `unidade` e `comparavel`, contrato em versão nova e `docs/arquitetura/api.md` atualizado. _Requirement 7_

### Fase 3: preenchimento

- [ ] 12. Leitura na página oficial dos planos que a migração deixou "não verificado", começando pelos produtos citados em fluxos e stacks, pela fila de `precos:fila`. _Requirements 5, 7_
- [ ] 13. No fim: relatório `--mecanismos` sem plano `mes`, sem grupo de um item com selo (some com D28) e sem freemium como gratuito; `Estado: concluída` e `npm run specs`. _Requirement 7_

As tarefas 4 a 13 esperam a revisão do dono na tarefa 3. A 7 depende da 5; 8 a 11 dependem da 7.
