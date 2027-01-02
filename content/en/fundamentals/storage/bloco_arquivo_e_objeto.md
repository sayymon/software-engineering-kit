---
id: bloco_arquivo_e_objeto
tipo: abordagem
source_hash: 56056a9ab8ee6423187230abd64e76c4cae1f8281ebfbc50a480165c53c57a58
nome: "Block, file and object"
descricao: "Three ways to store data on disk or in the cloud: numbered pieces, shared folders or labeled items."
exemplo: "The database lives on block storage, the folder the team shares on file storage, and the photos customers send on object storage."
quando_usar:
  - "When deciding where to keep photos, videos, databases or backups"
  - "When the storage bill keeps growing"
quando_evitar:
  - "For data you need to filter and add up: that is a job for a database"
---
# Block, file and object

## The idea
**Block** is a blank notebook: you write on any page. **File** is a cabinet with folders the team shares. **Object** is a luggage locker: hand over the suitcase, get a tag, and to change anything you take the whole suitcase out.

```mermaid
flowchart TD
  Q{"What will you store?"}:::foco
  Q -- "the disk of a database or machine" --> B["Block"]:::bom
  Q -- "folders that several programs open" --> A["File"]:::bom
  Q -- "photos, videos, backups, pages" --> O["Object"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Side by side
- **Block:** the fastest for changing a small piece. It usually serves one machine at a time, and you pay for the reserved size.
- **File:** folders and permissions every program understands. Several machines at once. Costs more to grow.
- **Object:** grows almost without limit and costs little. Each item has an address and labels. To change a part, you write the item again.

## Recipe for photos sent by customers
1. Keep the photo in object storage and, in the database, only its address.
2. Keep the space **private**. To show it, generate a link that expires in minutes.
3. Check type and size before accepting.
4. Use a name you generate, not the one the person sent.
5. Create a rule that deletes old items or moves them to a cheaper plan.

## Common mistakes
- Leaving the object space open to the internet. That is how a lot of data leaks.
- Keeping photos inside the database. It swells, and the backup gets slow.
- Writing files to the container disk. They vanish when it restarts.
- Treating objects as an ordinary folder: "renaming" a folder copies everything, item by item.

## For experienced readers
- With objects, the price per gigabyte misleads. Add requests, data going out and the minimum time of cold plans. Millions of tiny items are expensive in requests.
- Large uploads go in parts, straight from the browser, with a signed link. Delete the parts of uploads that never finished.
- Turn on versions and deletion locks for what cannot disappear.
- With block, look at operations per second and throughput, not only size. The machine limit may arrive before the disk limit.

## Next step
Stored it? Now protect it: [[backup_e_restauracao|Backup and restore]].

Related: [[storage_engines|Storage engines]], [[claim_check|Claim check]] and [[least_privilege|Least privilege]].
