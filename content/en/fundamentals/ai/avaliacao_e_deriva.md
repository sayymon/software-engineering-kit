---
id: avaliacao_e_deriva
tipo: abordagem
source_hash: 1581d10a11525aa2e00dd6ab1be407e629fc58a9e9c9957c969e49a283a1a8ba
nome: "Model evaluation and drift"
descricao: "Evaluating is measuring whether the model gets the cases that matter right, before using it. Drift is the world changing afterwards, and a good model getting worse without anyone touching it."
exemplo: "A fraud filter did well in March. In November the scams changed, the code is the same and it started letting them through."
quando_usar:
  - "Before putting a model live, and at each change of model or prompt"
  - "When people complain about worse answers and nothing was changed"
quando_evitar:
  - "For an exact rule: an ordinary test with a right or wrong result is enough"
---
# Model evaluation and drift

## The idea
**Evaluation** is the driving test: before driving alone, show that you can, in situations you did **not practice**. **Drift** is the city changing afterwards: new streets, new signs. Whoever got a license once and never looked at the map again starts making mistakes.

```mermaid
flowchart TD
  A["Test cases, with the right answer"]:::base --> B["Measures the model"]:::foco
  B --> C{"Above the minimum?"}:::foco
  C -- "no" --> D["Adjust"]:::ruim
  D --> B
  C -- "yes" --> E["Goes live"]:::bom
  E --> F["Follows real use"]:::foco
  F -- "new cases" --> A
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## How to build the first evaluation
1. Gather 30 to 50 **real** cases: common, hard and the ones that already went wrong.
2. Write what a good answer is for each one.
3. Set a part aside and **do not look at it** while adjusting. It is the final exam.
4. Decide the acceptable minimum **before** seeing the result.
5. Compare with something simple: the current rule, or the previous version.
6. Run it at each change and keep the number.

Thirty cases show a large error. For a small difference you need many more: see [[tec_evals|AI evals]].

## The score that misleads
Out of every 100 purchases, 1 is fraud. A model that answers "not fraud" to everything is right **99%** of the time, and is useless. Hence two questions:

- **Precision:** of those it flagged, how many really were?
- **Recall:** of those that existed, how many did it find?

Tightening one usually loosens the other. Which mistake costs more: blocking an honest person, or letting the scam through?

## The ways it gets worse by itself
- **The input changed:** a new audience, another language, another format.
- **The right answer changed:** the same purchase that was normal became a scam.
- **The path changed:** a field now arrives empty, or is calculated another way.
- **The model changed:** the provider swapped the version behind the same name.

## How to notice
- Compare this week's input with that of the evaluation.
- Look at the output: longer answers, more refusals, a category vanishing.
- Review a small sample by hand, every week.
- Give people an easy way to say "this is wrong".

## Common mistakes
- Testing with the same examples used for adjusting.
- Looking only at the average. It hides the group that does very badly.
- Retraining automatically when something changes. It may be a defect in the data.
- Having no way back to the previous version.

## For experienced readers
- A test set wears out. Each decision made by looking at it brings it closer to training. Renew it.
- When the label takes long, input drift is only a hint. It may change without quality falling, and the opposite also happens.
- Split by time, not at random, when the use is predicting the future. A random split leaks information.
- A model as a judge must be measured against people before it counts: [[llm_as_judge|LLM as judge]].
- Compare versions case by case, on the same cases. It is more sensitive than comparing two averages.
- The model changes what people do, and that becomes the next data. Keep a slice without its influence.

## Next step
Take this to the production routine: [[mlops_e_dados_de_ia|MLOps and AI data]].

Related: [[modelo_de_linguagem|How a language model works]], [[guardrails_llm|Guardrails]], [[observabilidade|Observability]] and [[teoria_de_testes|Testing theory]].
