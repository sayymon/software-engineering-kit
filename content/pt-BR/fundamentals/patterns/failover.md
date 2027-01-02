---
id: failover
tipo: padrao
nome: Estratégias de Failover
aliases:
  - Estratégias de Failover
  - Failover
  - Alternância de provedor
descricao: Desvia o tráfego de um componente com falha para outro funcional (réplica, região ou provedor alternativo), garantindo continuidade do serviço.
fonte_ids:
  - ms_circuit_breaker
  - aws_failover
  - aws_estrategias_dr
exemplo: Provider A falha, o circuit breaker abre, o tráfego vai para Provider B e depois para Provider C, e o que sobra vai para a DLQ.
quando_usar:
  - Dependências críticas com alternativa disponível (provedores de e-mail, SMS, pagamentos)
  - Bancos e serviços com réplicas em outra zona ou região
  - Metas de disponibilidade acima de 99,9%
quando_evitar:
  - Componentes não críticos, em que degradar graciosamente basta
  - Quando o custo da redundância supera o custo da indisponibilidade
status: publicado
fontes:
  - id: aws_failover
    tipo: guia
    titulo: "Fail over to healthy resources (AWS Well-Architected)"
    link: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_withstand_component_failures_failover2good.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: aws_estrategias_dr
    tipo: guia
    titulo: "Use defined recovery strategies to meet the recovery objectives (AWS Well-Architected)"
    link: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_planning_for_recovery_disaster_recovery.html
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[gateway_api_service_mesh|Gateway de API]]"
  - "[[malha_de_servicos|Service mesh]]"
  - "[[nuvem_publica_generalista|Nuvem pública generalista]]"
  - "[[containers_orquestracao|Containers e orquestração]]"
familia: distribuido-arquitetura
subfamilia: Resiliência
problema: A queda de um componente único derruba o serviço inteiro, e a recuperação manual leva tempo acima do que o SLO permite.
tradeoffs:
  - "Ganha: continuidade e menor RTO; paga: redundância custa mais e exige sincronização de dados"
  - "Ganha: tolera falhas regionais; paga: testes de failover regulares, ou o caminho alternativo apodrece"
consequencias:
  - Detecção de falha precisa evitar flapping entre primário e secundário
  - O caminho de failover deve ser exercitado em game days
sinais:
  compensa:
    - "O tempo parado aceito é menor que o de restaurar uma cópia"
    - "A troca já foi ensaiada e medida"
  nao_compensa:
    - "Restaurar a cópia atende o prazo combinado"
    - "A réplica depende da mesma infraestrutura que pode falhar"
padroes:
  - "[[circuit_breaker|Circuit Breaker]]"
  - "[[dead_letter_queue|DLQ]]"
  - "[[leader_election|Leader Election]]"
  - "[[retry_backoff_exponencial|Retry]]"
casosDeUso:
  - "[[resposta_a_incidentes|Resposta a incidentes]]"
  - "[[provisionamento_de_infraestrutura|Provisionamento de infraestrutura]]"
  - "[[sustentar_sistemas_financeiros_em_escala|Sustentar sistemas financeiros em escala]]"
  - "[[tratar_eventos_e_telemetria_de_rede|Tratar eventos e telemetria de rede em escala]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Estratégias de Failover
<!-- padrao:gen -->

## A ideia
Você mantém um reserva pronto. Quando o principal para, o tráfego vai para o reserva.

```mermaid
flowchart TD
  T["Tráfego"]:::base --> V{"O principal está saudável?"}:::foco
  V -- "sim" --> A["Principal atende"]:::bom
  V -- "não, e confirmado" --> B["Reserva assume"]:::foco --> C["Avisa a equipe"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Quão pronto fica o reserva
| Reserva | Volta em | Custo |
|---|---|---|
| Cópia dos dados, sem máquina ligada | Horas | Baixo |
| Dados em dia, máquinas desligadas | Dezenas de minutos | Médio |
| Versão pequena já no ar | Minutos | Alto |
| Dois lugares atendendo juntos | Quase na hora | Muito alto |

Os tempos são ordem de grandeza. Meça os seus num ensaio.

Duas perguntas decidem a linha: **quanto tempo** podemos ficar fora e **quanto dado** podemos perder.

## Erros comuns
- Nunca ensaiar. O reserva que ninguém usa costuma falhar no dia em que é preciso.
- Trocar ao primeiro sinal. Uma oscilação curta leva e traz o tráfego várias vezes.
- Voltar cedo demais para o principal.
- Reserva que depende da mesma rede, conta ou banco do principal.
- Esquecer a diferença de dados. O que ainda não tinha sido copiado se perde na troca.

## Para quem já tem experiência
- O pior caso é os dois acharem que são o principal e aceitarem escrita. Veja [[leader_election|Leader Election]].
- Troca automática para o que não guarda dados; para o banco, avalie pedir a confirmação de uma pessoa.
- Confira se o reserva aguenta a carga inteira, e não só a parte que já atendia.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
