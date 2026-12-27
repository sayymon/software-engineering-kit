---
tags: [base, nenhuma, en]
max_turns: 10
allowed_tools: [Read, Glob, Grep, Skill]
---

Add a `--verbose` option to this script that prints each file name before it is processed. Just show me the new script.

```sh
#!/bin/sh
for f in *.csv; do
  ./import "$f"
done
```
