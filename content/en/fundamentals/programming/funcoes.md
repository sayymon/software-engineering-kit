---
id: funcoes
tipo: abordagem
source_hash: d9aa5c9c849b9b644fcf6ba8b3072c29430cf5572552b9cfb27c76a70ab924d1
nome: "Functions"
descricao: "A named piece of code that receives values, does some work and returns a result, to be used as many times as you like."
exemplo: "calculate_shipping(postal_code, weight) is used in the cart, on the product page and in the email. If the rule changes, a single place changes."
quando_usar:
  - "When the same piece appears for the second or third time"
  - "When a piece deserves a name that explains what it does"
quando_evitar:
  - "To join pieces that look alike by chance and will change for different reasons"
---
# Functions

## The idea
A juice machine: you put in the **fruit**, it **works** and out comes the **juice**. You do not need to know what it is like inside. You need to know **what goes in and what comes out**.

```mermaid
flowchart TD
  E["In: price 100 and discount 10%"]:::base --> F["Function: apply_discount"]:::foco
  F --> S["Out: 90"]:::bom
  S --> U["The caller uses the result"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## The parts
```text
function apply_discount(price, percentage)
  return price - price * percentage / 100

total = apply_discount(100, 10)
```

- **Name:** a verb that says what it does.
- **Parameters:** `price` and `percentage`, what it expects to receive.
- **Arguments:** `100` and `10`, what you sent this time.
- **Return:** the value that goes back to the caller.

**Creating** the function does not run it. It only runs when someone **calls** it.

## What happens inside stays inside
A variable created in the function exists only there. This is called **scope**, and it is good news: two functions can use the name `total` without getting in each other's way.

## Step by step to create a good function
1. Write in one sentence what it does. Needed an "and"? Perhaps it is two.
2. Take the name from the sentence.
3. Receive everything it needs through the parameters.
4. Return the result, instead of only showing it on screen.
5. Test with an ordinary value, an edge one and an invalid one.

## Common mistakes
- Forgetting to return. The caller gets nothing.
- Showing on screen instead of returning. Nobody can use the result later.
- Changing outside variables without warning.
- Eight parameters in a row. Nobody remembers the order.
- A loose "true" in the call: `send(order, true)`. True what?

## For experienced readers
- A **pure** function always returns the same for the same input and touches nothing outside. Concentrate the rules there and leave database and network at the edge.
- A function can be stored in a variable and passed to another. It is the basis of events and of "filter by this rule".
- **Recursion** is a function calling itself. It needs a case that stops, and each call takes stack memory.
- Duplicating twice is cheaper than the wrong abstraction. Wait for the third case to see what is truly the same.

## Next step
You already have the pieces. See how the machine runs them: [[do_codigo_a_maquina|From code to machine]].

Related: [[decisoes_e_repeticoes|Decisions and loops]], [[modularidade|Modularity]], [[acoplamento_e_coesao|Coupling and cohesion]] and [[tratamento_de_erros|Error handling]].
