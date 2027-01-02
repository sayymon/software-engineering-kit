---
id: resolucao_de_nomes_dns
tipo: abordagem
source_hash: 9d73a8c4adc5d1a20f890eba51543c26bfc442f47f3886552ed9887ddea68a39
nome: "DNS: from name to address"
descricao: "The service that turns a name, such as example.com, into the address of the machine that answers for it, and keeps the answer for a while."
exemplo: "The site moved to another server at 10 am. Some people still reach the old one until 11, because the stored answer was valid for one hour."
quando_usar:
  - "When publishing a site or switching servers"
  - "When the system is up but nobody can reach it"
quando_evitar:
  - "As the only way to steer away from a failed server: the old answer is still stored out there"
---
# DNS: from name to address

## The idea
You remember the person's name, and your phone's contacts know the number. **DNS** is the contact list of the internet. Since asking every time would be slow, **everyone writes the answer down for a while**, and almost every surprise comes from that note.

```mermaid
flowchart TD
  N["You type example.com"]:::base --> C{"Is the answer written down and still valid?"}:::foco
  C -- "yes" --> E["Uses the stored address"]:::bom
  C -- "no" --> R["Asks the name servers"]:::base
  R --> A["The domain owner answers: address and validity"]:::base
  A --> E
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## The records you will see most
- **A and AAAA:** the name points to an address, in the old format (IPv4) or the new one (IPv6).
- **CNAME:** the name is a nickname for another name.
- **MX:** who receives the email for that domain.
- **TXT:** free text, used to prove the domain is yours and to protect email.
- **NS:** which servers answer for that domain.

## How to switch servers calmly
The validity of the note is called **TTL** and is counted in seconds.

1. Days before, check today's TTL.
2. Lower it to about 5 minutes and wait for the **old** TTL to expire.
3. Have the new server ready and tested.
4. Change the address.
5. Keep the old one up until its visits drop to zero.
6. Did it work? Raise the TTL again.

## Common mistakes
- Lowering the TTL at the moment of the switch. Whoever noted it earlier still uses the old deadline.
- Turning off the old server right after switching.
- Looking up the name **before** creating it. The answer "does not exist" is written down too.
- Letting the domain expire. Turn on automatic renewal and notify more than one person.
- Forgetting a nickname that points to a service you already cancelled. Someone else may take that address and speak in your name.

## For experienced readers
- "Propagation" is, in practice, notes expiring. Ask the server responsible for the domain directly to tell your mistake from an old answer.
- Programs take notes too, and some keep the address while the connection is open. Limit the life of connections.
- Not every intermediary respects a very short TTL. Expect a tail of visits at the old address.
- Give the domain account the strongest protection you have. Whoever controls it takes the site, the email and the certificates.
- Review records like code, with history and approval.

## Next step
The name became an address. Now protect the conversation: [[tls_e_certificados|TLS and certificates]].

Related: [[fundamentos_de_redes|Networking fundamentals]], [[balanceamento_de_carga|Load balancing]] and [[failover|Failover strategies]].
