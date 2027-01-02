---
id: rede_de_distribuicao_de_conteudo
tipo: abordagem
source_hash: 8e74828c150257503d55777d50a85a3e6fb73063abc23ebe51c6e766ae1388e2
nome: "CDN: content close to the visitor"
descricao: "A network of servers around the world that keeps copies of your content and answers from the point closest to the person."
exemplo: "The server is in São Paulo. Someone opening the site in Lisbon gets the images from a point in Lisbon, without crossing the ocean."
quando_usar:
  - "When many people download the same files: images, styles, videos"
  - "When your audience is far from the server"
quando_evitar:
  - "To store pages with a signed-in person's data, without an explicit rule forbidding the shared copy"
---
# CDN: content close to the visitor

## The idea
A publisher does not ship every book from the printer. It leaves copies in neighborhood bookstores. A **CDN** does that with your site: **the first person fetches from the origin, and the next ones pick it up nearby**.

```mermaid
flowchart TD
  V["Visitor in Lisbon"]:::base --> P{"Does the Lisbon point have a valid copy?"}:::foco
  P -- "yes" --> R["Delivers right away"]:::bom
  P -- "no" --> O["Fetches from the origin server"]:::base
  O --> G["Keeps the copy and delivers"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## What to store, and for how long
Your server decides, with the `Cache-Control` header.

- **A file with its version in the name,** such as the style `site.a1b2.css`: one year. If the content changes, the name changes.
- **A page that is the same for everyone:** a few minutes.
- **A page with personal data:** mark it `private` or `no-store`. The copy must not serve anyone else.

## Step by step
1. Start only with images, styles and scripts.
2. Put a version in the file names.
3. Measure how many requests are served without going to the origin. That number is the hit rate.
4. Only then think about pages.
5. Stop visitors from reaching the origin directly, bypassing the CDN.

## Common mistakes
- **Storing a signed-in person's page.** The next visitor sees their data. It is the most serious mistake here.
- Depending on "clear everything" at each release. A versioned name solves it without a rush.
- Campaign parameters in the address creating one copy per visit.
- Storing an error page for an hour.

## For experienced readers
- The copy's key is what separates one answer from another. If a header changes the answer and is not part of the key, someone may plant content for everyone.
- When a popular copy expires, a thousand requests go to the origin together. Group them, or deliver the old one while fetching the new one.
- Even without storing anything, a CDN helps: the connection is opened close to the person.
- The CDN becomes part of your critical path. Know how to route around it, and test whether the origin can cope.

## Next step
Want the same idea inside the system? See [[cache_aside|Cache-aside]].

Related: [[http_e_rest|HTTP and REST]], [[resolucao_de_nomes_dns|DNS]], [[bloco_arquivo_e_objeto|Block, file and object]] and [[balanceamento_de_carga|Load balancing]].
