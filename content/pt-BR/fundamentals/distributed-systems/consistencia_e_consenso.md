---
id: consistencia_e_consenso
tipo: abordagem
nome: Consistência e consenso
descricao: O que um sistema distribuído pode garantir quando a rede falha, os relógios divergem e várias réplicas precisam concordar.
exemplo: Uma compra gravada em uma réplica pode ainda não aparecer em outra; sem um modelo de consistência explícito, cada tela mostra uma verdade diferente.
quando_usar:
  - Ao replicar dado, dividir carga ou coordenar escrita entre serviços.
  - Ao decidir entre consistência forte e disponibilidade durante uma partição.
  - Ao investigar leitura desatualizada, duplicidade, evento fora de ordem ou réplica divergente.
quando_evitar:
  - Como justificativa para complexidade distribuída quando um banco único resolve.
  - Para prometer consistência forte sem medir o custo de coordenação e latência.
status: publicado
fonte_ids:
  - jepsen_modelos
  - wiki_pacelc
  - lamport_relogios
fontes:
  - id: jepsen_modelos
    tipo: artigo
    titulo: "Consistency Models (Jepsen)"
    link: https://jepsen.io/consistency/models
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: wiki_pacelc
    tipo: artigo
    titulo: "PACELC design principle (Wikipedia)"
    link: https://en.wikipedia.org/wiki/PACELC_design_principle
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: lamport_relogios
    tipo: artigo
    titulo: "Time, Clocks, and the Ordering of Events in a Distributed System"
    link: https://lamport.azurewebsites.net/pubs/time-clocks.pdf
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - distribuidos
  - dados
---
# Consistência e consenso

## A ideia
Três amigos anotam o mesmo placar em cadernos diferentes. Se um fica sem sinal, o caderno dele atrasa. **Consistência** é o que você pode esperar ao ler qualquer caderno. **Consenso** é como eles combinam um placar só.

```mermaid
flowchart TD
  E["Ana grava: saldo 50"]:::base --> A["Cópia A: 50"]:::bom
  A -. "a rede caiu" .-> B["Cópia B: ainda 80"]:::ruim
  B --> Q{"Caio pergunta à cópia B"}:::foco
  Q -- "prefiro não errar" --> N["Recusa até a rede voltar"]:::base
  Q -- "prefiro responder" --> V["Responde 80, que é antigo"]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Não existe resposta certa para tudo. Para saldo, recusar pode ser melhor. Para curtidas, um número antigo serve.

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

## Para quem já tem experiência
- Escreva a garantia por operação, na definição da API. "Eventual" sem prazo não é garantia.
- Ler o que você mesmo acabou de gravar resolve a maior parte das reclamações, e custa bem menos do que consistência forte em tudo.
- Não escreva o seu algoritmo de consenso. Use um sistema que já o implementa e entenda o que ele faz quando perde a maioria.
- Teste com falha de rede de verdade. Os defeitos moram na volta, e não na queda.
- Relógio sincronizado ajuda a depurar, mas não decide quem veio antes.

## Próximo passo
Ainda cabe em um banco só? Fique nele, e leia [[modelagem_indices_e_transacoes|Modelagem, índices e transações]].

Relacionado: [[fundamentos_de_redes|Fundamentos de redes]], [[modelagem_indices_e_transacoes|Modelagem, índices e transações]] e [[leader_election|Leader election]].
