# Tasks: menu lateral e link; eixos e variantes

## Primeira parte: menu lateral e link compartilhável (concluída)

Segue o [design](design.md). Cada tarefa termina com a área `flows` passando (`npm run test:area -- flows`) e um commit próprio.

- [x] 1. **Revisão** do design e destas tarefas pelo dono.
- [x] 2. **Branch** `feat/menu-da-demanda` a partir da `main`, com esta spec no primeiro commit.
- [x] 3. **Endereço:** chave `ctx` em `state.ts` e `configuracao.ts` com as funções puras. Testes de ida e volta, ordem estável, opção inválida e contagem por etapa.
- [x] 4. **Respostas no endereço,** ainda com a seção embaixo do diagrama:
  - recarregar mantém as respostas;
  - Voltar desfaz a última sem redesenhar;
  - trocar de demanda leva só porte, estrutura do time e relação com o cliente.
- [x] 5. **Copiar link** nas 20 demandas, com `view` e `persp` explícitos, confirmação, campo de reserva e aviso de opção que não existe mais.
- [x] 6. **Menu à direita** em tela larga: grade, "Sua configuração", contexto, dispensáveis, todas as regras e "Recolher menu". Demanda sem regra fica sem menu.
- [x] 7. **Contagem por etapa** nas abas, no diagrama e no texto, com leitor de tela, sem redesenhar.
- [x] 8. **Painel no celular e gaveta na tela expandida,** com foco e `Esc`.
- [x] 9. **Acabamento:** transição de 160 ms, menos movimento, teclado, contraste e textos em inglês.
- [x] 10. **Conferência visual** com o dono no preview local: feature, chore, incidente (sem regra), celular e tela expandida, em escala de 100% e 175%.
- [x] 11. **Fechamento:** suíte completa, `validate`, build e smoke feitos em 2026-12-27; merge em 2026-12-28 (PR #296).

### Depende de quê

- As tarefas 4 e 5 dependem da 3.
- A tarefa 7 depende da 3, e a 8 depende da 6.
- A 4 e a 5 já entregam valor sozinhas: se o menu atrasar, o link pode ir antes.

## Segunda parte: eixos e variantes por deltas

Segue o [design](design-variantes.md). Cada tarefa termina com a área afetada passando e um commit próprio.

- [x] 12. **Revisão** do design, do exercício e destas tarefas pelo dono, com as quatro decisões.
- [x] 13. **Formato e carga:** esquema do eixo, da opção e do delta; pasta `content/guide/variantes/`; eixos aceitos na demanda. Sem conteúdo real ainda.
- [x] 14. **Cálculo** em `lib/flows/variantes.ts`, com testes sobre um fluxo pequeno: gate respondido, remoção, necessidade, conflito, etapa chamada e ordem de escolha.
- [x] 15. **Regras do `validate`,** com um defeito plantado para cada uma: id inexistente, saída inválida, indispensável removido, artefato sem origem e conflito sem regra.
- [x] 16. **Conteúdo dos três eixos** para a feature, com fonte em todas as regras. Testes das 384 combinações e dos dois casos do exercício. Tamanho medido: 10 KB a mais em 763 KB (1,3%).
- [x] 17. **Menu e endereço:** eixos no menu, chave `var`, link e troca de demanda. Rótulos dos eixos e das opções também em inglês.
- [x] 18. **Contagem e diagrama:** +N, −N, ponto de mudança, passo e etapa apagados, sem refazer o desenho.
- [x] 19. **O que mudou:** lista na etapa aberta, complementos por variante no passo aberto e regras em texto sem JavaScript.
- [x] 20. **Conflitos na tela:** marca e explicação no passo e na lista. A decisão da pessoa, guardada no endereço, fica para quando um eixo tiver um conflito sem regra: nos três eixos, todos têm.
- [x] 21. **Lente por papel e caminho mínimo** sobre o fluxo resultante.
- [x] 22. **Variante só numa etapa.**
- [x] 23. **sek-mcp:** campo `variants`, cópia do cálculo com teste de igualdade e README. As raias comuns já chegam no pacote pelo `comum.json`; o JSON da demanda ganha só os eixos.
- [x] 24. **Conferência visual** com o dono no preview local: os dois casos do exercício, um conflito, celular, tela expandida e escala de 175%.
- [x] 25. **Fechamento:** suíte completa, `validate`, build, smoke e PR.

### Depende de quê

- As tarefas 14 e 15 dependem da 13, e a 16 depende das duas.
- As telas (17 a 22) dependem da 16. A 18 depende da 17, e a 19 e a 20 dependem da 18.
- A 23 depende só da 16 e pode andar ao lado das telas.

### Onde dá para dividir

Se o PR ficar grande, o corte natural é depois da tarefa 16: formato, cálculo e conteúdo entram primeiro, sem nada novo na tela, e as telas vêm no PR seguinte.

## Terceira parte: variantes nas outras demandas

Cada demanda aceita os eixos que mudam pelo menos um passo dela e pode ter um eixo próprio.

- [x] 26. **Bug** (2026-12-29): os três eixos da feature e o eixo próprio `origem_do_defeito` (em produção ou antes de publicar). Antes de publicar, saem o incidente, a reversão, a janela crítica e o hotfix. As 1.152 combinações chegam ao fim, mantêm os passos protegidos e têm regra para cada encontro. O cálculo passou a aceitar regra quando uma opção tira o passo que a outra usa, e a tela passou a mostrar esse encontro.
- [x] 27. **Incidente, segurança, migração, dívida técnica, tarefa operacional e infraestrutura** (2026-12-29). Três têm eixo próprio: como o plantão funciona, onde está a falha e o que está migrando. As 5.636 combinações passam no mesmo teste do bug.
- [x] 27b. **As outras 12 demandas** (2026-12-29). Oito ganharam variantes: teste de QA, descontinuação, spike, documentação, proposta, sustentação, formação de time e apresentação. Cinco têm eixo próprio: quem consome, para quem é o documento, forma de cobrança, onde o time trabalha e formato da apresentação. As 1.350 combinações passam no mesmo teste. Nenhuma pula pergunta sobre lei ou contrato. **Ficaram sem variante** projeto, programa, criação de unidade e mentoria, porque nenhum eixo de hoje muda um passo delas; projeto volta na tarefa 28, com ponto de partida e alcance. Cinco das oito ainda não têm desfecho principal revisado, então o teste confere que nenhum fim se perde.
- [x] 28. **Eixos novos** já aprovados.
  - [x] Ponto de partida e alcance, na feature (2026-12-29). As 3.456 combinações chegam ao fim e têm regra para cada encontro. O alcance não preenche `jurisdicao`, que é texto livre.
  - [x] Natureza da mudança, dados, segurança e requisitos (funcionais e não funcionais), na feature (2026-12-29). São 113 milhões de combinações: o teste roda todos os pares de respostas, tudo marcado de uma vez e uma amostra fixa de 1.500 conjuntos. As opções que precisam de fonte nova ficaram de fora: relatório e tempo real.
  - [x] `tipo_de_feature` saiu do fluxo, e o endereço antigo leva a `altera_comportamento_existente`.

## Entrega 2: fluxos em 3D

[Design](design-3d.md). O dono revisa o protótipo no navegador antes de publicar.

- [x] 29. **Posição dos passos** em `lib/flows/graph/percurso.ts`, sem navegador, com teste em todas as demandas.
- [x] 30. **Perspectiva `3d`**: cenário em WebGL, cartões em HTML, câmera e volta ao 2D sem WebGL.
- [x] 31. **Lente, contexto e variantes** sobre os cartões, com o que sai descendo e apagando.
- [x] 32. **Acesso:** teclado, menos movimento, axe e celular. No celular, o dedo na vertical rola a página e na horizontal anda pelo fluxo. Falta o dono medir os quadros por segundo num aparelho real.
- [x] 33. **Peso:** limites do design conferidos no `smoke`.
- [x] 34. **Revisão do dono** no navegador e publicação. Publicado em 2026-12-30, na 2.19.0 (PR #342), com o 3D como padrão e a tela da demanda reorganizada. Primeira revisão em 2026-12-29: o dono gostou e pediu os papéis e os artefatos (tarefa 35).
- [x] 35. **Papéis e artefatos** em cada passo e em cada etapa da Visão geral, com teste sem e com navegador.
