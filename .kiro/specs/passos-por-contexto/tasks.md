# Implementation Plan

## Tasks

- [x] 1. Decisões do dono (1 a 5 do `requirements.md`).
- [x] 2. Variáveis de contexto `complexidade` e `impacto` e o esquema do `dispensavel_quando` (e `indispensavel`), com a validação.
- [x] 3. Resolução no build: caminho por contexto, seção de filtrados e diagrama com gate dispensado.
- [x] 4. Regras nas primeiras demandas (decisão 3), com fonte, risco e recomendação.
- [x] 5. Site: seção "Filtrado pelo seu contexto" com o aviso; testes no navegador.
- [x] 6. `guide_demand`: argumentos `complexity` e `impact`, seção de filtrados com risco e recomendação; testes.
- [x] 7. Demais demandas: regras em spike, dívida técnica, teste de QA, documentação, migração e apresentação; passos indispensáveis em segurança, incidente, migração e descontinuação.
- [x] 8. Medição final (o `relatorio:fluxos` já conta as regras por contexto): 19 passos com regra de dispensa e 24 indispensáveis em 2026-12-27.
- [x] 9. Vindo da experiência por papel (tarefa 15, decisões D14, D16, D20, D21 e D32): filtro por `porte`, `ponto_de_partida`, `jurisdicao` e `estrutura_do_time`, com vocabulário único de `porte`; DPO no seletor de papéis só em média e grande; `niveis` da competência no checklist por nível; menus laterais do Catálogo e selo de curadoria. O que não for contexto pode sair para outra spec na revisão.
  - Fechada em 2026-12-29, item a item:
    - **Filtro por contexto (D14):** o menu da demanda já pergunta `porte` e `estrutura_do_time`. O `ponto_de_partida` (projeto novo ou existente) e a `jurisdicao` mudam o fluxo em vez de só dispensar passo, e por isso entram como eixos de variantes, na spec `variantes-e-fluxos-3d`.
    - **Vocabulário único de porte (P6):** feito. O catálogo usa os valores do guia (`freelance`, `pequena`, `media` e `grande`), com o esquema fechado. A startup lê o que serve à pequena, porque as fontes não separam as duas. Links antigos e versões antigas do `sek-mcp` seguem funcionando.
    - **DPO no seletor (D32):** sem efeito hoje. O guia não tem o papel DPO, e as tarefas de privacidade já aparecem para os papéis que existem. A regra vale se o papel nascer.
    - **Menus laterais (D20):** já no ar, com o índice "Nesta página" e o "Referenciado por" recolhido, com filtro e busca.
    - **Checklist por nível (D21):** passa a `certificacoes-jornadas-competencias`, porque nenhuma competência tem `niveis` escritos.
    - **Selo de curadoria (D16):** passa à tarefa 5 da `sessao-editorial`, que já o descreve.
