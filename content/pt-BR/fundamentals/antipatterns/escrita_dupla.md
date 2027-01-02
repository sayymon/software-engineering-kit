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
status: publicado
fonte_ids:
  - ms_transactional_outbox
dataVerificacao: 2027-01-02
tags:
  - antipadrao
---
# Escrita dupla sem outbox

## A ideia
Você anota a venda no caderno e grita para o estoque. Se alguém chama você **entre uma coisa e outra**, o caderno diz vendido e o estoque nunca soube.

```mermaid
flowchart TD
  S["Salva o pedido no banco"]:::base --> X["O serviço cai aqui"]:::ruim
  X -. "nunca acontece" .-> E["Publica o evento"]:::base
  S2["Salva o pedido e o aviso juntos"]:::bom --> P["Outro processo publica o aviso, e repete se precisar"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

A saída é gravar o aviso **na mesma transação** do pedido.

## Para quem já tem experiência
- Inverter a ordem não resolve. Publicar antes e falhar ao gravar anuncia uma venda que não existe.
- Capturar o erro também não. A queda acontece sem dar chance ao código.
- O evento passa a poder sair duas vezes. Quem recebe precisa estar pronto antes de você ligar.
- Vale para qualquer par: banco e e-mail, banco e busca, banco e API de terceiros.
- Meça a idade do aviso mais antigo ainda não publicado. Ela denuncia o processo parado.

## Próximo passo
A solução completa está em [[transactional_outbox|Transactional Outbox]].
