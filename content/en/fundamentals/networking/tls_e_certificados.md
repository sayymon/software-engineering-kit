---
id: tls_e_certificados
tipo: abordagem
source_hash: 79c05bb4eefcccc19684fcb4dcf2f9376effad8f07dfeecbf3958ee4db44aa0b
nome: "TLS and certificates"
descricao: "What the browser padlock guarantees: the conversation is encrypted, arrives intact and really is with the address you typed."
exemplo: "The certificate expired early on Sunday. The server was perfect, and still every visitor saw a warning screen."
quando_usar:
  - "On every site and API, including internal ones"
  - "When the browser or a program refuses the connection because of the certificate"
quando_evitar:
  - "As proof that a site is honest: a scam may have a padlock too"
---
# TLS and certificates

## The idea
You call your bank. Two doubts: **is it really the bank?** And **is anyone listening?** The certificate is the badge, issued by an entity your browser already trusts. Once the badge is checked, both sides agree on a secret valid only for that call.

```mermaid
flowchart TD
  N["Browser: I want to talk to example.com"]:::base --> C["Server shows its certificate"]:::base
  C --> Q{"Is it for this name, in date, from someone I trust?"}:::foco
  Q -- "yes" --> S["They agree on a secret and talk encrypted"]:::bom
  Q -- "no" --> X["Connection stopped"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## What it guarantees, and what it does not
- **Guarantees:** nobody along the way reads or changes the conversation, and the other side is whoever controls that address.
- **Does not guarantee:** that the site is honest, that the data is safe after it arrives, or that the person has permission.

## Step by step
1. Issue a certificate. You prove you control the domain by publishing a file on the site or a record in [[resolucao_de_nomes_dns|DNS]].
2. Automate renewal **from day one**.
3. Send every unencrypted visit to the encrypted version.
4. Accept only versions 1.3 and 1.2. The earlier ones are retired.
5. Turn on **HSTS**, which makes the browser always use the encrypted version. Start with a short period: if something goes wrong, you cannot go back while it lasts.
6. Create an alert for when few days are left, coming from outside your server.

## Common mistakes
- Renewing by hand. Lifetimes are shrinking: 90-day public certificates are heading to 45 days by 2028.
- Renewing the file and forgetting to reload the server, which keeps using the old one.
- Turning off the check "just to test". The test becomes production, and anyone on the path can pretend to be the server.
- Sending only your certificate, without the intermediate one. It works in your browser and fails in other programs.
- Keeping the private key in the repository.

## For experienced readers
- Know where encryption ends. From the load balancer to the service, is the conversation open or encrypted again?
- Between services, both sides may present a certificate. It settles "who is calling", not "what they may do".
- Sending data in the very first packet (0-RTT) saves a round trip, and lets someone replay the request. Only for reads.
- Public certificates are listed in an open log. Do not put a secret project's name in the address, and watch for issuances you did not ask for.
- State in DNS which entities may issue for your domain, with the CAA record.

## Next step
With the path protected, spread the visits: [[balanceamento_de_carga|Load balancing]].

Related: [[cryptography_at_rest_transit|Encryption in transit and at rest]], [[fundamentos_de_redes|Networking fundamentals]] and [[service_mesh|Service mesh]].
