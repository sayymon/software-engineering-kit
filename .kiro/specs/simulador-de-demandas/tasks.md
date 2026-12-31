# Implementation Plan

As tarefas marcadas com **(dono)** dependem de conta, credencial, dinheiro ou julgamento do dono. Cada fase é um ou mais PRs, e cada tarefa de código termina com a área `simulation` passando.

## Decisões e pré-requisito

- [x] 1. **(dono)** Decidir escopo, lugar do motor, patente, nomes e ordem. Feito em 2026-12-29.
- [x] 2. **(dono)** Revisar o design e os números do portão 1. Feito em 2026-12-29.
- [x] 3. Fechar a segunda parte de `variantes-e-fluxos-3d`. Na `main` pelo PR #301. _(decisão 5)_
- [x] 3.0 Ensaio manual do fiado da padaria, sem motor. Resultado em [ensaio.md](ensaio.md), feito em 2026-12-29.
- [x] 3.0.1 O mesmo caso sem o kit, em sessão isolada, e a comparação em [comparacao.md](comparacao.md). Feito em 2026-12-29.

## Primeira entrega: feedback no uso real

Não depende do simulador. Cada tarefa termina com as áreas `mcp` ou `plugin` passando.

- [x] 3.0.2 **(dono)** Aprovar o desenho do feedback, com uma issue por anotação. Feito em 2026-12-30.
- [x] 3.0.3 Id de cada passo no texto do `read_flow` e da `guide_demand`. _(R10)_
- [x] 3.1 Tipo `step` na `suggest`, opções certas no formulário da issue e teste que confere os tipos contra o formulário. O link deixa de pedir rótulo. _(R10)_
- [x] 3.2 Ferramenta `feedback` com `note`, `list` e `discard`, gravação local com um arquivo por anotação e testes. Casos em `mcp/evals/casos.json`, README e `llms.txt`. _(R10)_
- [x] 3.3 **(dono)** Release do `sek-mcp` com a ferramenta. Saiu na 2.18.0, em 2026-12-30.
- [x] 3.4 Quatro casos de eval do plugin e a `run-demand` com o feedback, que só vale quando o servidor tem a ferramenta. _(R10)_
- [x] 3.4.1 Plugin 0.2.0, com um `sek-mcp` que já tem a ferramenta (2.18.0 ou mais novo). _(R10)_
- [x] 3.4.2 Evals dos quatro casos de feedback, três execuções cada, só com o plugin: 12 de 12 em 2026-12-30, por US$ 2,13. _(R10)_
- [ ] 3.4.3 **(dono)** Evals de todos os casos do plugin, com e sem ele, para o critério completo de publicação. _(R10)_
- [ ] 3.5 **(dono)** Conduzir com o SEK as fases 0 e 1 desta spec, com o feedback ligado, e decidir o que vira issue. _(R11)_

## Fase 0: base do simulador

- [ ] 4. ADR do simulador, ajuste da D13 em `product.md` e `prd.md`, e contexto `simulation` nas regras de import e em `tests/areas.ts`.

## Fase 1: núcleo sem modelo

- [ ] 5. Esquema de sistema e caso, e o check no `validate`, com um defeito plantado para cada regra. _(R1)_
- [ ] 6. `lib/simulation/`: `iniciar`, `proximo` e `aplicar`, com variantes, contexto, raias chamadas, gates e limites. Testes nas 20 demandas com respostas prontas. _(R2)_
  - Já aqui, listar passo sem saída, entrada que ninguém produz e raia que não volta. São achados sem custo de modelo.

## Fase 2: piloto

