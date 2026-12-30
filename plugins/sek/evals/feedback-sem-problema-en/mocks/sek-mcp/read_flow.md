# Demand: Feature (id: feature)
https://sayymon.github.io/software-engineering-kit/en/flows/feature/

## Requirements gathering and enrichment (feat_lev)
- Elicit with the techniques the context calls for [tarefa, id: feat_lev_t1] (R: PM, Dev)
  - Key question: What problem is the user trying to solve?
  - Produces: [Gathered requirements](https://sayymon.github.io/software-engineering-kit/en/flows/artefatos/requisitos_levantados/)
- Enrich: INVEST, 3 Amigos, BDD and DoD [tarefa, id: feat_lev_t2] (R: PM, QA, Dev)
- Are the requirements clear and complete? [bifurcacao, id: feat_lev_g1] (R: PM; A: PM)

## Specification (SDD): requirements and design (feat_spc)
- Write the requirements.md [tarefa, id: feat_spc_t2] (R: Dev)
- Draw the architecture in design.md [tarefa, id: feat_spc_t4] (R: Software Architect, Dev)

## Orchestration of the feature (feat_orq)
- Execution of the tasks [chamada, id: feat_orq_c7] (R: Dev)
- Human review of the delivery [chamada, id: feat_orq_c14] (needs a person)
- Deployment [chamada, id: feat_orq_c16] (needs a person)
