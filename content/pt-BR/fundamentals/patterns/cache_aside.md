---
id: cache_aside
tipo: padrao
nome: Cache-aside
aliases:
  - Lazy Loading
descricao: A aplicação consulta o cache primeiro. Se o dado não está lá, lê da fonte, grava no cache com prazo para vencer e devolve. Nas escritas, atualiza a fonte e invalida a entrada do cache.
fonte_ids:
  - azure_cache_aside
  - aws_cache_desafios
exemplo: A API busca o produto no cache. Se não acha, lê do banco e grava no cache por 10 minutos.
quando_usar:
  - Leituras frequentes de dados que mudam pouco
  - Reduzir carga e custo no banco principal
  - Dados em que uma pequena defasagem é aceitável
quando_evitar:
  - Dados que exigem leitura sempre fresca, como saldos em tempo real
  - Cargas de escrita pesada, em que a invalidação constante anula o ganho
  - Dados sensíveis num cache dividido entre aplicações ou pessoas
status: publicado
fontes:
  - id: azure_cache_aside
    tipo: artigo
    titulo: Cache-Aside pattern (Azure Architecture Center)
    link: https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside
    status_revisao: revisada
    proxima_revisao: 2028-01-01
  - id: aws_cache_desafios
    tipo: artigo
    titulo: "Caching challenges and strategies (Amazon Builders Library)"
    link: https://aws.amazon.com/builders-library/caching-challenges-and-strategies/
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[chave_valor_cache|Chave-valor e cache]]"
  - "[[banco_relacional|Banco relacional]]"
familia: distribuido-arquitetura
subfamilia: Escalabilidade
problema: Leituras repetidas sobrecarregam o banco e elevam a latência, mas o cache não pode ficar permanentemente desatualizado.
tradeoffs:
  - "Ganha: latência baixa e menos carga no banco; paga: risco de dados obsoletos e de invalidação incorreta"
  - "Ganha: o cache guarda só o que é usado; paga: o primeiro acesso após o miss é mais lento"
consequencias:
  - Cache stampede exige locks ou expiração com jitter
  - TTL e política de invalidação são decisões de negócio
sinais:
  compensa:
    - "O mesmo dado é lido muitas vezes entre uma mudança e outra"
    - "O banco é o gargalo medido nas leituras"
    - "O negócio aceita ler um valor de alguns instantes atrás"
  nao_compensa:
    - "Quase toda leitura é de um dado diferente"
    - "A consulta lenta ainda não tem índice"
    - "O dado precisa estar certo na hora, como o saldo antes do débito"
padroes:
  - "[[backpressure|Backpressure]]"
  - "[[database_per_service|Database per Service]]"
  - "[[rate_limiting|Rate Limiting (padrão)]]"
  - "[[semantic_caching|Semantic Caching]]"
  - "[[sharding|Sharding]]"
casosDeUso:
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
  - "[[operacao_de_loja_virtual|Operação de loja virtual]]"
  - "[[operar_varejo_com_picos_sazonais|Operar varejo online com volume alto e picos sazonais]]"
  - "[[observabilidade_em_producao|Observabilidade em produção]]"
variacoes:
  - arq-escolha-dados
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Cache-aside
<!-- padrao:gen -->

## A ideia
Antes de ir ao banco, a aplicação olha uma cópia rápida. Se a cópia não existe, busca no banco e guarda para a próxima vez.

```mermaid
flowchart TD
  L["Ler um produto"]:::base --> E{"Está no cache?"}:::foco
  E -- "sim" --> R["Devolve"]:::bom
  E -- "não" --> B["Lê do banco"]:::base --> G["Guarda no cache, com prazo"]:::base --> R
  W["Gravar um produto"]:::base --> W1["1. Muda o banco"]:::foco --> W2["2. Apaga a cópia do cache"]:::foco
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

**A ordem na gravação importa.** Se você apaga a cópia antes de mudar o banco, alguém pode ler o valor antigo nesse intervalo e guardá-lo de novo.

## Erros comuns
- Pôr cache numa consulta que só precisava de índice.
- Guardar dado de uma pessoa com chave que serve para todas.
- Deixar a cópia sem prazo para vencer.
- Não pensar no dia em que o cache cai: todo o tráfego vai para o banco de uma vez.

## Para quem já tem experiência
- **Muitos pedidos pelo mesmo item vencido** chegam juntos ao banco. Deixe um só buscar e os outros esperarem, e sorteie um pouco o prazo.
- **Dois prazos:** no primeiro, tente renovar; se a fonte falhar, siga com a cópia até o segundo.
- **Guarde também o "não existe"**, com prazo curto, para não repetir a busca inútil.
- Meça a taxa de acerto. Se a maioria das leituras não acha o item, o cache só acrescenta um passo.
- Mesmo na ordem certa há uma janela pequena de valor antigo. Se a leitura logo após a gravação precisa estar certa, grave nos dois juntos ou leia da fonte.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
