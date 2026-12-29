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
  - "Ao conferir se uma melhoria encurtou a resposta"
quando_evitar:
  - "Para comparar times ou premiar pessoas"
  - "Com poucos incidentes; a média de três casos diz pouco"
status: rascunho
publico: false
fonte_ids:
  - sre_metricas
fontes:
  - id: sre_metricas
    tipo: artigo
    titulo: "Incident Metrics in SRE"
    link: https://sre.google/resources/practices-and-processes/incident-metrics-in-sre/
    status_revisao: revisada
    proxima_revisao: 2027-12-29
dataVerificacao: 2026-12-29
tags:
  - fundamentos
  - confiabilidade
---
# Métricas de incidente
| Sigla | O que mede |
|---|---|
| MTTD | Tempo médio até detectar |
| MTTA | Tempo médio até alguém assumir |
| MTTR | Tempo médio até recuperar |

## Cuidado com a média
Os incidentes variam muito entre si, e um caso longo muda a média inteira. Olhe também cada caso e a mediana, e não tire conclusão de uma pequena diferença entre dois meses.

## Defina antes
A letra R já foi usada para recuperar, reparar, responder e resolver. Escreva qual vale para o time.

Relacionado: [[tec_incident_command|Incident Command]] e [[confiabilidade_e_dr|Confiabilidade e recuperação de desastre]].
