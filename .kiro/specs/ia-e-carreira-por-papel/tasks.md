# Implementation Plan

## Tasks

- [x] 1. Respostas do dono às perguntas em aberto. _Requirements 1 a 4_
- [x] 2. Pesquisa de fontes primárias, com registro e data. _Requirement 2_
  - Quarto passe em 2026-12-13: texto completo da OIT (WP 140) e a pesquisa brasileira do Código Fonte TV, citada em cinco notas. Encerrada a pedido do dono; o que não foi lido está na dívida DT-37.
  - Terceiro passe em 2026-12-12: projeções do BLS para as ocupações próximas dos demais papéis e releitura das fontes do piloto. Continuam faltando o relatório original do WEF, a OECD, o dado brasileiro por ocupação de software e os PDFs completos da OIT (WP 140) e do DORA.
  - Primeiro passe em 2026-12-08 (`docs/registros/pesquisas/ia-e-carreira-por-papel.md`). Faltam fontes brasileiras, WEF, OECD e os PDFs completos da ILO e do DORA.
  - Segundo passe em 2026-12-08: Stanford (ago/2026), FGV IBRE (Brasil), ILO (mai/2026), Stack Overflow 2026 e WEF só pela imprensa. Falta o relatório original do WEF, a OECD e dado brasileiro por ocupação de software.
- [x] 3. Esquema, checks e testes: marca por tarefa, momento, evidência, divergência e data de revisão. _Requirements 2, 4, 5, 6, 7, 9_
  - Feito em 2026-12-10: tipo `ia_no_papel` (uma nota por papel, em `content/pt-BR/journeys/`) em `lib/journeys/schema/jornadas.ts`. Cada afirmação tem `leituras` (duas ou mais mostram a divergência), com `nivel_de_evidencia`; `medido` e `projecao` exigem fonte, URL e recorte, `projecao` exige método, e `fonte_secundaria` não passa. A marca por tarefa (`efeito_da_ia`, `momento`) aponta o id da subtarefa do fluxo.
  - Check `ia-no-papel` (`tools/validate/checks/ia-no-papel.ts`, lógica em `lib/journeys/ia-no-papel.ts`): o papel existe, a subtarefa existe e o papel é dono ou apoio dela, sem marca repetida nem dois papéis iguais; verificação com mais de 6 meses vira aviso, não falha. Testes em `tests/jornadas-app/ia-no-papel.test.ts` e nas fixtures do esquema.
  - Fica para as tarefas 4 e 5: as notas do piloto, a rota e a seção na página do papel (hoje o tipo só aparece no 3D e no rótulo `tipo.ia_no_papel`).
- [x] 4. Piloto com Dev, QA e Suporte, revisado pelo dono. _Requirements 1, 3, 5, 6, 8_
  - Escrito em 2026-12-11 e aprovado pelo dono em 2026-12-12, depois dos ajustes de tela pedidos por ele (sem repetições, índice "Nesta página", tarefas agrupadas pelo efeito e com link para o fluxo, narrativa de abertura na listagem).
  - Em 2026-12-12 os números foram relidos nas fontes (Stanford no PDF, FGV IBRE, Stack Overflow e as páginas do BLS). A revisão da OIT não foi relida e segue com a data de 2026-12-08.
  - O número do WEF não entra: foi lido só pela imprensa (requisito 7).
- [x] 5. Seção na página do papel, com selos e divergências à vista. _Requirements 1, 7, 9_
  - Feito em 2026-12-12: "IA e o seu papel" na página do papel, e um link na página de cada demanda que tem tarefa marcada. A pedido do dono no mesmo dia, a seção não repete o conteúdo: é um link para a nota do papel (como `journeys/ia-no-papel/ia_no_pm`), e o link da demanda também.
- [x] 6. Demais papéis, em lotes. _Requirements 1 a 4_
  - Feito em 2026-12-12 num lote só: 13 notas (PM, Tech Lead, Arquiteto, Segurança, SRE, DevOps, Engenharia de dados, Design, Engenharia de IA, Gestão de engenharia, RTE, Mentor e Pessoa mentorada). Stakeholder e Times dependentes não têm tarefa nos fluxos e ficaram sem nota.
  - Onde há projeção do BLS para uma ocupação próxima, o texto diz que não é o mesmo papel; no resto, é leitura do kit, sem selo na tela. Só pt-BR, como o piloto. O tom segue o piloto aprovado, mas o dono não revisou estas 13 notas uma a uma.
