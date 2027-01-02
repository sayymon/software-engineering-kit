---
id: modelos_de_execucao
tipo: abordagem
nome: "Modelos de execução"
descricao: "As formas de um programa cuidar de muitas tarefas: processos, threads, laço de eventos, threads leves e atores."
exemplo: "Um bate-papo com dez mil conexões quase sempre paradas pede um laço de eventos ou threads leves. Uma thread pesada por conexão esgotaria a memória."
quando_usar:
  - "Ao escolher a tecnologia de um serviço que atende muita gente"
  - "Ao entender por que um servidor para de responder com processador sobrando"
quando_evitar:
  - "Como motivo para trocar de linguagem antes de medir onde está a espera"
status: publicado
fonte_ids:
  - threads_virtuais
  - ostep_eventos
  - wiki_atores
fontes:
  - id: threads_virtuais
    tipo: artigo
    titulo: "JEP 444, Virtual Threads (OpenJDK)"
    link: https://openjdk.org/jeps/444
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: ostep_eventos
    tipo: artigo
    titulo: "Operating Systems, Three Easy Pieces: Event-based Concurrency"
    link: https://pages.cs.wisc.edu/~remzi/OSTEP/threads-events.pdf
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: wiki_atores
    tipo: artigo
    titulo: "Actor model (Wikipedia)"
    link: https://en.wikipedia.org/wiki/Actor_model
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - concorrencia
  - arquitetura
---
# Modelos de execução

## A ideia
Um restaurante pode ter um garçom por mesa, ou um garçom que circula entre todas. O primeiro é simples e caro. O segundo rende muito, **desde que ninguém o prenda numa conversa longa**.

```mermaid
flowchart TD
  Q{"O que a tarefa faz mais?"}:::foco
  Q -- "calcula" --> P["Um trabalhador por núcleo"]:::bom
  Q -- "espera" --> E{"Quantas ao mesmo tempo?"}:::foco
  E -- "dezenas" --> T["Grupo de threads"]:::bom
  E -- "milhares" --> L["Laço de eventos ou threads leves"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

## Os cinco modelos
- **Processos:** bom para isolar: um cai, os outros ficam. Cuidado: mais memória, conversa por mensagem.
- **Grupo de threads:** bom para código simples, dezenas de tarefas. Cuidado: memória dividida; o grupo pode acabar.
- **Laço de eventos:** bom para milhares de esperas. Cuidado: uma tarefa longa para tudo.
- **Threads leves:** bom para milhares de esperas, com código simples. Cuidado: não aceleram conta pesada.
- **Atores:** bom para muitos estados pequenos e independentes. Cuidado: seguir o caminho da mensagem é difícil.

**Thread leve** é criada pela linguagem, e não pelo sistema. Quando espera, libera a thread de verdade para outra.

**Ator** tem um dado só dele e uma caixa de entrada. Os outros só mandam recado.

## Como escolher
1. Meça: a tarefa calcula ou espera?
2. Conte quantas acontecem ao mesmo tempo, no pico.
3. Prefira o modelo natural da linguagem que o time já usa.
4. Ponha limite no que pode ficar na fila.
5. Teste com a carga do pico antes de decidir.

## Erros comuns
- Criar uma thread nova por pedido, sem limite.
- Usar threads leves para conta pesada e esperar milagre.
- Ter mil tarefas livres e dez conexões ao banco. A fila só mudou de lugar.
- Misturar modelos sem saber qual trecho roda em qual.

## Para quem já tem experiência
- O número médio em andamento é a taxa de chegada vezes o tempo de cada uma: 200 por segundo, com 0,5 segundo cada, dão 100. Use isso para dimensionar o grupo.
- Um laço usa um núcleo. Para usar todos, rode vários, e o estado dividido volta a ser problema.
- Não guarde threads leves em grupo para reaproveitar. Limite o recurso escasso, e não a thread.
- Caixa de entrada de ator sem limite é um vazamento de memória esperando o pico.

## Próximo passo
Muitas esperas? Comece por [[programacao_assincrona|Programação assíncrona]].

Relacionado: [[processo_e_memoria|Processo e memória]], [[teoria_de_filas|Teoria de filas]], [[bulkhead|Bulkhead]] e [[concorrencia_e_paralelismo|Concorrência e paralelismo]].
