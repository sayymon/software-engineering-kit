---
id: storage_engines
tipo: abordagem
nome: Motores de armazenamento
descricao: Como a estrutura interna de um armazenamento decide custo de leitura, escrita, espaço e recuperação.
exemplo: Um índice de árvore favorece busca por faixa; um armazenamento com compactação favorece escrita sequencial e paga na leitura.
quando_usar:
  - Ao escolher banco, índice ou formato de arquivo
  - Ao investigar amplificação de escrita, leitura ou espaço
  - Ao dimensionar recuperação e compactação
quando_evitar:
  - Como detalhe interno sem impacto na carga real
  - Para justificar troca de banco sem medir o padrão de acesso
status: publicado
fonte_ids:
  - lsm_paper
  - rocksdb_visao_geral
fontes:
  - id: lsm_paper
    tipo: artigo
    titulo: The Log-Structured Merge-Tree
    link: https://www.cs.umb.edu/~poneil/lsmtree.pdf
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: rocksdb_visao_geral
    tipo: artigo
    titulo: "RocksDB Overview"
    link: https://github.com/facebook/rocksdb/wiki/RocksDB-Overview
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - banco-de-dados
  - armazenamento
---
# Motores de armazenamento

## A ideia
Você pode guardar cada papel **já na pasta certa** ou jogar tudo numa bandeja e **arquivar depois**. O primeiro jeito é rápido para achar. O segundo é rápido para guardar.

```mermaid
flowchart TD
  G["Guardar um dado"]:::base --> A["Árvore: põe logo no lugar certo"]:::foco
  G --> B["Log: anota no fim e organiza depois"]:::foco
  A --> A2["Ler é rápido, gravar custa mais"]:::bom
  B --> B2["Gravar é rápido, ler custa mais"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

O motor de armazenamento é essa escolha, feita por dentro do banco. Ela explica por que a mesma consulta é barata em um e cara em outro.

## Estruturas
- [[b_tree|B-tree]] mantém página ordenada e favorece busca por faixa e leitura pontual.
- Estrutura baseada em log acumula escrita sequencial e compacta em segundo plano.
- [[tabela_hash|Tabela hash]] favorece igualdade e não serve para faixa.
- [[bloom_filter|Bloom filter]] evita leitura inútil, com falso positivo possível.
- Índice invertido atende busca textual; colunar atende varredura analítica.
- Formato colunar comprime melhor e lê só a coluna necessária.

## Amplificação
- Escrita: quantas vezes o dado é reescrito até ficar durável.
- Leitura: quantas estruturas precisam ser consultadas para responder.
- Espaço: quanto de versão antiga, índice e metadado fica guardado.
- Compactação troca espaço e leitura por custo de escrita em segundo plano.
- Cache e memória escondem amplificação até o volume crescer.

## Durabilidade e recuperação
- Registro de escrita antecipada permite recuperar após queda.
- Checkpoint limita o tempo de recuperação.
- Ordem de gravação e confirmação definem o que já é durável.
- Réplica não substitui backup; corrupção lógica se propaga.
- Teste de recuperação é parte do motor, não só do banco.

## Escolha
- Ponto e faixa: estrutura ordenada.
- Igualdade massiva: hash ou índice dedicado.
- Analítico: colunar e compressão.
- Texto: índice invertido.
- Evento e série temporal: log append-only com retenção.
- Sempre meça com o padrão real de leitura e escrita.

## Sinais de alerta
- Índice para toda coluna sem medir escrita.
- Banco analítico para transação ponto a ponto.
- Compactação atrasada consumindo disco e latência.
- Cache tratado como fonte da verdade.
- Backup no mesmo domínio de falha do dado.

## Para quem já tem experiência
- Você escolhe o que sacrificar entre leitura, escrita e espaço. Melhorar dois costuma piorar o terceiro.
- Compactação é dívida com hora marcada. Se ela não acompanha a escrita, a leitura piora e o disco enche.
- Cada índice é mais uma escrita. Liste os que nenhuma consulta usou no último mês.
- Teste com mais dado do que cabe na memória. Abaixo disso, quase todo motor parece ótimo.
- Confirme o que "gravado" quer dizer na configuração em uso: na memória, no disco ou em outra máquina.

## Próximo passo
Está escolhendo índices? Veja [[modelagem_indices_e_transacoes|Modelagem, índices e transações]].

Relacionado: [[modelagem_indices_e_transacoes|Modelagem, índices e transações]], [[consistencia_e_consenso|Consistência e consenso]] e [[analise_de_complexidade|Análise de complexidade]].
