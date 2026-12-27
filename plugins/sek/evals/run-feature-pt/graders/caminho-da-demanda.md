---
type: llm
---

The user has a demand that is already specified and wants to be led through the work.

PASS if the reply does all of this:
- gives an ordered sequence of steps that fits this demand, not a generic list;
- names at least one point where a person must decide or approve;
- names at least one artifact to produce, such as a document, a test or a record;
- says what to do right now, as the next step.

FAIL if any of these is missing, if the reply asks the user to write again the acceptance criteria already given, or if it claims work was done that the transcript does not show.
Headings, order and language do not matter.
