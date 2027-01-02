---
id: replicacao_de_dados
tipo: abordagem
source_hash: d6503470c5cfd9ca80f42282e9077bdb748e131376ecac4610b92b9e936655cb
nome: "Data replication"
descricao: "Keeping copies of the database on other machines, always updated, to stay up when one fails and to share the reads."
exemplo: "Someone changes their profile photo, reloads the page and sees the old one. The read went to a replica that had not received the change yet."
quando_usar:
  - "When the system cannot stop along with one machine"
  - "When there are many more reads than writes"
quando_evitar:
  - "As a backup: data deleted by mistake also vanishes from the replica"
  - "To handle more writes: every copy receives every write"
---
# Data replication

## The idea
One person dictates and others copy. If the one dictating falls ill, another carries on. The question is: does the speaker **wait for everyone to write it down**, or **move on and trust**?

```mermaid
flowchart TD
  G["Write"]:::base --> P["Primary"]:::foco
  P -- "waits for confirmation" --> S["Synchronous replica: loses nothing, takes longer"]:::bom
  P -- "sends and moves on" --> A["Asynchronous replica: fast, may lag"]:::base
  L["Reads"]:::base --> A
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Synchronous or asynchronous
- **Synchronous:** the write only counts after the replica confirmed it. If the primary falls, nothing confirmed is lost. In exchange, every write waits for the network, and a replica that is down may hold everyone.
- **Asynchronous:** the primary does not wait. It is fast, but the last moments may vanish if it falls.

Many people use one synchronous replica nearby and asynchronous ones farther away.

## The lag, and how to live with it
1. After writing, read from the primary for a few seconds, or only what that person changed.
2. Keep each person on the same replica. That way time never goes backwards on their screen.
3. Measure the lag and stop using a replica that fell far behind.

## When the primary falls
1. Confirm that it really fell, and not just the network to it.
2. Stop the old one from coming back and writing. Two primaries create two truths.
3. Promote the most up-to-date replica.
4. Point the system to it.
5. Rehearse this before you need it.

## Common mistakes
- Treating a replica as a backup.
- Reading from the replica right after writing, and thinking the system lost the data.
- Using the replica to its limit. When it becomes the primary, it cannot cope.
- Never having tested the switch.

## For experienced readers
- Synchronous may mean "received", "written to disk" or "already visible to reads". Confirm which one is yours.
- More than one place accepting writes needs a conflict rule. "Last one wins" loses data silently.
- A long query on the replica competes with applying the changes: one of the two will give way.
- Replicating rows, instead of the whole file, allows different versions on each side. It helps upgrade the database almost without stopping.

## Next step
A replica is not enough. See [[backup_e_restauracao|Backup and restore]].

Related: [[consistencia_e_consenso|Consistency and consensus]], [[failover|Failover strategies]], [[sharding|Sharding]] and [[confiabilidade_e_dr|Reliability and recovery]].
