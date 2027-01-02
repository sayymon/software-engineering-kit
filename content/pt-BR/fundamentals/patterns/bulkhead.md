---
id: bulkhead
tipo: padrao
nome: Bulkhead
aliases:
  - Compartimentacao
  - Compartimentação
descricao: Isola recursos (threads, conexões, memória) por funcionalidade ou cliente, como compartimentos de um navio. A falha ou sobrecarga de um compartimento não afunda os outros.
fonte_ids:
  - azure_bulkhead
  - book_richardson
exemplo: O serviço usa pools de threads separados para a API de pagamentos e para a de recomendações.
quando_usar:
  - Serviços que chamam várias dependências com perfis de risco diferentes
  - Multi-tenant em que um cliente barulhento não pode afetar os demais
  - Separar tráfego crítico do tráfego em lote
quando_evitar:
  - Sistemas pequenos com uma única dependência
  - Quando o isolamento fragmenta recursos escassos a ponto de desperdiçá-los
status: publicado
fontes:
  - id: azure_bulkhead
    tipo: artigo
    titulo: Bulkhead pattern (Azure Architecture Center)
    link: https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[frameworks_backend|Frameworks de backend]]"
  - "[[containers_orquestracao|Containers e orquestração]]"
familia: distribuido-arquitetura
subfamilia: Resiliência
problema: Um recurso compartilhado, como um pool de threads, é consumido por uma dependência lenta e derruba funcionalidades sem relação com ela.
tradeoffs:
  - "Ganha: contenção de falhas e previsibilidade; paga: capacidade ociosa por compartimento"
  - "Ganha: proteção do tráfego crítico; paga: mais pools e limites para dimensionar"
consequencias:
  - Os limites de cada compartimento precisam de métricas de saturação
  - Combina com Circuit Breaker e Timeout
sinais:
  compensa:
    - "Uma função secundária consome todas as conexões e derruba a principal"
    - "Clientes ou funções têm importância diferente"
  nao_compensa:
    - "Existe uma só dependência"
    - "A divisão deixaria cada parte pequena demais para o pico"
padroes:
  - "[[circuit_breaker|Circuit Breaker]]"
  - "[[load_shedding|Load Shedding]]"
  - "[[rate_limiting|Rate Limiting (padrão)]]"
  - "[[timeout|Timeout]]"
casosDeUso:
  - "[[resposta_a_incidentes|Resposta a incidentes]]"
  - "[[observabilidade_em_producao|Observabilidade em produção]]"
  - "[[conectar_vendedores_e_compradores_em_escala|Conectar vendedores e compradores em escala]]"
  - "[[entregar_produto_b2b|Software B2B (média empresa)]]"
variacoes: []
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Bulkhead
<!-- padrao:gen -->

## A ideia
O casco de um navio é dividido em compartimentos: se um enche de água, os outros seguram o navio. Aqui, cada dependência recebe a sua parte das conexões, e uma lenta não consome a das outras.

```mermaid
flowchart TD
  S["Seu serviço"]:::base --> A["10 conexões para Pagamentos"]:::bom --> P["Pagamentos: normal"]:::bom
  S --> B["5 conexões para Recomendações"]:::foco --> R["Recomendações: travado"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Recomendações travou e ocupou as 5 conexões dela. Pagamentos nem percebeu.

## Erros comuns
- Dividir demais. Cada parte fica pequena para o pico, e sobra recurso parado nas outras.
- Separar as conexões e esquecer o que continua em comum, como memória ou banco.
- Não medir a ocupação de cada parte. Sem isso, o tamanho é chute.
- Deixar crescer uma fila sem limite na frente de cada parte.

## Por onde começar
Separe primeiro o que não pode parar do resto. Duas partes já resolvem muito. Ponha [[timeout|Timeout]] em cada chamada: ele devolve a conexão à sua parte.

## Para quem já tem experiência
- Dá para dividir por dependência, por cliente ou por importância do tráfego. As instâncias e as filas também podem ser separadas.
- Antes de programar, veja se a plataforma já oferece limites de recurso.
- Com muitos clientes, agrupe vários por parte. Uma parte por cliente raramente compensa.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