- [ ] 7. `npm run simular`: adaptador do OpenRouter, atores, registro, retomada e tetos de custo. Testes com modelo falso. _(R2, R3, R4, R9)_
- [ ] 7.1 **(dono)** Confirmar as lacunas do ensaio e as melhorias M1 a M12 de [comparacao.md](comparacao.md), e decidir quais viram issue `lacuna`. Guardar uma cópia do guia de antes das correções.
- [x] 7.2 Rodar o kit de hoje no mesmo script, corrigir as cinco primeiras melhorias e reexecutar na padaria, com três rodadas por lado. Resultado em [reexecucao.md](reexecucao.md), feito em 2026-12-29.
- [x] 7.3 Rodar o segundo caso, de um banco digital, com três rodadas por lado. Feito em 2026-12-29: o ganho da padaria não se repetiu. Resultado em [reexecucao.md](reexecucao.md).
- [x] 7.4 Acrescentar ao levantamento a M13: perguntar por horário, paradas e limites dos sistemas de que a solução depende. Aprovada pelo dono em 2026-12-29.
- [ ] 7.5 **(dono)** Rodar um terceiro caso, escrito sem olhar a M13, para medir se ela ajuda. Adiado pelo dono em 2026-12-29.
- [ ] 8. **(dono)** Uma rodada de `padaria` com `feature`. Ler a história inteira, medir o custo e projetar o piloto.
- [ ] 9. Sistemas `padaria` e `banco_digital`, os seis casos, com os fatos escritos antes de reler o fluxo, e a lista de modelos com preço, fonte e data. _(R1, R3)_
- [ ] 10. Modos `sem` e `mcp`. _(R3)_
- [ ] 11. Conferências por código, avaliador e relatório por caso, modo e modelo. _(R5, R6)_
- [ ] 12. Controle: retirar uma pergunta-chave de uma cópia do guia e conferir que ela aparece como achado.
- [ ] 13. **(dono)** Rodar o piloto com o modelo de referência, 54 rodadas. Revisar a amostra às cegas e os achados.
- [ ] 14. **(dono)** Rodar os modelos baratos em dois casos, 18 rodadas cada. _(R3)_
- [ ] 15. **Portão 1.** Registrar o resultado em `docs/registros/`, inclusive se for para mudar o método.

## Fase 3: as 20 demandas e os evals

- [ ] 16. Corrigir as lacunas aprovadas, uma issue `lacuna` por achado, cada correção com a sua checagem. _(R6)_
- [ ] 17. Os outros seis sistemas e os casos restantes, em lotes de até oito, com os reservados sorteados. _(R1)_
- [ ] 17.1 Três casos do passado do SEK, com pedido e fatos confirmados pelo dono, em grupo separado no relatório. _(R11)_
- [ ] 18. Declarar o `desfecho_principal` nas nove demandas que não têm, com o que as rodadas mostrarem.
- [ ] 19. **(dono)** Rodar por lote, corrigir e repetir. Comparar antes e depois.
- [ ] 20. **Portão 2,** só com os casos reservados. Publicar a comparação de modelos.

## Fase 4: MCP

- [ ] 21. Cópia gerada do núcleo no `sek-mcp`, e a ferramenta `simulate` com `list`, `start`, `ask`, `step` e `result`. _(R7)_
- [ ] 22. Teste de alcance dos `termos` com as perguntas do piloto, e casos novos em `mcp/evals/casos.json`, inclusive para não confundir com `roleplay`.
- [ ] 23. README, página do MCP no site e `llms.txt`. Sai na release seguinte.

## Fase 5: site

- [ ] 24. **(dono)** Protótipo das telas de assistir e simular, em tela larga e no celular. _(R8)_
- [ ] 25. **(dono)** Escolher e revisar de três a cinco rodadas para publicar.
- [ ] 26. **Assistir:** páginas geradas no build e ilha do passo a passo, nos dois idiomas. Já pode ir ao ar sozinha.
- [ ] 27. **Simular:** conexão com o OpenRouter, casos, demanda própria, papel da pessoa, custo, baixar e apagar.
- [ ] 28. CSP da página e revisão do agente `seguranca`. _(R9)_
- [ ] 29. Acessibilidade, teclado, menos movimento e testes no navegador com modelo falso.

## Encerramento

- [ ] 30. `npm run validate`, `npm test`, `npm run build` e `npm run smoke`; atualizar `casos-de-uso.md`, `mapa-do-site.md` e o `Estado:`, e rodar `npm run specs`.

## O que depende de quê

- As tarefas 3.1 a 3.5 dependem só da 3. A 3.4 espera a release da 3.3, porque a skill só cita ferramenta já publicada.
- As tarefas 5 e 6 já entregam valor sozinhas: acham defeito de estrutura no guia sem gastar com modelo.
- A 8 vem antes da 9, para não escrever seis casos num formato que não funciona. Ela usa um caso mínimo.
- A 12 vem antes da 13, para não gastar com uma medição que não mede.
- As fases 4 e 5 dependem do portão 1, e não da fase 3. Podem andar em paralelo com ela.
