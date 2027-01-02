---
id: leader_election
tipo: padrao
nome: Leader Election
aliases:
  - Eleição de líder
descricao: Entre várias instâncias de um serviço, uma é eleita líder para coordenar uma tarefa que não pode rodar em paralelo. Se ela cai, as demais elegem outra.
fonte_ids:
  - azure_leader_election
exemplo: As instâncias do agendador disputam uma posse com prazo, e só quem a detém executa as tarefas.
quando_usar:
  - Jobs agendados que devem rodar uma vez em um cluster
  - Réplicas primárias de banco e coordenadores de partições
  - Serviços com estado coordenado por um único escritor
quando_evitar:
  - Tarefas idempotentes e paralelizáveis, em que um coordenador só adiciona risco
  - Casos em que uma fila com consumidor único resolve
status: publicado
fontes:
  - id: azure_leader_election
    tipo: artigo
    titulo: Leader Election pattern (Azure Architecture Center)
    link: https://learn.microsoft.com/en-us/azure/architecture/patterns/leader-election
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[chave_valor_cache|Chave-valor e cache]]"
  - "[[containers_orquestracao|Containers e orquestração]]"
familia: distribuido-arquitetura
subfamilia: Escalabilidade
problema: Tarefas como agendamentos, compactação ou coordenação de escrita executadas por várias instâncias ao mesmo tempo causam duplicidade e conflito.
tradeoffs:
  - "Ganha: coordenação sem duplicidade; paga: falha do líder gera janela sem coordenação até a nova eleição"
  - "Ganha: alta disponibilidade do papel de líder; paga: depende de um serviço externo que guarda a posse"
consequencias:
  - Split brain exige fencing tokens e leases com expiração
  - Clocks e partições de rede devem ser considerados no desenho
sinais:
  compensa:
    - "Uma tarefa agendada roda em dobro quando há mais de uma instância"
    - "Só uma instância pode escrever ou coordenar por vez"
  nao_compensa:
    - "O trabalho pode ser dividido por chave ou por fila"
    - "Rodar em dobro não causa efeito"
padroes:
  - "[[competing_consumers|Competing Consumers]]"
  - "[[failover|Estratégias de failover]]"
  - "[[sharding|Sharding]]"
casosDeUso:
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
  - "[[provisionamento_de_infraestrutura|Provisionamento de infraestrutura]]"
  - "[[pipelines_de_ci_e_cd|Pipelines de CI e CD]]"
  - "[[engenharia_de_dados_e_etl|Engenharia de dados e ETL]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Leader Election
<!-- padrao:gen -->

## A ideia
Várias cópias do serviço estão no ar, mas só uma pode fazer certa tarefa. Elas disputam uma posse com prazo: quem a tem é o líder e precisa renová-la. Se o líder cai, a posse vence e outra cópia assume.

```mermaid
flowchart TD
  A["Cópia A"]:::bom -- "tem a posse e renova" --> P[("Posse com prazo de 15 s")]:::foco
  B["Cópia B"]:::base -. "tenta: ocupada" .-> P
  C["Cópia C"]:::base -. "tenta: ocupada" .-> P
  A --> T["Gera o relatório diário"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Você precisa mesmo de um líder?
- A tarefa pode rodar duas vezes sem dano? Deixe rodar.
- Dá para dividir em mensagens? Use uma fila com [[competing_consumers|Competing Consumers]].
- É só um registro disputado? Uma trava no banco basta.
- O agendador da sua plataforma já garante uma execução por vez? Use-o.

## Erros comuns
- Achar que só existe um líder em qualquer instante. Uma cópia travada pode acordar depois de perder a posse e continuar trabalhando.
- Não parar o trabalho quando a renovação falha.
- Guardar o andamento só na memória do líder. O próximo começa do zero.
- Escrever o próprio algoritmo de eleição. Use um pronto e testado.

## Para quem já tem experiência
- Dê um número crescente a cada posse e faça o recurso recusar número antigo (fencing token). É o que segura o líder que acordou tarde.
- O prazo é uma troca: curto assume rápido, mas perde a liderança numa pausa; longo deixa mais tempo sem ninguém.
- Alerte sobre tempo sem líder e sobre trocas frequentes.
- Com partes independentes, eleja um líder por parte.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
