---
id: resultado_e_entrega
tipo: abordagem
nome: "Resultado contra entrega"
descricao: "Entrega é o que o time fez. Resultado é o que mudou para as pessoas e para o negócio por causa disso."
exemplo: "Entrega: cupom no checkout. Resultado: recompra subiu de 18% para 20%."
quando_usar:
  - "Ao escrever meta, roadmap ou OKR"
  - "Quando o time comemora o lançamento e ninguém olha o depois"
quando_evitar:
  - "Em tarefa obrigatória, em que entregar é a própria meta"
status: publicado
fonte_ids:
  - svpg_times_de_produto
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - produto
---
# Resultado contra entrega

## A ideia
Tomar o remédio é a entrega. Ficar bem é o resultado. Dá para entregar tudo no prazo e **não mudar nada**.

```mermaid
flowchart TD
  E["Entrega: cupom no pagamento"]:::base --> C["Mudança: mais gente usa o cupom"]:::foco
  C --> R["Resultado: mais gente volta a comprar"]:::bom
  R -. "não mudou? reveja a aposta" .-> E
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

A meta fala do resultado. A entrega é a aposta para chegar lá.

## Como trocar uma pela outra
Pergunte "e daí?" até a resposta falar de alguém. Lançar o cupom. E daí? A pessoa paga menos. E daí? Ela volta a comprar. Essa é a meta.

## Cuidado
Resultado demora e sofre outras influências. Acompanhe também um sinal que aparece antes, como quantas pessoas viram o cupom.

## Para quem já tem experiência
- Dê ao time um problema e a liberdade de achar a solução. Cobrar resultado e ditar a funcionalidade não combina.
- Ligue cada entrega a uma mudança de comportamento que aparece em semanas. O resultado do negócio leva meses.
- Nem todo resultado é seu: férias, preço e concorrência mexem no número. Diga o que mais mudou no período.
- Entrega continua importando. Sem ela não há aposta nenhuma.

## Próximo passo
Vai escrever a meta? Veja [[tec_okrs|OKRs]].

Relacionado: [[metricas_de_produto|Métricas de produto]], [[tec_okrs|OKRs]] e [[roadmap_por_resultado|Roadmap por resultado]].
