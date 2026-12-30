---
id: teoria_de_filas
tipo: abordagem
nome: Teoria de filas
descricao: Modela chegada, atendimento e espera para explicar por que a latência cresce antes da capacidade acabar e como dimensionar o sistema.
exemplo: Um serviço com 80% de utilização já forma fila e piora a cauda; o mesmo serviço a 50% responde de forma estável.
quando_usar:
  - Ao dimensionar capacidade, concorrência e timeout
  - Ao investigar latência que cresce sem erro aparente
  - Ao definir limite de fila e política de descarte
quando_evitar:
  - Como substituto de medição real e de teste de carga
  - Quando a chegada não é aleatória e o modelo não representa o pico
status: rascunho
fonte_ids:
  - harchol_balter
  - little_law
fontes:
  - id: harchol_balter
    tipo: livro
    titulo: Performance Modeling and Design of Computer Systems
    link: https://www.cs.cmu.edu/~harchol/PerformanceModeling/book.html
    status_revisao: pendente
    proxima_revisao: 2027-12-02
  - id: little_law
    tipo: artigo
    titulo: A Proof for the Queuing Formula, L = λW
    link: https://doi.org/10.1287/opre.9.3.383
    status_revisao: pendente
    proxima_revisao: 2027-12-02
dataVerificacao: 2026-12-02
tags:
  - fundamentos
  - desempenho
  - confiabilidade
---
# Teoria de filas
Fila aparece quando a chegada é maior que a capacidade por um intervalo, mesmo que a média esteja abaixo do limite. Quanto mais perto de 100% de utilização, mais sensível a latência fica a qualquer variação.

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

Relacionado: [[backpressure|Backpressure]], [[load_shedding|Load shedding]], [[rate_limiting|Rate limiting]] e [[confiabilidade_e_dr|Confiabilidade e recuperação de desastre]].
