---
id: confiabilidade_e_dr
tipo: abordagem
source_hash: 4ce570830b0ce49b4c515258a26fe9bca5ca6b03ead9306fc33c30926b1b4a0a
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

## The idea
Two questions before any technology: **how long** can we be down? **How much of what was written** can we lose?

```mermaid
flowchart TD
  C["Last copy: 2 am"]:::base -- "RPO: what is lost" --> F["Failure: 5 am"]:::ruim
  F -- "RTO: how long it takes" --> V["Back: 6 am"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

In this example, three hours of writes are lost and the service is back in one hour. If that is not good enough, copy more often or prepare a faster way back. Both cost more.

**Reliability** is doing what was promised day to day. **Disaster recovery** is coming back after a large loss.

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

## For experienced readers
- 99.9% over 30 days is about 43 minutes down. State the target in minutes, and the conversation changes.
- No target above your worst mandatory dependency holds up.
- Measure the RTO in a rehearsal, with the team that would be on call. The number in the plan is usually optimistic.
- Automatic failover also makes mistakes: a false alarm takes down what was healthy. Choose with care what is automatic.
- Rehearse the **way back** to the original place too.

## Next step
Having a problem right now? Open [[incidente|Incident]].

Related: [[consistencia_e_consenso|Consistency and consensus]], [[teoria_de_testes|Testing theory]] and [[plataforma_e_devex|Platform and developer experience]].
