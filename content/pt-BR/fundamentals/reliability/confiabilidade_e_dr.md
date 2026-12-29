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
status: rascunho
publico: false
fonte_ids:
  - google_sre
  - nist_800_34
fontes:
  - id: google_sre
    tipo: livro
    titulo: Site Reliability Engineering
    link: https://sre.google/sre-book/table-of-contents/
    status_revisao: pendente
    proxima_revisao: 2027-12-02
  - id: nist_800_34
    tipo: artigo
    titulo: NIST Special Publication 800-34, Contingency Planning Guide
    link: https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final
    status_revisao: pendente
    proxima_revisao: 2027-12-02
dataVerificacao: 2026-12-02
tags:
  - fundamentos
  - confiabilidade
  - sre
---
# Confiabilidade e recuperação de desastre
Confiabilidade é a probabilidade de o serviço cumprir o que prometeu em um período. Recuperação de desastre é a capacidade de voltar após uma perda grande, com tempo e dado aceitáveis.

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

Relacionado: [[consistencia_e_consenso|Consistência e consenso]], [[teoria_de_testes|Teoria de testes]] e [[plataforma_e_devex|Plataforma e experiência de desenvolvimento]].
