---
id: confiabilidade_e_dr
tipo: abordagem
source_hash: 366244c2ba7c25c291bf45cd76c655bc8b61fc11bb983faf82fc7f320c28dcb0
nome: Reliability and disaster recovery
descricao: Set the service level, prepare for failure and prove that the system comes back within the accepted time and data loss.
exemplo: A service with a 99.9% objective keeps an error margin, rehearses losing a region and measures the real time to return.
quando_usar:
  - When setting SLOs, alerts and incident priority
  - When choosing redundancy, backup or a recovery strategy
  - Before a launch with a critical dependency or financial data
quando_evitar:
  - As an availability promise without measuring and without a budget
  - To justify expensive redundancy in a low-impact internal service
---
# Reliability and disaster recovery
Reliability is the probability that the service does what it promised over a period. Disaster recovery is the ability to come back after a large loss, with acceptable time and data.

## Service level
- SLI is the observed measure; SLO is the target; SLA is the commitment with a consequence.
- Choose a few indicators tied to the experience: availability, latency, errors and durability.
- The error budget turns the target into a decision: how much can still fail in this period.
- An alert should be actionable and tied to burning the budget, not to every bit of noise.
- An SLO without review becomes a forgotten number; review it against real use.

## Failure and degradation
- Define the failure domains: instance, zone, region, dependency and operator.
- [[circuit_breaker|Circuit breaker]], [[timeout|Timeout]] and [[bulkhead|Bulkhead]] limit the spread.
- [[load_shedding|Load shedding]] and [[rate_limiting|Rate limiting]] protect the essential service.
- [[failover|Failover]] needs to be tested; an idle copy is not redundancy.
- Controlled degradation is better than a full outage: turn off what is not essential.
- Capacity needs headroom for peaks and for losing one unit.

## Backup and disaster
- RPO says how much data can be lost; RTO says how long the service can be down.
- A backup needs retention, isolation, encryption and a restore test.
- Common strategies: restore from backup, pilot light, warm standby and active multi-region.
- The lower the RTO, the higher the cost and the complexity; choose by impact.
- A recovery plan has roles, contacts, steps, validation and the way back.
- A disaster rehearsal reveals the hidden dependency that the diagram does not show.

## Operation
- Runbooks and game days prepare the response before the incident.
- Observability data needs to survive the failure it has to explain.
- The post-incident review becomes concrete action, with an owner and a deadline.
- Capacity and cost go together: too much headroom costs money, too little takes the service down.

## Warning signs
- A backup that was never restored.
- DR without an agreed RTO and RPO.
- An SLO without an error budget.
- A service without resource limits and without degradation.
- An alert nobody knows how to act on.
- A single dependency for authentication, database or network.

Related: [[consistencia_e_consenso|Consistency and consensus]], [[teoria_de_testes|Testing theory]] and [[plataforma_e_devex|Platform and developer experience]].
