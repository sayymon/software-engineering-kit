---
id: modelo_de_linguagem
tipo: abordagem
source_hash: 08ca16f90be3135aa9e67a43d74abf26f2d0084a6b1a6e6bf233380cf8a96617
nome: "How a language model works"
descricao: "A program that learned, by reading a lot of text, to predict the next piece of text. By repeating that prediction, it writes answers, summaries and code."
exemplo: "\"The sky is full of...\" The model gives a high chance to \"stars\", a lower one to \"clouds\" and almost none to \"screws\"."
quando_usar:
  - "Before putting a model in a product, to know what to expect"
  - "When the answer makes something up or changes every time, and you want to understand why"
quando_evitar:
  - "For exact math, a fixed rule or looking up data: ordinary code and a database are always right and cost less"
---
# How a language model works

## The idea
Your phone keyboard suggests the next word. A language model does the same, **on a huge scale**: it reads everything that came before, suggests the next piece, adds it and starts over. It does not look up the answer in a file. **It writes it, piece by piece.**

```mermaid
flowchart TD
  A["Your text"]:::base --> B["Cuts it into pieces: tokens"]:::base
  B --> C["Calculates the chance of each next token"]:::foco
  C --> D["Picks one and adds it to the text"]:::foco
  D --> E{"Finished?"}:::foco
  E -- "no" --> C
  E -- "yes" --> F["Answer"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## The words you will hear
- **Token:** a piece of text. It can be a word, part of one or a symbol. It is the unit of price and of limits.
- **Parameters:** the numbers adjusted in training. What the model learned lives there.
- **Context:** everything it can see now: instructions, conversation, documents and its own answer. It has a maximum size.
- **Attention:** the calculation that says how much each piece matters for understanding the others. In "the animal did not cross the street because **it** was tired", it links "it" to the animal.
- **Temperature:** how much the choice may vary. Low, almost always the most likely. High, more variety.

## How it learns
1. **Training:** it reads a lot of text, tries to predict what comes next and adjusts the parameters at each mistake.
2. **Tuning:** people and examples teach it to follow instructions and to refuse certain requests.
3. **Use:** the parameters stay still. **In general, it does not learn from your conversation.** It seems to remember because the conversation is sent again with each message.

## Why it makes things up
It was made to continue the text in a **likely** way, and likely is not the same as true. Without the fact, it often fills the gap with something plausible. This is called **hallucination**.

What helps:
- Handing over the fact with the question: [[rag|RAG]].
- Giving it a tool to search or calculate: [[tool_use|Tool use]].
- Saying that "I do not know" is an accepted answer.
- Asking for the source, and **checking the source**.

## Common mistakes
- Treating it as a search engine. It may know nothing recent.
- Trusting it because the text is self-assured. The tone does not change when it is wrong.
- Dumping every document into the context. It costs more, and what matters gets lost.
- Pasting a secret or personal data without knowing where it goes.
- Letting the output act alone on something that cannot be undone.

## For experienced readers
- Temperature zero reduces variation and does not guarantee an identical answer. Test by property and by success rate, not by equal text.
- Input and output have different prices, and output is generated in sequence: a long answer weighs most on latency. Fixed instructions at the start favor prefix caching.
- To the model, instructions and data are the same text. A document may carry hidden orders. Limit what the output can do: [[guardrails_llm|Guardrails]].
- Fine-tuning teaches form and behavior better than facts. For a fact that changes, retrieve it on the spot.
- The model name may point to another version tomorrow. Pin the version and run the evaluation before switching.

## Next step
See how the machine compares meanings: [[embeddings|Embeddings]].

Related: [[avaliacao_e_deriva|Model evaluation and drift]], [[semantic_caching|Semantic Caching]] and [[human_in_the_loop|Human in the loop]].
