---
id: balanceamento_de_carga
tipo: abordagem
source_hash: 2d62ecf8ee3202634c823f9d95f1f8a996d2bdbc133dd5bf611ee6531833ea61
nome: "Load balancing"
descricao: "Sharing requests among several copies of the service and no longer sending any to the one that is unwell."
exemplo: "There are three servers. One freezes, the balancer notices within seconds and splits the visits between the other two."
quando_usar:
  - "When a single machine is not enough, or cannot be the only point of failure"
  - "To publish a new version without taking the system down"
quando_evitar:
  - "To fix a slow database: more copies ask the same database more questions"
---
# Load balancing

## The idea
A single queue at the supermarket, and someone at the front saying "register 3, please". That person knows **which registers are open** and **which one is free**. That is the load balancer.

```mermaid
flowchart TD
  P["Requests"]:::base --> B["Load balancer"]:::foco
  B --> S1["Server 1: healthy"]:::bom
  B --> S2["Server 2: healthy"]:::bom
  B -. "no longer sends" .-> S3["Server 3: not answering"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## How it chooses
- **One at a time, in turns:** simple, and good when every request costs about the same.
- **Whoever has the fewest open requests:** better when some take much longer than others.
- **By weight:** larger machines receive more.
- **Always the same one for the same person:** helps the cache, but may overload a single server.

When in doubt, use **whoever has the fewest open requests**.

## The question "are you well?"
The balancer asks this every few seconds. Answer properly:

1. Say "yes" only when the program can already serve.
2. Say "no" when starting to shut down, finish the requests in progress and only then leave.
3. Be careful about including the database in the answer. If it stutters, **everyone** says "no" together, and the whole system vanishes.

## Step by step
1. Take out of the server whatever is only its own, such as sessions and uploaded files. Keep them in a common place.
2. Run at least two copies, in places that do not fail together.
3. Configure the health question and the maximum waiting times.
4. Take one copy down on purpose and see what the visitor feels.
5. Check whether the remaining ones can handle the total.

## Common mistakes
- Keeping the login in one server's memory. The person moves to another copy and has to sign in again.
- Having two copies, each at 80% of capacity. One falls, and the other follows.
- Forgetting that the balancer can fail too.
- Trusting the visitor address in the header without knowing who wrote it.

## For experienced readers
- A server that fails fast looks like the freest one and attracts everything. Take errors into account, not only open requests.
- A long connection, such as HTTP/2, ties the client to one copy. Balance per request, or renew connections.
- Taking turns may leave one machine spending twice as much as another when requests have different costs.
- A copy that just started is slow until it warms up. Raise its share gradually.
- If almost all look sick, suspect the question. Sending to all is usually better than sending to none.

## Next step
Some of those visits do not even need to reach your server: [[rede_de_distribuicao_de_conteudo|CDN]].

Related: [[failover|Failover strategies]], [[load_shedding|Load shedding]], [[consistent_hashing|Consistent hashing]] and [[api_gateway|API gateway]].
