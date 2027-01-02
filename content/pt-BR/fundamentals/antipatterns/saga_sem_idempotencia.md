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
status: publicado
fonte_ids:
  - azure_transacao_compensatoria
fontes:
  - id: azure_transacao_compensatoria
    tipo: artigo
    titulo: "Compensating Transaction pattern (Azure Architecture Center)"
    link: https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - antipadrao
---
# Saga sem idempotência

## A ideia
Você aperta o botão do elevador dez vezes, e ele vem **uma** vez. Com dinheiro, nem sempre é assim: o aviso de estorno repetido pode pagar **duas** vezes.

```mermaid
flowchart TD
  M["Chega: estornar o pedido 101"]:::base --> Q{"Este estorno já foi feito?"}:::foco
  Q -- "ninguém confere" --> D["Paga de novo"]:::ruim
  Q -- "sim" --> I["Responde ok e não faz nada"]:::bom
  Q -- "não" --> F["Estorna e anota, juntos"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Saga é uma sequência de passos com um **desfazer** para cada um. Como mensagens se repetem, os dois precisam aguentar repetição.

## Para quem já tem experiência
- O identificador nasce em quem **inicia** a saga e não muda na repetição. Gerado a cada tentativa, não serve para nada.
- Anotar e fazer precisam acontecer juntos. Se o efeito é fora do seu banco, mande o mesmo identificador para quem executa.
- A compensação pode chegar **antes** do passo que ela desfaz. Registre que aquele passo não deve mais valer.
- Nem tudo se desfaz: e-mail enviado não volta. Deixe esses passos por último.
- No teste, repita cada mensagem de propósito e confira o saldo.

## Próximo passo
Como guardar o que já foi tratado está em [[inbox_idempotent_consumer|Idempotência]].
