---
id: saga_sem_idempotencia
tipo: antipadrao
nome: "Saga sem idempotência"
descricao: "Passos e compensações de uma saga que, repetidos, produzem o efeito duas vezes."
exemplo: "A mensagem de estorno chega duas vezes depois de uma queda, e o cliente recebe o dinheiro em dobro."
sintomas:
  - "Cobrança, estorno ou reserva em dobro depois de uma falha"
  - "O time evita repetir a mensagem com medo do efeito"
  - "Correção manual frequente de saldo ou de estoque"
causas:
  - "Supor que a mensagem chega uma vez só"
  - "Tratar a compensação como caso raro, sem teste"
consequencias:
  - "Dado errado que só aparece na conciliação"
  - "A saga trava no meio, porque ninguém confia em repetir o passo"
saida:
  - "Dar a cada passo um identificador que se mantém na repetição"
  - "Registrar o identificador já processado na mesma transação do efeito"
  - "Desenhar a compensação como comando que pode ser repetido"
  - "Testar a repetição de cada passo e de cada compensação"
corrigidoPor:
  - "[[inbox_idempotent_consumer|Idempotência]]"
  - "[[saga_orquestrada|SAGA Orquestrada]]"
  - "[[saga_coreografada|SAGA Coreografada]]"
status: rascunho
publico: false
fonte_ids:
  - azure_transacao_compensatoria
fontes:
  - id: azure_transacao_compensatoria
    tipo: artigo
    titulo: "Compensating Transaction pattern (Azure Architecture Center)"
    link: https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction
    status_revisao: revisada
    proxima_revisao: 2027-12-29
dataVerificacao: 2026-12-29
tags:
  - antipadrao
---
