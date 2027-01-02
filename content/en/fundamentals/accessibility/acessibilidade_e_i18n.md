---
id: acessibilidade_e_i18n
tipo: abordagem
source_hash: edb5b99f73ad29b100834c19de40136182342fa039f3a56cc47f7c1f67896f7c
nome: "Accessibility and internationalization"
descricao: "Making a screen that works for people with different abilities and in different languages and regions. This is the map of the theme."
exemplo: "The same checkout screen is used by someone who only has a keyboard, someone who listens to the page and someone who reads in German."
quando_usar:
  - "On every interface used by people, including internal dashboards"
  - "When choosing a component, a form or an error message"
quando_evitar:
  - "As polish at the end of the project: fixing it later costs much more"
---
# Accessibility and internationalization

## The idea
A curb ramp was made for wheelchairs. Today it also helps strollers, suitcases and anyone with a hurt foot. An accessible screen is the same: **made for those who need it most, better for everyone**.

```mermaid
flowchart TD
  T["One screen"]:::foco --> A["People who do not use a mouse"]:::bom
  T --> B["People who see little or listen to the page"]:::bom
  T --> C["People who read another language"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Where to start
| If this happens | Open |
|---|---|
| I do not know what accessible means | [[principios_de_acessibilidade|Principles]] |
| Without a mouse, the screen gets stuck | [[teclado_e_foco|Keyboard and focus]] |
| People who listen to the page get lost | [[leitor_de_tela|Screen reader]] |
| The text fades into the background | [[contraste_e_cor|Contrast and color]] |
| We are launching in another country | [[internacionalizacao|Languages and regions]] |

## A five-minute test
1. Let go of the mouse. Try to buy, or sign up, with the keyboard only.
2. Zoom in to 200%. Did anything vanish or overlap?
3. Look at the screen in black and white. Can you still tell what is an error?
4. Replace a label with text twice as long. Does the screen hold?

Did one fail? You already have your first task.

## Common mistakes
- Leaving it for the end.
- Trusting only the automatic tool. It finds part of the problems, and does not say whether the task can be completed.
- Treating it as a favor. It is a defect, and in many places it is the law.

## For experienced readers
- Solve it in the shared component. One fixed button repairs a hundred screens.
- Put it in the definition of done: keyboard, name, contrast and larger text.
- Log the failure as a defect, with the task it blocks. "I cannot pay" moves faster than "criterion 2.1.1".

## Next step
Read the [[principios_de_acessibilidade|Accessibility principles]], and then run the [[tec_teste_de_acessibilidade|Accessibility test]].

Related: [[tec_teste_de_usabilidade|Usability test]] and [[teoria_de_testes|Testing theory]].
