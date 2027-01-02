---
id: backup_e_restauracao
tipo: abordagem
source_hash: 6265cd0da311ce053b3794b130d98a31a8eec2b0883b0098d173aa12aea7fdd8
nome: "Backup and restore"
descricao: "Keeping copies of the data somewhere else and proving, from time to time, that you can come back from them."
exemplo: "Someone deleted the customers table at 3 pm. The 3 am copy exists and comes back in 40 minutes, but the 12 hours in between are lost."
quando_usar:
  - "From the first piece of data you would miss"
  - "Before a migration or any change that deletes data"
quando_evitar:
  - "For data you can generate again for less than it costs to store"
---
# Backup and restore

## The idea
A spare key inside the locked car is useless. Backup is the same: it must be **somewhere else**, and you must **have already opened the door with it**.

```mermaid
flowchart TD
  D["The data vanished or an attacker encrypted it"]:::ruim --> Q{"Is there a copy out of reach of the problem?"}:::foco
  Q -- "no" --> P["Lost"]:::ruim
  Q -- "yes" --> T{"Has anyone tested restoring it?"}:::foco
  T -- "yes" --> V["Back in the expected time"]:::bom
  T -- "no" --> R["You find out now, at the worst time"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## Two questions before the tool
1. **How much can I lose?** If the answer is "one hour", a daily copy is not enough. The technical name is RPO.
2. **How soon must I be back?** The technical name is RTO. Include the time to download the copy.

The business answers this, not only the technical team.

## The 3-2-1 rule
- **3** copies: the original and two backups.
- **2** different kinds of place, so the same defect does not hit them all.
- **1** far away, outside the building or the main account.

Today it is worth adding: a copy **nobody can delete**, not even with the administrator password. Attackers often look for the backups first.

## Step by step
1. List what you would miss: database, uploaded files, settings and keys.
2. Automate the copy and send it to another account or place.
3. Encrypt it, and keep the key apart from the copy.
4. Create an alert for when the copy does **not** happen.
5. Restore it in a separate environment once a month. Check the data and write down the time.

## Common mistakes
- Thinking a replica is a backup. The mistake is copied too, within seconds.
- Having a copy and never having restored it.
- Keeping everything in the same account that may be broken into or closed.
- Forgetting the key that opens the copy.
- Keeping it forever. Old personal data is a risk, and the law asks for a limit.

## For experienced readers
- A full copy plus the continuous record of changes lets you return to one minute before the mistake.
- Copying database files while it is running may produce a broken copy. Use the database's own method.
- A database and files copied at different times do not match. Decide which one rules and prepare the check.
- A request to delete a person's data also reaches the backups. After restoring, apply the deletions again.
- Measure the time with today's volume. Last year's rehearsal had half the data.

## Next step
Put the first test restore on the calendar. Then build the full plan in [[confiabilidade_e_dr|Reliability and recovery]].

Related: [[replicacao_de_dados|Data replication]], [[bloco_arquivo_e_objeto|Block, file and object]] and [[privacidade_no_ciclo_de_vida_do_dado|Privacy across the data life cycle]].
