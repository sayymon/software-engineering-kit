# Mapa inicial de eixos e variantes

Ponto de partida para a análise ampla (2026-12-27). São candidatos: a coluna "Origem" diz o que veio do dono e o que é proposta. A feature já foi percorrida passo a passo em [analise-feature.md](analise-feature.md); as demais demandas ainda não.

## Eixos candidatos

| Eixo | Opções iniciais | Origem | O que o guia já tem |
|---|---|---|---|
| Modo de trabalho com IA | sem agentes, assistida por IA, Agent Driven | dono | `estrutura_do_time`, em parte |
| Método e cadência | Scrum e Kanban primeiro; depois Scrumban, XP e RUP conforme o porte | dono | `cadencia_do_time` |
| Time e competências | quantidade de pessoas, papéis e competências | dono | `estrutura_do_time`, papéis, competências das jornadas |
| Camada ou plataforma | front, back, mobile, dados, infraestrutura | dono | nada |
| IA no produto | sem IA, com IA aplicada | dono | `usa_ia` |
| Ponto de partida | projeto novo, projeto existente | dono | `ponto_de_partida` |
| Porte (contexto) | freelance, startup, pequena, média, grande | dono | `porte` |
| Natureza da mudança | função nova, melhoria, experimento | aprovado pelo dono (decisão 19) | `tipo_de_feature`, `altera_comportamento_existente`, `precisa_de_experimento` |
| Alcance | nacional, internacional | dono | `jurisdicao`, em texto livre |
| Arquitetura | monólito, serviços, orientada a eventos, serverless | dono (tema); opções propostas | notas de fundamentos |
| Dados | sem dado sensível, dado pessoal, dado regulado; volume e tempo real | dono (tema); opções propostas | notas de fundamentos |
| Segurança | exposição na internet, autenticação, pagamento | dono (tema); opções propostas | raia de segurança e passos indispensáveis |
| Requisitos não funcionais | desempenho, disponibilidade, acessibilidade, custo | dono (tema); opções propostas | catálogo de requisitos |
| Requisitos funcionais | integração externa, relatório, notificação, regra de cálculo | dono (tema); opções propostas | catálogo de requisitos |
| Relação com o cliente (contexto) | produto próprio, cliente contratante | proposta | `relacao_com_cliente` |
| Complexidade e impacto (contexto) | baixa, média, alta | proposta | `complexidade_do_fluxo`, `impacto` |

## O que anotar em cada passo da demanda

Para cada passo e cada eixo, responder:

1. O passo entra, sai, muda ou fica igual?
2. Muda quem faz, aprova ou apoia?
3. Mudam as técnicas ou as categorias de ferramenta?
4. Entra ou sai algum artefato de entrada ou de saída?
5. Qual o motivo, o risco e a fonte?

## Quando um eixo entra

- Muda pelo menos um passo da demanda, com motivo e fonte.
- A pessoa sabe responder à pergunta no começo da demanda.
- Não repete outro eixo. Se repete, os dois viram um.

## Perfis para testar as combinações da feature

São exemplos propostos, escolhidos para serem bem diferentes entre si.

1. **Freelance:** front, projeto novo, assistida por IA, alcance nacional, uma pessoa.
2. **Time Scrum:** back e mobile, projeto existente, seis pessoas, dado pessoal, alcance nacional.
3. **Empresa grande:** IA aplicada, serviços, dado regulado, alcance internacional, Agent Driven com revisão humana.

## Sobreposições esperadas

- **Agent Driven e dado regulado:** um automatiza a revisão, e o outro exige que uma pessoa aprove.
- **Uma pessoa e review obrigatório:** não há outra pessoa para revisar.
- **Projeto novo e arquitetura de serviços:** a base pede decisões que num projeto existente já estariam tomadas.
- **Kanban e ritos de iteração:** passos ligados à sprint precisam de um equivalente em fluxo contínuo.
