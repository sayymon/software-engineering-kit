---
id: crdt
tipo: abordagem
nome: CRDT
descricao: Tipo de dado replicado que converge sem coordenação, porque as operações são comutativas, associativas e idempotentes.
exemplo: Dois editores alteram o mesmo texto offline; ao sincronizar, o documento converge para o mesmo estado sem escolher um vencedor manual.
quando_usar:
  - Edição colaborativa e operação offline
  - Contador, conjunto e mapa replicado entre regiões
  - Sistema que precisa continuar escrevendo durante partição
quando_evitar:
  - Regra que exige invariante global imediata
  - Quando o custo de metadado e o histórico não compensam
status: rascunho
fonte_ids:
  - shapiro_crdt
fontes:
  - id: shapiro_crdt
    tipo: artigo
    titulo: A Comprehensive Study of Convergent and Commutative Replicated Data Types
    link: https://inria.hal.science/inria-00555588
    status_revisao: pendente
    proxima_revisao: 2027-12-02
dataVerificacao: 2026-12-02
tags:
  - fundamentos
  - distribuidos
  - consistencia
---
# CRDT
CRDT é uma estrutura que garante convergência sem combinar uma ordem global. Cada réplica aplica operações locais e, ao receber as demais, chega ao mesmo estado. A troca é por consistência forte imediata.

## Como funciona
- Operação comutativa: a ordem entre operações independentes não muda o resultado.
- Idempotência: aplicar a mesma operação duas vezes não altera o estado.
- Associatividade: agrupar operações de forma diferente produz o mesmo resultado.
- Estado ou operação: uma variante envia o estado completo, outra envia a operação.
- Relógio e causalidade: a operação carrega contexto suficiente para resolver concorrência.

## Tipos comuns
- Contador: incremento e decremento convergentes.
- Conjunto: adição e remoção com marca de remoção.
- Mapa: chave e valor com resolução por versão.
- Texto: sequência de caracteres com identificador e ordem.
- Registro: último valor por relógio ou por preferência declarada.

## Trade-offs
- Metadado cresce com o histórico e com o número de réplicas.
- Remoção precisa de marca ou compactação para não reaparecer.
- Convergência não significa intenção correta; regra de negócio ainda precisa de validação.
- Observabilidade fica mais difícil porque o estado é distribuído.
- [[consistencia_e_consenso|Consistência e consenso]] continua necessário para decisão global.

## Quando combina
- Edição colaborativa em tempo real.
- Carrinho e lista que precisam funcionar offline.
- Métrica agregada por região que tolera atraso.
- [[event_sourcing|Event sourcing]] com projeção convergente.

## Sinais de alerta
- CRDT para saldo financeiro sem regra de compensação.
- Remoção que reaparece após sincronizar.
- Metadado sem compactação e sem limite.
- Time que espera consistência forte de um tipo eventual.
- Teste que só simula uma réplica.

Relacionado: [[consistencia_e_consenso|Consistência e consenso]], [[event_sourcing|Event sourcing]] e [[leader_election|Leader election]].
