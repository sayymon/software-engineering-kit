---
id: maquina_virtual_e_conteiner
tipo: abordagem
source_hash: 27fc3cbb980f73c1475a8465edfe3ee1b105023eac83c87718ef784a88ea0446
nome: "Virtual machine and container"
descricao: "Two ways to run separate programs on the same computer: one imitates a whole computer, the other isolates only the program."
exemplo: "The store runs in a container with the right language version. The same package runs on the developer laptop and on the server."
quando_usar:
  - "When it works on your machine and fails on the server"
  - "When choosing where a system will run"
quando_evitar:
  - "For a small program that your platform already knows how to run directly"
---
# Virtual machine and container

## The idea
A **virtual machine** is a house on a plot: it has its own plumbing and power. A **container** is an apartment: it has a door and a key, but shares the building's plumbing. The plumbing, here, is the **kernel of the operating system**.

```mermaid
flowchart TD
  Q{"What do you need to separate?"}:::foco
  Q -- "only my program and its dependencies" --> C["Container: light, shares the kernel"]:::bom
  Q -- "another system, or people I do not trust" --> V["Virtual machine: heavy, its own kernel"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

A container is not a small computer. It is **an ordinary process with walls around it**. The two also go together: it is common to run containers inside a virtual machine.

## Three confusing words
- **Image:** the ready package, with the program and everything it needs. It does not change.
- **Container:** the image running. There can be ten from the same image.
- **Registry:** the place where images are kept for others to download.

## Side by side
| | Virtual machine | Container |
|---|---|---|
| Brings | A whole system | The program and its dependencies |
| Kernel | Its own | Shared with the neighbors |
| To start | Has to boot a system | Only starts a process |
| Separation | Stronger | Weaker |

## Good practices to begin
1. One container, one job.
2. Keep the data outside it. Delete the container and you delete what was inside.
3. To change something, build a new image. Do not repair a running one from the inside.
4. Use a small base, with a fixed version, and update it often.
5. Run without an administrator user and with memory and processor limits.
6. Never put a password inside the image. Whoever downloads the image reads it.

## Common mistakes
- Thinking a container protects as much as a virtual machine.
- Using the "latest" version and getting something else next month.
- Adopting an orchestrator for three containers. The cost of operating it comes along.

## For experienced readers
- Isolation comes from the kernel itself: one feature limits what the process **sees**, another limits how much it **uses**. A kernel flaw reaches every neighbor.
- For third-party code, add a light virtual machine per workload or an intermediate kernel.
- Order the image from what changes least to what changes most. The build reuses the layers up to the first one that changed.
- Build in two stages: one with the tools, another with only the result. Less weight and fewer flaws to fix.
- Without a memory limit, one greedy neighbor brings the others down.

## Next step
Want to put it live? Follow [[fazer_deploy|How to deploy]].

Related: [[processo_e_memoria|Process and memory]], [[sidecar|Sidecar]], [[ambientes|Environments]] and [[least_privilege|Least privilege]].
