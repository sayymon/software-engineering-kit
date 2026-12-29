---
id: claim_check
tipo: padrao
nome: Claim Check
aliases:
  - Claim-Check
descricao: Armazena o payload grande fora do broker (por exemplo, em um object storage) e envia na mensagem apenas uma referência. O consumidor usa a referência para buscar o conteúdo.
fonte_ids:
  - azure_claim_check
  - book_eip
exemplo: O produtor grava um vídeo no Amazon S3 e publica na fila apenas o bucket e a chave do objeto.
quando_usar:
  - Payloads de arquivos, imagens ou documentos grandes
  - Brokers com limite de tamanho de mensagem
  - Quando só parte dos consumidores precisa do conteúdo completo
quando_evitar:
  - Mensagens pequenas, em que a indireção só adiciona latência
  - Fluxos sem um armazenamento durável e acessível a todos os consumidores
status: rascunho
publico: false
fontes:
  - id: azure_claim_check
    tipo: artigo
    titulo: Claim-Check pattern (Azure Architecture Center)
    link: https://learn.microsoft.com/en-us/azure/architecture/patterns/claim-check
    status_revisao: revisada
    proxima_revisao: 2027-11-22
categorias:
  - "[[mensageria_streaming|Mensageria e streaming]]"
  - "[[objetos_cdn|Armazenamento de objetos]]"
  - "[[cdn_distribuicao_conteudo|CDN]]"
familia: distribuido-arquitetura
subfamilia: Mensageria
problema: Mensagens grandes superam o limite do broker, aumentam a latência e o custo, e sobrecarregam a rede para consumidores que só precisam de metadados.
tradeoffs:
  - "Ganha: mensagens leves e barato escalar; paga: um segundo ponto de falha e uma chamada extra de leitura"
  - "Ganha: broker focado em roteamento; paga: ciclo de vida do objeto precisa ser gerenciado"
consequencias:
  - Expiração do objeto antes do consumo causa falhas
  - Permissões de leitura precisam cobrir todos os consumidores
sinais:
  compensa:
    - "O conteúdo passa do tamanho aceito pela mensageria"
    - "Mensagens grandes atrasam as pequenas"
  nao_compensa:
    - "As mensagens cabem com folga no limite"
    - "O armazenamento externo seria mais um ponto de falha sem ganho"
padroes:
  - "[[competing_consumers|Competing Consumers]]"
  - "[[event_carried_state_transfer|Event-Carried State Transfer]]"
  - "[[publish_subscribe|Publish-Subscribe]]"
casosDeUso:
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
  - "[[engenharia_de_dados_e_etl|Engenharia de dados e ETL]]"
  - "[[producao_de_video|Produção de vídeo]]"
  - "[[analise_de_documentos_e_imagens|Análise de documentos e imagens]]"
variacoes:
  - arq-mensageria
notaCompleta: []
dataVerificacao: 2026-11-22
tags:
  - padrao
---
# Claim Check
<!-- padrao:gen -->

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
