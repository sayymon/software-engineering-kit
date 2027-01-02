---
id: variavel_do_fluxo
tipo: abordagem
nome: "Variável do fluxo"
glossario: true
aliases:
  - "variável de contexto"
descricao: "Uma informação sobre a situação que muda o caminho do trabalho, como a gravidade, o tamanho do time ou o tipo de dado envolvido."
exemplo: "A gravidade do defeito é uma variável: se for alta, o conserto vai direto. Se for baixa, entra na fila."
quando_usar:
  - "Quando o mesmo processo segue caminhos diferentes conforme a situação"
  - "Ao escrever a pergunta de uma decisão"
quando_evitar:
  - "Para guardar um dado que não muda nenhuma escolha"
status: publicado
fonte_ids:
  - bpmn_primer
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - processo
---
# Variável do fluxo

## A ideia
Vai chover? A resposta muda o que você leva. Uma variável é uma informação sobre a situação que **muda o caminho** do trabalho.

```mermaid
flowchart TD
  V["Gravidade do defeito"]:::foco --> A["Alta: conserta agora"]:::ruim
  V --> M["Média: entra nesta semana"]:::base
  V --> B["Baixa: entra na fila"]:::bom
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

Ela funciona quando tem poucos valores e alguém sabe dizer qual vale agora. "Gravidade alta, média ou baixa" funciona. "Importância" sem definição não funciona.

## Como usar
1. Descubra a resposta cedo, antes da primeira decisão que depende dela.
2. Escreva o valor, para ninguém perguntar de novo.
3. Reveja se a situação mudar.

## Para quem já tem experiência
- Escreva o que faz cada valor valer. "Alta: cliente sem conseguir pagar" evita a discussão de toda semana.
- Duas variáveis que sempre mudam juntas são uma só.
- Se todo mundo escolhe o valor mais alto, ela deixou de informar. Limite quantos podem ser altos ao mesmo tempo.
- Comece sem ela. Acrescente quando dois casos precisarem mesmo de caminhos diferentes.

## Próximo passo
No kit, as demandas mudam conforme as suas respostas. Abra [[bug|Bug]], responda onde o defeito apareceu e veja os passos mudarem.

Relacionado: [[decisao_do_fluxo|Decisão]].
