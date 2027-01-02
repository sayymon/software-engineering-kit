---
id: publish_subscribe
tipo: padrao
nome: Publish-Subscribe
aliases:
  - Pub/Sub
  - Publisher-Subscriber
descricao: Produtores publicam mensagens em um tópico sem conhecer os consumidores. Cada assinante recebe uma cópia e reage de forma independente.
fonte_ids:
  - azure_pubsub
  - book_eip
  - fowler_event_driven
exemplo: O serviço de pedidos publica PedidoPago e os serviços de e-mail, estoque e faturamento assinam o mesmo tópico.
quando_usar:
  - Notificar vários serviços sobre o mesmo evento (fan-out)
  - Adicionar consumidores sem alterar o produtor
  - Integração entre contextos com baixo acoplamento
quando_evitar:
  - Comunicação ponto a ponto que exige resposta imediata
  - Fluxos com ordem estrita global sem partições adequadas
status: publicado
categorias:
  - "[[mensageria_streaming|Mensageria e streaming]]"
familia: distribuido-arquitetura
subfamilia: Mensageria
problema: Quando um serviço chama diretamente todos os interessados, ele fica acoplado a cada um e precisa mudar sempre que surge um novo consumidor.
tradeoffs:
  - "Ganha: desacoplamento entre produtor e consumidores; paga: menos visibilidade de quem consome e do fluxo ponta a ponta"
  - "Ganha: escala de consumidores independente; paga: ordenação e duplicatas exigem desenho cuidadoso"
consequencias:
  - Contratos de evento viram interface pública e precisam de versionamento
  - Cada assinante deve ser idempotente
sinais:
  compensa:
    - "Mais de um sistema reage ao mesmo fato"
    - "Entra consumidor novo sem que o produtor devesse mudar"
  nao_compensa:
    - "Há um só destinatário e ele precisa responder"
    - "Quem publica precisa saber se deu certo antes de seguir"
padroes:
  - "[[arquitetura_orientada_a_eventos|Arquitetura Orientada a Eventos]]"
  - "[[claim_check|Claim Check]]"
  - "[[competing_consumers|Competing Consumers]]"
  - "[[event_carried_state_transfer|Event-Carried State Transfer]]"
  - "[[observer|Observer (GoF)]]"
  - "[[saga_coreografada|SAGA Coreografada]]"
  - "[[transactional_outbox|Transactional Outbox]]"
casosDeUso:
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
  - "[[integracao_de_apis_e_webhooks|Integração de APIs e webhooks]]"
  - "[[marketing_e_anuncios|Marketing e anúncios]]"
  - "[[atendimento_e_suporte|Atendimento e suporte]]"
variacoes:
  - arq-mensageria
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Publish-Subscribe
<!-- padrao:gen -->

## A ideia
Quem publica avisa um canal, e não cada interessado. Quem quer saber assina o canal e recebe a sua cópia.

```mermaid
flowchart TD
  P["Pedidos publica: pedido pago"]:::base --> T["Canal: pedidos pagos"]:::foco
  T --> A["E-mail envia o recibo"]:::bom
  T --> B["Estoque separa o produto"]:::bom
  T --> C["Faturamento emite a nota"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Pedidos não conhece nenhum dos três. Um quarto interessado assina o canal, e Pedidos não muda.

## Erros comuns
- Usar aviso quando queria dar uma ordem. Se você precisa que **um** serviço faça algo e responda, chame-o direto.
- Mudar o formato da mensagem sem combinar. Acrescente campos opcionais; para mudança que quebra, crie uma versão nova.
- Contar com a ordem ou com entrega única. Nenhuma das duas é garantida por padrão.
- Não saber quem assina. Mantenha uma lista de assinantes por canal.

## Entrega
| Garantia | O que pode acontecer |
|---|---|
| No máximo uma vez | Perder mensagem |
| Ao menos uma vez | Receber repetida. É a mais comum |
| Exatamente uma vez | Mais lenta, e depende da mensageria |

## Para quem já tem experiência
- Mande um identificador de correlação em toda mensagem. Sem ele, não há como seguir o caminho de ponta a ponta.
- Canal amplo faz o assinante filtrar; canal estreito multiplica canais. Escolha de propósito.
- Controle quem publica e quem assina cada canal. Mensagem falsa faz tanto estrago quanto leitura indevida.
- Ao gravar e publicar na mesma operação, use [[transactional_outbox|Transactional Outbox]].

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
