---
id: modelagem_indices_e_transacoes
tipo: abordagem
nome: Modelagem, índices e transações
descricao: Como representar dados, acelerar leitura sem punir a escrita e manter consistência quando várias operações concorrem.
exemplo: Um índice melhora a busca por cliente, mas cada inserção passa a atualizar também a estrutura do índice; a escolha é um trade-off entre leitura e escrita.
quando_usar:
  - Ao modelar uma entidade, uma relação ou uma migração.
  - Ao investigar consulta lenta, bloqueio, deadlock ou dado inconsistente.
  - Ao decidir entre normalizar, desnormalizar, indexar ou mover dado para outro armazenamento.
quando_evitar:
  - Como substituto de medir o plano e o volume real; índices e transações dependem da carga.
  - Para justificar micro-otimização antes de entender o modelo e o acesso.
status: rascunho
publico: false
fonte_ids:
  - ddia
  - sql_performance
fontes:
  - id: sql_performance
    tipo: livro
    titulo: SQL Performance Explained
    link: https://sql-performance-explained.com/
    status_revisao: pendente
    proxima_revisao: 2027-12-02
dataVerificacao: 2026-12-02
tags:
  - fundamentos
  - banco-de-dados
  - dados
---
# Modelagem, índices e transações
Modelo, índice e transação resolvem problemas diferentes. Modelo define o que o dado significa; índice define como encontrá-lo; transação define o que o sistema garante quando várias operações concorrem.

## Modelagem
- Entidade, atributo e relação, com chave que identifica cada linha.
- Integridade: chave primária, chave estrangeira e restrições evitam estado inválido.
- Normalização reduz redundância e anomalia de atualização; desnormalização consciente troca consistência por leitura.
- Modelo orientado ao acesso: entenda as consultas antes de fechar o esquema.
- Evolução: migração compatível, campo novo opcional, backfill e janela de convivência entre versões.

## Índices
- [[b_tree|B-tree]] sustenta busca por faixa e ordenação; hash ajuda igualdade.
- Índice composto segue a ordem das colunas; a primeira coluna define o que ele consegue filtrar.
- Índice de cobertura evita voltar à tabela, mas pesa na escrita e na memória.
- Seletividade importa: índice em coluna com poucos valores distintos ajuda pouco.
- Índice não é grátis: cada inserção, atualização e remoção mantém a estrutura.
- Índice parcial e expressão ajudam consultas específicas, com custo de manutenção.

## Consulta
- Leia o plano antes de reescrever a consulta; estime cardinalidade e custo.
- Estatísticas desatualizadas levam a plano ruim.
- Junção pode usar laço aninhado, hash ou merge; o volume e a ordem decidem.
- Filtro que aplica função na coluna pode impedir o uso do índice.
- Paginação por deslocamento fica cara em páginas profundas; prefira chave de continuação.
- Consulta com N+1 chamadas costuma ser problema de acesso, não de banco.

## Transações
- Atomicidade, consistência, isolamento e durabilidade descrevem a garantia, não a implementação.
- Isolamento é um espectro: leitura não confirmada, leitura confirmada, leitura repetível e serializável.
- Anomalias: leitura suja, leitura não repetível, leitura fantasma, atualização perdida e escrita enviesada.
- Bloqueio e versionamento de linha resolvem o mesmo problema com custos diferentes.
- Deadlock é possível; defina ordem de acesso e trate a repetição.
- Transação longa segura recurso, cresce o log e aumenta a chance de conflito.

## Operação
- Registro de escrita antecipada e checkpoint sustentam durabilidade e recuperação.
- Backup testado é diferente de backup existente; ensaie a restauração.
- Réplica atrasada muda o que a leitura enxerga; combine com [[consistencia_e_consenso|Consistência e consenso]].
- [[cache_aside|Cache aside]] alivia leitura, mas exige invalidação.
- [[sharding|Sharding]] escala escrita, mas complica junção e transação.
- [[change_data_capture|Change data capture]] e [[transactional_outbox|Transactional outbox]] levam mudança para outro sistema sem perder evento.

## Como decidir
1. Modele pelo domínio e pelas consultas reais.
2. Meça o plano e o volume antes de criar índice.
3. Escolha o menor isolamento que impede a anomalia relevante.
4. Teste migração, backup e restauração como parte da mudança.

Relacionado: [[analise_de_complexidade|Análise de complexidade]], [[consistencia_e_consenso|Consistência e consenso]] e [[b_tree|B-tree]].
