---
id: conceito_de_divida_tecnica
tipo: abordagem
nome: "O que é dívida técnica"
descricao: "O esforço a mais que cada mudança custa porque o código, hoje, não tem a forma que deveria ter."
exemplo: "Um campo novo no cadastro levaria 3 dias e leva 5, porque a regra está espalhada. Os 2 dias a mais são os juros."
quando_usar:
  - "Para explicar a quem não programa por que uma mudança simples demora"
  - "Para decidir o que arrumar primeiro"
quando_evitar:
  - "Como nome para qualquer código de que alguém não gosta"
  - "Para pedir meses de reforma sem dizer o que fica mais rápido"
status: publicado
fonte_ids:
  - fowler_divida
  - fowler_quadrante_divida
  - cunningham_divida
fontes:
  - id: fowler_divida
    tipo: artigo
    titulo: "Technical Debt (Martin Fowler)"
    link: https://martinfowler.com/bliki/TechnicalDebt.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: fowler_quadrante_divida
    tipo: artigo
    titulo: "Technical Debt Quadrant (Martin Fowler)"
    link: https://martinfowler.com/bliki/TechnicalDebtQuadrant.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: cunningham_divida
    tipo: artigo
    titulo: "The WyCash Portfolio Management System (Ward Cunningham, 1992)"
    link: http://c2.com/doc/oopsla92.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - design
  - codigo
---
# O que é dívida técnica

## A ideia
Pegar um atalho para entregar hoje é como comprar no cartão. Você recebe agora e paga depois. O problema não é dever: é **pagar juros todo mês sem perceber**.

```mermaid
flowchart TD
  A["Atalho para entregar hoje"]:::foco --> J["Juros: cada mudança aqui fica mais lenta"]:::ruim
  J --> Q{"Essa parte muda muito?"}:::foco
  Q -- "muda" --> P["Pague aos poucos, a cada visita"]:::bom
  Q -- "quase nunca" --> D["Anote e deixe quieta"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## A conta
Uma mudança levaria 3 dias e leva 5. Arrumar custa 4 dias.

| Mudanças parecidas pela frente | Sem arrumar | Arrumando antes |
|---|---|---|
| 1 | 5 dias | 7 dias |
| 2 | 10 dias | 10 dias |
| 3 | 15 dias | 13 dias |

Na vida real esses números são palpites. A conta serve para conversar, e não para provar.

## De onde ela vem
- **De propósito e com cuidado:** o time sabe do atalho, anota e tem um plano.
- **De propósito e sem cuidado:** "não temos tempo para fazer direito". Costuma sair caro logo.
- **Sem querer e sem cuidado:** ninguém conhecia um jeito melhor.
- **Sem querer, mesmo com cuidado:** só depois de um tempo o time entendeu como deveria ter sido. Acontece com todo time bom.

## O que fazer
1. Anote a dívida: onde está, o que ela atrasa e quando vale pagar.
2. Cruze com o que muda muito. É ali que os juros são cobrados.
3. Pague um pedaço junto com a próxima tarefa que passar por lá.
4. Deixe quieta a parte feia que ninguém toca.

## Erros comuns
- Usar o nome para tudo. Defeito é defeito, e falta de funcionalidade é pedido.
- Guardar uma lista com centenas de itens que ninguém lê.
- Prometer "pagamos depois" sem data nem dono.
- Propor reescrever tudo. O sistema novo também nasce com dívida.

## Para quem já tem experiência
- Fale de juros, e não de feiura: "toda mudança de preço leva dois dias a mais" convence; "o código é ruim" não.
- Cruze a frequência de mudança com a dificuldade de mexer. O topo dessa lista é pequeno e é quase tudo o que importa.
- Os juros são cobrados por mudança, e não por tempo. Aqui a comparação com dinheiro falha.
- Risco é outra conta. Dependência sem suporte ou falha de segurança pode custar caro mesmo num código parado.

## Próximo passo
Já tem uma dívida para pagar? Siga o fluxo [[divida_tecnica|Dívida técnica]].

Relacionado: [[refatoracao|Refatoração]], [[grande_bola_de_lama|Grande bola de lama]] e [[principios_de_design|Princípios de design]].
