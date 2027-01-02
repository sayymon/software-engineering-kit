---
id: observabilidade
tipo: abordagem
nome: "Observabilidade"
descricao: "Conseguir descobrir o que acontece dentro do sistema olhando só o que ele mostra por fora: números, registros e o caminho de cada pedido."
exemplo: "O checkout ficou lento. O gráfico mostra quando começou, o rastro aponta o serviço de cupons e o log diz qual consulta travou."
quando_usar:
  - "Em todo sistema que alguém usa de verdade, desde a primeira versão"
  - "Quando a equipe só descobre o problema pela reclamação do cliente"
quando_evitar:
  - "Como coleta de tudo por garantia: custa caro, e o que importa some no meio"
status: publicado
fonte_ids:
  - primer_observabilidade
  - propagacao_de_contexto
  - sre_monitoramento
  - praticas_de_instrumentacao
fontes:
  - id: primer_observabilidade
    tipo: artigo
    titulo: "Observability primer (OpenTelemetry)"
    link: https://opentelemetry.io/docs/concepts/observability-primer/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: propagacao_de_contexto
    tipo: artigo
    titulo: "Context propagation (OpenTelemetry)"
    link: https://opentelemetry.io/docs/concepts/context-propagation/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: sre_monitoramento
    tipo: artigo
    titulo: "Monitoring Distributed Systems (Site Reliability Engineering)"
    link: https://sre.google/sre-book/monitoring-distributed-systems/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: praticas_de_instrumentacao
    tipo: artigo
    titulo: "Instrumentation best practices (Prometheus)"
    link: https://prometheus.io/docs/practices/instrumentation/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - operacao
  - observabilidade
---
# Observabilidade

## A ideia
Você não abre o paciente para saber o que ele tem. Mede a **temperatura**, ouve o **relato** e pede um **exame** que mostra por onde o problema passa. Sistema é igual: **métrica** diz que algo está errado, **rastro** diz onde, e **log** diz por quê.

```mermaid
flowchart TD
  A["Métrica: os erros subiram às 14h"]:::foco --> B["Rastro: a demora está nos cupons"]:::foco
  B --> C["Log: a consulta passou do tempo"]:::foco
  C --> D["Causa encontrada"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Os três sinais
- **Métrica:** um número ao longo do tempo. Barata, boa para gráfico e alerta. Não conta o caso de uma pessoa.
- **Log:** o registro de um acontecimento, com hora e detalhes. Conta a história, e pesa quando é demais.
- **Rastro** (trace): o caminho de **um** pedido por todos os serviços, com o tempo de cada etapa.

O que liga os três é um **identificador do pedido**, que passa de serviço em serviço. Sem ele, são três pilhas soltas.

## Por onde começar
Quatro medidas em cada serviço que atende pessoas:

1. **Latência:** quanto demora. Separe o que deu certo do que deu erro.
2. **Tráfego:** quantos pedidos chegam.
3. **Erros:** quantos falham, mesmo os que respondem "ok" com o conteúdo errado.
4. **Saturação:** quão cheio está o recurso mais apertado.

Depois: logs com campos fixos, o identificador em todos eles, e rastro nas chamadas entre serviços.

## Monitorar ou observar?
**Monitorar** é vigiar perguntas que você já conhece: o disco encheu? **Observar** é poder fazer uma pergunta nova, hoje, sem publicar código: só falha para quem usa a versão antiga do aplicativo?

Você precisa dos dois.

## Quando acordar alguém
Alerte pelo que **a pessoa sente**, e não pela causa. "1 em cada 20 pagamentos falha" merece um alerta. "Processador em 90%" vai para o painel.

Se ninguém precisa agir agora, não é alerta. Veja [[tec_alertas|Alertas acionáveis]].

## Erros comuns
- Olhar a média. Com média de 200 ms, uma pessoa em cada cem pode estar esperando 8 segundos. Use percentis.
- Guardar senha, token ou dado pessoal em log.
- Painel com 60 gráficos, que ninguém lê no incidente.
- Alerta que toca todo dia e todos ignoram. O verdadeiro também vai ser ignorado.
- Instrumentar só depois do primeiro incidente.

## Para quem já tem experiência
- Cada combinação de rótulos é uma série nova. Identificador de pessoa ou de pedido em rótulo de métrica explode o custo: ponha no rastro ou no log.
- Percentis não se somam nem se tiram em média entre máquinas. Agregue histogramas.
- Amostrar no começo do pedido é barato e perde o erro raro. Decidir no fim guarda os lentos e os que falharam, e exige juntar o rastro antes.
- Propague o contexto também em filas e tarefas agendadas. É onde o rastro mais se perde.
- Alerte pelo ritmo de consumo da margem de erro, em mais de uma janela: [[tec_slo_sli|SLO e SLI]].
- Observe a observabilidade: silêncio pode ser coleta parada.

## Próximo passo
Transforme as medidas num objetivo acordado: [[tec_slo_sli|SLO e SLI]].

Relacionado: [[tec_logs_e_rastreamento|Logs estruturados e rastreamento distribuído]], [[confiabilidade_e_dr|Confiabilidade e recuperação de desastre]], [[depuracao_sistematica|Depuração sistemática]] e [[observabilidade_de_dados|Observabilidade de dados]].
