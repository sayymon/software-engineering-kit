---
id: leitor_de_tela
tipo: abordagem
source_hash: 4718a1e090b7740783080947d38c46c14b11d9cbd08120c01e86c6b9bda537e2
nome: "Screen reader"
descricao: "The program that reads the page aloud or in braille, and what your screen must say to make sense without being seen."
exemplo: "The button is only a drawing of a trash can. Someone listening to the page hears \"button\", without knowing it deletes the order."
quando_usar:
  - "When creating an icon button, image, form or a notice that appears by itself"
  - "When organizing the headings of a page"
quando_evitar:
  - "To describe everything: described decoration only tires the listener"
---
# Screen reader

## The idea
Describe your screen to someone **over the phone**. You would say "there is a title, then three products, and a Buy button". The screen reader does that, but **it only knows what the page tells it**: what it is, what it is called and what state it is in.

```mermaid
flowchart TD
  I["Button with a drawing of a trash can"]:::base --> Q{"Does it have a name?"}:::foco
  Q -- "no" --> X["Says: button"]:::ruim
  Q -- "yes" --> B["Says: Delete order 42, button"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## How the person navigates
They do not listen to everything from the start. They **jump**: from heading to heading, link to link, field to field. In a 2023 and 2024 survey of more than 1,500 screen reader users, about 7 in 10 said they start with the headings when looking for something on a long page.

## What to write on an image
- **It carries information:** state the information, not the looks. "Sales rose from 10 to 40 thousand in May".
- **It is a button or link:** say what it does. "Search", not "magnifying glass".
- **It is decoration, or repeats the text beside it:** empty description (`alt=""`), so the reader skips it.
- **It is a chart:** a short summary on the image and the data as text on the page.

## Step by step
1. State the language of the page. Without it, English may be read with another language's accent.
2. One main heading, and the others in order, without skipping levels because of letter size.
3. Tie each label to its field, and each error too.
4. Write links that make sense alone: "Download the invoice", not "click here".
5. Announce what changes without reloading, such as "item added".
6. Turn on the reader that comes with your computer or phone and do the task with your eyes closed.

## Common mistakes
- Writing "image of". The reader already says it is an image.
- Filling the page with **ARIA** attributes, which describe elements to the reader. Wrong is worse than missing.
- Hiding from the reader something that still takes focus.
- Announcing everything, every second. Nobody can hear the rest.

## For experienced readers
- ARIA changes what is **said**, not what is **done**. Calling it a button does not make it answer the keyboard.
- The spoken name must contain the visible text. People who use voice control say what they see.
- The notice region must exist before its text changes, or many readers will not speak.
- Test more than one pair of reader and browser. The differences are real.
- Look at the browser's accessibility tree: it is the page as the reader receives it.

## Next step
What about people who see, but not well? Open [[contraste_e_cor|Contrast and color]].

Related: [[teclado_e_foco|Keyboard and focus]], [[principios_de_acessibilidade|Accessibility principles]] and [[tec_teste_de_acessibilidade|Accessibility test]].
