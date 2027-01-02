---
id: sharding
tipo: padrao
nome: Sharding
aliases:
  - Particionamento horizontal
descricao: Divide os dados em partições (shards) distribuídas em vários nós, escolhidas por uma chave de particionamento. Cada nó guarda e atende apenas parte dos dados.
fonte_ids:
  - azure_sharding
exemplo: Pedidos são distribuídos em 16 shards por hash do customer_id, e cada cliente sempre cai no mesmo nó.
quando_usar:
  - Volumes de dados ou escrita acima do que um nó suporta
  - Multi-tenant com isolamento por cliente
  - Dados com chave natural de distribuição (tenant, região, hash do ID)
quando_evitar:
  - Dados que cabem em um nó com réplicas de leitura
  - Consultas que cruzam muitos shards com frequência
status: publicado
fontes:
  - id: azure_sharding
    tipo: artigo
    titulo: Sharding pattern (Azure Architecture Center)
    link: https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding
    status_revisao: revisada
    proxima_revisao: 2028-01-01
categorias:
  - "[[banco_relacional|Banco relacional]]"
  - "[[banco_documentos|Banco de documentos]]"
  - "[[chave_valor_cache|Chave-valor e cache]]"
familia: distribuido-arquitetura
subfamilia: Escalabilidade
problema: Um único nó de banco atinge limites de armazenamento, memória e escrita, e escalar verticalmente deixa de ser viável ou econômico.
tradeoffs:
  - "Ganha: escala horizontal de armazenamento e escrita; paga: consultas e transações entre shards ficam complexas"
  - "Ganha: isolamento de falhas por partição; paga: rebalanceamento e hot spots exigem operação"
consequencias:
  - A escolha da chave é difícil de reverter
  - Resharding precisa de estratégia desde o início
sinais:
  compensa:
    - "A escrita não cabe mais numa máquina, mesmo depois de índice, arquivo morto e máquina maior"
    - "Existe uma chave presente em quase toda consulta"
    - "Um cliente grande atrapalha os outros"
  nao_compensa:
    - "O problema é de leitura, que réplica ou cache resolvem"
    - "As consultas cruzam dados de todas as partes"
    - "O volume ainda cabe com folga numa máquina"
padroes:
  - "[[cache_aside|Cache-aside]]"
  - "[[cqrs|CQRS]]"
  - "[[database_per_service|Database per Service]]"
  - "[[leader_election|Leader Election]]"
casosDeUso:
  - "[[arquitetura_e_system_design|Arquitetura e system design]]"
  - "[[conectar_vendedores_e_compradores_em_escala|Conectar vendedores e compradores em escala]]"
  - "[[tratar_eventos_e_telemetria_de_rede|Tratar eventos e telemetria de rede em escala]]"
  - "[[operar_varejo_com_picos_sazonais|Operar varejo online com volume alto e picos sazonais]]"
variacoes:
  - arq-escolha-dados
notaCompleta: []
dataVerificacao: 2027-01-01
tags:
  - padrao
---
# Sharding
<!-- padrao:gen -->

## A ideia
Os dados não cabem mais numa máquina, então você os divide entre várias. Uma chave, como o cliente, diz em qual delas cada registro mora.

```mermaid
flowchart TD
  P["Pedido do cliente 42"]:::base --> R{"Em que parte mora o 42?"}:::foco
  R --> A[("Parte 1")]:::base
  R -- "aqui" --> B[("Parte 2")]:::bom
  R --> C[("Parte 3")]:::base
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Cada parte tem as mesmas tabelas e um pedaço diferente dos dados.

## Antes de dividir
É o último recurso, porque voltar atrás é caro. Tente nesta ordem:
1. índice e consulta melhores;
2. arquivar o que é antigo;
3. [[cache_aside|cache]] ou cópias de leitura, se o problema é ler;
4. uma máquina maior.

## Como escolher a chave
Uma boa chave não muda, tem muitos valores, espalha a carga e aparece em quase toda consulta. Número sequencial, data e campo com poucos valores são escolhas ruins: tudo cai na mesma parte.

| Divisão | Boa para | Cuidado |
|---|---|---|
| Por faixa: janeiro, fevereiro | Buscar períodos | O mês atual recebe toda a carga |
| Por cálculo sobre a chave (hash) | Espalhar por igual | Buscar faixa consulta todas as partes |
| Por tabela de endereços | Mover um cliente grande | A tabela vira peça crítica |
| Por região | Lei ou distância | Uma região pode crescer demais |

## Erros comuns
- Consultas que precisam de todas as partes. Ficam lentas e dependem da mais lenta.
- Contar com transação entre partes.
- Calcular a parte pelo resto da divisão. Ao incluir uma máquina, quase tudo muda de lugar.

## Para quem já tem experiência
- Crie muitas partes lógicas em poucas máquinas desde o início. Crescer vira mover partes, e não recalcular chaves.
- [[consistent_hashing|Hash consistente]] reduz o que muda de lugar.
- Um cliente gigante não se divide pela própria chave. Dê a ele uma parte só dele ou uma chave composta.

## Relacionamentos
- **Hub:** [[hub_patterns|Mapa de Padrões de Engenharia]] e [[hub_tools|Mapa de Ferramentas de Engenharia]]
