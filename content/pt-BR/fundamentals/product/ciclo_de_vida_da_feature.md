---
id: ciclo_de_vida_da_feature
tipo: abordagem
nome: "Ciclo de vida da funcionalidade"
descricao: "Do problema até a retirada: toda funcionalidade nasce, é medida, muda e um dia pode sair do produto."
exemplo: "O cupom foi lançado em março, ajustado em abril e retirado em outubro, quando o programa de pontos o substituiu."
quando_usar:
  - "Ao decidir se algo no ar ainda vale o custo"
  - "Ao planejar um lançamento"
quando_evitar:
  - "Para justificar tirar algo sem olhar quem ainda usa"
status: publicado
fonte_ids:
  - svpg_descoberta_e_entrega
  - gov_retirar_servico
fontes:
  - id: gov_retirar_servico
    tipo: artigo
    titulo: "GOV.UK Service Manual, Retiring your service"
    link: https://www.gov.uk/service-manual/agile-delivery/retiring-your-service
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - produto
---
# Ciclo de vida da funcionalidade

## A ideia
Lançar é o **meio** do caminho. O que está no ar custa suporte, teste e atenção, mesmo quando ninguém usa.

```mermaid
flowchart TD
  E["Entender o problema"]:::base --> C["Construir e liberar aos poucos"]:::base --> M["Medir"]:::foco
  M --> D{"Atingiu a meta?"}:::foco
  D -- "sim" --> S["Manter e cuidar"]:::bom
  D -- "ainda não" --> E
  D -- "não vale mais" --> R["Retirar com aviso"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## As fases
1. **Entender:** o problema existe e importa.
2. **Construir e liberar aos poucos.**
3. **Medir:** a meta foi atingida?
4. **Decidir:** seguir, iterar, pivotar ou encerrar, pelo critério combinado antes.
5. **Retirar:** avisar, dar prazo e apagar o código.

## Quando pensar em retirar
Pouca gente usa, outra parte do produto já resolve, ou manter custa mais do que o valor.

## Para quem já tem experiência
- Combine o critério de encerrar **antes** de lançar. Depois, todo mundo já se apegou.
- Dê a cada funcionalidade um dono e uma medida de uso. Sem isso, ninguém sabe o que pode sair.
- Antes de retirar, responda como a necessidade será atendida depois: sumiu, outro serviço atende, ou a pessoa fica sem.
- Chave de liberação esquecida no código também é funcionalidade sem dono.

## Próximo passo
Vai tirar algo do ar? Siga a demanda [[descontinuacao|Descontinuação]].

Relacionado: [[tec_criterio_de_parada|Critério de parada]], [[descontinuacao|Descontinuação]] e [[metricas_de_produto|Métricas de produto]].
