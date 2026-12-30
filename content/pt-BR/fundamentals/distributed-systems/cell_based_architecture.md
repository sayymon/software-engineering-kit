---
id: cell_based_architecture
tipo: abordagem
nome: Arquitetura baseada em células
descricao: Divide o sistema em células independentes, cada uma com sua cota de recurso, para limitar o raio de impacto de falha e de mudança.
exemplo: Um cliente problemático fica em uma célula com cota própria; a falha dele não consome a capacidade das outras células.
quando_usar:
  - Produto multi-tenant com necessidade de isolamento e escala
  - Sistema grande em que uma falha local derruba o conjunto
  - Migração incremental de monolito para partes independentes
quando_evitar:
  - Sistema pequeno em que a duplicação de infraestrutura custa mais que o risco
  - Sem roteamento e operação capazes de mover cliente entre células
status: rascunho
fonte_ids:
  - cell_based
  - shuffle_sharding
fontes:
  - id: cell_based
    tipo: artigo
    titulo: Cell-based Architecture
    link: https://aws.amazon.com/solutions/guidance/cell-based-architecture-on-aws/
    status_revisao: pendente
    proxima_revisao: 2027-12-02
  - id: shuffle_sharding
    tipo: artigo
    titulo: Workload Isolation Using Shuffle Sharding
    link: https://aws.amazon.com/builders-library/workload-isolation-using-shuffle-sharding/
    status_revisao: pendente
    proxima_revisao: 2027-12-02
dataVerificacao: 2026-12-02
tags:
  - fundamentos
  - distribuidos
  - arquitetura
---
# Arquitetura baseada em células
Célula é uma unidade de implantação com cota, dado e falha próprios. O sistema é a soma de células independentes, e o roteamento decide qual célula atende cada requisição ou tenant.

## Desenho
- Cada célula tem capacidade limitada e conhecida.
- Roteamento por tenant, região, conta ou chave estável.
- Célula não depende de outra célula para atender.
- Falha de uma célula não consome recurso das demais.
- Implantação pode ser gradual por célula.
- Cota e limite por célula tornam o impacto previsível.

## Isolamento
- [[bulkhead|Bulkhead]] separa pool e recurso por célula.
- [[rate_limiting|Rate limiting]] e cota protegem a vizinhança.
- [[multi_tenancy|Multi-tenancy]] define o que é compartilhado e o que é dedicado.
- Cliente grande pode ter célula dedicada.
- Shuffle sharding reduz a chance de dois clientes problemáticos caírem na mesma célula.

## Operação
- Mover cliente entre células exige idempotência e janela.
- Observabilidade precisa mostrar saúde por célula, não só global.
- Capacidade e custo são somados por célula.
- Falha de roteamento é ponto único; trate com redundância.
- Mudança de versão em todas as células exige coordenação.

## Trade-offs
- Duplicação de infraestrutura e de configuração.
- Roteamento e migração acrescentam complexidade.
- Métrica global pode esconder célula degradada.
- Célula pequena demais multiplica custo operacional.

## Sinais de alerta
- Célula sem cota e sem limite.
- Cliente que precisa de várias células na mesma transação.
- Roteamento sem mapa e sem teste de migração.
- Painel só com número agregado.
- Implantação que troca todas as células de uma vez.

Relacionado: [[multi_tenancy|Multi-tenancy]], [[bulkhead|Bulkhead]], [[sharding|Sharding]] e [[confiabilidade_e_dr|Confiabilidade e recuperação de desastre]].
