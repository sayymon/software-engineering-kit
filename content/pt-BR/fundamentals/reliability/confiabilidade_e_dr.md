---
id: confiabilidade_e_dr
tipo: abordagem
nome: Confiabilidade e recuperação de desastre
glossario: true
aliases:
  - "RTO"
  - "RPO"
descricao: Definir o nível de serviço, preparar a falha e provar que o sistema volta dentro do tempo e da perda de dado aceitos.
exemplo: Um serviço com objetivo de 99,9% mantém margem de erro, ensaia a queda de uma região e mede o tempo real de retorno.
quando_usar:
  - Ao definir SLO, alerta e prioridade de incidente
  - Ao escolher redundância, backup ou estratégia de recuperação
  - Antes de lançamento com dependência crítica ou dado financeiro
quando_evitar:
  - Como promessa de disponibilidade sem medir e sem orçamento
  - Para justificar redundância cara em serviço interno de baixo impacto
status: publicado
fonte_ids:
  - nist_800_34
  - sre_book_slo
  - aws_recuperacao_de_desastre
fontes:
  - id: nist_800_34
    tipo: artigo
    titulo: NIST Special Publication 800-34, Contingency Planning Guide
    link: https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: sre_book_slo
    tipo: artigo
    titulo: "Service Level Objectives (Google SRE Book)"
    link: https://sre.google/sre-book/service-level-objectives/
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: aws_recuperacao_de_desastre
    tipo: artigo
    titulo: "Disaster recovery options in the cloud (AWS)"
    link: https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - confiabilidade
  - sre
---
# Confiabilidade e recuperação de desastre

## A ideia
Duas perguntas antes de qualquer tecnologia: **quanto tempo** podemos ficar fora do ar? **Quanto do que foi gravado** podemos perder?

```mermaid
flowchart TD
  C["Última cópia: 2h"]:::base -- "RPO: o que se perde" --> F["Falha: 5h"]:::ruim
  F -- "RTO: quanto demora" --> V["De volta: 6h"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Neste exemplo, perdem-se três horas de gravação, e o serviço volta em uma hora. Se isso não serve, copie mais vezes ou prepare uma volta mais rápida. Os dois custam mais.

**Confiabilidade** é cumprir o que foi prometido no dia a dia. **Recuperação de desastre** é voltar depois de uma perda grande.

## Nível de serviço
- SLI é a medida observada; SLO é a meta; SLA é o compromisso com consequência.
- Escolha poucos indicadores ligados à experiência: disponibilidade, latência, erro e durabilidade.
- Orçamento de erro transforma a meta em decisão: quanto ainda pode falhar neste período.
- Alerta deve ser acionável e ligado à queima do orçamento, não a todo ruído.
- SLO sem revisão vira número esquecido; revise com o uso real.

## Falha e degradação
- Defina domínio de falha: instância, zona, região, dependência e operador.
- [[circuit_breaker|Circuit breaker]], [[timeout|Timeout]] e [[bulkhead|Bulkhead]] limitam o contágio.
- [[load_shedding|Load shedding]] e [[rate_limiting|Rate limiting]] protegem o serviço essencial.
- [[failover|Failover]] precisa ser testado; cópia parada não é redundância.
- Degradação controlada é melhor que queda total: desligue o que não é essencial.
- Capacidade precisa de folga para pico e para perda de uma unidade.

## Backup e desastre
- RPO define quanto dado pode ser perdido; RTO define quanto tempo pode ficar fora.
- Backup precisa de retenção, isolamento, criptografia e teste de restauração.
- Estratégias comuns: restaurar backup, ambiente piloto, standby aquecido e multi-região ativo.
- Quanto menor o RTO, maior o custo e a complexidade; escolha por impacto.
- Plano de recuperação tem papel, contato, passo, validação e retorno.
- Ensaio de desastre revela dependência escondida que o diagrama não mostra.

## Operação
- Runbook e game day preparam a resposta antes do incidente.
- Dado de observabilidade precisa sobreviver à falha que ele precisa explicar.
- Pós-incidente vira ação concreta, com dono e prazo.
- Capacidade e custo caminham juntos: folga demais custa, folga de menos derruba.

## Sinais de alerta
- Backup nunca restaurado.
- DR sem RTO e RPO acordados.
- SLO sem orçamento de erro.
- Serviço sem limite de recurso e sem degradação.
- Alerta que ninguém sabe o que fazer.
- Dependência única para autenticação, banco ou rede.

## Para quem já tem experiência
- 99,9% em 30 dias são cerca de 43 minutos fora. Diga a meta em minutos, e a conversa muda.
- Nenhuma meta acima da sua pior dependência obrigatória se sustenta.
- Meça o RTO num ensaio, com a equipe que estaria de plantão. O número do plano costuma ser otimista.
- Passar sozinho para a cópia também erra: um alarme falso derruba quem estava bem. Decida com cuidado o que é automático.
- Ensaie também a **volta** para o lugar original.

## Próximo passo
Está com um problema agora? Abra [[incidente|Incidente]].

Relacionado: [[consistencia_e_consenso|Consistência e consenso]], [[teoria_de_testes|Teoria de testes]] e [[plataforma_e_devex|Plataforma e experiência de desenvolvimento]].
