---
id: internacionalizacao
tipo: abordagem
source_hash: 4c9f5d5e691e145ad46e2fe5a0e0a42be02722bd340e44a1fef8592f38cf8cfa
nome: "Internationalization"
descricao: "Preparing the product for any language and region, so that entering a new country means translating, not rewriting code."
exemplo: "The delivery set for 03/04 arrived on March 4, not on April 3. The writer and the reader were in different countries."
quando_usar:
  - "When the product is going to another language or country, or may go one day"
  - "When showing dates, times, money, numbers or people's names"
quando_evitar:
  - "To translate everything at once without an audience: prepare the code and translate what will be used"
---
# Internationalization

## The idea
A plug with an adapter works in any country: the trip changes only the tip. **Internationalizing** is making the device accept the adapter. **Localizing** is fitting the tip of each place: the language, the date, the currency.

```mermaid
flowchart TD
  D["The system stores: 2027-04-03 and 1234.5"]:::foco --> B["Brazil: 03/04/2027 and 1.234,50"]:::bom
  D --> E["United States: 4/3/2027 and 1,234.50"]:::bom
  D --> A["Germany: 3.4.2027 and 1.234,50"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

**Store neutral data and show it the person's way.**

## What changes from place to place
- **Text size:** a short English word may take two or three times more space in another language.
- **Plural:** English has "item" and "items". Other languages have up to six forms.
- **Direction:** Arabic and Hebrew are read from right to left, and the screen follows.
- **People's names:** not everyone has a first and a last name. A single "Full name" field serves more people.
- **Address, phone and alphabetical order** change too.

## Step by step
1. Take the texts out of the code and put them in files per language.
2. Write the whole sentence, with room for the value: "You have {n} items". Never join pieces.
3. Use your language's ready-made formatter for dates, numbers, currency and plurals.
4. Store time in a single standard (UTC), and the person's time zone separately.
5. Test with stretched texts full of accents, before having a translation. Whatever looks normal is stuck in the code.
6. Give context to translators: where it appears, and what the word means there.

## Common mistakes
- Guessing the language from the country. Let the person choose, and remember the choice.
- Using a flag to represent a language. Write "Português", "English".
- Converting a price by only changing the currency symbol.
- A button with a fixed width.
- Validating names by accepting only letters without accents.

## For experienced readers
- A future appointment is stored with the local time and the **name** of the time zone. Daylight saving rules change, and the UTC value becomes wrong.
- Language, region, currency and time zone are four independent choices.
- Comparing and sorting text depends on the language. Make the database and the application agree on the same rule.
- Use start and end, instead of left and right, in styles. The mirrored screen comes almost for free.
- Fail the integration when a translation is missing, and show the source language in production, never the key.

## Next step
Show the screen to someone from that country, with the help of a [[tec_teste_de_usabilidade|Usability test]].

Related: [[principios_de_acessibilidade|Accessibility principles]], [[leitor_de_tela|Screen reader]] and [[input_validation|Input validation]].
