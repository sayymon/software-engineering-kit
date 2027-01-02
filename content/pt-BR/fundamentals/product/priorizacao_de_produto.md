---
id: priorizacao_de_produto
tipo: abordagem
nome: "Priorização"
descricao: "Escolher o que fazer primeiro por um critério que o time consegue explicar, e aceitar o que fica de fora."
exemplo: "Com 40 pedidos, o time usa alcance e esforço para chegar a 8 e decide a ordem dos 8 numa conversa."
quando_usar:
  - "Quando há mais pedidos do que tempo"
  - "Quando a ordem depende de quem fala mais alto"
quando_evitar:
  - "Quando um item bloqueia todos os outros: faça primeiro"
status: publicado
fonte_ids:
  - nng_priorizacao
fontes:
  - id: nng_priorizacao
    tipo: artigo
    titulo: "5 Prioritization Methods in UX Roadmapping (Nielsen Norman Group)"
    link: https://www.nngroup.com/articles/prioritization-methods/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - produto
---
# Priorização

## A ideia
Escolher o que fazer primeiro é escolher **o que não fazer agora**. O método ajuda a conversa, mas não decide sozinho.

```mermaid
flowchart TD
  L["40 pedidos"]:::base --> R{"Ajuda o resultado que buscamos?"}:::foco
  R -- "não" --> N["Diga não, com o motivo"]:::ruim
  R -- "sim" --> V{"Vale o esforço?"}:::foco
  V -- "muito valor, pouco esforço" --> J["Faça já"]:::bom
  V -- "muito valor, muito esforço" --> P["Planeje e teste antes"]:::base
  V -- "pouco valor" --> D["Deixe para depois"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## Qual método usar
Escolha pelo tipo de dúvida.

| Dúvida | Método |
|---|---|
| O que precisa entrar nesta versão? | [[tec_moscow|MoSCoW]] |
| Qual item rende mais pelo esforço? | [[tec_rice|RICE]] |
| O que custa mais adiar? | [[tec_wsjf|WSJF]] |
| O que encanta e o que só evita reclamação? | [[tec_kano_model|Kano]] |

## Boas práticas
- Ligue cada item a um resultado antes de dar nota.
- Escreva de onde veio o número. Chute também vale, se estiver marcado como chute.
- Diga em voz alta o que não vai ser feito.

## Para quem já tem experiência
- Uma nota com duas casas decimais não deixa o chute mais preciso. Use para separar os grupos, e converse sobre os empates.
- Refaça a conta com os números piores. Se a ordem muda, a incerteza é o assunto da reunião.
- Inclua segurança, dívida e operação na mesma lista. Fora dela, só aparecem no incidente.
- Pedido de quem manda entra pelo mesmo critério. Se fura a fila, registre o que saiu.

## Próximo passo
Time pequeno e sem método? Desenhe um quadro de valor por esforço e decida os cinco primeiros.

Relacionado: [[backlog|Backlog]] e [[resultado_e_entrega|Resultado contra entrega]].
