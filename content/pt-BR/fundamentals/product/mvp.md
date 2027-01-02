---
id: mvp
tipo: abordagem
nome: "MVP"
glossario: true
aliases:
  - "produto mínimo viável"
  - "minimum viable product"
descricao: "A menor versão de um produto que já permite aprender com pessoas reais se a ideia resolve o problema."
exemplo: "Antes de criar o aplicativo de agendamento, a equipe atende dez clientes por formulário e telefone. Descobre que a dor é o cancelamento, e não a marcação."
quando_usar:
  - "Quando há dúvida se alguém vai usar o que será construído"
  - "Quando construir tudo custa mais do que testar a ideia"
quando_evitar:
  - "Quando a necessidade já está provada e a dúvida é só técnica"
  - "Como desculpa para entregar algo que não funciona"
status: publicado
fonte_ids:
  - aa_mvp
fontes:
  - id: aa_mvp
    tipo: artigo
    titulo: "Agile Glossary, Minimum Viable Product"
    link: https://agilealliance.org/glossary/mvp/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - produto
---
# MVP

## A ideia
Antes de abrir o restaurante, sirva o prato para dez pessoas. **Mínimo** é o esforço. **Viável** é o aprendizado: precisa ser bom o bastante para a pessoa reagir de verdade.

```mermaid
flowchart TD
  D["A dúvida que mais ameaça a ideia"]:::foco --> V["A menor versão que responde"]:::base
  V --> P["Pessoas reais usam"]:::base
  P --> A{"O que elas fizeram?"}:::foco
  A -- "usaram e voltaram" --> S["Construa mais"]:::bom
  A -- "ignoraram" --> M["Mude ou pare"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Como definir
1. Escreva a dúvida que mais ameaça a ideia.
2. Pense no jeito mais barato de respondê-la com pessoas reais.
3. Defina antes o resultado que faria você mudar de ideia.

## Não confunda
Um protótipo mostra como seria. Um MVP é usado de verdade. A primeira versão completa vem depois, com o que se aprendeu.

## Para quem já tem experiência
- Pode ser uma página com um botão, ou um serviço feito à mão por trás da tela. Não precisa de software completo.
- Observe o que as pessoas fazem. O que elas dizem que fariam engana.
- Combine quem decide parar e com que número. Um MVP sem essa regra vira o produto definitivo.
- Barato não quer dizer descuidado: dado pessoal e pagamento seguem as regras de sempre.

## Próximo passo
Vai construir? Comece a demanda [[feature|Feature]] pelo problema, e não pela tela.

Relacionado: [[metricas_de_produto|Métricas de produto]] e [[backlog|Backlog]].
