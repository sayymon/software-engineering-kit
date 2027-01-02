---
id: linguagens_do_navegador
tipo: abordagem
source_hash: 14b8396151c6df9f18823bba8857e778e0144f3f4134516b5d0c697dc42d20f9
nome: "Browser languages"
descricao: "What the browser understands: HTML for content, CSS for looks, JavaScript for action and WebAssembly for heavy work."
exemplo: "The Buy button: HTML says it exists, CSS makes it green, and JavaScript puts the item in the cart."
quando_usar:
  - "When starting to build pages without knowing who does what"
  - "When deciding what runs on the page and what runs on the server"
quando_evitar:
  - "To put a secret, a final price or a permission in the page code: anyone can read and change it"
---
# Browser languages

## The idea
A house: **HTML** is the walls and rooms, **CSS** is the paint, and **JavaScript** is the wiring, which turns the light on when you press the switch. The difference from other programs: **the code is downloaded and runs on the visitor's machine**.

```mermaid
flowchart TD
  S["Server sends the files"]:::base --> H["HTML: the content"]:::bom
  S --> C["CSS: the looks"]:::bom
  S --> J["JavaScript: the action"]:::bom
  H --> P["Page on screen"]:::foco
  C --> P
  J --> P
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## What the browser does when opening a page
1. Reads the HTML and builds the **page tree** (DOM): headings, texts, buttons.
2. Reads the CSS and decides how each item looks.
3. Calculates positions and paints the screen.
4. Runs the JavaScript, which may change the tree. If it changes, it paints again.

## What about the other languages?
- **TypeScript:** it is JavaScript with types. The browser does not run it directly: first, it becomes JavaScript.
- **WebAssembly:** a compact format the browser runs almost as fast as an ordinary program. You write in C++ or Rust and compile to it. It suits video, games and calculation. It does not replace JavaScript: they work together.
- **Python, Java, Go:** they usually stay on the **server**, on the other side of the network.

## Browser or server?
| | In the browser | On the server |
|---|---|---|
| Runs on | The visitor's machine | Your machine |
| Code | Everyone can see it | Only you |
| Good for | Reacting right away | Rules, data, secrets |

JavaScript also runs outside the browser, on servers. The language is the same, and what surrounds it changes: there, there is no page, and here, there is no free access to the person's files.

## Common mistakes
- **Validating only on the page.** It helps the person and protects nothing. Check again on the server.
- A secret key in the page code.
- Using JavaScript for what HTML already does, such as links and buttons.
- Testing only on your new computer. Many people open it on a simple phone, on a slow network.

## For experienced readers
- There is one main line for script, touch and painting. Long work freezes the screen: split it, or send it to a worker.
- The cost of JavaScript goes beyond the download: reading and running it weighs more on weak devices. Send less.
- The browser isolates each site. Loosening that, with cross-origin permissions or third-party scripts, is a security decision.
- WebAssembly does not touch the page directly, and passing data back and forth has a cost. It pays off for large, continuous work.

## Next step
Build a page everyone can use: [[principios_de_acessibilidade|Accessibility principles]].

Related: [[http_e_rest|HTTP and REST]], [[programacao_assincrona|Asynchronous programming]], [[input_validation|Input validation]] and [[linguagens_de_programacao|Types of language]].
