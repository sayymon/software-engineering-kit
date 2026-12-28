# Tasks: primeira parte, menu lateral e link compartilhável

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
- [ ] 11. **Fechamento:** suíte completa, `validate`, build e smoke feitos em 2026-12-27; falta o merge do PR.

## Depende de quê

- As tarefas 4 e 5 dependem da 3.
- A tarefa 7 depende da 3, e a 8 depende da 6.
- A 4 e a 5 já entregam valor sozinhas: se o menu atrasar, o link pode ir antes.
