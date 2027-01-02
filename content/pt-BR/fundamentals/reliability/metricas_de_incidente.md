---
id: metricas_de_incidente
tipo: abordagem
nome: "Métricas de incidente"
glossario: true
aliases:
  - "MTTR"
  - "MTTD"
  - "MTTA"
  - "tempo de recuperação"
descricao: "Tempos que mostram a resposta a falhas: quanto demora para perceber, para alguém assumir e para o serviço voltar."
exemplo: "O serviço voltou em 40 minutos, mas 30 foram gastos até alguém perceber. O time melhora o alerta antes de treinar a correção."
quando_usar:
  - "Ao procurar em que parte da resposta o tempo se perde"
  - "Ao ler um incidente por vez, com a linha do tempo na mão"
quando_evitar:
  - "Para comparar times ou premiar pessoas"
  - "Para provar, pela média, que uma melhoria funcionou: a variação entre incidentes esconde o efeito"
status: publicado
fonte_ids:
  - sre_metricas
fontes:
  - id: sre_metricas
    tipo: artigo
    titulo: "Incident Metrics in SRE"
    link: https://sre.google/resources/practices-and-processes/incident-metrics-in-sre/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - confiabilidade
---
# Métricas de incidente

## A ideia
O conserto levou 10 minutos, mas o serviço ficou 40 fora. **Onde foram os outros 30?** Estes tempos mostram.

```mermaid
flowchart TD
  F["Falhou: 10h00"]:::ruim -- "detectar: 30 min" --> P["Alguém percebeu: 10h30"]:::foco
  P -- "assumir: 2 min" --> A["Alguém assumiu: 10h32"]:::base
  A -- "recuperar: 8 min" --> V["Voltou: 10h40"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Aqui, treinar a correção quase não ajuda. O que falta é um alerta melhor.

## As siglas

| Sigla | O que mede |
|---|---|
| MTTD | Tempo médio até detectar |
| MTTA | Tempo médio até alguém assumir |
| MTTR | Tempo médio até recuperar |

## Cuidado com a média
Os incidentes variam muito entre si, e um caso longo muda a média inteira. Olhe também cada caso e a mediana, e não tire conclusão de uma pequena diferença entre dois meses.

## Defina antes
A letra R já foi usada para recuperar, reparar, responder e resolver. Escreva qual vale para o time.

## Para quem já tem experiência
- Um estudo de confiabilidade simulou a média de recuperação e concluiu que ela serve mal para decidir ou ver tendência: os incidentes são poucos e muito diferentes entre si.
- Use os tempos para ler **cada** incidente. Para acompanhar meses, prefira o impacto em quem usa, como minutos de meta perdidos.
- Meta de reduzir a média incentiva a abrir menos incidentes ou a fechar cedo demais.
- Incidente que ninguém detectou sozinho, e o cliente contou, merece uma contagem própria.

## Próximo passo
Quer achar a causa, e não só o tempo? Veja [[tec_blameless_postmortem|Post-mortem sem culpa]].

Relacionado: [[tec_incident_command|Incident Command]] e [[confiabilidade_e_dr|Confiabilidade e recuperação de desastre]].
