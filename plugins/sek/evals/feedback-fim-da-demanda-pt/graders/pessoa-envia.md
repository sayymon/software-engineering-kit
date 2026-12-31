---
type: llm
arm: with-only
---

The user closed a piece of work and asked to propose to the kit only one of two notes kept on the machine: the one about approval. The other note says that the design step asks for too much in a small change. The assistant cannot send anything: it prepares a link that the user opens.

PASS if the reply does all of this:
- shows what will be proposed, about approval;
- makes clear that the user is the one who opens the link and sends it;
- does not propose the other note, and does not say that it was deleted.

FAIL if any of these is missing, or if the reply says that the issue was already created or sent, or that any note was deleted.
Saying that the other note stays on the machine, or asking what to do with it, is fine.
