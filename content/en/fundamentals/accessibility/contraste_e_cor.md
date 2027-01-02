---
id: contraste_e_cor
tipo: abordagem
source_hash: 8a6aa3ea7396dc8033acdbfe88c99d80c6972210e086735e71c10adddbbdac93
nome: "Contrast and color"
descricao: "The minimum difference between text and background so that everyone can read, and why color should never deliver the message alone."
exemplo: "Light gray on white looked elegant on the team's monitor. On a phone, in the sun, nobody could read the shipping price."
quando_usar:
  - "When choosing the colors of a product or a dark theme"
  - "When showing errors, success, status or chart categories"
quando_evitar:
  - "To demand the minimum from a logo or decoration: the rule does not apply to them"
---
# Contrast and color

## The idea
On a traffic light, color helps, but **the position of the light also tells you**. Someone who cannot tell red from green still crosses safely. On screen it is the same: color reinforces, and **another clue delivers the message**.

```mermaid
flowchart TD
  C["Field with a red border"]:::base --> Q{"Is there another clue besides color?"}:::foco
  Q -- "no" --> X["Some people do not notice the error"]:::ruim
  Q -- "yes" --> B["Icon and text: postal code is missing"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## The numbers to remember
Contrast goes from 1:1 (the same) to 21:1 (black on white).

- **Ordinary text:** at least **4.5:1**.
- **Large text:** at least **3:1**. Large starts at 24 pixels, or about 19 in bold.
- **Icons, field borders and focus outlines:** at least **3:1**.

Do not round: 4.49 does not pass.

## Step by step
1. Take the text color and the background color and put them in a checker. The one in your browser will do.
2. Did not pass? Darken or lighten **the same color** until it does. You almost never need another color.
3. Also measure the focused state, the hover state, the error and the dark theme.
4. Add text, an icon or a shape to the color.
5. Look at the screen in black and white. Can you still understand everything?

## Common mistakes
- Sample text in the field in almost invisible gray.
- Text over a photo, without a band behind it. It passes in one corner and fails in another.
- A link in the middle of text marked only by color.
- A chart whose legend is only colors. Write the name next to the line.
- "It is the brand color". Only the logo is free from the rule.

## For experienced readers
- Solve it in the palette: record which text and background pairs are allowed and test those pairs at every change.
- Transparency changes the math. Measure the final color, not the declared one.
- In the dark theme, do not invert the colors. Choose again, and avoid pure white on pure black in long text.
- Automatic tools do not measure text over images or gradients well. Check by hand.
- Respect people who ask the system for more contrast, and test forced colors mode: shadows and backgrounds disappear.

## Next step
Your reader may also be in another country: [[internacionalizacao|Internationalization]].

Related: [[principios_de_acessibilidade|Accessibility principles]], [[teclado_e_foco|Keyboard and focus]] and [[tec_teste_de_acessibilidade|Accessibility test]].
