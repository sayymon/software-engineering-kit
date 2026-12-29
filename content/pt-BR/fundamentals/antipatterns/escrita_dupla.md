---
id: escrita_dupla
tipo: antipadrao
nome: "Escrita dupla sem outbox"
descricao: "Gravar no banco e publicar o evento em dois passos, sem garantia de que os dois acontecem."
exemplo: "O pedido é salvo, o serviço cai antes de publicar, e o estoque nunca fica sabendo da venda."
sintomas:
  - "Registro no banco sem o evento correspondente, ou o contrário"
  - "Rotina que compara dois sistemas toda noite para corrigir diferenças"
  - "Diferença que aparece só em dia de queda ou de publicação"
causas:
  - "Tratar o banco e a mensageria como se fossem uma transação só"
  - "Publicar o evento no fim do código, fora da transação"
consequencias:
  - "Sistemas que discordam sobre o mesmo fato"
  - "Perda de evento sem erro nem alerta"
saida:
  - "Gravar o evento numa tabela, na mesma transação do dado"
  - "Publicar a partir dessa tabela ou do registro de mudanças do banco"
  - "Preparar quem consome para receber o mesmo evento mais de uma vez"
corrigidoPor:
  - "[[transactional_outbox|Transactional Outbox]]"
  - "[[change_data_capture|Change Data Capture]]"
  - "[[inbox_idempotent_consumer|Idempotência]]"
status: rascunho
publico: false
fonte_ids:
  - ms_outbox
fontes:
  - id: ms_outbox
    tipo: artigo
    titulo: "Pattern: Transactional outbox (microservices.io)"
    link: https://microservices.io/patterns/data/transactional-outbox.html
    status_revisao: revisada
    proxima_revisao: 2027-12-29
dataVerificacao: 2026-12-29
tags:
  - antipadrao
---
