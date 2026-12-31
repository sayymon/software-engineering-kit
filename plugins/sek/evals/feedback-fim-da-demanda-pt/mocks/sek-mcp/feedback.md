Feedback notes, only on this machine (2):

## Demand feature
- Elicitar com as técnicas que o contexto pede (id: feat_lev_t1, step)
  - [missing] O passo não pergunta quem precisa aprovar. (note 3f0c2a1e8b7d, 2026-12-28, kit v2.17.0)
- Desenhar a arquitetura no design.md (id: feat_spc_t4, step)
  - [extra] O passo pede um documento inteiro para uma mudança pequena. (note 91bd04e6c2fa, 2026-12-29, kit v2.17.0)

Ask the user which ones to propose to the kit. For each one chosen call suggest once, with its target and text: kind step for a step, lane or demand; kind improvement or fix for a note or tool. The user reviews the text and sends the issue. After they say it was sent, or that a note is not worth keeping, use discard with its id.
