---
id: consistencia_e_consenso
tipo: abordagem
nome: Consistência e consenso
descricao: O que um sistema distribuído pode garantir quando a rede falha, os relógios divergem e várias réplicas precisam concordar.
exemplo: Uma compra Gravada em uma réplica pode ainda não aparecer em outra; sem um modelo de consistência explícito, cada tela mostra uma verdade diferente.
quando_usar:
  - Ao replicar dado, dividir carga ou coordenar escrita entre serviços.
  - Ao decidir entre consistência forte e disponibilidade durante uma partição.
  - Ao investigar leitura desatualizada, duplicidade, evento fora de ordem ou réplica divergente.
quando_evitar:
  - Como justificativa para complexidade distribuída quando um banco único resolve.
  - Para prometer consistência forte sem medir o custo de coordenação e latência.
status: rascunho
publico: false
fonte_ids:
  - ddia
  - cap
  - lamport
fontes:
  - id: cap
    tipo: artigo
    titulo: Towards Robust Distributed Systems
    link: https://doi.org/10.1145/343477.343502
    status_revisao: pendente
    proxima_revisao: 2027-12-02
  - id: lamport
    tipo: artigo
    titulo: Time, Clocks, and the Ordering of Events in a Distributed System
    link: https://doi.org/10.1145/359545.359563
    status_revisao: pendente
    proxima_revisao: 2027-12-02
dataVerificacao: 2026-12-02
tags:
  - fundamentos
  - distribuidos
  - dados
---
# Consistência e consenso
Em um sistema distribuído, falha parcial é normal: uma máquina responde, outra não, e a rede pode atrasar, duplicar ou perder mensagem. Consistência descreve o que o cliente observa; consenso descreve como réplicas chegam a um acordo apesar disso.

## Modelos de falha
- Parada: o nó para de responder.
- Omissão: a mensagem não chega ou a resposta se perde.
- Temporização: o atraso não tem limite garantido.
- Bizantina: o nó responde de forma incorreta ou maliciosa.
- Relógio: cada máquina tem seu próprio tempo, com desvio e salto.

## CAP e PACELC
- Durante uma partição de rede, é preciso escolher entre consistência e disponibilidade.
- Fora da partição, a escolha é entre latência e consistência.
- O teorema não diz que um sistema é só um dos dois; diz o que ele sacrifica em cada momento.
- A decisão é por operação e por dado, não uma etiqueta global do sistema.

## Modelos de consistência
- Linearizável: toda operação parece acontecer em um instante único e global.
- Sequencial: as operações seguem uma ordem comum, sem exigir tempo real.
- Causal: operações relacionadas por causa mantêm a ordem; concorrentes podem variar.
- Leitura do que você escreveu: o autor enxerga sua própria escrita.
- Monotônica: uma leitura nunca volta no tempo.
- Eventual: as réplicas convergem se pararem de receber escrita.

## Réplica e quórum
- Líder e seguidores simplificam a ordem, mas concentram escrita e podem atrasar leitura.
- Múltiplos líderes aumentam disponibilidade e criam conflito de escrita.
- Sem líder, o cliente fala com várias réplicas e a convergência fica explícita.
- Quórum de leitura e escrita define a interseção; não elimina atraso nem conflito.
- Réplica atrasada e leitura de seguidor produzem dado velho; assuma isso no contrato.
- Cérebro dividido acontece quando dois lados se acham líderes; isolamento e quórum mitigam.

## Tempo e ordem
- Relógio de parede não ordena eventos entre máquinas.
- Relógio lógico captura a relação de causa e efeito.
- Relógio vetorial mostra o que é concorrente e o que é causal.
- Ordem total facilita decisão, mas custa coordenação; ordem parcial escala melhor.

## Entrega e efeito
- No máximo uma vez perde mensagem; pelo menos uma vez duplica; efeito exatamente uma vez exige idempotência e deduplicação.
- Consumidor idempotente e caixa de entrada persistente tornam a repetição segura.
- Fila sem limite de repetição precisa de [[dead_letter_queue|Dead letter queue]].
- Evento fora de ordem exige versão, marca d'água ou reconciliação.
- [[transactional_outbox|Transactional outbox]] e [[inbox_idempotent_consumer|Inbox idempotente]] aproximam banco e mensageria sem transação distribuída.
- [[saga_orquestrada|Saga orquestrada]] e [[saga_coreografada|Saga coreografada]] trocam atomicidade por compensação.

## Como decidir
1. Defina o modelo de consistência por operação e por dado.
2. Escolha o custo aceitável de coordenação: latência, disponibilidade ou complexidade.
3. Torne repetição segura antes de prometer entrega.
4. Teste partição, atraso, duplicação e recuperação, não só o caminho feliz.

Relacionado: [[fundamentos_de_redes|Fundamentos de redes]], [[modelagem_indices_e_transacoes|Modelagem, índices e transações]] e [[leader_election|Leader election]].
