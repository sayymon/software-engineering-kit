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
status: publicado
fonte_ids:
  - aws_celulas
  - aws_shuffle_sharding
fontes:
  - id: aws_celulas
    tipo: artigo
    titulo: "What is a cell-based architecture? (AWS Well-Architected)"
    link: https://docs.aws.amazon.com/wellarchitected/latest/reducing-scope-of-impact-with-cell-based-architecture/what-is-a-cell-based-architecture.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: aws_shuffle_sharding
    tipo: artigo
    titulo: "Workload isolation using shuffle sharding (AWS)"
    link: https://builder.aws.com/content/3F06NpJ8YeoIGP8VHTw4n81pFn8/workload-isolation-using-shuffle-sharding
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - distribuidos
  - arquitetura
---
# Arquitetura baseada em células

## A ideia
Um navio tem paredes que dividem o casco. Se um lado fura, só aquele compartimento enche. Aqui, o sistema é dividido em **cópias pequenas e completas**, e cada cliente vive em uma delas.

```mermaid
flowchart TD
  P["Pedidos de todos os clientes"]:::base --> R["Roteador: de quem é?"]:::foco
  R --> A["Célula 1"]:::bom
  R --> B["Célula 2, com falha"]:::ruim
  R --> C["Célula 3"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Com dez células iguais, a falha de uma atinge cerca de um em cada dez clientes, e os outros nem percebem. Cada célula tem a própria capacidade, o próprio dado e a própria falha.

## Desenho
- Cada célula tem capacidade limitada e conhecida.
- Roteamento por cliente, região, conta ou chave estável.
- Célula não depende de outra célula para atender.
- Falha de uma célula não consome recurso das demais.
- Implantação pode ser gradual por célula.
- Cota e limite por célula tornam o impacto previsível.

## Isolamento
- [[bulkhead|Bulkhead]] separa pool e recurso por célula.
- [[rate_limiting|Rate limiting]] e cota protegem a vizinhança.
- [[multi_tenancy|Multi-tenancy]] define o que é compartilhado e o que é dedicado.
- Cliente grande pode ter célula dedicada.
- Sorteio de combinações (shuffle sharding) reduz a chance de dois clientes dividirem exatamente os mesmos recursos.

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

## Para quem já tem experiência
- O roteador é a parte que todos dividem. Faça dele o pedaço mais simples do sistema, e quase sem mudança.
- Publique uma célula por vez e espere. É aí que a divisão mais paga o custo.
- Defina o tamanho máximo de uma célula com teste de carga. Cresceu, crie outra, e não aumente a mesma.
- Espalhar cada cliente por um par diferente de máquinas reduz muito a chance de dois clientes dividirem exatamente o mesmo destino.

## Próximo passo
Não precisa de células ainda? Comece isolando recursos com [[bulkhead|Bulkhead]].

Relacionado: [[multi_tenancy|Multi-tenancy]], [[bulkhead|Bulkhead]], [[sharding|Sharding]] e [[confiabilidade_e_dr|Confiabilidade e recuperação de desastre]].
