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
status: publicado
fonte_ids:
  - ostep_threads
  - go_concorrencia
  - wiki_amdahl
fontes:
  - id: ostep_threads
    tipo: artigo
    titulo: "Operating Systems, Three Easy Pieces: Concurrency, an Introduction"
    link: https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: go_concorrencia
    tipo: artigo
    titulo: "Concurrency is not parallelism (The Go Blog)"
    link: https://go.dev/blog/waza-talk
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: wiki_amdahl
    tipo: artigo
    titulo: "Amdahl's law (Wikipedia)"
    link: https://en.wikipedia.org/wiki/Amdahl%27s_law
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - concorrencia
  - desempenho
---
# Concorrência e paralelismo

## A ideia
**Concorrência** é uma pessoa na cozinha com três panelas: enquanto uma ferve, ela mexe a outra. **Paralelismo** são três pessoas cozinhando ao mesmo tempo.

```mermaid
flowchart TD
  L["Está lento. Por quê?"]:::base --> Q{"O que ele faz mais?"}:::foco
  Q -- "espera rede ou disco" --> C["Concorrência: adiante outra coisa enquanto espera"]:::bom
  Q -- "calcula sem parar" --> P["Paralelismo: mais núcleos"]:::bom
  Q -- "disputa o mesmo recurso" --> D["Nenhum dos dois: reduza a disputa"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

O risco dos dois é o mesmo: duas tarefas mexendo **na mesma coisa** ao mesmo tempo.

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

## Para quem já tem experiência
- Se 10% do trabalho só pode ser feito em sequência, nem com infinitos núcleos o ganho passa de dez vezes.
- A melhor trava é a que não existe: dado imutável, ou um único dono para cada dado.
- Defeito de corrida some quando você liga o depurador. Use a ferramenta de detecção da sua linguagem nos testes.
- Pegue as travas sempre na mesma ordem. É a forma mais barata de evitar o bloqueio mútuo.
- Aumentar o número de conexões ao banco costuma piorar. O limite dele é menor do que parece.

## Próximo passo
Um defeito que aparece às vezes? Veja [[condicao_de_corrida|Condição de corrida]]. Sistema congelado? [[deadlock|Deadlock]]. Escolhendo como atender muita gente? [[modelos_de_execucao|Modelos de execução]].

Relacionado: [[analise_de_complexidade|Análise de complexidade]], [[consistencia_e_consenso|Consistência e consenso]] e [[backpressure|Backpressure]].
