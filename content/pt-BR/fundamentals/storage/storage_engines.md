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
status: rascunho
publico: false
fonte_ids:
  - ddia
  - lsm_paper
fontes:
  - id: lsm_paper
    tipo: artigo
    titulo: The Log-Structured Merge-Tree
    link: https://www.cs.umb.edu/~poneil/lsmtree.pdf
    status_revisao: pendente
    proxima_revisao: 2027-12-02
dataVerificacao: 2026-12-02
tags:
  - fundamentos
  - banco-de-dados
  - armazenamento
---
# Motores de armazenamento
O motor define como o dado é gravado, encontrado e recuperado. A mesma consulta pode ser barata em um modelo e caríssima em outro, mesmo com o mesmo volume.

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

Relacionado: [[modelagem_indices_e_transacoes|Modelagem, índices e transações]], [[consistencia_e_consenso|Consistência e consenso]] e [[analise_de_complexidade|Análise de complexidade]].
