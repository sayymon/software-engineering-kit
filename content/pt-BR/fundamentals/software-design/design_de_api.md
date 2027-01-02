---
id: design_de_api
tipo: abordagem
nome: "Design de API"
descricao: "Desenhar o que um programa pode pedir a outro, de um jeito fácil de usar certo e que possa crescer sem quebrar quem já usa."
exemplo: "A API ganha o campo \"cupom\" na resposta: ninguém quebra. Se o campo \"total\" virasse \"valor_total\", todo mundo que lê \"total\" quebraria."
quando_usar:
  - "Antes de escrever o código de uma API, mesmo interna"
  - "Ao mudar uma API que alguém já usa"
quando_evitar:
  - "Para uma função usada só dentro do mesmo módulo, que você pode mudar à vontade"
status: publicado
fonte_ids:
  - api_boas_praticas
  - api_compatibilidade
  - rfc_9457
fontes:
  - id: api_boas_praticas
    tipo: artigo
    titulo: "Web API design best practices (Microsoft Learn)"
    link: https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: api_compatibilidade
    tipo: artigo
    titulo: "AIP-180: Backwards compatibility"
    link: https://google.aip.dev/180
    status_revisao: revisada
    proxima_revisao: 2028-01-02
  - id: rfc_9457
    tipo: artigo
    titulo: "RFC 9457, Problem Details for HTTP APIs"
    link: https://www.rfc-editor.org/rfc/rfc9457.html
    status_revisao: revisada
    proxima_revisao: 2028-01-02
dataVerificacao: 2027-01-02
tags:
  - fundamentos
  - design
  - integracao
---
# Design de API

## A ideia
Uma API é o cardápio do restaurante. Quem pede não entra na cozinha. Você pode trocar o fogão quando quiser, mas **mudar o cardápio mexe com todo mundo que já sabe pedir**.

```mermaid
flowchart TD
  M["Quero mudar a API"]:::foco --> Q{"Quem usa hoje continua funcionando, sem mexer em nada?"}:::foco
  Q -- "sim: campo novo e opcional" --> A["Pode entrar"]:::bom
  Q -- "não: tirar, renomear, exigir" --> V["Versão nova, aviso e prazo"]:::ruim
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
  classDef ruim fill:#fde8e8,stroke:#b42318,color:#1f1f1f
```

## Desenhe antes de programar
1. Escreva o que quem usa quer fazer, com as palavras dessa pessoa: "ver os meus pedidos".
2. Dê nomes às coisas, no plural: `/pedidos`, `/pedidos/42`. O método já diz a ação.
3. Escreva um exemplo de pedido, um de resposta e dois de erro.
4. Mostre a alguém que vai usar. Mudar agora custa um minuto.
5. Só então programe.

## O que decidir logo no começo
- **Páginas:** lista que cresce já nasce dividida em páginas. Dividir depois quebra quem esperava receber tudo.
- **Erros:** um formato só, com um tipo fixo que o programa lê e um texto para a pessoa.
- **Repetição:** o que acontece se o mesmo pedido chegar duas vezes?
- **Demora:** se leva muito, responda "recebi" e dê um endereço para acompanhar.
- **Acesso:** quem pode ver o pedido 42? Confira em cada pedido, e não só na entrada.

## O que quebra quem usa
- Remover ou renomear um campo.
- Mudar o tipo ou o formato de um valor.
- Passar a exigir um campo que era opcional.
- Mudar o significado sem mudar o nome. É o pior, porque nada avisa.

## Erros comuns
- Copiar as tabelas do banco. Quem usa fica preso ao seu desenho interno.
- Pedir dez chamadas para montar uma tela.
- Devolver o erro interno, com detalhe do servidor.
- Criar a versão 2 cedo demais. Você passa a manter duas.

## Para quem já tem experiência
- As pessoas dependem até do que você não prometeu, como a ordem da lista. Documente o que não é garantido.
- Um valor novo numa lista fechada, como um status, também pode quebrar. Avise desde o início que podem surgir outros.
- Teste o contrato de forma automática e compare com a versão anterior antes de publicar.
- Meça quem ainda usa o que você quer remover. Sem esse número, o prazo é chute.

## Próximo passo
Pronto para construir? Siga o guia [[criar_api|Como criar uma API]].

Relacionado: [[http_e_rest|HTTP e REST]], [[tec_contract_testing|Teste de contrato]], [[inbox_idempotent_consumer|Consumidor idempotente]] e [[tratamento_de_erros|Tratamento de erros]].
