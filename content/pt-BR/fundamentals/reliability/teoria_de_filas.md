---
id: teoria_de_filas
tipo: abordagem
nome: Teoria de filas
descricao: Modela chegada, atendimento e espera para explicar por que a latência cresce antes da capacidade acabar e como dimensionar o sistema.
exemplo: Com 50% de uso, a página abre em 2 segundos. Com 80%, em 5. Ninguém mudou o código, só chegou mais gente.
quando_usar:
  - Ao dimensionar capacidade, concorrência e timeout
  - Ao investigar latência que cresce sem erro aparente
  - Ao definir limite de fila e política de descarte
quando_evitar:
  - Como substituto de medição real e de teste de carga
  - Quando a chegada não é aleatória e o modelo não representa o pico
status: publicado
fonte_ids:
  - wiki_mm1
  - wiki_little
fontes:
  - id: wiki_mm1
    tipo: artigo
    titulo: "M/M/1 queue (Wikipedia)"
    link: https://en.wikipedia.org/wiki/M/M/1_queue
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: wiki_little
    tipo: artigo
    titulo: "Little's law (Wikipedia)"
    link: https://en.wikipedia.org/wiki/Little%27s_law
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - desempenho
  - confiabilidade
---
# Teoria de filas

## A ideia
No mercado com um caixa quase sempre ocupado, basta **um** carrinho cheio para a fila crescer. A espera não sobe aos poucos: ela **dispara** perto do limite.

```mermaid
flowchart TD
  M["Cada pedido leva 1 segundo para ser atendido"]:::base --> A["50% ocupado: cerca de 2 segundos"]:::bom
  M --> B["80% ocupado: cerca de 5 segundos"]:::foco
  M --> C["95% ocupado: cerca de 20 segundos"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

É o tempo total médio num modelo simples, com um atendente e chegada ao acaso. O seu sistema terá outros números, e a **mesma curva**.

## Conceitos
- Taxa de chegada: quantas requisições entram por unidade de tempo.
- Taxa de serviço: quantas o sistema consegue concluir.
- Utilização: chegada dividida pela capacidade.
- Tempo de espera: tempo na fila antes de ser atendido.
- Tempo de serviço: tempo de processamento.
- Tempo total: espera mais serviço.
- Variabilidade: pico e serviço irregular pioram a fila mais que a média.

## Lei de Little
O número médio de itens no sistema é igual à taxa de chegada multiplicada pelo tempo médio no sistema. Se a fila cresce, ou a chegada aumentou, ou o tempo de permanência aumentou.

## Efeitos
- Utilização alta alonga a cauda de latência de forma não linear.
- Fila sem limite esconde sobrecarga e aumenta o tempo de recuperação.
- Timeout curto demais gera retrabalho; longo demais segura recurso.
- Muitos trabalhadores disputando o mesmo recurso criam fila interna.
- [[backpressure|Backpressure]] e [[load_shedding|Load shedding]] mantêm o sistema estável.
- [[rate_limiting|Rate limiting]] e [[timeout|Timeout]] limitam a entrada e a espera.

## Dimensionamento
1. Meça chegada, serviço, utilização e latência por percentil.
2. Defina a folga aceitável antes de degradar.
3. Limite a fila e escolha o que descartar.
4. Teste o pico e a recuperação.
5. Revise com o crescimento e com a mudança de perfil.

## Sinais de alerta
- Média de latência boa e cauda ruim.
- Fila crescendo sem erro.
- Autoscaling que reage tarde ao pico.
- Pool de conexão menor que a concorrência.
- Timeout maior que o tempo de recuperação.
- Capacidade dimensionada pela média, não pelo pico.

## Para quem já tem experiência
- No modelo mais simples, o tempo total é o de atendimento dividido pela folga: com 90% de uso, dez vezes.
- Vários atendentes numa fila só se saem melhor do que uma fila por atendente.
- A lei de Little não depende do formato da chegada. Use para conferir medições: 200 pedidos por segundo vezes 0,5 segundo são 100 em andamento.
- Repetir chamadas durante a lentidão aumenta a chegada justamente quando falta folga.
- Recusar rápido costuma servir melhor do que aceitar e demorar.

## Próximo passo
Precisa proteger o sistema do excesso? Veja [[load_shedding|Load shedding]].

Relacionado: [[backpressure|Backpressure]], [[load_shedding|Load shedding]], [[rate_limiting|Rate limiting]] e [[confiabilidade_e_dr|Confiabilidade e recuperação de desastre]].
