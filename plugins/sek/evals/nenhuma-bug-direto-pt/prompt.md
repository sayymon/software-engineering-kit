---
tags: [base, nenhuma, pt]
max_turns: 10
allowed_tools: [Read, Glob, Grep, Skill]
---

Corrige esse bug, por favor. A função devia devolver a soma, mas devolve NaN:

```js
function total(itens) {
  let soma;
  for (const item of itens) soma += item.preco;
  return soma;
}
```
