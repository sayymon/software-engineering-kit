---
id: backpressure
tipo: padrao
nome: Backpressure
aliases:
  - Contrapressão
descricao: O consumidor sinaliza ao produtor a sua capacidade, e o produtor reduz ou pausa o envio. A pressão se propaga de volta pela cadeia em vez de acumular filas ilimitadas.
fonte_ids:
  - reactive_manifesto
  - aws_load_shedding
  - azure_pubsub
  - reactive_glossario
exemplo: Quem consome pede 50 itens por vez, e quem produz só envia os próximos depois de um novo pedido.
quando_usar:
  - Pipelines de streaming e processamento reativo
  - Filas com consumidores de vazão variável
  - Integrações entre sistemas com velocidades diferentes
quando_evitar:
  - Fluxos de baixo volume, em que o buffer simples basta
  - Cenários em que descartar dados é a política correta (use Load Shedding)
status: publicado
fontes:
  - id: reactive_manifesto
    tipo: artigo
    titulo: The Reactive Manifesto
    link: https://www.reactivemanifesto.org/
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: reactive_glossario
    tipo: guia
    titulo: "Glossary: Back-Pressure (The Reactive Manifesto)"
    link: https://www.reactivemanifesto.org/glossary
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[mensageria_streaming|Mensageria e streaming]]"
  - "[[frameworks_backend|Frameworks de backend]]"
familia: distribuido-arquitetura
subfamilia: Resiliência
problema: Um produtor mais rápido que o consumidor acumula dados em buffers sem limite, esgota memória e derruba o sistema.
tradeoffs:
  - "Ganha: estabilidade e memória limitada; paga: o produtor precisa lidar com lentidão ou rejeição"
  - "Ganha: sem perda de dados por overflow; paga: a latência fim a fim aumenta sob carga"
consequencias:
  - Filas e buffers precisam de limite explícito
  - O contrato de streaming (pull ou demanda) deve ser definido de ponta a ponta
sinais:
  compensa:
    - "Quem produz é mais rápido do que quem consome por períodos longos"
    - "A fila ou a memória cresce até derrubar o processo"
  nao_compensa:
    - "O volume é pequeno e o consumo sempre alcança"
    - "Quem produz não consegue esperar: aí é preciso descartar ou guardar"
padroes:
  - "[[arquitetura_orientada_a_eventos|Arquitetura Orientada a Eventos]]"
  - "[[cache_aside|Cache-aside]]"
  - "[[competing_consumers|Competing Consumers]]"
  - "[[load_shedding|Load Shedding]]"
  - "[[rate_limiting|Rate Limiting (padrão)]]"
casosDeUso:
  - "[[engenharia_de_dados_e_etl|Engenharia de dados e ETL]]"
  - "[[observabilidade_em_producao|Observabilidade em produção]]"
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
  - "[[tratar_eventos_e_telemetria_de_rede|Tratar eventos e telemetria de rede em escala]]"
variacoes:
  - arq-mensageria
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Backpressure
<!-- padrao:gen -->

## A ideia
Quem recebe diz quanto aguenta, e quem envia se ajusta. É a torneira que você fecha um pouco quando a pia começa a encher.

```mermaid
flowchart TD
  P["Quem produz: 100 por segundo"]:::base --> F["Fila com limite"]:::foco --> C["Quem consome: 40 por segundo"]:::bom
  C -. "estou cheio, vá mais devagar" .-> F
  F -. "aviso chega a quem produz" .-> P
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Sem o aviso de volta, a fila cresce até acabar a memória. Com ele, quem produz passa a enviar 40.

## O que fazer quando a fila enche
| Opção | Serve quando |
|---|---|
| Fazer quem produz esperar | Dá para esperar, como ao ler um arquivo |
| Guardar em disco ou mensageria | O pico passa, e nada pode se perder |
| Descartar | O dado envelhece rápido, como a posição num mapa |
| Aumentar quem consome | O volume subiu de vez |

## Erros comuns
- Fila sem limite. Ela não resolve a diferença de ritmo, só adia a queda.
- Um trecho da cadeia que ignora o aviso: o problema se acumula bem ali.
- Achar que uma fila maior resolve. Se o consumo é sempre menor, ela sempre enche.

## Para quem já tem experiência
- Na borda, o aviso vira recusa: 429 com o tempo para voltar.
- O usuário na tela não desacelera. Nesse caso, combine com [[load_shedding|Load Shedding]].
- Observe a idade do item mais antigo da fila. Ela mostra o atraso melhor que o tamanho.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
