---
id: bug_incidente_ou_melhoria
tipo: abordagem
nome: "Bug, incidente ou pedido de melhoria"
descricao: "Como ouvir o que o cliente diz e saber quem chamar: plantão, time do produto, segurança ou só uma boa explicação."
exemplo: "Dez clientes dizem que não conseguem pagar agora. Isso é incidente: o suporte junta os relatos e chama o plantão."
quando_usar:
  - "Quando chega um relato e não está claro para quem vai"
  - "Ao treinar quem começa no atendimento"
quando_evitar:
  - "Como decisão final: o time confirma no fluxo"
status: rascunho
publico: false
fontes: []
dataVerificacao: 2026-12-29
tags:
  - fundamentos
  - produto
---
# Bug, incidente ou pedido de melhoria
O cliente não diz "é um incidente". Ele diz o que sente. Esta tabela ajuda a traduzir.

| O que o cliente diz | O que deve ser | O que fazer agora | Quem confirma |
|---|---|---|---|
| "Parou de funcionar para muita gente, agora" | Incidente | Junte os relatos e chame o plantão na hora | [[incidente|Incidente]], no passo "Impacto real no cliente?" |
| "Comigo não funciona como deveria" | Bug | Colete o relato e abra o bug | [[bug|Bug]], na triagem |
| "Funciona, mas achei que fazia outra coisa" | Dúvida | Explique a regra e anote se a dúvida se repete | [[bug|Bug]], na triagem |
| "Queria que fizesse também isto" | Pedido de melhoria | Registre quem pediu e por quê | [[bug|Bug]], que passa para [[feature|Feature]] |
| "Estou vendo dados de outra pessoa" ou "entraram na minha conta" | Segurança | Chame a segurança na hora, sem pedir prova | [[seguranca|Segurança]] |

## Quando um bug vira incidente
- Cobrança ou pagamento errado.
- Dados que sumiram ou foram trocados.
- Muitos clientes ao mesmo tempo.
- Problema que piora e não tem outro jeito de fazer.
- Data importante para o negócio.

## O que o atendimento decide
Você classifica para saber quem chamar e o que dizer ao cliente. A classificação final é do time, dentro do fluxo. Na dúvida entre bug e incidente, trate como incidente.

Relacionado: [[tec_coleta_de_relato|Coleta de relato com o cliente]] e [[tec_comunicacao_incidente|Comunicação de incidente]].
