---
id: teclado_e_foco
tipo: abordagem
source_hash: 23615e0dad4bddfeb97c1780c4af4390455994c6f43c92c2c84892538fd0cc81
nome: "Keyboard and focus"
descricao: "Making everything work without a mouse and showing, at every moment, where on the screen the person is."
exemplo: "Someone opens the confirmation window with the keyboard, and the focus stays on the page behind. They press Tab ten times and never reach the button."
quando_usar:
  - "On every screen with a link, button, field, menu or window"
  - "Before publishing a component built from scratch"
quando_evitar:
  - "To create shortcuts that clash with those of the browser or the screen reader"
---
# Keyboard and focus

## The idea
Walking through a house in the dark is possible with **a flashlight and a tidy hallway**. **Focus** is the flashlight: it shows where you are. The **Tab** key takes the next step. Without a flashlight, or with a door that does not open from inside, the person is trapped.

```mermaid
flowchart TD
  B["Focus on the Delete button"]:::base -- "Enter" --> J["The window opens and focus moves into it"]:::foco
  J -- "Tab" --> D["Focus moves only inside the window"]:::foco
  D -- "Esc" --> V["The window closes and focus returns to the button"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## The keys everyone expects
- **Tab and Shift+Tab:** next and previous.
- **Enter:** opens the link or triggers the button.
- **Space:** triggers the button or ticks the box.
- **Arrows:** move inside a set, such as tabs, menus and options.
- **Esc:** closes whatever opened on top.

## Step by step
1. Use the ready-made elements: button, link and field. They already take focus and answer the keys.
2. Write the page in the order it is read. Tab follows that order.
3. Keep focus clearly visible, with a strong outline. Never remove it without putting another in its place.
4. When opening a window, move focus inside. When closing, return it to whatever opened it.
5. At the top, offer "Skip to content".
6. Let go of the mouse and do the whole task.

## Common mistakes
- Removing the focus outline because "it looked ugly".
- Making a button out of a plain block and a click. The keyboard cannot reach it.
- Forcing the order with numbers in `tabindex`. Change the order of the page.
- A fixed header covering the focused item.
- Showing something only when the mouse passes over it.

## For experienced readers
- A set, such as tabs or a toolbar, is **a single stop** for Tab. Inside it, use the arrows.
- Deleted an item from the list? Move focus to its neighbor or to the title. Lost focus goes back to the start of the page.
- In a single-page application, changing routes tells nobody. Move focus to the new title.
- What is hidden must not take focus. Check closed menus and panels off the screen.
- A single-letter shortcut gets in the way of people who dictate. Allow turning it off or changing it.

## Next step
Does it work with the keyboard? Now close your eyes: [[leitor_de_tela|Screen reader]].

Related: [[principios_de_acessibilidade|Accessibility principles]], [[contraste_e_cor|Contrast and color]] and [[tec_teste_de_acessibilidade|Accessibility test]].
