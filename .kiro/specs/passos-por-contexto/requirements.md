# Requirements: passos e gates por contexto

Estado: concluída em 2026-12-29 (regras em todas as demandas, medição final e vocabulário único de porte). O checklist por nível foi para `certificacoes-jornadas-competencias` e o selo de curadoria para `sessao-editorial`. Aberta em 2026-12-09 pelo dono, depois da `guide_demand` do sek-mcp (spec `servidor-mcp`, tarefa 10, PR #234).

## Objetivo

Hoje o porte não muda nenhum passo das demandas: as decisões `por_contexto` dos fluxos usam só `estrutura_do_time` e `relacao_com_cliente`, e o porte só muda as ferramentas e a economia. O dono quer que porte, complexidade e impacto também possam:
- tirar passos;
- dispensar gates;
- deixar explícito, em cada caso, o que foi filtrado e por quê;
- mostrar os riscos de não fazer o que foi filtrado;
- trazer recomendações específicas para compensar.

## Medição de partida (2026-12-09, conteúdo v2.6.0)

- **Passos:** 21 demandas e 709 passos: 240 tarefas, 141 chamadas, 136 gates (`bifurcacao`), 114 inícios e 257 fins.
- **Decisões por contexto:** 16 passos têm `por_contexto`, todos por `estrutura_do_time` ou `relacao_com_cliente`. Nenhum usa porte.
- **Variáveis próximas do pedido:**
  - `complexidade_do_fluxo` e `impacto_da_falha` existem;
  - `risco_de_liberacao` e `severidade` existem, ligadas a demandas específicas;
  - nenhuma é variável de contexto (`contexto: true`).

## Medição final (2026-12-27)

- **Regras de dispensa:** 19 passos, em dez demandas e na raia comum. Na partida, nenhum.
- **Indispensáveis:** 24 passos, em seis demandas e na raia comum.
- **Sem dispensa própria:** dez demandas, garantidas por teste.

## Requisitos

- **Critérios.** THE kit SHALL ter critérios de contexto para filtrar passos e gates: porte (já existe), complexidade e impacto. Os dois últimos são variáveis de contexto novas ou reaproveitadas, conforme a decisão 1.
- **Regras no fluxo.** WHEN um passo ou gate é dispensável num contexto, THE fluxo SHALL declarar isso no próprio passo, com:
  - a condição;
  - o motivo;
  - o risco de não fazer;
  - a recomendação que compensa, por exemplo um checklist curto no lugar da revisão formal.
- **Nada some calado.** THE guia (site e `guide_demand`) SHALL listar os passos e gates filtrados pelo contexto, com o risco e a recomendação de cada um.
- **Aviso.** THE guia SHALL avisar que o filtro é uma recomendação do kit para aquele contexto e que a decisão continua sendo do time.
- **Gates que nunca são dispensados.** Segurança, privacidade, dados pessoais, obrigação legal e mudança irreversível em produção SHALL NOT ser dispensados por nenhum contexto. O `npm run validate` SHALL falhar se um fluxo tentar.
- **Fonte.** THE regra SHALL citar a fonte do motivo e do risco: uma técnica, padrão ou guia do kit, ou uma fonte externa com data.
- **Visibilidade no fluxo.** WHEN o contexto dispensa um gate, THE caminho seguinte SHALL continuar válido e o diagrama SHALL mostrar o gate como dispensado, não como removido.
- **Testes.**
  - Cada demanda SHALL ter testes de caminho para pelo menos dois contextos opostos (freelance e simples; grande e alto impacto).
  - O relatório `relatorio:fluxos` SHALL contar as regras por contexto.

## Decidido e em aberto

1. **Variáveis.**
   - Recomendação: reaproveitar e generalizar `complexidade_do_fluxo` como `complexidade` (baixa, media, alta) e `impacto_da_falha` como `impacto` (baixo, medio, alto), as duas como variáveis de contexto definidas no refinamento.
   - `risco_de_liberacao` e `severidade` seguem ligadas às suas demandas.
2. **Forma da regra.**
   - Recomendação: um bloco `dispensavel_quando` no passo, com `quando`, `motivo`, `risco`, `recomendacao` e `fontes`.
   - Esse bloco fica separado do `por_contexto`, que muda quem faz ou como se faz, e não se o passo acontece.
3. **Quais demandas primeiro.**
   - Recomendação: feature, bug, chore e infraestrutura, que mais variam com o porte.
   - Depois, as demais, com a meta de testes da medição final.
4. **Lista de gates que nunca são dispensados.**
   - Recomendação: marcar no próprio gate (`indispensavel: true`, com o motivo), em vez de uma lista central.
   - O revisor vê a regra no lugar.
5. **Como o perfil escolhe complexidade e impacto.**
   - Recomendação: são da demanda e não da pessoa.
   - A `guide_demand` pergunta ou recebe por argumento, e o `profile` guarda só porte e estrutura do time.

## Decisões do dono (2026-12-26)

- **Tabela das quatro primeiras demandas aprovada:** feature, bug, chore e infraestrutura, com o risco e o que fazer no lugar de cada passo.
- **Chore feita por uma pessoa só** pode dispensar o review de outra pessoa.
- **Complexidade e impacto são da demanda**, nunca do perfil salvo.

- **Tabela das outras 16 demandas aprovada:** seis ganham regras. Dez ficam sem dispensa, porque os passos protegem alguém ou são o próprio motivo da demanda.

## O que mudou na implementação

- **Id da variável:** `complexidade_do_fluxo` manteve o id, porque ids publicados são estáveis. Só o nome e os valores (baixa, média, alta) foram generalizados.
- **`impacto` é variável nova.** `impacto_da_falha` continua, porque mede uma falha que já aconteceu, e `impacto` é uma estimativa feita no refinamento.
- **Testes integrados:** a dispensa não vale com cliente contratante, porque o aceite do cliente acontece nessa etapa.
- **Apresentar a recomendação do spike:** a dispensa também não vale com cliente contratante, porque é o cliente que decide.
- **`indispensavel` guarda o motivo** em texto, no lugar de `true` mais um segundo campo. A proteção vale também para quem chama a raia do passo.
- **Fontes** das regras são técnicas do guia.
