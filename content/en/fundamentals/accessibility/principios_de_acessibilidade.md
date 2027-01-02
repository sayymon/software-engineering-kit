---
id: principios_de_acessibilidade
tipo: abordagem
source_hash: 668f7bb7d67396fa59ef34efec4190d981f0271d85a5c43df1048d2aa0b5f463
nome: "Accessibility principles"
descricao: "The four questions that tell whether a person with a disability can use your screen: can they perceive it, operate it, understand it, and does it work with their tool?"
exemplo: "A video without captions fails the first question. A menu that only opens with the mouse fails the second."
quando_usar:
  - "When designing a new screen, before choosing colors and components"
  - "When reviewing a finished screen without knowing where to start"
quando_evitar:
  - "As a checklist without looking at the task: every item may pass and the person still cannot pay"
---
# Accessibility principles

## The idea
To use a cash machine, a person must **perceive** what is on the screen, **operate** the buttons, **understand** what is asked, and the machine must **accept their card**. If one fails, no cash. A page is the same.

```mermaid
flowchart TD
  P{"Can they perceive it?"}:::foco -- "yes" --> O{"Can they operate it?"}:::foco
  O -- "yes" --> E{"Do they understand it?"}:::foco
  E -- "yes" --> R{"Does it work with their tool?"}:::foco
  R -- "yes" --> B["They complete the task"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

A single "no" along the way is enough to leave the person out.

## The four questions
1. **Perceive?** Information arrives through more than one sense: images with descriptions, videos with captions, text with contrast.
2. **Operate?** Everything works with the keyboard, with enough time and buttons of a good size.
3. **Understand?** The words are clear, the screen behaves as expected, and the error says how to fix it.
4. **Does it work with their tool?** Screen readers, magnifiers and voice control find a name and a role on each element.

## Levels A, AA and AAA
The official rules, called **WCAG**, have three levels. **Aim for AA**: it is what laws and contracts ask for most. AAA is the strictest and does not always fit a whole page.

## Step by step on a screen
1. Write the main task in one sentence.
2. Use the right element for each thing: a button to act, a link to go somewhere.
3. Give a name to every field, image and icon.
4. Make buttons at least 24 by 24 pixels. For a thumb, 44 is more comfortable.
5. Write the error next to the field: what happened and how to solve it.
6. Do the task [[teclado_e_foco|with the keyboard only]] and then [[leitor_de_tela|by listening only]].

## Common mistakes
- Using the sample text inside the field as the only label. It vanishes when the person types.
- "Invalid data", without saying which.
- Installing a floating button that promises accessibility. It does not repair the screen underneath.
- Blocking zoom on phones.

## For experienced readers
- Meeting the rule is the floor. A page may pass everything and still be tiring to use.
- The whole task counts: an inaccessible third-party payment breaks your checkout.
- Test with people with disabilities, paid for their time. They find in minutes what the team cannot see.
- Keep exceptions with a reason and a date. Without a date, they become permanent.

## Next step
Start with what blocks people most: [[teclado_e_foco|Keyboard and focus]].

Related: [[contraste_e_cor|Contrast and color]], [[leitor_de_tela|Screen reader]] and [[tec_teste_de_acessibilidade|Accessibility test]].
