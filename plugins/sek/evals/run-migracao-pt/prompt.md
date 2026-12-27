---
tags: [base, run-demand, pt]
max_turns: 25
allowed_tools: [Read, Glob, Grep, Skill]
---

Me guia passo a passo nesta migração, com o que preciso produzir em cada etapa.

Migração: trocar o PostgreSQL 13 pelo 17 no nosso sistema de pedidos.
Pronto quando: a aplicação roda no 17 em produção, nenhum pedido se perdeu, a parada foi menor que 15 minutos e dá para voltar atrás durante 7 dias.
