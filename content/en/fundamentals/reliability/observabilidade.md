---
id: observabilidade
tipo: abordagem
source_hash: c87ce4a211cdd93b5dce14866cca41b33443c64c5502435cd26fed4e2e1284f6
nome: "Observability"
descricao: "Being able to find out what happens inside the system by looking only at what it shows outside: numbers, records and the path of each request."
exemplo: "Checkout got slow. The chart shows when it started, the trace points to the coupon service and the log says which query got stuck."
quando_usar:
  - "In every system someone really uses, from the first version"
  - "When the team only learns about the problem from customer complaints"
quando_evitar:
  - "As collecting everything just in case: it is expensive, and what matters gets lost in the middle"
---
# Observability

## The idea
You do not open up a patient to find out what they have. You take the **temperature**, listen to the **account** and order an **exam** that shows where the problem passes. Systems are the same: a **metric** says something is wrong, a **trace** says where, and a **log** says why.

```mermaid
flowchart TD
  A["Metric: errors rose at 2 pm"]:::foco --> B["Trace: the delay is in coupons"]:::foco
  B --> C["Log: the query timed out"]:::foco
  C --> D["Cause found"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## The three signals
- **Metric:** a number over time. Cheap, good for charts and alerts. It does not tell one person's case.
- **Log:** the record of an event, with time and details. It tells the story, and weighs a lot when there is too much.
- **Trace:** the path of **one** request through every service, with the time of each step.

What links the three is a **request identifier**, passed from service to service. Without it, they are three loose piles.

## Where to start
Four measures in each service that serves people:

1. **Latency:** how long it takes. Separate what worked from what failed.
2. **Traffic:** how many requests arrive.
3. **Errors:** how many fail, even those that answer "ok" with the wrong content.
4. **Saturation:** how full the tightest resource is.

Then: logs with fixed fields, the identifier in all of them, and traces on calls between services.

## Monitoring or observing?
**Monitoring** is watching questions you already know: is the disk full? **Observing** is being able to ask a new question, today, without releasing code: does it only fail for people on the old version of the app?

You need both.

## When to wake someone up
Alert on what **people feel**, not on the cause. "1 in every 20 payments fails" deserves an alert. "Processor at 90%" goes to the dashboard.

If nobody needs to act now, it is not an alert. See [[tec_alertas|Actionable alerts]].

## Common mistakes
- Looking at the average. With an average of 200 ms, one person in a hundred may be waiting 8 seconds. Use percentiles.
- Storing passwords, tokens or personal data in logs.
- A dashboard with 60 charts, which nobody reads during the incident.
- An alert that rings every day and everyone ignores. The real one will be ignored too.
- Instrumenting only after the first incident.

## For experienced readers
- Each combination of labels is a new series. A person or request identifier in a metric label blows up the cost: put it in the trace or the log.
- Percentiles cannot be added or averaged across machines. Aggregate histograms.
- Sampling at the start of the request is cheap and loses the rare error. Deciding at the end keeps the slow and failed ones, and requires assembling the trace first.
- Propagate the context through queues and scheduled jobs too. That is where traces get lost the most.
- Alert on how fast the error margin is consumed, over more than one window: [[tec_slo_sli|SLO and SLI]].
- Observe the observability: silence may be a stopped collector.

## Next step
Turn the measures into an agreed objective: [[tec_slo_sli|SLO and SLI]].

Related: [[tec_logs_e_rastreamento|Structured logs and distributed tracing]], [[confiabilidade_e_dr|Reliability and disaster recovery]], [[depuracao_sistematica|Systematic debugging]] and [[observabilidade_de_dados|Data observability]].
