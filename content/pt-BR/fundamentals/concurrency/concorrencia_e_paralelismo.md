---
id: concorrencia_e_paralelismo
tipo: abordagem
nome: Concorrência e paralelismo
descricao: Como várias tarefas progridem ao mesmo tempo, quais garantias o modelo oferece e como evitar corrida, bloqueio e desperdício de recursos.
exemplo: Um servidor que atende mil conexões com poucas threads depende de concorrência por eventos; já um processamento numérico pesado depende de paralelismo real entre núcleos.
quando_usar:
  - Ao atender muitas conexões, processar lotes ou combinar chamadas remotas.
  - Ao investigar lentidão, bloqueio, uso de CPU ou vazamento de thread.
  - Ao escolher entre fila, pool, ator, canal ou processamento assíncrono.
quando_evitar:
  - Quando o gargalo é o banco ou a rede e mais paralelismo só aumenta a contenção.
  - Quando a complexidade de coordenação custa mais do que o ganho de tempo.
status: rascunho
fonte_ids:
  - ostep
  - amdahl
fontes:
  - id: ostep
    tipo: livro
    titulo: Operating Systems, Three Easy Pieces
    link: https://pages.cs.wisc.edu/~remzi/OSTEP/
    status_revisao: pendente
    proxima_revisao: 2027-12-02
  - id: amdahl
    tipo: artigo
    titulo: Amdahl's Law
    link: https://dl.acm.org/doi/10.1145/1465482.1465560
    status_revisao: pendente
    proxima_revisao: 2027-12-02
dataVerificacao: 2026-12-02
tags:
  - fundamentos
  - concorrencia
  - desempenho
---
# Concorrência e paralelismo
Concorrência é lidar com várias tarefas em andamento; paralelismo é executar tarefas ao mesmo tempo em mais de um núcleo. Um sistema pode ser concorrente sem ser paralelo, e ganhar paralelismo sem resolver a concorrência.

## Modelos de execução
- Processo: isolamento de memória, comunicação por mensagem ou memória compartilhada explícita.
- Thread: memória compartilhada, criação mais barata e risco maior de corrida.
- Pool de threads: reutiliza trabalhadores, limita a concorrência e enfileira o excedente.
- Event loop: uma thread coordena muitas conexões; o trabalho lento precisa sair do laço.
- Assíncrono: a tarefa cede o controle na espera e retoma depois; não cria CPU do nada.
- Atores e canais: estado isolado e comunicação por mensagem, com menos memória compartilhada.

## O que dá errado
- Corrida: duas tarefas leem e escrevem o mesmo estado sem coordenação.
- Atomicidade quebrada: uma operação é interrompida no meio e outra vê o estado parcial.
- Visibilidade e ordem: cada núcleo pode enxergar escritas em ordem diferente.
- Deadlock: cada tarefa espera um recurso que a outra segura.
- Livelock e starvation: as tarefas continuam ativas, mas ninguém progride ou uma fica sem vez.
- Contenção: muitos trabalhadores disputando o mesmo lock, a mesma linha de cache ou a mesma conexão.
- Vazamento de thread e fila sem limite: o sistema aceita trabalho que não consegue concluir.

## Primitivas
- Mutex protege uma seção crítica; semáforo limita a quantidade de acessos concorrentes.
- Variável de condição espera um estado mudar; barreira sincroniza um grupo.
- Operações atômicas resolvem contadores e flags simples, não transações inteiras.
- Lock de leitura e escrita ajuda quando a leitura domina, mas aumenta o custo de coordenação.
- Imutabilidade e confinamento eliminam a disputa sem lock.

## Custo e medição
- O ganho máximo é limitado pela fração serial do trabalho; mais núcleos não corrigem a parte sequencial.
- Coordenação, troca de contexto e cache têm custo; medir é obrigatório.
- Latência de I/O pede concorrência, não mais CPU.
- CPU intensiva pede paralelismo e cuidado com memória compartilhada.
- A cauda de latência piora quando a fila cresce; limite a fila e aplique [[backpressure|Backpressure]].

## Padrões de proteção
- [[bulkhead|Bulkhead]] isola pools por dependência para uma falha não consumir todos os recursos.
- [[timeout|Timeout]] impede espera infinita; [[circuit_breaker|Circuit breaker]] evita insistir em dependência degradada.
- [[load_shedding|Load shedding]] descarta trabalho de menor valor quando a capacidade acaba.
- Idempotência e deduplicação tornam repetição segura.

## Como escolher
1. Classifique a carga: I/O, CPU, memória ou mistura.
2. Defina o limite de concorrência por dependência, não um número global.
3. Prefira o modelo mais simples que atende; só adicione paralelismo depois de medir.
4. Teste com a carga real e observe fila, latência e erros.

Relacionado: [[analise_de_complexidade|Análise de complexidade]], [[consistencia_e_consenso|Consistência e consenso]] e [[backpressure|Backpressure]].
