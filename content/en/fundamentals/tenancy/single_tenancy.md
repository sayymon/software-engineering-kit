---
id: single_tenancy
tipo: abordagem
source_hash: 4e8df03d3e50bf24cd7fccc3fc5b4d773d713ed101f0f33f19bbddefd5fda0b0
nome: "Single-tenancy"
descricao: "Each customer has their own copy of the system, sharing neither application nor database with the others."
exemplo: "A hospital requires its data to live in a separate environment. It gets an installation of its own, on the same version as everyone else."
quando_usar:
  - "When a contract or law requires a separate environment"
  - "When there are few customers, large and willing to pay for isolation"
quando_evitar:
  - "With many small customers: the cost per customer does not add up"
  - "Without automatic installation: each new customer becomes a project"
---
# Single-tenancy

## The idea
Instead of the apartment building, **one house per customer**. The neighbor's noise does not reach you, and their key opens nothing of yours. In exchange, **each house has its own roof to fix**.

```mermaid
flowchart TD
  V["A single version of the system"]:::foco --> A["Customer A's copy: application and database"]:::bom
  V --> B["Customer B's copy: application and database"]:::bom
  V --> C["Customer C's copy: application and database"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## What you gain
- A faulty query does not show another customer's data, because it is not there.
- A peak or failure stays with its owner.
- You can tell exactly how much each customer costs.
- Restoring, moving or deleting a customer means touching a single copy.

## What you pay
- Idle machines in every copy, even unused.
- Updating 50 customers means 50 deployments.
- Problems that appear in only one, and nobody knows what is different there.

## How to do it without sinking
1. **A single version of the code.** Differences between customers are configuration, never a separate branch.
2. Create the environment with one command, from scratch, with no manual step.
3. Deploy in waves: a test customer, a few, and then everyone.
4. Gather health, version and cost of all of them in one dashboard.
5. Limit how many versions may coexist. Two are already work.

## Common mistakes
- Making "just one tweak" in the code for a customer. That is how fifty systems are born.
- Promising a dedicated environment without putting the cost in the price.
- Using the same administrator password in every copy. Isolation ends right there.
- Thinking dedicated already means safe. Fifty copies without updates are fifty doors.

## For experienced readers
- "Dedicated" has degrees: account, network, database, encryption key. Write in the contract which one you deliver.
- Whatever stays common, such as login, billing, deployment and support, is the path between customers. Protect it first.
- Provider account limits arrive early with many copies. Split customers across accounts before that.
- A database change must coexist with the previous version, because waves take time.

## Next step
Still undecided between the house and the apartment? Open [[como_escolher_isolamento_de_clientes|How to choose customer isolation]].

Related: [[multi_tenancy|Multi-tenancy]], [[cell_based_architecture|Cell-based architecture]] and [[least_privilege|Least privilege]].
