---
id: multi_tenancy
tipo: abordagem
nome: Multi-tenancy
descricao: Atender vários clientes no mesmo sistema sem que dado, desempenho ou falha de um vaze para outro.
exemplo: Uma consulta sem filtro de tenant em cache compartilhado devolve dado de outro cliente; o isolamento precisa estar no dado, no cache e na fila.
quando_usar:
  - Produto SaaS com vários clientes e infraestrutura compartilhada
  - Consolidação de sistemas que hoje têm instância por cliente
  - Ao definir onboarding, cobrança, backup e desligamento de cliente
quando_evitar:
  - Quando regulação ou contrato exigem instância dedicada
  - Sem mecanismo de teste que prove isolamento entre tenants
status: rascunho
publico: false
fonte_ids:
  - ddia
  - owasp_asvs
dataVerificacao: 2026-12-02
tags:
  - fundamentos
  - arquitetura
  - saas
---
# Multi-tenancy
Multi-tenancy é uma decisão de isolamento. Compartilhar infraestrutura reduz custo, mas exige provar que um cliente não enxerga, não derruba e não consome o recurso do outro.

## Modelos
- Banco e schema compartilhados: menor custo, maior risco de vazamento por consulta.
- Schema por tenant: isolamento melhor, migração e operação mais complexas.
- Banco por tenant: isolamento forte, custo e automação maiores.
- Instância dedicada: atende contrato ou regulação, com custo mais alto.
- Escolha por dado e por cliente; é possível combinar modelos.

## Isolamento
- Tenant faz parte da identidade e da autorização, não só do filtro.
- Toda consulta, cache, fila, arquivo e log precisa carregar o tenant.
- Considere política no banco como segunda barreira, não como única.
- Chave de cache inclui tenant; cache compartilhado sem isso vaza dado.
- [[sharding|Sharding]] por tenant ajuda escala, mas complica transação e rebalanceamento.
- Teste de isolamento com dois tenants é obrigatório em jornada crítica.

## Vizinhança barulhenta
- Defina cota e limite por tenant.
- [[rate_limiting|Rate limiting]] e fila justa protegem o conjunto.
- Trabalho pesado roda em pool separado ou com prioridade menor.
- Métrica por tenant revela quem consome recurso e quem sofre.
- Escala e cache precisam considerar o padrão de uso do maior cliente.

## Ciclo de vida
- Onboarding cria tenant, permissão, cota e dado inicial de forma idempotente.
- Exportação e desligamento removem dado, backup, segredo e acesso.
- Migração de modelo pode exigir mover tenant entre células.
- Backup e restauração precisam respeitar o recorte do tenant.
- Auditoria registra acesso e mudança com tenant e ator.

## Anti-padrões
- Filtro de tenant só na aplicação.
- Cache, fila ou índice sem tenant.
- Credencial de banco com acesso a todos os tenants.
- Teste que só usa um tenant.
- Cota global sem limite por cliente.
- Exclusão que deixa backup e log do cliente.

Relacionado: [[least_privilege|Menor privilégio]], [[consistencia_e_consenso|Consistência e consenso]], [[sharding|Sharding]] e [[rate_limiting|Rate limiting]].
