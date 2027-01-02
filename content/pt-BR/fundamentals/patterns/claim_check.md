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
exemplo: O produtor grava um vídeo no armazenamento de objetos e publica na fila apenas o endereço dele.
quando_usar:
  - Payloads de arquivos, imagens ou documentos grandes
  - Brokers com limite de tamanho de mensagem
  - Quando só parte dos consumidores precisa do conteúdo completo
quando_evitar:
  - Mensagens pequenas, em que a indireção só adiciona latência
  - Fluxos sem um armazenamento durável e acessível a todos os consumidores
status: publicado
fontes:
  - id: azure_claim_check
    tipo: artigo
    titulo: Claim-Check pattern (Azure Architecture Center)
    link: https://learn.microsoft.com/en-us/azure/architecture/patterns/claim-check
    status_revisao: revisada
    proxima_revisao: 2028-01-01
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
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Claim Check
<!-- padrao:gen -->

## A ideia
É o guarda-volumes: você deixa a mala e leva só o tíquete. O arquivo grande vai para um armazenamento, e a mensagem leva apenas o endereço dele.

```mermaid
flowchart TD
  P["Quem envia"]:::base -- "1. guarda o vídeo" --> A[("Armazenamento")]:::bom
  P -- "2. manda o tíquete" --> F["Fila"]:::foco -- "3. recebe o tíquete" --> C["Quem recebe"]:::base
  C -- "4. busca o vídeo" --> A
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

**A ordem importa.** Guarde primeiro e mande o tíquete depois. Ao contrário, alguém recebe um tíquete que ainda não vale.

## Erros comuns
- Apagar o arquivo antes de todos lerem. O prazo dele precisa ser maior que o da mensagem.
- Ninguém ser o dono da limpeza. Arquivos sem uso se acumulam e custam.
- Pôr senha ou chave de acesso dentro da mensagem. O acesso se controla no armazenamento.
- Usar em mensagem pequena, que caberia direto na fila.

## Antes de adotar
Veja se compactar já resolve. Se a mensagem passa a caber com folga, você evita um segundo sistema.

## Para quem já tem experiência
- Serve também para dado sensível: ele fica fora da mensageria e das ferramentas que a observam.
- Mande junto um resumo criptográfico do conteúdo, para quem recebe conferir se é o mesmo arquivo.
- Se só parte das mensagens é grande, diga no formato se o conteúdo veio junto ou está fora.
- Falha entre guardar e enviar deixa arquivo órfão. Uma limpeza por idade resolve.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
